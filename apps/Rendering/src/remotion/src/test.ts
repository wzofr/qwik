import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import path from 'path';

(async () => {
    const compid = 'default';

    const bundleLocation = await bundle({
        entryPoint: path.resolve('./index.ts'),
        webpackOverride: (config) => config
    });

    const comp = await selectComposition({
        serveUrl: bundleLocation,
        id: compid,
    });

    await renderMedia({
        composition:comp,
        serveUrl: bundleLocation,
        codec: 'h264',
        outputLocation: `out/${compid}.mp4`
    });

    console.log('done...')
})();