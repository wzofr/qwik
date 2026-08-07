import { Request, Response } from "express";
import { routeAsync } from "../utils";
import { Model } from "../models";
import { AppError } from "../exception";

type RequestFromBodyExport = {
    project: any,
    style: any,
    tracking: {
        user_id: string;
        project_id: string;
        export_id: string
    }
};

const exportVideo = async (req: Request & { file: Express.Multer.File }, res: Response,) => {

    // Check if the server is up.
    await fetch('http://localhost:48832/health')
        .catch(() => {
            throw new AppError('MS_DOWN: Render', 500);
        });

    const projectId = req.params.projectId;

    // Retrieve and verify whether the project belongs to the user.
    const project = await Model.Project.findOne({
        _id: projectId,
        created_by: res.locals.id,
    });

    if (!project) throw new AppError('The project does not belong to the user', 402);

    const templateId = project.template_id;

    const template = await Model.Template.findById(templateId);

    if (!template) throw new AppError('Unexpected result', 400);

    const exportRender = await Model.Export.create({
        created_by: res.locals.id,
        created_at: Date.now(),
        error: false,
        percentage: '0%',
        url: '',
        metadata: {
            project_id: project._id.toString(),
            thumbnail_src: project.metadata?.thumbnail_src,
            video_src: project.metadata?.video_src
        },
    });

    const body: RequestFromBodyExport = {
        style: template,
        project,
        tracking: {
            user_id: res.locals.id,
            export_id: exportRender._id.toString(),
            project_id: project._id.toString()
        }
    };

    const result = await fetch(`http://localhost:48832/export/${projectId}`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body)
    });

    const response = await result.json();

    return res.status(200).send({
        successfully: true,
    });
}

const trackingExport = async (req: Request, res: Response) => {
    // Verify if export id exist
    const export_id = req.params.exportId;

    const exportRender = await Model.Export.findOne({
        _id: export_id,
        created_by: res.locals.id
    });

    console.log('buxet', {
        export_id,
        user: res.locals.id
    })
    if (!exportRender) throw new AppError('Export not exist', 400);

    return res.status(200).send(exportRender)
};

const getExportsFromUser = async (req: Request, res: Response) => {

    const exportsOfUser = await Model.Export.find({ created_by: res.locals.id });

    return res.status(200).send(exportsOfUser);
};

const renderingController = {
    //@ts-expect-error The request type is an extension of the Multer middleware.
    ExportVideo: routeAsync(exportVideo),
    TrackingExport: routeAsync(trackingExport),
    GetExportsFromUser: routeAsync(getExportsFromUser)
};

export { renderingController };