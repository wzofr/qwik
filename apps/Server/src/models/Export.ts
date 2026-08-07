import mongoose from "mongoose";

const exportSchema = new mongoose.Schema(
    {
        percentage: String,
        created_by: String,
        created_at: Date,
        url: String,
        error: Boolean,
        metadata: {
            project_id: String,
            video_src: String,
            thumbnail_src: String,
        }
    },
    {
        autoCreate: true
    }
);

const Export = mongoose.model('Export', exportSchema);

export { Export };