// db.js
import dotenv from "dotenv";
dotenv.config();

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Missing Supabase environment variables.");
  process.exit(1);
}

export const supabase = createClient(supabaseUrl, supabaseKey);

// --- DB CONNECTION TEST ----
export const testDBConnection = async () => {
  try {
    const { data, error } = await supabase.from("expenses").select("*").limit(1);

    if (error) {
      console.error("❌ Database connection failed:", error.message);
      return false;
    }

    console.log("✅ Supabase database connected successfully!");
    return true;
  } catch (err) {
    console.error("❌ Error connecting to database:", err.message);
    return false;
  }
};
