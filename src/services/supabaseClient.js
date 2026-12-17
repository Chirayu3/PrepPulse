import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/* Warn early during development if keys are missing in .env.local */
if (!supabaseUrl || !supabaseAnonKey) {
    console.log("Missing Supabase environment variables in .env.local");
}

/* Singleton: one shared Supabase client instance for the entire app */
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;