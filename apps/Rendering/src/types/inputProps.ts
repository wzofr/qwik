import { Caption } from "@remotion/captions";
import { StylesCaption } from "./styleCaption";

type Project = {
    project_name: string,
    caption: Caption[],
    template_id: string,
    metadata: {
        video_src: string,
        thumbnail_src: string,
    }
}

type RequestFromBodyExport = {
    project: Project,
    style: StylesCaption,
    tracking: {
        user_id: string;
        project_id: string;
        export_id: string
    }
};

type InputProps = Pick<RequestFromBodyExport, 'project' | 'style'>;

export { InputProps, RequestFromBodyExport };