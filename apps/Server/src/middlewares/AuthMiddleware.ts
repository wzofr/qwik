import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config/env";
import { AppError } from "../exception";

const AuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.cookies.token;
        if (!token) throw Error;

        const payload = jwt.verify(token, config.jwt_secret!) as { id: string };
        res.locals.id = payload.id;
        next();
    } catch (err) {
        return res.status(401).json({ authenticated: false })
    }
};

export { AuthMiddleware };