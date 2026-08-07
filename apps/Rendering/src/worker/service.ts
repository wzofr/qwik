import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import Bull from "bull";
import path from "path";
import { InputProps, RequestFromBodyExport } from "../types";
import { Models } from "../models";
import { uploadRenderToStorage } from "../utils";
import './../config/db';

const Render = async (
    {
        done,
        ...rest
    }
        :
        RequestFromBodyExport
        &
        {
            done: Bull.DoneCallback
        }
) => {
    try {
        console.log('[JOB DATA:]', rest);
        
        const inputProps: InputProps = { project: rest.project, style: rest.style };

        const compositionId = 'default';
        const id = crypto.randomUUID();

        const compositionLocation = [
            'out/',           // OUT
            id + '.mp4'      // ID
        ];

        const bundleLocation = await bundle({
            entryPoint: path.resolve('./src/remotion/src/index.ts'),
            rootDir: path.resolve('.'),
            webpackOverride: (cfg) => cfg // CONFIG
        });

        const composition = await selectComposition({
            serveUrl: bundleLocation,
            id: compositionId,
            inputProps
        });


        let lastUpdateTime = Date.now();
        const COOLDOWN_MS = 2000;

        await renderMedia({
            composition: composition,
            serveUrl: bundleLocation,
            codec: 'h264',
            outputLocation: compositionLocation.join(''),
            inputProps,
            onProgress: async ({ progress }) => {
                const now = Date.now();

                if (progress === 1) {
                    await uploadRenderToStorage(
                        rest.tracking.project_id,
                        rest.tracking.export_id,
                        compositionLocation.join('')
                    );
                    return;
                }

                if (now - lastUpdateTime >= COOLDOWN_MS) {
                    lastUpdateTime = now;

                    const porcentaje = Math.trunc(progress * 100);
                    console.log(`Progreso: ${porcentaje}%`);

                    try {
                        await Models.Export.findByIdAndUpdate(rest.tracking.export_id, {
                            $set: {
                                percentage: `${porcentaje}%`
                            }
                        });
                    } catch (error) {
                        console.error("Error al actualizar la base de datos:", error);
                    }
                }
            },
        });

        done();
    } catch (err) {
        await Models.Export.findByIdAndUpdate(rest.tracking.export_id, {
            $set: {
                error: true
            }
        });
    }
};

export { Render };