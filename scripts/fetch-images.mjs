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
// Before/after pairs use TWO real, distinct photos (beforeId = a genuinely
// worn/unfinished room; id = the finished result). Single images have no before.
const jobs = [
  { id: "1774199496664-a9690967be5a", out: "hero-after.jpg", w: 900, h: 1125, before: "hero-before.jpg", beforeId: "1616164028710-707f3b0cc205" },
  { id: "1762810951632-68c9f197cf33", out: "work/paint-1.jpg", w: 800, h: 1000, before: "work/paint-1-before.jpg", beforeId: "1642631449205-800d210075a0" },
  { id: "1562259949-e8e7689d7828", out: "work/paint-2.jpg", w: 800, h: 800 },
  { id: "1742900280864-bcc27353ceba", out: "work/paint-3.jpg", w: 800, h: 600 },
  { id: "1780342595346-43efde008930", out: "work/paint-4.jpg", w: 800, h: 1000 },
  { id: "1560005627-c96e0aeb6eaa", out: "work/tile-1.jpg", w: 800, h: 800 },
  { id: "1586798271654-0471bb1b0517", out: "work/tile-2.jpg", w: 800, h: 1000 },
  { id: "1706629503571-c165023a7792", out: "work/tile-3.jpg", w: 800, h: 600 },
  { id: "1746439307632-cba0f8effbed", out: "work/gypsum-1.jpg", w: 800, h: 600 },
  { id: "1582203423341-64b918240e25", out: "work/gypsum-2.jpg", w: 800, h: 800 },
  { id: "1598928506311-c55ded91a20c", out: "work/renovation-1.jpg", w: 800, h: 1000, before: "work/renovation-1-before.jpg", beforeId: "1768321902290-54497eeb9cf6" },
  { id: "1780639681636-d5e1878d567e", out: "work/renovation-2.jpg", w: 800, h: 600, before: "work/renovation-2-before.jpg", beforeId: "1768321916877-8cf4e4ef7487" },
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
      if (j.beforeId) {
        // Real, distinct "before" photo (a genuinely worn/unfinished room).
        const bres = await fetch(url(j.beforeId, j.w, j.h));
        if (!bres.ok) throw new Error(`fetch before ${j.beforeId} → ${bres.status}`);
        const bbuf = Buffer.from(await bres.arrayBuffer());
        const before = await sharp(bbuf)
          .resize(j.w, j.h, { fit: "cover" })
          .jpeg({ quality: 80, progressive: true })
          .toBuffer();
        await writeFile(join(PUBLIC, j.before), before);
        console.log("✓", j.before, "(real before)");
      } else {
        // Fallback: synthesize a duller before from the after.
        const before = await sharp(after)
          .modulate({ saturation: 0.42, brightness: 0.85 })
          .linear(0.92, 6)
          .blur(1.1)
          .jpeg({ quality: 78, progressive: true })
          .toBuffer();
        await writeFile(join(PUBLIC, j.before), before);
        console.log("✓", j.before, "(synthesized before)");
      }
    }

    await new Promise((r) => setTimeout(r, 400));
  }
  console.log("\nDone. Next: pnpm blur");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
