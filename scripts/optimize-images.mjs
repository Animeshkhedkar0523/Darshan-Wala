import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR =
  "C:\\Users\\khedk\\.gemini\\antigravity\\brain\\2195bb57-0594-4ff0-a559-8855452e4c90";
const PUBLIC_IMAGES = path.join(process.cwd(), "public", "images");

const SOURCES = {
  kedarnath: "kedarnath_hero_1797507027284.jpg",
  badrinath: "badrinath_temple_golden_hour_1797507047021.jpg",
  varanasi: "varanasi_aarti_final_1797507040757.jpg",
  varanasiAlt: "varanasi_aarti_1797507019225.jpg",
  ashtavinayak: "ashtavinayak_temple_1797507019157.jpg",
  southGopuram: "south_gopuram_1797507018362.jpg",
  seniorCouple: "senior_couple_1797507025130.jpg",
  kailash: "kailash_mansarovar_1797507016658.jpg",
  rameswaram: "rameswaram_temple_corridor_1797507055071.jpg",
  somnath: "somnath_temple_golden_hour_1797507049140.jpg",
  thali: "satvik_maharashtrian_thali_1797507049050.jpg",
  warkari: "warkari_pilgrims_palkhi_sunrise_1797507058174.jpg",
  tourManager: "pilgrimage_tour_manager_editorial_1797507066439.jpg",
};

const TARGETS = [
  // Hero 2400px slides
  { src: "kedarnath", out: "hero/slide-1-kedarnath.webp", width: 2400, quality: 82 },
  { src: "varanasi", out: "hero/slide-2-varanasi.webp", width: 2400, quality: 82 },
  { src: "ashtavinayak", out: "hero/slide-3-ashtavinayak.webp", width: 2400, quality: 82 },
  { src: "southGopuram", out: "hero/slide-4-tirupati.webp", width: 2400, quality: 82 },
  { src: "seniorCouple", out: "hero/slide-5-seniors.webp", width: 2400, quality: 82 },
  { src: "kailash", out: "hero/slide-6-kailash.webp", width: 2400, quality: 82 },
  { src: "badrinath", out: "hero/inner-badrinath.webp", width: 2400, quality: 80 },
  { src: "rameswaram", out: "hero/inner-rameswaram.webp", width: 2400, quality: 80 },
  { src: "somnath", out: "hero/inner-somnath.webp", width: 2400, quality: 80 },
  { src: "warkari", out: "hero/inner-pandharpur.webp", width: 2400, quality: 80 },
  { src: "tourManager", out: "hero/inner-care.webp", width: 2400, quality: 80 },

  // Cards 1200px
  { src: "kedarnath", out: "yatras/kedarnath.webp", width: 1200, quality: 80 },
  { src: "badrinath", out: "yatras/badrinath.webp", width: 1200, quality: 80 },
  { src: "varanasi", out: "yatras/varanasi.webp", width: 1200, quality: 80 },
  { src: "varanasiAlt", out: "yatras/ganga-aarti.webp", width: 1200, quality: 80 },
  { src: "ashtavinayak", out: "yatras/ashtavinayak.webp", width: 1200, quality: 80 },
  { src: "southGopuram", out: "yatras/south-gopuram.webp", width: 1200, quality: 80 },
  { src: "seniorCouple", out: "yatras/senior-couple.webp", width: 1200, quality: 80 },
  { src: "kailash", out: "yatras/kailash.webp", width: 1200, quality: 80 },
  { src: "rameswaram", out: "yatras/rameswaram.webp", width: 1200, quality: 80 },
  { src: "somnath", out: "yatras/somnath.webp", width: 1200, quality: 80 },
  { src: "thali", out: "yatras/satvik-thali.webp", width: 1200, quality: 80 },
  { src: "warkari", out: "yatras/pandharpur-wari.webp", width: 1200, quality: 80 },
  { src: "tourManager", out: "yatras/tour-manager.webp", width: 1200, quality: 80 },

  // Thumbnails 600px
  { src: "kedarnath", out: "thumbs/kedarnath.webp", width: 600, quality: 78 },
  { src: "badrinath", out: "thumbs/badrinath.webp", width: 600, quality: 78 },
  { src: "varanasi", out: "thumbs/varanasi.webp", width: 600, quality: 78 },
  { src: "ashtavinayak", out: "thumbs/ashtavinayak.webp", width: 600, quality: 78 },
  { src: "southGopuram", out: "thumbs/south-gopuram.webp", width: 600, quality: 78 },
  { src: "seniorCouple", out: "thumbs/senior-couple.webp", width: 600, quality: 78 },
  { src: "kailash", out: "thumbs/kailash.webp", width: 600, quality: 78 },
  { src: "rameswaram", out: "thumbs/rameswaram.webp", width: 600, quality: 78 },
  { src: "somnath", out: "thumbs/somnath.webp", width: 600, quality: 78 },
  { src: "thali", out: "thumbs/satvik-thali.webp", width: 600, quality: 78 },
  { src: "warkari", out: "thumbs/pandharpur-wari.webp", width: 600, quality: 78 },
  { src: "tourManager", out: "thumbs/tour-manager.webp", width: 600, quality: 78 },
];

async function run() {
  for (const item of TARGETS) {
    const srcPath = path.join(ARTIFACT_DIR, SOURCES[item.src]);
    const outPath = path.join(PUBLIC_IMAGES, item.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    let quality = item.quality;
    let buf = await sharp(srcPath)
      .resize({ width: item.width, withoutEnlargement: false })
      .webp({ quality })
      .toBuffer();

    // Ensure under 350KB
    while (buf.length > 345 * 1024 && quality > 45) {
      quality -= 6;
      buf = await sharp(srcPath)
        .resize({ width: item.width, withoutEnlargement: false })
        .webp({ quality })
        .toBuffer();
    }

    fs.writeFileSync(outPath, buf);
    console.log(`${item.out}: ${(buf.length / 1024).toFixed(1)} KB (q=${quality})`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
