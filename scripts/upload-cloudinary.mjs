import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, '..');
const VIDEOS_JSON_PATH = path.join(SITE_ROOT, 'src', 'data', 'videos.json');

dotenv.config({ path: path.join(SITE_ROOT, '.env') });

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  console.error(
    'Missing Cloudinary credentials in .env (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET).'
  );
  process.exit(1);
}

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
  secure: true,
});

function withAutoTransforms(url) {
  return url.replace('/upload/', '/upload/q_auto,f_auto/');
}

async function uploadAsset(localRelPath, folder, publicId, resourceType) {
  const absPath = path.join(SITE_ROOT, 'public', localRelPath.replace(/^\//, ''));
  const result = await cloudinary.uploader.upload(absPath, {
    resource_type: resourceType,
    folder,
    public_id: publicId,
    overwrite: true,
    unique_filename: false,
  });
  return withAutoTransforms(result.secure_url);
}

async function processPool(items, concurrency, fn) {
  const out = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (idx < items.length) {
      const i = idx++;
      out[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
  return out;
}

async function main() {
  const dataset = JSON.parse(await fs.readFile(VIDEOS_JSON_PATH, 'utf8'));

  console.log('Uploading hero background video & poster to Cloudinary (portfolio/hero)...');
  const [heroSrcUrl, heroPosterUrl] = await Promise.all([
    uploadAsset('/videos/hero-bg.mp4', 'portfolio/hero', 'hero-bg', 'video'),
    uploadAsset('/posters/hero-bg.webp', 'portfolio/hero', 'hero-bg-poster', 'image'),
  ]);
  dataset.heroBg = {
    src: heroSrcUrl,
    poster: heroPosterUrl,
  };

  console.log(`Uploading ${dataset.videos.length} videos, posters & previews to Cloudinary...`);
  dataset.videos = await processPool(dataset.videos, 2, async (video, idx) => {
    const folder = `portfolio/${video.section}`;
    const [srcUrl, posterUrl, previewUrl] = await Promise.all([
      uploadAsset(video.src, folder, video.id, 'video'),
      uploadAsset(video.poster, `${folder}/posters`, `${video.id}-poster`, 'image'),
      uploadAsset(video.preview, `${folder}/previews`, `${video.id}-preview`, 'video'),
    ]);
    console.log(`[${idx + 1}/${dataset.videos.length}] Uploaded ${video.id}`);
    return {
      ...video,
      src: srcUrl,
      poster: posterUrl,
      preview: previewUrl,
    };
  });

  await fs.writeFile(VIDEOS_JSON_PATH, JSON.stringify(dataset, null, 2), 'utf8');
  console.log(`Updated ${VIDEOS_JSON_PATH} with Cloudinary q_auto,f_auto URLs.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
