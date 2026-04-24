import { supabase } from "@/lib/supabase/client";

export async function registerEvent(type: string, metadata = {}) {
  await supabase.from("events").insert([
    {
      type,
      source: "site",
      metadata,
    },
  ]);
}
