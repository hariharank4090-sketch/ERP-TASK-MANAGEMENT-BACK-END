import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Request, Response, NextFunction } from 'express';
import { fastGetCacheMiddleware, clearFastGetCache } from '../../src/middleware/fastGetCache.middleware';

function createMockRes() {
  const listeners: Record<string, Array<() => void>> = {};
  const res: any = {
    statusCode: 200,
    headersSent: false,
    status: vi.fn(function (this: any, code: number) {
      this.statusCode = code;
      return this;
    }),
    json: vi.fn(function (this: any, body: any) {
      this.headersSent = true;
      this._body = body;
      (listeners['finish'] || []).forEach(fn => fn());
      return this;
    }),
    on: vi.fn((event: string, cb: () => void) => {
      listeners[event] = listeners[event] || [];
      listeners[event].push(cb);
    }),
    emitFinish: () => {
      (listeners['finish'] || []).forEach(fn => fn());
    },
  };
  return res;
}

describe('fastGetCacheMiddleware', () => {
  beforeEach(() => {
    clearFastGetCache();
  });

  it('caches 200 GET JSON responses per company and serves subsequent requests from memory', () => {
    const req1 = {
      method: 'GET',
      originalUrl: '/api/masters/project',
      headers: {},
      query: {},
      currentCompanyId: 1,
      currentDBName: 'ERP_LIVE_DB_SMT',
      userId: 10,
    } as unknown as Request;
    const res1 = createMockRes();
    const next1 = vi.fn(() => {
      res1.status(200).json({ success: true, data: [{ id: 1 }] });
    }) as unknown as NextFunction;

    fastGetCacheMiddleware(req1, res1 as Response, next1);
    expect(next1).toHaveBeenCalledTimes(1);

    const res2 = createMockRes();
    const next2 = vi.fn() as unknown as NextFunction;

    fastGetCacheMiddleware(req1, res2 as Response, next2);
    expect(next2).not.toHaveBeenCalled();
    expect(res2.status).toHaveBeenCalledWith(200);
    expect(res2.json).toHaveBeenCalledWith({ success: true, data: [{ id: 1 }] });
  });

  it('isolates cached data across different companies', () => {
    const reqComp1 = {
      method: 'GET',
      originalUrl: '/api/masters/project',
      headers: {},
      query: {},
      currentCompanyId: 1,
      currentDBName: 'ERP_LIVE_DB_SMT',
      userId: 10,
    } as unknown as Request;
    const res1 = createMockRes();
    fastGetCacheMiddleware(reqComp1, res1 as Response, (() => {
      res1.status(200).json({ success: true, data: ['SMT'] });
    }) as NextFunction);

    const reqComp2 = {
      ...reqComp1,
      currentCompanyId: 2,
      currentDBName: 'ERP_LIVE_DB_SFI',
    } as unknown as Request;
    const res2 = createMockRes();
    const next2 = vi.fn(() => {
      res2.status(200).json({ success: true, data: ['SFI'] });
    }) as unknown as NextFunction;

    fastGetCacheMiddleware(reqComp2, res2 as Response, next2);
    expect(next2).toHaveBeenCalledTimes(1);
    expect(res2._body).toEqual({ success: true, data: ['SFI'] });
  });

  it('coalesces concurrent identical GET requests into a single downstream execution', async () => {
    const req = {
      method: 'GET',
      originalUrl: '/api/masters/projectScheduleEmp/list?schId=12',
      headers: {},
      query: { schId: '12' },
      currentCompanyId: 1,
      currentDBName: 'ERP_LIVE_DB_SMT',
      userId: 10,
    } as unknown as Request;

    const res1 = createMockRes();
    const res2 = createMockRes();
    let finishLeader!: () => void;

    const next1 = vi.fn(() => {
      finishLeader = () => res1.status(200).json({ success: true, data: [1, 2, 3] });
    }) as unknown as NextFunction;
    const next2 = vi.fn() as unknown as NextFunction;

    fastGetCacheMiddleware(req, res1 as Response, next1);
    fastGetCacheMiddleware(req, res2 as Response, next2);

    expect(next1).toHaveBeenCalledTimes(1);
    expect(next2).not.toHaveBeenCalled();

    finishLeader();
    await new Promise(r => setTimeout(r, 10));

    expect(res2.status).toHaveBeenCalledWith(200);
    expect(res2.json).toHaveBeenCalledWith({ success: true, data: [1, 2, 3] });
  });

  it('invalidates company cache immediately after a successful PUT/POST/DELETE', () => {
    const getReq = {
      method: 'GET',
      originalUrl: '/api/masters/tasks',
      headers: {},
      query: {},
      currentCompanyId: 1,
      currentDBName: 'ERP_LIVE_DB_SMT',
      userId: 10,
    } as unknown as Request;
    const getRes1 = createMockRes();
    fastGetCacheMiddleware(getReq, getRes1 as Response, (() => {
      getRes1.status(200).json({ success: true, data: ['old'] });
    }) as NextFunction);

    // Mutating PUT completes with 200 -> invalidates company 1 cache
    const putReq = { ...getReq, method: 'PUT' } as unknown as Request;
    const putRes = createMockRes();
    fastGetCacheMiddleware(putReq, putRes as Response, (() => {
      putRes.status(200).json({ success: true });
    }) as NextFunction);

    const getRes2 = createMockRes();
    const nextAfterMutation = vi.fn(() => {
      getRes2.status(200).json({ success: true, data: ['fresh'] });
    }) as unknown as NextFunction;

    fastGetCacheMiddleware(getReq, getRes2 as Response, nextAfterMutation);
    expect(nextAfterMutation).toHaveBeenCalledTimes(1);
    expect(getRes2._body).toEqual({ success: true, data: ['fresh'] });
  });

  it('serves pre-serialized buffer and 304 Not Modified on matching ETag', () => {
    const req = {
      method: 'GET',
      originalUrl: '/api/masters/employees',
      headers: {},
      query: {},
      currentCompanyId: 1,
      currentDBName: 'ERP_LIVE_DB_SMT',
      userId: 10,
    } as unknown as Request;

    const res1 = createMockRes();
    fastGetCacheMiddleware(req, res1 as Response, (() => {
      res1.status(200).json({ success: true, data: [{ id: 1, name: 'Alice' }] });
    }) as NextFunction);

    const headers: Record<string, any> = {};
    const res2: any = {
      ...createMockRes(),
      setHeader: vi.fn((k: string, v: any) => { headers[k] = v; }),
      end: vi.fn(),
    };
    fastGetCacheMiddleware(req, res2 as Response, vi.fn() as NextFunction);
    expect(res2.status).toHaveBeenCalledWith(200);
    expect(headers['ETag']).toBeDefined();
    expect(res2.end).toHaveBeenCalledWith(expect.any(Buffer));

    const req304 = {
      ...req,
      headers: { 'if-none-match': headers['ETag'] },
    } as unknown as Request;
    const res304: any = {
      ...createMockRes(),
      setHeader: vi.fn(),
      end: vi.fn(),
    };
    fastGetCacheMiddleware(req304, res304 as Response, vi.fn() as NextFunction);
    expect(res304.status).toHaveBeenCalledWith(304);
    expect(res304.end).toHaveBeenCalled();
  });
});
