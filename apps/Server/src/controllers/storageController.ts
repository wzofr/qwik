import { Request, Response } from "express";
import { routeAsync } from "../utils";
import { AppError } from "../exception";
import { storage } from "../config/storage";

const prepareMultiPartUpload = async (req: Request & { file: Express.Multer.File }, res: Response,) => {
    console.log('executed');
    if (!req.file) throw new AppError('No video file provided', 400);

    const fileName = `${Date.now()}-${req.file.originalname}`;
    console.debug('fileName ', fileName);

    // Upload the memory buffer directly to Supabase Storage ('videos')
    const { data, error } = await storage
        .from('videos')
        .upload(fileName, req.file.buffer, {
            contentType: req.file.mimetype,
            upsert: false
        });

    if (error) throw new AppError(error.message, 400);

    // Get the public URL for the uploaded video
    const { data: publicUrlData } = await storage
        .from('videos')
        .getPublicUrl(fileName);

    return res.status(200).send({
        successfully: true,
        path: publicUrlData.publicUrl
    });
}

const storageController = {
    //@ts-expect-error The request type is an extension of the Multer middleware.
    PrepareMultiPartUpload: routeAsync(prepareMultiPartUpload)
};

export { storageController };