import { Request, Response } from "express";
import { getThumbnail, routeAsync, transcribe, verifyIfFileExists } from "../utils";
import { Model } from "../models";
import { AppError } from "../exception";


const createProject = async (req: Request, res: Response) => {
    const body = req.body as { path?: string, lang_code?: 'es' | 'en', template_id: string };

    if (!body.path || !body.lang_code) throw new AppError('Unexpected value entry in the body', 500);

    // Check if the template_id exists
    const template = await Model.Template.findOne({
        _id: body.template_id,
        created_by: res.locals.id
    });

    // If the template does not exist, then; throw
    if (!template) throw new AppError('The provided `template_id` is not recognized as a template', 400);

    // Check if the file exists and is an MP4.
    const fileExist = await verifyIfFileExists(body.path);

    if (!fileExist) throw new AppError('The provided `path` does not contain a valid file', 505);

    // Check if the language code is allowed.
    if (!["es", "en"].includes(body.lang_code)) throw new AppError('Unsupported language code.', 400);

    // Get the video thumbnail
    const thumbnail = await getThumbnail(body.path);

    // Transcribe the video
    const caption = await transcribe(body.path, body.lang_code);

    // Upload the data to the project
    const project = await Model.Project.create({
        created_by: res.locals.id,
        template_id: body.template_id,
        project_name: 'New Project',
        metadata: {
            thumbnail_src: thumbnail,
            video_src: body.path
        },
        caption,
        created_at: Date.now(),
    });

    return res.status(200).send(project);
};

const deleteProject = async (req: Request, res: Response) => {
    await Model.Project.findByIdAndDelete(req.params.id);

    return res.status(200).send({ successfully: true });
}

const updateProject = async (req: Request, res: Response) => {
    if (!req.body) throw new AppError('Body undefined', 400);

    // Verify whether the project belongs to the user.
    const current = await Model.Project.findOne({ _id: req.params.id, created_by: res.locals.id });

    if(!current) throw new AppError('The template was not found', 400, true);

    await Model.Project.findByIdAndUpdate(req.params.id, {
        $set: req.body
    });

    return res.status(200).send({ successfully: true });
}

const getProjectsFromUser = async (req: Request, res: Response) => {
    const projects = await Model.Project.find({
        created_by: res.locals.id
    });

    return res.status(200).send({
        sucessfully: true,
        projects: projects
    });
};

const projectController = {
    CreateProject: routeAsync(createProject),
    RemoveProject: routeAsync(deleteProject),
    UpdateProject: routeAsync(updateProject),
    GetProjectsFromUser: routeAsync(getProjectsFromUser)
};

export {
    projectController
};