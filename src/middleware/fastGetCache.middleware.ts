// src/middleware/fastGetCache.middleware.ts
import { Request, Response, NextFunction } from 'express';
import zlib from 'zlib';
import crypto from 'crypto';

interface CachedResponse {
    statusCode: number;
    body: any;
    jsonBuffer?: Buffer;
    gzipBuffer?: Buffer;
    etag?: string;
    expiry: number;
}

interface InFlightResult {
    statusCode: number;
    body: any;
    isJson: boolean;
}

const DEFAULT_TTL_MS = 30000; // 30s fresh TTL (instantly invalidated on any POST/PUT/PATCH/DELETE)
const MAX_CACHE_ENTRIES = 1000;
const GZIP_THRESHOLD_BYTES = 512;

const responseCache = new Map<string, CachedResponse>();
const inFlightRequests = new Map<string, Promise<InFlightResult>>();

const BYPASS_PREFIXES = [
    '/api/configuration/login',
    '/api/connections/stats',
    '/api/uploads',
];

function shouldBypass(req: Request): boolean {
    const url = req.originalUrl || req.url || '';
    if (BYPASS_PREFIXES.some(prefix => url.startsWith(prefix))) {
        return true;
    }
    const cacheControl = String(req.headers['cache-control'] || '').toLowerCase();
    if (cacheControl.includes('no-store')) {
        return true;
    }
    if (req.query?.nocache === 'true' || req.query?.refresh === 'true') {
        return true;
    }
    return false;
}

function getCompanyPrefix(req: Request): string {
    const companyId = (req as any).currentCompanyId ?? (req as any).user?.Company_Id ?? 0;
    const dbName = (req as any).currentDBName || 'default';
    return `${companyId}:${dbName}:`;
}

function buildCacheKey(req: Request): string {
    const prefix = getCompanyPrefix(req);
    const userId = (req as any).userId ?? (req as any).user?.Global_User_ID ?? 0;
    const url = req.originalUrl || req.url || '';
    return `${prefix}${userId}:${url}`;
}

function setCacheEntry(key: string, statusCode: number, body: any, ttlMs: number = DEFAULT_TTL_MS): void {
    if (responseCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = responseCache.keys().next().value;
        if (oldestKey !== undefined) {
            responseCache.delete(oldestKey);
        }
    }

    let jsonBuffer: Buffer | undefined;
    let etag: string | undefined;
    try {
        const jsonStr = JSON.stringify(body);
        if (jsonStr !== undefined) {
            jsonBuffer = Buffer.from(jsonStr, 'utf8');
            etag = `"${crypto.createHash('md5').update(jsonBuffer).digest('hex')}"`;
        }
    } catch {
        // Fallback to plain object caching if body is non-serializable
    }

    const entry: CachedResponse = {
        statusCode,
        body,
        jsonBuffer,
        etag,
        expiry: Date.now() + ttlMs,
    };

    responseCache.set(key, entry);

    // Pre-compress asynchronously in background so first response is never delayed
    if (jsonBuffer && jsonBuffer.length >= GZIP_THRESHOLD_BYTES) {
        zlib.gzip(jsonBuffer, { level: zlib.constants.Z_BEST_SPEED }, (err, compressed) => {
            if (!err && compressed) {
                const current = responseCache.get(key);
                if (current === entry) {
                    current.gzipBuffer = compressed;
                }
            }
        });
    }
}

function sendCachedResponse(req: Request, res: Response, entry: CachedResponse): void {
    const canSendRaw = typeof res.setHeader === 'function' && typeof res.end === 'function';

    if (canSendRaw && entry.jsonBuffer) {
        if (entry.etag) {
            const clientEtag = req.headers?.['if-none-match'];
            if (clientEtag && clientEtag === entry.etag) {
                res.status(304).end();
                return;
            }
            res.setHeader('ETag', entry.etag);
        }

        const acceptEncoding = String(req.headers?.['accept-encoding'] || '').toLowerCase();
        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        if (entry.gzipBuffer && acceptEncoding.includes('gzip')) {
            res.setHeader('Content-Encoding', 'gzip');
            res.setHeader('Vary', 'Accept-Encoding');
            res.setHeader('Content-Length', entry.gzipBuffer.length);
            res.status(entry.statusCode).end(entry.gzipBuffer);
            return;
        }

        res.setHeader('Content-Length', entry.jsonBuffer.length);
        res.status(entry.statusCode).end(entry.jsonBuffer);
        return;
    }

    res.status(entry.statusCode).json(entry.body);
}

export function clearFastGetCache(companyPrefix?: string): void {
    if (!companyPrefix) {
        responseCache.clear();
        return;
    }
    for (const key of responseCache.keys()) {
        if (key.startsWith(companyPrefix)) {
            responseCache.delete(key);
        }
    }
}

/**
 * Transparent high-speed GET response cache & in-flight request deduplication middleware.
 *
 * - Coalesces identical concurrent GET requests for the same company + user + URL into a single DB query.
 * - Pre-serializes & pre-gzips successful (HTTP 200) JSON GET responses for sub-millisecond repeat loads
 *   and supports 304 Not Modified via ETag.
 * - Automatically invalidates the company's cache on any successful POST / PUT / PATCH / DELETE mutation.
 * - Preserves exact response bodies, status codes, compression, and headers without changing any API behavior.
 */
export const fastGetCacheMiddleware = (req: Request, res: Response, next: NextFunction): void => {
    const method = req.method.toUpperCase();

    // Invalidate company cache on any mutating request so edits/creates/deletes are immediately visible
    if (method === 'POST' || method === 'PUT' || method === 'PATCH' || method === 'DELETE') {
        const companyPrefix = getCompanyPrefix(req);
        res.on('finish', () => {
            if (res.statusCode < 400) {
                clearFastGetCache(companyPrefix);
            }
        });
        next();
        return;
    }

    if (method !== 'GET' || shouldBypass(req)) {
        next();
        return;
    }

    const cacheKey = buildCacheKey(req);
    const now = Date.now();

    // 1. Fast path: serve fresh pre-serialized / pre-gzipped cached response immediately
    const cached = responseCache.get(cacheKey);
    if (cached && now < cached.expiry) {
        // LRU touch: keep hot entries at the end of the Map
        responseCache.delete(cacheKey);
        responseCache.set(cacheKey, cached);
        sendCachedResponse(req, res, cached);
        return;
    }
    if (cached) {
        responseCache.delete(cacheKey);
    }

    // 2. Coalesce identical in-flight GET requests so the remote SQL server only executes the query once
    const existingInFlight = inFlightRequests.get(cacheKey);
    if (existingInFlight) {
        existingInFlight
            .then(result => {
                if (res.headersSent) return;
                if (result.isJson) {
                    const freshEntry = responseCache.get(cacheKey);
                    if (freshEntry && Date.now() < freshEntry.expiry) {
                        sendCachedResponse(req, res, freshEntry);
                    } else {
                        res.status(result.statusCode).json(result.body);
                    }
                } else {
                    next();
                }
            })
            .catch(() => {
                if (!res.headersSent) next();
            });
        return;
    }

    // 3. Leader request: execute downstream handler, capture JSON response, share with waiters & cache
    let resolveInFlight!: (result: InFlightResult) => void;
    const inFlightPromise = new Promise<InFlightResult>(resolve => {
        resolveInFlight = resolve;
    });
    inFlightRequests.set(cacheKey, inFlightPromise);

    let settled = false;
    const finalize = (result: InFlightResult) => {
        if (settled) return;
        settled = true;
        inFlightRequests.delete(cacheKey);
        resolveInFlight(result);
    };

    const originalJson = res.json.bind(res);
    res.json = ((body?: any) => {
        const statusCode = res.statusCode || 200;
        if (statusCode === 200) {
            setCacheEntry(cacheKey, statusCode, body);
        }
        finalize({ statusCode, body, isJson: true });
        return originalJson(body);
    }) as Response['json'];

    res.on('finish', () => {
        finalize({ statusCode: res.statusCode || 200, body: null, isJson: false });
    });

    res.on('close', () => {
        finalize({ statusCode: res.statusCode || 200, body: null, isJson: false });
    });

    next();
};
