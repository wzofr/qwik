import dotenv from 'dotenv';

dotenv.config();

const config = {
    db: {
        URI: process.env.MONGODB_URI ?? ''
    },
    storage: {
        URL: process.env.SUPABASE_URL ?? '',
        SECRET_KEY: process.env.SUPABASE_PUBLISHABLE_KEY ?? '',
    },
    bearer_token: process.env.BEARER_TOKEN,
    redisOptions: {
        redis: {
            host: 'localhost',
            port: 6379
        },
        limits: {
            max: 1,
            duration: 5000
        }
    }
};

export { config };