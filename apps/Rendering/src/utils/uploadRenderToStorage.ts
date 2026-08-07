import { existsSync } from "fs";
import fs from 'node:fs/promises';
import { storage } from "../config/storage";
import { Models } from "../models";

const uploadRenderToStorage = async (project_id: string, export_id: string, renderPath: string) => {

    if (!existsSync(renderPath)) {
        await Models.Export.findByIdAndUpdate(export_id, {
            $set: {
                error: true
            }
        });
        throw new Error(`Path ${renderPath} .mp4 not found.`);
    };

    const fileBuffer = await fs.readFile(renderPath);

    const { data, error } = await storage
        .from('exports')
        .upload(`${export_id}.mp4`, fileBuffer, {
            upsert: true,
            contentType:
                'video/mp4'
        }
        );

    if (error) {
        await Models.Export.findByIdAndUpdate(export_id, {
            $set: {
                error: true
            }
        })
        throw new Error(error.message);
    };

    const { data: dataUrl } = await storage
        .from('exports')
        .getPublicUrl(data.path);

    await Models.Export.findByIdAndUpdate(export_id, {
        $set: {
            percentage: '100%',
            error: false,
            url: dataUrl.publicUrl
        }
    })

    await fs.unlink(renderPath);

    return data.fullPath;
};

export { uploadRenderToStorage };