# الصور (Placeholder images)

جميع الصور الحالية هي صور **مؤقتة** من Unsplash (ترخيص مجاني: https://unsplash.com/license)
بغرض إظهار شكل الموقع. استبدلها بصور أعمالكم الحقيقية.

## كيفية الاستبدال
1. ضع صورك في نفس المسارات والأسماء أدناه (نفس الأبعاد تقريباً للحفاظ على التصميم).
2. لأزواج «قبل / بعد» ضع صورة «قبل» الحقيقية بدل الملف `*-before.jpg`
   (المولّد حالياً مُصنَّع تلقائياً من صورة «بعد»).
3. أعد توليد صور التحميل التدريجي (blur):
   ```bash
   pnpm blur
   ```
4. لإعادة تنزيل الصور المؤقتة من جديد: `pnpm images` (ثم `pnpm blur`).

## المصادر (Unsplash photo IDs)
| الملف | Unsplash ID | الأبعاد |
|------|-------------|---------|
| hero-after.jpg + hero-before.jpg* | photo-1560448204-e02f11c3d0e2 | 900×1125 |
| work/paint-1.jpg + paint-1-before.jpg* | photo-1513694203232-719a280e022f | 800×1000 |
| work/paint-2.jpg | photo-1600566753086-00f18fb6b3ea | 800×800 |
| work/paint-3.jpg | photo-1484154218962-a197022b5858 | 800×600 |
| work/paint-4.jpg | photo-1615529182904-14819c35db37 | 800×1000 |
| work/tile-1.jpg | photo-1600585154340-be6161a56a0c | 800×800 |
| work/tile-2.jpg | photo-1616486338812-3dadae4b4ace | 800×1000 |
| work/tile-3.jpg | photo-1618221195710-dd6b41faaea6 | 800×600 |
| work/gypsum-1.jpg | photo-1618219740975-d40978bb7378 | 800×600 |
| work/gypsum-2.jpg | photo-1631679706909-1844bbd07221 | 800×800 |
| work/renovation-1.jpg + renovation-1-before.jpg* | photo-1556911220-bff31c812dba | 800×1000 |
| work/renovation-2.jpg + renovation-2-before.jpg* | photo-1604709177225-055f99402ea3 | 800×600 |
| work/renovation-3.jpg | photo-1560448204-e02f11c3d0e2 | 800×800 |

\* ملفات «before» مُصنَّعة تلقائياً (إزالة تشبّع + تعتيم) من صورة «بعد» عبر `scripts/fetch-images.mjs`.
