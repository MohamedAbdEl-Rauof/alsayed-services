export type GalleryCategory = "paint" | "tile" | "gypsum" | "renovation";

export const galleryFilters: { key: GalleryCategory | "all"; label: string }[] = [
  { key: "all", label: "الكل" },
  { key: "paint", label: "دهانات" },
  { key: "tile", label: "سيراميك" },
  { key: "gypsum", label: "جبس بورد" },
  { key: "renovation", label: "ترميمات" },
];

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  src: string;
  /** Optional "before" image — when present the lightbox shows a before/after slider. */
  before?: string;
  alt: string;
  w: number;
  h: number;
};

export const gallery: GalleryItem[] = [
  {
    id: "paint-1",
    category: "paint",
    src: "/work/paint-1.jpg",
    before: "/work/paint-1-before.jpg",
    alt: "غرفة معيشة بعد إعادة الدهان بلون هادئ وحواف نظيفة",
    w: 800,
    h: 1000,
  },
  {
    id: "paint-2",
    category: "paint",
    src: "/work/paint-2.jpg",
    alt: "جدار داخلي مدهون بلونين بحافة فاصلة دقيقة",
    w: 800,
    h: 800,
  },
  {
    id: "paint-3",
    category: "paint",
    src: "/work/paint-3.jpg",
    alt: "واجهة خارجية بعد الدهان والتشطيب",
    w: 800,
    h: 600,
  },
  {
    id: "paint-4",
    category: "paint",
    src: "/work/paint-4.jpg",
    alt: "ممر داخلي مدهون بلون فاتح وإضاءة دافئة",
    w: 800,
    h: 1000,
  },
  {
    id: "tile-1",
    category: "tile",
    src: "/work/tile-1.jpg",
    alt: "أرضية رخام ملمّعة بعد التركيب",
    w: 800,
    h: 800,
  },
  {
    id: "tile-2",
    category: "tile",
    src: "/work/tile-2.jpg",
    alt: "جدار حمام بسيراميك بفواصل منتظمة",
    w: 800,
    h: 1000,
  },
  {
    id: "tile-3",
    category: "tile",
    src: "/work/tile-3.jpg",
    alt: "أرضية بورسلين كبيرة المقاس في صالة",
    w: 800,
    h: 600,
  },
  {
    id: "gypsum-1",
    category: "gypsum",
    src: "/work/gypsum-1.jpg",
    alt: "سقف معلق من الجبس بورد بإنارة مخفية",
    w: 800,
    h: 600,
  },
  {
    id: "gypsum-2",
    category: "gypsum",
    src: "/work/gypsum-2.jpg",
    alt: "ديكور جبسي على الجدار مع إضاءة جانبية",
    w: 800,
    h: 800,
  },
  {
    id: "renovation-1",
    category: "renovation",
    src: "/work/renovation-1.jpg",
    before: "/work/renovation-1-before.jpg",
    alt: "مطبخ بعد الترميم الكامل والتجديد",
    w: 800,
    h: 1000,
  },
  {
    id: "renovation-2",
    category: "renovation",
    src: "/work/renovation-2.jpg",
    before: "/work/renovation-2-before.jpg",
    alt: "حمام بعد التجديد والعزل وتغيير التشطيبات",
    w: 800,
    h: 600,
  },
  {
    id: "renovation-3",
    category: "renovation",
    src: "/work/renovation-3.jpg",
    alt: "صالة بعد الترميم الشامل والدهان",
    w: 800,
    h: 800,
  },
];
