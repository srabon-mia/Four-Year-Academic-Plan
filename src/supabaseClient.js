import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://vlewfzgwvgtuwkxcaosh.supabase.co";
const supabaseAnonKey = "sb_publishable_iG32n9AtL_PXguBBkXLhgg_4Wd69JkF";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
