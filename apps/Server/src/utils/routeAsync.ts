import { NextFunction, Request, Response } from "express";

const routeAsync = (
    fn: (req: Request, res: Response) => Promise<any>,
) => {
    return (req: Request, res: Response, next: NextFunction) => {
        fn(req, res).catch((err) => next(err))
    }
};

export { routeAsync };