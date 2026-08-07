import mongoose from "mongoose";

const TemplateSchema = new mongoose.Schema(
    {
        template_name: { type: String, required: true },
        created_by: String,
        case: String,
        font_size: { type: String, required: true },

        fill: {
            type: {
                color: String
            },
            required: true
        },

        font: {
            type: {
                family: String,
                file: String
            },
            required: true
        },

        highlight: {
            type: {
                color: String,
                enabled: Boolean
            },
            required: true
        },

        background: {
            type: {
                color: String,
                enabled: Boolean
            },
            required: true
        },

        shadow: {
            type: {
                color: String,
                blur: Number,
                enabled: Boolean
            },
            required: true
        },

        stroke: {
            type: {
                color: String,
                width: Number,
                enabled: Boolean
            },
            required: true
        }
    },
    {
        autoCreate: true,
    }
);

const Template = mongoose.model('Template', TemplateSchema);

export { Template };
