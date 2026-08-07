import fs from 'node:fs/promises';
import { existsSync, mkdirSync } from 'node:fs';
import ffmpegPath from '@ffmpeg-installer/ffmpeg';
import ffmpeg from 'fluent-ffmpeg';
import { storage } from '../config/storage';

ffmpeg.setFfmpegPath(ffmpegPath.path);

const getThumbnail = async (inputPath: string): Promise<string> => {
    const outPut = './temp';
    const filename = `${crypto.randomUUID()}.jpg`;
    const relativePath = `${outPut}/${filename}`;

    try {
        if (!existsSync(outPut)) {
            mkdirSync(outPut, { recursive: true });
        }

        await new Promise<void>((resolve, reject) => {
            ffmpeg(inputPath)
                .screenshots({
                    timestamps: [1],
                    filename,
                    folder: outPut
                })
                .on('end', () => resolve())
                .on('error', (err) => reject(err));
        });

        const fileBuffer = await fs.readFile(relativePath);

        const { data, error } = await storage
            .from('thumbnail')
            .upload(filename, fileBuffer, {
                upsert: false,
                contentType: 'image/jpeg'
            });

        if (error) throw new Error(error.message);

        const { data: publicUrlData } = await storage
            .from('thumbnail')
            .getPublicUrl(data.path);

        await fs.unlink(relativePath);

        return publicUrlData.publicUrl;

    } catch (err) {
        try {
            if (existsSync(relativePath)) {
                await fs.unlink(relativePath);
            }
        } catch {
        }
        throw err;
    }
};


export { getThumbnail };