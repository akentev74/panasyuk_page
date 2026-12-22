import sharp from "sharp";
import path from "node:path";
import {
  readdir,
  mkdir,
  stat,
  writeFile,
} from "node:fs/promises";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(
  new URL("../../", import.meta.url)
);

const SOURCE = path.join(
  ROOT,
  "public/assets/img"
);

const OUTPUT = path.join(
  ROOT,
  "public/assets/responsive"
);

const MANIFEST = path.join(
  ROOT,
  "src/data/responsive-images.json"
);

const WIDTHS = [480, 768, 1200, 1920, 2560];

const MIN_SIZE = 200 * 1024;

const FORMATS = [".webp", ".png", ".jpg", ".jpeg"];

const manifest = {};
const results = [];

async function getFiles(directory) {
  const entries = await readdir(directory, {
    withFileTypes: true,
  });

  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...await getFiles(fullPath));
    } else if (
      FORMATS.includes(
        path.extname(entry.name).toLowerCase()
      )
    ) {
      files.push(fullPath);
    }
  }

  return files;
}

const files = (await getFiles(SOURCE)).sort();

for (const file of files) {
  const relativePath = path
    .relative(SOURCE, file)
    .split(path.sep)
    .join("/");

  const originalSrc = `/assets/img/${relativePath}`;

  const metadata = await sharp(file).metadata();
  const originalSize = (await stat(file)).size;

  if (!metadata.width || !metadata.height) {
    continue;
  }

  const rotated = metadata.orientation >= 5 &&
                  metadata.orientation <= 8;

  const originalWidth = rotated
    ? metadata.height
    : metadata.width;

  const originalHeight = rotated
    ? metadata.width
    : metadata.height;

  const variants = [];

  if (originalSize > MIN_SIZE) {
    for (const width of WIDTHS) {
      // Не увеличиваем разрешение оригинала.
      if (width >= originalWidth) continue;

      const buffer = await sharp(file)
        .rotate()
        .resize({
          width,
          withoutEnlargement: true,
        })
        .webp({
          quality: 88,
          effort: 5,
        })
        .toBuffer();

      // Не создаём версию, если экономия меньше 10%.
      if (buffer.length >= originalSize * 0.9) {
        continue;
      }

      const variantPath = `${relativePath}.${width}w.webp`;

      const outputFile = path.join(
        OUTPUT,
        variantPath
      );

      await mkdir(path.dirname(outputFile), {
        recursive: true,
      });

      await writeFile(outputFile, buffer);

      variants.push({
        src: `/assets/responsive/${variantPath}`,
        width,
      });
    }
  }

  manifest[originalSrc] = {
    width: originalWidth,
    height: originalHeight,
    variants,
  };

  if (variants.length) {
    results.push({
      file: relativePath,
      originalKB: Math.round(originalSize / 1024),
      variants: variants.length,
    });
  }
}

await writeFile(
  MANIFEST,
  JSON.stringify(manifest, null, 2),
  "utf8"
);

console.table(results);

console.log(`Processed images: ${files.length}`);
console.log(`Manifest: ${MANIFEST}`);