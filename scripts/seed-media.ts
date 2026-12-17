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

const publicBase = `${url.replace(/\/$/, "")}/storage/v1/object/public/public-media`;

function toStorageUrl(localPath: string | null | undefined) {
  if (!localPath) return localPath;
  if (localPath.startsWith("http")) return localPath;
  const cleaned = localPath.replace(/^\/?images\//, "");
  return `${publicBase}/${cleaned}`;
}

async function uploadDir(dirPath: string, prefix = "") {
  let count = 0;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    const key = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      count += await uploadDir(full, key);
    } else if (entry.name.endsWith(".webp")) {
      const buf = fs.readFileSync(full);
      const { error } = await supabase.storage
        .from("public-media")
        .upload(key, buf, { contentType: "image/webp", upsert: true });
      if (error) console.error(`Failed ${key}:`, error.message);
      else {
        count++;
        console.log(`Uploaded public-media/${key}`);
      }
    }
  }
  return count;
}

async function updateTableUrls(table: string, col: string) {
  const { data: rows } = await supabase.from(table).select(`id, ${col}`);
  if (!rows) return 0;
  let updated = 0;
  for (const r of rows as unknown as { id: string; [k: string]: string }[]) {
    const curr = r[col];
    if (curr && curr.startsWith("/images/")) {
      const nextUrl = toStorageUrl(curr);
      await supabase.from(table).update({ [col]: nextUrl }).eq("id", r.id);
      updated++;
    }
  }
  return updated;
}

async function run() {
  const uploaded = await uploadDir(path.join(process.cwd(), "public", "images"));
  console.log(`Total uploaded: ${uploaded} WebP files.`);

  const updates = await Promise.all([
    updateTableUrls("packages", "cover_image"),
    updateTableUrls("hero_slides", "image_url"),
    updateTableUrls("circuits", "cover_image"),
    updateTableUrls("temples", "image"),
    updateTableUrls("itinerary_days", "image"),
    updateTableUrls("package_images", "url"),
    updateTableUrls("reviews", "photo_url"),
    updateTableUrls("gallery_items", "image_url"),
    updateTableUrls("blog_posts", "cover_image"),
  ]);
  console.log("DB image URLs updated across tables:", updates);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
