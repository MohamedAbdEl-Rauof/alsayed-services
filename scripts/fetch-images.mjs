// Download royalty-free Unsplash placeholder photos into /public and
// synthesize matching "before" variants for the before/after sliders.
// Usage: pnpm images   (then: pnpm blur)
//
// NOTE: these are documented placeholders. Swap in the client's real photos
// by replacing the files in /public/work and /public/hero-*.jpg, then run
// `pnpm blur` again. Unsplash license: https://unsplash.com/license
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const PUBLIC = join(process.cwd(), "public");

// id = Unsplash photo id; out = path under /public
const jobs = [
  { id: "1560448204-e02f11c3d0e2", out: "hero-after.jpg", w: 900, h: 1125, before: "hero-before.jpg" },
  { id: "1513694203232-719a280e022f", out: "work/paint-1.jpg", w: 800, h: 1000, before: "work/paint-1-before.jpg" },
  { id: "1600566753086-00f18fb6b3ea", out: "work/paint-2.jpg", w: 800, h: 800 },
  { id: "1484154218962-a197022b5858", out: "work/paint-3.jpg", w: 800, h: 600 },
  { id: "1615529182904-14819c35db37", out: "work/paint-4.jpg", w: 800, h: 1000 },
  { id: "1600585154340-be6161a56a0c", out: "work/tile-1.jpg", w: 800, h: 800 },
  { id: "1616486338812-3dadae4b4ace", out: "work/tile-2.jpg", w: 800, h: 1000 },
  { id: "1618221195710-dd6b41faaea6", out: "work/tile-3.jpg", w: 800, h: 600 },
  { id: "1618219740975-d40978bb7378", out: "work/gypsum-1.jpg", w: 800, h: 600 },
  { id: "1631679706909-1844bbd07221", out: "work/gypsum-2.jpg", w: 800, h: 800 },
  { id: "1556911220-bff31c812dba", out: "work/renovation-1.jpg", w: 800, h: 1000, before: "work/renovation-1-before.jpg" },
  { id: "1604709177225-055f99402ea3", out: "work/renovation-2.jpg", w: 800, h: 600, before: "work/renovation-2-before.jpg" },
  { id: "1560448204-e02f11c3d0e2", out: "work/renovation-3.jpg", w: 800, h: 800 },
];

const url = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&crop=entropy&q=80&fm=jpg`;

async function main() {
  await mkdir(join(PUBLIC, "work"), { recursive: true });
  for (const j of jobs) {
    const res = await fetch(url(j.id, j.w, j.h));
    if (!res.ok) throw new Error(`fetch ${j.id} → ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());

    const after = await sharp(buf)
      .resize(j.w, j.h, { fit: "cover" })
      .jpeg({ quality: 80, progressive: true })
      .toBuffer();
    await writeFile(join(PUBLIC, j.out), after);
    console.log("✓", j.out);

    if (j.before) {
      // "before": duller, dimmer, slightly soft — same room, worse condition.
      const before = await sharp(after)
        .modulate({ saturation: 0.42, brightness: 0.85 })
        .linear(0.92, 6)
        .blur(1.1)
        .jpeg({ quality: 78, progressive: true })
        .toBuffer();
      await writeFile(join(PUBLIC, j.before), before);
      console.log("✓", j.before, "(synthesized before)");
    }

    await new Promise((r) => setTimeout(r, 400));
  }
  console.log("\nDone. Next: pnpm blur");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
