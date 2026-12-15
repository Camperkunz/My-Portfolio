import { imageDimensions } from "@/data/imageDimensions";

/** Widths written by `scripts/image-variants.mjs` (`npm run images`). */
export const VARIANT_WIDTHS = [640, 1080];

/** The smaller copies of a project image, with their widths. */
export const imageVariants = (src: string) => {
  const width = imageDimensions[src]?.w ?? 0;
  return VARIANT_WIDTHS.filter((w) => w < width).map((w) => ({
    src: src.replace(/\.webp$/, `-${w}.webp`),
    width: w,
  }));
};

/**
 * `srcset` for a project image: the browser takes the smallest file that is
 * sharp at the width given in `sizes`. Spread next to `src`.
 */
export function responsive(src: string, sizes: string) {
  const variants = imageVariants(src);
  if (variants.length === 0) return {};
  const all = [...variants, { src, width: imageDimensions[src].w }];
  return { srcSet: all.map((item) => `${item.src} ${item.width}w`).join(", "), sizes };
}
