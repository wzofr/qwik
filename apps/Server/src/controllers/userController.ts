import { Request, Response } from "express";
import { Model } from "../models";
import { routeAsync } from "../utils";
import { AppError } from "../exception";
import { CONSTANTS } from "../constants";
import { modelNames } from "mongoose";

const updateUserPreferences = async (req: Request, res: Response) => {
    if (!req.body) throw new AppError('Body Undefined', 400);

    // Mutable data
    const SPARE_KEYS = ['caption_lang_code', 'template_id'];

    // Ensure that they are mutable data keys
    if (!Object.keys(req.body).every(key => SPARE_KEYS.includes((key)))) throw new AppError('Invalid Body', 400);

    await Model.User.findOneAndUpdate({ google_id: res.locals.id }, { preferences: req.body });
    return res.status(200).send({ successfully: true });
};

const getUserPreferences = async (req: Request, res: Response) => {

    const user = await Model.User.findOne({ google_id: res.locals.id });

    if (!user) throw new AppError('Unexpected result: User dont finded by googleId', 400);

    return res.status(200).send({ preferences: user.preferences });
};

const userController = {
    UpdateUserPreferences: routeAsync(updateUserPreferences),
    GetUserPreferences: routeAsync(getUserPreferences),
};

export { userController };