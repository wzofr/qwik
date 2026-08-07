// import { NextFunction, Request, Response } from "express";
// import { config } from "../config/env";
// import { AppError } from "../exception";


// const AuthMiddleware = (req: Request, res:Response, next: NextFunction) => {
//     const bearer_token = req.headers['bearer-token'];
    
//     if(bearer_token !== config.bearer_token) throw new AppError('Not authorized', 402, true);
    
//     next();
// };

// export { AuthMiddleware };