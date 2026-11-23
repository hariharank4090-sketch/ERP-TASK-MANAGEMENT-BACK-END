import { Request, Response, NextFunction } from "express";
import { initUserModel } from "../../../models/masters/users/users.model";
import { getDefaultConnection, verifyTokenSession } from "../../../config/database.config";

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.header("Authorization");
    let authenticateId = "";

    if (authHeader?.startsWith("Bearer ")) {
        authenticateId = authHeader.substring("Bearer ".length).trim();
    } else if (req.query.token && typeof req.query.token === "string") {
        // Fallback for easy browser testing (e.g. ?token=...)
        authenticateId = req.query.token.trim();
    } else {
        return res.status(401).json({ message: "Missing token" });
    }

    // Fast path: reuse validated in-memory session (avoids redundant User_Portal DB query on every API call)
    const session = verifyTokenSession(authenticateId);
    if (session) {
        (req as any).user = session.user || {
            Global_User_ID: session.userId,
            Local_User_ID: session.localUserId,
            Company_Id: session.companyId,
            Autheticate_Id: authenticateId,
            UDel_Flag: 0,
        };
        return next();
    }
    
    try {
        const UserModel = initUserModel(getDefaultConnection());
        const user = await UserModel.findOne({
            where: {
                Autheticate_Id: authenticateId,
                UDel_Flag: 0
            },
            raw: true
        });
        
        if (!user) {
            return res.status(401).json({ message: "Invalid or expired token" });
        }
        
        (req as any).user = user;
        next();
    } catch {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}