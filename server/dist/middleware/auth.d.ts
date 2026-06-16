import type { Request, Response, NextFunction } from "express";
export interface AuthedRequest extends Request {
    user?: {
        id: string;
        email?: string;
    };
    accessToken?: string;
}
export declare function requireAuth(req: AuthedRequest, res: Response, next: NextFunction): Promise<void>;
