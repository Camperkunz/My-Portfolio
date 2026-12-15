// Writes the smaller copies of project images that phones download:
// `cover.webp` -> `cover-640.webp` and `cover-1080.webp`, next to the original.
// Run `npm run images` after adding or replacing a project image. Names must
// match `src/lib/responsiveImage.ts`; tests/projects.test.ts checks the files.
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const WIDTHS = [640, 1080];
const FOLDERS = ["advocacy", "cican", "diana-wedding", "find-your-spot", "portfolio", "tuta", "unique"];
const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");

for (const folder of FOLDERS) {
  const dir = path.join(publicDir, folder);
  for (const name of await fs.readdir(dir)) {
    if (!name.endsWith(".webp") || /-(640|1080)\.webp$/.test(name)) continue;
    const source = await fs.readFile(path.join(dir, name));
    const { width } = await sharp(source).metadata();
    for (const target of WIDTHS.filter((w) => w < width)) {
      const file = path.join(dir, name.replace(/\.webp$/, `-${target}.webp`));
      await sharp(source).resize({ width: target }).webp({ quality: 80, effort: 6 }).toFile(file);
    }
  }
}
