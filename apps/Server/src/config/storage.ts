import { createClient } from "@supabase/supabase-js";
import { config } from "./env";

const storage = createClient(
    config.storage.URL,
    config.storage.SECRET_KEY
).storage;

 export { storage };