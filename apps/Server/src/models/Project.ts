import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        project_name: String,
        caption: Array,
        template_id: String,
        created_by: String,
        created_at: Date,
        metadata: {
            video_src: String,
            thumbnail_src: String,
        }
    },
    {
        autoCreate: true
    }
);

const Project = mongoose.model('Project', projectSchema);

export { Project };