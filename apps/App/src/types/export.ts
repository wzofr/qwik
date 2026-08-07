
interface ExportType {
    _id: string;
    percentage: string;
    created_by: string;
    created_at: string;
    url: string;
    error: boolean;
    metadata: {
        project_id: string;
        video_src: string;
        thumbnail_src: string;
    }
}

export { type ExportType };