import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env first.");
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function uploadDir(dirPath: string, prefix = "") {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    const key = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      await uploadDir(full, key);
    } else if (entry.name.endsWith(".webp")) {
      const buf = fs.readFileSync(full);
      const { error } = await supabase.storage
        .from("public-media")
        .upload(key, buf, { contentType: "image/webp", upsert: true });
      if (error) console.error(`Failed ${key}:`, error.message);
      else console.log(`Uploaded public-media/${key}`);
    }
  }
}

uploadDir(path.join(process.cwd(), "public", "images")).catch((e) => {
  console.error(e);
  process.exit(1);
});
