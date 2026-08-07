import './config/db';
import './config/auth';

import express from 'express';
import morgan from 'morgan';
import passport from 'passport';
import cookieParser from 'cookie-parser';

import { ErrorHandler } from './exception';

import routes from './routes/index';
import { Controller } from './controllers';
import { services } from "./gateway/index";
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(passport.initialize());
app.use(cookieParser());

app.use('/api/v1', routes);

app.get('/auth/google', passport.authenticate('google', { scope: ['email', 'profile'] }));

app.get('/auth/google/callback', passport.authenticate('google', { session: false }), Controller.Auth.SignIn);

services.forEach(({ route, target }) => {
    const proxyOptions = {
        target,
        changeOrigin: true,
        pathRewrite: {
            [`^${route}`]: "",
        },
    };

    // createProxyMiddleware(proxyOptions)
    app.use(route, createProxyMiddleware(proxyOptions));
});

app.use(ErrorHandler);

app.listen(3000, () => {
    console.log('Server running in port 3000');
});

export default app;