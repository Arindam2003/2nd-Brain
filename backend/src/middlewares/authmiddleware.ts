import type { NextFunction, Request,Response } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const header = req.headers.authorization;

        if(!header || !header.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = header.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "Token is missing" });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET as string
        ) as JwtPayload;

        if (!decoded.id) {
            return res.status(401).json({ message: "Invalid token payload" });
        }

        // @ts-ignore
        req.userId = decoded.id;

        next();
    } catch (err) {
        return res.status(403).json({ message: "Unauthorized" });
    }
};

export default authMiddleware;
