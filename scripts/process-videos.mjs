import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const execFileAsync = promisify(execFile);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(__dirname, 'video-manifest.json');
const OUTPUT_JSON_PATH = path.join(SITE_ROOT, 'src', 'data', 'videos.json');
const GRAPHICS_JSON_PATH = path.join(SITE_ROOT, 'src', 'data', 'graphics.json');

const FORCE = process.argv.includes('--force');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function runBin(bin, args) {
  return execFileAsync(bin, args, { maxBuffer: 25 * 1024 * 1024, windowsHide: true });
}

function getRotation(vStream) {
  if (vStream?.tags?.rotate) return parseInt(vStream.tags.rotate, 10) || 0;
  if (Array.isArray(vStream?.side_data_list)) {
    for (const sd of vStream.side_data_list) {
      if (typeof sd.rotation === 'number') return sd.rotation;
    }
  }
  return 0;
}

async function probeSource(filePath) {
  const { stdout } = await runBin('ffprobe', [
    '-v', 'quiet',
    '-print_format', 'json',
    '-show_format',
    '-show_streams',
    filePath,
  ]);
  const data = JSON.parse(stdout);
  const vStream = (data.streams || []).find((s) => s.codec_type === 'video');
  const aStream = (data.streams || []).find((s) => s.codec_type === 'audio');
  const duration = +(parseFloat(data.format?.duration || vStream?.duration || 0)).toFixed(2);
  let width = Number(vStream?.width || 1080);
  let height = Number(vStream?.height || 1920);
  const rotation = Math.abs(getRotation(vStream));
  if (rotation === 90 || rotation === 270) {
    [width, height] = [height, width];
  }
  const orientation = height > width ? 'vertical' : width > height ? 'horizontal' : 'square';
  return { duration, width, height, orientation, hasAudio: Boolean(aStream) };
}

function getTargetDimensions(width, height, maxShortOrLong = 1080) {
  const isVertical = height > width;
  const maxW = isVertical ? maxShortOrLong : 1920;
  const maxH = isVertical ? 1920 : maxShortOrLong;
  const scale = Math.min(1, maxW / width, maxH / height);
  const outW = Math.max(2, Math.floor((width * scale) / 2) * 2);
  const outH = Math.max(2, Math.floor((height * scale) / 2) * 2);
  return { outW, outH };
}

async function transcodeFullVideo(inputPath, outputPath, width, height, hasAudio) {
  if (!FORCE && (await exists(outputPath))) return;
  const { outW, outH } = getTargetDimensions(width, height, 1080);

  const args = [
    '-y',
    '-hide_banner',
    '-loglevel', 'error',
    '-i', inputPath,
    '-vf', `scale=${outW}:${outH}:flags=lanczos`,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-profile:v', 'high',
    '-level', '4.1',
    '-pix_fmt', 'yuv420p',
    '-b:v', '2600k',
    '-maxrate', '3600k',
    '-bufsize', '5200k',
    '-movflags', '+faststart',
  ];

  if (hasAudio) {
    args.push('-c:a', 'aac', '-b:a', '128k', '-ac', '2');
  } else {
    args.push('-an');
  }

  args.push(outputPath);
  await runBin('ffmpeg', args);
}

async function extractPoster(inputPath, outputPath, posterTime, width, height) {
  if (!FORCE && (await exists(outputPath))) return;
  const { outW, outH } = getTargetDimensions(width, height, 720);
  await runBin('ffmpeg', [
    '-y',
    '-hide_banner',
    '-loglevel', 'error',
    '-ss', String(posterTime),
    '-i', inputPath,
    '-frames:v', '1',
    '-vf', `scale=${outW}:${outH}:flags=lanczos`,
    '-c:v', 'libwebp',
    '-quality', '84',
    '-compression_level', '6',
    outputPath,
  ]);
}

async function extractHoverPreview(inputPath, outputPath, startSec, previewDur, duration, width, height) {
  if (!FORCE && (await exists(outputPath))) return;
  const safeDur = Math.min(previewDur, Math.max(3, duration - 0.5));
  const safeStart = Math.max(0, Math.min(startSec, Math.max(0, duration - safeDur - 0.2)));
  const { outW, outH } = getTargetDimensions(width, height, 540);

  await runBin('ffmpeg', [
    '-y',
    '-hide_banner',
    '-loglevel', 'error',
    '-ss', String(safeStart),
    '-t', String(safeDur),
    '-i', inputPath,
    '-an',
    '-vf', `scale=${outW}:${outH}:flags=lanczos`,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-profile:v', 'main',
    '-pix_fmt', 'yuv420p',
    '-b:v', '950k',
    '-maxrate', '1400k',
    '-bufsize', '2000k',
    '-movflags', '+faststart',
    outputPath,
  ]);
}

async function processProfilePhoto(manifest) {
  if (!manifest.profilePhotoSource) return;
  const srcPath = path.join(manifest.sourceRoot, manifest.profilePhotoSource);
  if (!(await exists(srcPath))) return;

  const outDir = path.join(SITE_ROOT, 'public', 'images');
  await fs.mkdir(outDir, { recursive: true });
  const outPath = path.join(outDir, 'profile.webp');

  if (FORCE || !(await exists(outPath))) {
    await runBin('ffmpeg', [
      '-y',
      '-hide_banner',
      '-loglevel', 'error',
      '-i', srcPath,
      '-vf', 'scale=800:800:force_original_aspect_ratio=increase:flags=lanczos,crop=800:800',
      '-c:v', 'libwebp',
      '-quality', '88',
      '-compression_level', '6',
      outPath,
    ]);
    console.log('Generated /public/images/profile.webp');
  }
}

async function processGraphicDesign(manifest) {
  if (!manifest.graphicDesignFolder) return;
  const srcDir = path.join(manifest.sourceRoot, manifest.graphicDesignFolder);
  if (!(await exists(srcDir))) return;

  const outDir = path.join(SITE_ROOT, 'public', 'graphics');
  await fs.mkdir(outDir, { recursive: true });

  const entries = (await fs.readdir(srcDir, { withFileTypes: true }))
    .filter((e) => e.isFile() && /\.(png|jpe?g|webp)$/i.test(e.name))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const items = [];
  for (let i = 0; i < entries.length; i++) {
    const fileName = entries[i];
    const srcPath = path.join(srcDir, fileName);
    const id = `graphic-${String(i + 1).padStart(2, '0')}`;
    const outPath = path.join(outDir, `${id}.webp`);
    const probe = await probeSource(srcPath);

    const maxDim = 1600;
    const scale = Math.min(1, maxDim / Math.max(probe.width, probe.height));
    const outW = Math.max(2, Math.round(probe.width * scale));
    const outH = Math.max(2, Math.round(probe.height * scale));

    if (FORCE || !(await exists(outPath))) {
      await runBin('ffmpeg', [
        '-y',
        '-hide_banner',
        '-loglevel', 'error',
        '-i', srcPath,
        '-vf', `scale=${outW}:${outH}:flags=lanczos`,
        '-c:v', 'libwebp',
        '-quality', '88',
        '-compression_level', '6',
        outPath,
      ]);
      console.log(`Generated /public/graphics/${id}.webp (${outW}x${outH})`);
    }

    items.push({
      id,
      src: `/graphics/${id}.webp`,
      width: outW,
      height: outH,
      alt: `Graphic design poster ${i + 1}`,
    });
  }

  await fs.writeFile(GRAPHICS_JSON_PATH, JSON.stringify(items, null, 2), 'utf8');
  console.log(`Generated ${GRAPHICS_JSON_PATH}`);
}

async function processPool(items, concurrency, workerFn) {
  const results = new Array(items.length);
  let cursor = 0;
  async function runner() {
    while (cursor < items.length) {
      const i = cursor++;
      results[i] = await workerFn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, workerFn ? runner : () => {}));
  return results;
}

async function main() {
  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  const sectionMap = Object.fromEntries(manifest.sections.map((s) => [s.id, s]));

  for (const sec of manifest.sections) {
    await fs.mkdir(path.join(SITE_ROOT, 'public', 'videos', sec.id), { recursive: true });
    await fs.mkdir(path.join(SITE_ROOT, 'public', 'posters', sec.id), { recursive: true });
    await fs.mkdir(path.join(SITE_ROOT, 'public', 'previews', sec.id), { recursive: true });
  }
  await fs.mkdir(path.dirname(OUTPUT_JSON_PATH), { recursive: true });

  await Promise.all([processProfilePhoto(manifest), processGraphicDesign(manifest)]);

  console.log(`Processing ${manifest.videos.length} selected videos (origin sources remain untouched)...`);

  const processed = await processPool(manifest.videos, 3, async (entry, idx) => {
    const sec = sectionMap[entry.section];
    if (!sec) throw new Error(`Unknown section: ${entry.section}`);
    const folderName = entry.sourceFolder || sec.folder;
    const inputPath = path.join(manifest.sourceRoot, folderName, entry.sourceFile);
    const probe = await probeSource(inputPath);

    const videoRel = `/videos/${sec.id}/${entry.id}.mp4`;
    const posterRel = `/posters/${sec.id}/${entry.id}.webp`;
    const previewRel = `/previews/${sec.id}/${entry.id}-preview.mp4`;

    const videoOut = path.join(SITE_ROOT, 'public', 'videos', sec.id, `${entry.id}.mp4`);
    const posterOut = path.join(SITE_ROOT, 'public', 'posters', sec.id, `${entry.id}.webp`);
    const previewOut = path.join(SITE_ROOT, 'public', 'previews', sec.id, `${entry.id}-preview.mp4`);

    await Promise.all([
      transcodeFullVideo(inputPath, videoOut, probe.width, probe.height, probe.hasAudio),
      extractPoster(inputPath, posterOut, entry.posterTime ?? 1.5, probe.width, probe.height),
      extractHoverPreview(
        inputPath,
        previewOut,
        entry.previewStart ?? 2.0,
        entry.previewDuration ?? 5,
        probe.duration,
        probe.width,
        probe.height
      ),
    ]);

    const { outW, outH } = getTargetDimensions(probe.width, probe.height, 1080);
    const stat = await fs.stat(videoOut);
    console.log(`[${idx + 1}/${manifest.videos.length}] ${entry.id}.mp4 (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);

    return {
      id: entry.id,
      title: entry.title,
      section: entry.section,
      sectionTitle: sec.title,
      description: entry.description,
      tools: entry.tools,
      orientation: probe.orientation,
      width: outW,
      height: outH,
      duration: probe.duration,
      score: entry.score,
      featured: Boolean(entry.featured),
      isHero: Boolean(entry.isHero),
      src: videoRel,
      poster: posterRel,
      preview: previewRel,
    };
  });

  const payload = {
    sections: manifest.sections,
    videos: processed,
  };
  await fs.writeFile(OUTPUT_JSON_PATH, JSON.stringify(payload, null, 2), 'utf8');
  console.log(`Generated ${OUTPUT_JSON_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
