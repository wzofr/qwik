import { NextFunction, Request, Response } from "express";
import { AppError } from "../exception";
import { Worker } from "../worker";
import { InputProps, RequestFromBodyExport } from "../types";

const renderVideo = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const body = req.body as RequestFromBodyExport;

        if (!body.tracking || !body.tracking.user_id || !body.style || !body.project) throw new AppError('Fields empty', 500, true);

        // Add the request to the queue
        await Worker.addRenderQueue(body);

        return res.status(200).send({
            successfully: true
        });
    } catch (err) {
        next(err);
    }
};

const ExportController = {
    RenderVideo: renderVideo
};

export { ExportController };