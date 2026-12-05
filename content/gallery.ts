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
    alt: "دهان جدار داخلي بالرول مع حافة نصف مدهونة",
    w: 800,
    h: 1000,
  },
  {
    id: "paint-2",
    category: "paint",
    src: "/work/paint-2.jpg",
    alt: "لقطة قريبة لرول دهان أثناء طلاء الجدار",
    w: 800,
    h: 800,
  },
  {
    id: "paint-3",
    category: "paint",
    src: "/work/paint-3.jpg",
    alt: "دهان الواجهة الخارجية لفيلا باستخدام عصا تمديد",
    w: 800,
    h: 600,
  },
  {
    id: "paint-4",
    category: "paint",
    src: "/work/paint-4.jpg",
    alt: "ممر داخلي بعد التشطيب والدهان بإضاءة دافئة",
    w: 800,
    h: 1000,
  },
  {
    id: "tile-1",
    category: "tile",
    src: "/work/tile-1.jpg",
    alt: "أرضية رخام مُلمّعة بزخرفة دائرية مركّبة",
    w: 800,
    h: 800,
  },
  {
    id: "tile-2",
    category: "tile",
    src: "/work/tile-2.jpg",
    alt: "حمام بسيراميك جداري أبيض وتشطيب نظيف",
    w: 800,
    h: 1000,
  },
  {
    id: "tile-3",
    category: "tile",
    src: "/work/tile-3.jpg",
    alt: "أرضية رخام وبورسلين كبيرة المقاس لامعة في صالة",
    w: 800,
    h: 600,
  },
  {
    id: "gypsum-1",
    category: "gypsum",
    src: "/work/gypsum-1.jpg",
    alt: "سقف جبسي معلّق بإنارة مخفية وإضاءة غائرة",
    w: 800,
    h: 600,
  },
  {
    id: "gypsum-2",
    category: "gypsum",
    src: "/work/gypsum-2.jpg",
    alt: "سقف جبس بورد عصري بإنارة غائرة",
    w: 800,
    h: 800,
  },
  {
    id: "renovation-1",
    category: "renovation",
    src: "/work/renovation-1.jpg",
    before: "/work/renovation-1-before.jpg",
    alt: "غرفة أثناء الترميم مع الهيكل والعزل قبل التشطيب",
    w: 800,
    h: 1000,
  },
  {
    id: "renovation-2",
    category: "renovation",
    src: "/work/renovation-2.jpg",
    before: "/work/renovation-2-before.jpg",
    alt: "ممر أثناء أعمال الترميم والتقسيم الإنشائي",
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
