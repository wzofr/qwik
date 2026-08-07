import { application, Request, Response, Router } from "express";
// import { Middleware } from "../middlewares";
import { Controller } from "../controllers";


const routes = Router();

// routes.use(Middleware.AuthMiddleware);

routes.post('/export/:project_id', Controller.ExportController.RenderVideo);
routes.get('/health', (req: Request, res: Response) => {
    return res.status(200).send(Date.now());
});

export { routes };