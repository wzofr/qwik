import type { NextFunction, Request, Response } from 'express';
import { AppError } from './AppError';
import './../config/env';

const ErrorHandler = (err: AppError, req: Request, res: Response, _next: NextFunction) => {
    err.statusCode = err.statusCode ?? 500;
    err.status = err.status ?? 'error';

    console.error(err);
    console.log(process.env.NODE_ENV);

    if (process.env.NODE_ENV === 'development') {
        return res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
            stack: err.stack,
            _client: true,
        });
    } else {
        return res.status(err.statusCode).json({
            error: true,
            message: err.visible ? err.message : 'Something went wrong',
            _client: err.visible,
        });
    }
};

export { ErrorHandler };