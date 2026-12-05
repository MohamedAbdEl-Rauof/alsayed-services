/**
 * blurDataURL map for local images in /public.
 * Regenerate with:  pnpm blur
 * (scripts/gen-blur.mjs overwrites the blurMap below.)
 */

// A neutral light-gray fallback so images always have a placeholder.
export const DEFAULT_BLUR =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAFCAYAAACNbyblAAAAHElEQVQI12P4//8/w38GIAXDIBKE0DHxgljNBAAO9TXL0Y4OHwAAAABJRU5ErkJggg==";

// AUTO-GENERATED below — do not edit by hand.
export const blurMap: Record<string, string> = {};

export function getBlur(src: string): string {
  return blurMap[src] ?? DEFAULT_BLUR;
}
