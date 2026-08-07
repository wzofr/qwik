import { Request, Response } from "express";
import { Model } from "../models";
import { routeAsync } from "../utils";
import { AppError } from "../exception";
import { CONSTANTS } from "../constants";

const createTemplate = async (req: Request, res: Response) => {
    if (!req.body) throw new AppError('Body Undefined', 400);

    // If the value is `_blank`, it is created with default values.
    const _blank = "_blank" in req.body;

    let data = _blank ? { ...CONSTANTS.DEFAULT.STYLES, template_name: 'Blank Template' } : { ...req.body };
    data.created_by = res.locals.id;

    const template = await Model.Template.create(data);
    return res.status(201).send(template);
};

const updateTemplate = async (req: Request, res: Response) => {
    if (!req.body) throw new AppError('Body Undefined', 400);

    const data = { ...req.body };

    // Non-editable keys
    const NON_EDITABLE_KEYS = ['_id', 'created_by', '__v'];

    // Remove non-editable keys
    for (let i = 0; i < NON_EDITABLE_KEYS.length; i++) {
        const key = NON_EDITABLE_KEYS[i];
        if (key in data) {
            delete data[key]
        }
    };

    // If `template_name`
    if ('template_name' in data && (!data.template_name || data.template_name.trim().replaceAll(' ', '') === '')) {
        throw new AppError('The template name cannot be empty', 400);
    };

    const template = await Model.Template.findByIdAndUpdate(req.params.id, {
        $set: data
    }, { new: true });

    if (!template) throw new AppError('The template was not found', 404);

    return res.status(200).send(template);
};

const deleteTemplate = async (req: Request, res: Response) => {
    // Variable to determine whether to mutate a project's `template id` sooner
    let changeProject: boolean | string = false;

    if (typeof req.params.id !== 'string') {
        throw new AppError('The ID does not match an accepted value', 400);
    };

    const templateId = req.params.id;
    const userId = res.locals.id;

    // Ensure that the template belongs to the user.
    const current = await Model.Template.findOne({
        _id: templateId,
        created_by: userId
    });

    if (!current) {
        throw new AppError('The template was not found', 404, true);
    }

    // Ensure that the user has more than one template.
    const currentTemplatesCount = await Model.Template.countDocuments({
        created_by: userId
    });

    if (currentTemplatesCount <= 1) {
        throw new AppError('You must have more than one template', 400);
    };

    // Ensure that no creation exists with this template_id.
    const projectWithCurrentTemplateId = await Model.Project.findOne({
        template_id: templateId
    });

    // Then; Soon change its `template id` to a random template from the user.
    if (projectWithCurrentTemplateId) {
        changeProject = projectWithCurrentTemplateId._id.toString();
    };

    // Get user preferences.
    const userPreference = await Model.User.findOne({
        google_id: userId
    });

    // If the deleted template is the default one, assign another template.
    if (userPreference?.preferences?.template_id === templateId || changeProject) {

        const previousTemplate = await Model.Template.findOne({
            created_by: userId,
            _id: {
                $ne: templateId
            }
        });

        if (!previousTemplate) {
            throw new AppError('Alternative template not found', 400);
        };

        if(changeProject) {
            await Model.Project.findByIdAndUpdate(changeProject, {
                $set: {
                    template_id: previousTemplate._id
                }
            })
        };

        if (previousTemplate && userPreference?.preferences?.template_id === templateId) {
            const updatedUser = await Model.User.findOneAndUpdate(
                {
                    google_id: userId
                },
                {
                    $set: {
                        "preferences.template_id": previousTemplate._id
                    }
                },
                {
                    new: true
                }
            );

        }
    }

    // Delete template.
    await Model.Template.findByIdAndDelete(templateId);

    return res.status(200).send({
        successfully: true
    });
};

const getTemplatesFromUser = async (req: Request, res: Response) => {
    // If the `?select` parameter exists, a single template is received.
    const select = req.query.select;

    if (select && typeof select === 'string') {
        const template = await Model.Template.findOne({
            _id: select,
            created_by: res.locals.id
        });

        console.log('Template: ', template);
        if (!template) throw new AppError('The template was not found', 404);
        return res.status(200).send({ template });
    };

    const templates = await Model.Template.find({
        created_by: res.locals.id
    });

    return res.status(200).send({
        successfully: true,
        templates
    });
};

const templateController = {
    CreateTemplate: routeAsync(createTemplate),
    UpdateTemplate: routeAsync(updateTemplate),
    RemoveTemplate: routeAsync(deleteTemplate),
    GetTemplatesFromUser: routeAsync(getTemplatesFromUser),
};

export { templateController };
