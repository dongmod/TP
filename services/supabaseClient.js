import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://vyobrmlcrjhcgbbezyne.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ5b2JybWxjcmpoY2diYmV6eW5lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg0MzMyMTUsImV4cCI6MjA4NDAwOTIxNX0.dvemSW9HS5FVaiTjAUAcDDAcXjoF7nk0YoAM__maRTQ" // pas la publishable key
);