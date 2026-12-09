# الصور (Placeholder images)

جميع الصور الحالية هي صور **مؤقتة** من Unsplash (ترخيص مجاني: https://unsplash.com/license)
بغرض إظهار شكل الموقع. استبدلها بصور أعمالكم الحقيقية.

## كيفية الاستبدال
1. ضع صورك في نفس المسارات والأسماء أدناه (نفس الأبعاد تقريباً للحفاظ على التصميم).
2. أزواج «قبل / بعد» تستخدم الآن **صورتين حقيقيتين منفصلتين**: ملف `*-before.jpg` (غرفة/جدار قبل
   العمل) وملف «بعد». الصور الحالية **توضيحية** (الـ«قبل» والـ«بعد» لغرف مختلفة) — استبدلها بزوج
   حقيقي من نفس الموقع قبل وبعد تنفيذكم.
3. أعد توليد صور التحميل التدريجي (blur):
   ```bash
   pnpm blur
   ```
4. لإعادة تنزيل الصور المؤقتة من جديد: `pnpm images` (ثم `pnpm blur`).

## المصادر (Unsplash photo IDs)
| الملف | Unsplash ID | الأبعاد |
|------|-------------|---------|
| hero-after.jpg | photo-1774199496664-a9690967be5a | 900×1125 |
| hero-before.jpg | photo-1616164028710-707f3b0cc205 | 900×1125 |
| work/paint-1.jpg | photo-1762810951632-68c9f197cf33 | 800×1000 |
| work/paint-1-before.jpg | photo-1642631449205-800d210075a0 | 800×1000 |
| work/paint-2.jpg | photo-1562259949-e8e7689d7828 | 800×800 |
| work/paint-3.jpg | photo-1742900280864-bcc27353ceba | 800×600 |
| work/paint-4.jpg | photo-1780342595346-43efde008930 | 800×1000 |
| work/tile-1.jpg | photo-1560005627-c96e0aeb6eaa | 800×800 |
| work/tile-2.jpg | photo-1586798271654-0471bb1b0517 | 800×1000 |
| work/tile-3.jpg | photo-1706629503571-c165023a7792 | 800×600 |
| work/gypsum-1.jpg | photo-1746439307632-cba0f8effbed | 800×600 |
| work/gypsum-2.jpg | photo-1582203423341-64b918240e25 | 800×800 |
| work/renovation-1.jpg | photo-1598928506311-c55ded91a20c | 800×1000 |
| work/renovation-1-before.jpg | photo-1768321902290-54497eeb9cf6 | 800×1000 |
| work/renovation-2.jpg | photo-1780639681636-d5e1878d567e | 800×600 |
| work/renovation-2-before.jpg | photo-1768321916877-8cf4e4ef7487 | 800×600 |

أزواج «قبل/بعد» (hero، paint-1، renovation-1، renovation-2) تُحدَّد عبر `beforeId` في
`scripts/fetch-images.mjs` — كل «قبل» صورة حقيقية مستقلة، وليست مُصنَّعة من صورة «بعد».
