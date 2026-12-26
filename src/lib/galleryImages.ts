import fs from "fs";
import path from "path";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
const EXCLUDED_FILES = new Set(["zap-official-logo-light.png"]);

export function getGalleryImages(): string[] {
  const imagesDir = path.join(process.cwd(), "public", "images");
  try {
    const entries = fs.readdirSync(imagesDir, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const lower = entry.name.toLowerCase();
        if (EXCLUDED_FILES.has(lower)) return false;
        const ext = path.extname(lower);
        return IMAGE_EXTENSIONS.has(ext);
      })
      .map((entry) => entry.name)
      .sort()
      .map((name) => `/images/${name}`);
  } catch {
    return [];
  }
}
