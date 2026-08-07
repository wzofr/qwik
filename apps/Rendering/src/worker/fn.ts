import { RequestFromBodyExport } from "../types";
import { renderRemotionQueue } from "./render.worker";

// function adapted to typed
// type PropsRecibedFromRequest = {
// project: any;
// style: any;
// };
const addRenderQueue = (props: RequestFromBodyExport) => {
    renderRemotionQueue.add(props);
};

export { addRenderQueue };