import type { Caption } from "@remotion/captions";

interface ProjectType {
    _id: string;
    project_name: string,
    caption: Caption[],
    template_id: string,
    created_by: string,
    created_at: string,
    metadata: {
        video_src: string,
        thumbnail_src: string,
    }
};

export { type ProjectType };