
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const inputDir = path.resolve(process.cwd(), "public");

const supportedExtensions = [
  ".jpg",
  ".jpeg",
  ".jpe",
  ".jfif",
  ".png",
  ".gif",
  ".tif",
  ".tiff",
  ".bmp",
  ".avif",
  ".svg",
  ".heic",
  ".heif",
];

async function getImages(directory) {
  const entries = await fs.promises.readdir(directory, {
    withFileTypes: true,
  });

  let files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await getImages(fullPath)));
      continue;
    }

    if (!entry.isFile()) continue;

    const extension = path.extname(entry.name).toLowerCase();

    if (supportedExtensions.includes(extension)) {
      files.push(fullPath);
    }
  }

  return files;
}

// بررسی معتبر بودن فایل WebP
async function isValidWebp(filePath) {
  try {
    const metadata = await sharp(filePath).metadata();

    return metadata.format === "webp";
  } catch {
    return false;
  }
}

async function convertToWebp() {
  if (!fs.existsSync(inputDir)) {
    throw new Error("پوشه public پیدا نشد!");
  }

  const images = await getImages(inputDir);

  let converted = 0;
  let deleted = 0;
  let skipped = 0;
  let failed = 0;

  console.log(`Found ${images.length} images.\n`);

  for (const imagePath of images) {
    const extension = path.extname(imagePath).toLowerCase();
    const filename = path.basename(imagePath, path.extname(imagePath));

    const outputPath = path.join(
      path.dirname(imagePath),
      `${filename}.webp`
    );

    try {
      // اگر WebP وجود ندارد، ابتدا تبدیل انجام می‌شود.
      if (!fs.existsSync(outputPath)) {
        const sharpOptions =
          extension === ".gif"
            ? { animated: true }
            : extension === ".svg"
              ? { density: 144 }
              : {};

        await sharp(imagePath, sharpOptions)
          .rotate()
          .webp({
            quality: 85,
            effort: 6,
          })
          .toFile(outputPath);

        converted++;

        console.log(
          `CONVERTED: ${path.relative(inputDir, outputPath)}`
        );
      } else {
        console.log(
          `EXISTS: ${path.relative(inputDir, outputPath)}`
        );

        skipped++;
      }

      // فقط در صورت معتبر بودن WebP، فایل اصلی حذف می‌شود.
      if (await isValidWebp(outputPath)) {
        await fs.promises.unlink(imagePath);

        deleted++;

        console.log(
          `DELETED: ${path.relative(inputDir, imagePath)}`
        );
      } else {
        failed++;

        console.error(
          `INVALID WEBP: ${path.relative(inputDir, outputPath)}`
        );
      }
    } catch (error) {
      failed++;

      console.error(
        `FAILED: ${path.relative(inputDir, imagePath)}`,
        error.message
      );
    }
  }

  console.log("\n========== RESULT ==========");
  console.log(`Total images: ${images.length}`);
  console.log(`Converted: ${converted}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Deleted originals: ${deleted}`);
  console.log(`Failed: ${failed}`);
  console.log("============================");
}

convertToWebp().catch((error) => {
  console.error("Conversion error:", error.message);
  process.exitCode = 1;
});
