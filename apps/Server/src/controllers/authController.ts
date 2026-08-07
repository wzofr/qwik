import { routeAsync } from "../utils";
import passport from 'passport';
import jwt from 'jsonwebtoken';
import { config } from "../config/env";
import { Request, Response } from "express";
import { User } from "../models/User";
import { userInfo } from "node:os";

const authRegister = async (req: Request, res: Response) => {

    const user = req.user;

    if (!user) return res.status(501).send('Error Provider');

    const token = jwt.sign(user, config.jwt_secret!, { expiresIn: '7d' });

    res.cookie('token', token, {
        httpOnly: true,
        secure: false, // true if https
        sameSite: 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.redirect('http://localhost:5173');
};

const authGetSession = async (req: Request, res: Response) => {
    const userId = res.locals.id; // recibed from AuthMiddleware

    const user = await User.findOne({ google_id: userId });

    res.json({
        authenticated: true,
        _data: user
    });
};

const authLogOut = async (req: Request, res: Response) => {
    res.clearCookie('token');
    res.redirect('http://localhost:5173/i/login');
};

const authController = {
    SignIn: routeAsync(authRegister),
    Session: routeAsync(authGetSession),
    LogOut: routeAsync(authLogOut)
    // LogIn: routeAsync(authLogin),
};

export {
    authController
};