import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
    console.error(
        "❌  Missing SUPABASE_URL or SUPABASE_SERVICE_KEY in .env – auth routes will not work."
    );
}

// We use the Service Role key on the backend so we can bypass Row Level Security
// for user management. NEVER expose this key to the frontend.
const supabase = createClient(supabaseUrl, supabaseServiceKey);

export default supabase;
