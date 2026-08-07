import dotenv from 'dotenv';

dotenv.config();

const config = {
    db: {
        URI: process.env.MONGODB_URI ?? ''
    },
    auth_providers: {
        google: {
            CLIENT_ID: process.env.GOOGLE_CLIENT_ID ?? '',
            CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET ?? ''
        }
    },
    storage: {
        URL: process.env.SUPABASE_URL ?? '',
        SECRET_KEY: process.env.SUPABASE_PUBLISHABLE_KEY ?? '',
    },
    jwt_secret: process.env.JWT_SECRET,
    tts: {
        ASSEMBLY_KEY: process.env.ASSEMBLY_PRIVATE_KEY ?? ''
    }
};

export { config };