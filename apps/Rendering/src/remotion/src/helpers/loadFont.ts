import type { StylesCaption } from "../../../types/index";
import { loadFont as loadLocalFont } from "@remotion/fonts";
import { continueRender, delayRender } from "remotion";

let lastFontLoaded = '';
let loaded = false;
let loadingPromise: Promise<void> | null = null;

const loadFont = (font: StylesCaption['font']): Promise<void> => {
    if (loaded && lastFontLoaded === font.family) return Promise.resolve();
    if (loadingPromise) return loadingPromise;

    const handle = delayRender();

    loadingPromise = loadLocalFont({
        family: font.family,
        url: font.file, // font.files[0].bold;
    })
        .then(() => { loaded = true; lastFontLoaded = font.family; console.debug('Font loaded') })
        .finally(() => { loadingPromise = null; continueRender(handle); });

    return loadingPromise;
};

export { loadFont };