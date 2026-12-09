// Generates app/opengraph-image.png (the 1200x630 link-preview card).
// Run: pnpm og
//
// Why a script instead of next/og: the next/og renderer has no right-to-left
// layout and mis-measures Arabic words, so the card came out with reversed
// word order and uneven spacing. sharp renders text through Pango, which
// shapes and orders Arabic correctly. The PNG is committed, so the build and
// the host need nothing extra.
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 630;
const PAD = 80;

// Keep in sync with content/site.ts (name, cities, tagline).
const copy = {
  cities: "مكة المكرمة • جدة",
  name: "مؤسسة السيد للخدمات الفنية",
  tagline: "كل خدمات بيتك… بيد أمينة واحدة",
  badge: "معاينة مجانية • أسعار واضحة",
};

const fonts = {
  bold: { file: join(root, "assets/fonts/Tajawal-Bold.ttf"), name: "Tajawal Bold" },
  regular: { file: join(root, "assets/fonts/Tajawal-Regular.ttf"), name: "Tajawal" },
};

/** Render one line of text to a transparent PNG; returns { input, width, height }. */
async function line(text, { font, px, color }) {
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${color}">${text}</span>`,
      font: `${font.name} ${px}`,
      fontfile: font.file,
      rgba: true,
      dpi: 72, // 1pt = 1px, so the font size above is in pixels
    },
  })
    .png()
    .toBuffer({ resolveWithObject: true });
  return { input: data, width: info.width, height: info.height };
}

const cities = await line(copy.cities, { font: fonts.bold, px: 30, color: "#1e4fb0" });
const name = await line(copy.name, { font: fonts.bold, px: 76, color: "#0e1a2b" });
const tagline = await line(copy.tagline, { font: fonts.regular, px: 42, color: "#4a5567" });
const badge = await line(copy.badge, { font: fonts.bold, px: 30, color: "#ffffff" });

const maxText = W - PAD * 2;
for (const [k, l] of Object.entries({ cities, name, tagline, badge })) {
  if (l.width > maxText) throw new Error(`"${k}" is ${l.width}px wide; max is ${maxText}px`);
}

// Vertical layout: everything is right-aligned to the same edge (RTL).
const right = W - PAD;
const gap = { afterCities: 30, afterName: 26, afterTagline: 50 };
const badgePad = { x: 34, y: 18 };
const badgeH = badge.height + badgePad.y * 2;
const badgeW = badge.width + badgePad.x * 2;
const blockH =
  cities.height + gap.afterCities + name.height + gap.afterName + tagline.height + gap.afterTagline + badgeH;
let y = Math.round((H - blockH) / 2);

const yCities = y;
y += cities.height + gap.afterCities;
const yName = y;
y += name.height + gap.afterName;
const yTagline = y;
y += tagline.height + gap.afterTagline;
const yBadge = y;

const accentW = 72;
const accentH = 24;
const citiesRight = right - accentW - 18;

const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="1" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e3edff"/>
      <stop offset="0.6" stop-color="#ffffff"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <rect x="${right - accentW}" y="${yCities + Math.round((cities.height - accentH) / 2)}"
        width="${accentW}" height="${accentH}" rx="${accentH / 2}" fill="#2e7cf6"/>
  <rect x="${right - badgeW}" y="${yBadge}" width="${badgeW}" height="${badgeH}"
        rx="${badgeH / 2}" fill="#1e4fb0"/>
</svg>`);

const out = join(root, "app/opengraph-image.png");
await sharp(background)
  .composite([
    { input: cities.input, left: citiesRight - cities.width, top: yCities },
    { input: name.input, left: right - name.width, top: yName },
    { input: tagline.input, left: right - tagline.width, top: yTagline },
    { input: badge.input, left: right - badgePad.x - badge.width, top: yBadge + badgePad.y },
  ])
  .png({ compressionLevel: 9 })
  .toFile(out);

console.log(`wrote ${out}`);
console.log({ cities: cities.width, name: name.width, tagline: tagline.width, badge: badge.width });
