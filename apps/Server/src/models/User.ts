import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
    {
        google_id: { type: String, unique: true },
        name: String,
        email: String,
        _info: {
            displayName: String,
            picture: String
        },
        preferences: {
            template_id: String,
            caption_lang_code: { type: String, default: 'es' }
        }
    },
    {
        autoCreate: true
    }
);

const User = mongoose.model('User', UserSchema);


export { User };