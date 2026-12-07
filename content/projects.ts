export type Project = {
  id: string;
  title: string;
  city: string;
  duration: string;
  scope: string[];
  story: string;
  before: string;
  after: string;
  alt: string;
  w: number;
  h: number;
};

/**
 * Featured projects — reuse the real before/after pairs already in /public/work.
 * Copy is natural Saudi dialect.
 */
export const projects: Project[] = [
  {
    id: "paint-apartment",
    title: "تجديد دهان شقة كاملة",
    city: "مكة المكرمة",
    duration: "٤ أيام",
    scope: ["معالجة شروخ ومعجون", "دهان كامل", "تنظيف وتسليم"],
    story:
      "شقة كان دهانها قديم ومتقشّر ومليانة شروخ. عالجنا الجدران وحطّينا المعجون، وبعدها دهنّاها كاملة بحواف نظيفة بين الألوان، وسلّمناها لصاحبها نظيفة وجاهزة.",
    before: "/work/paint-1-before.jpg",
    after: "/work/paint-1.jpg",
    alt: "شقة قبل الدهان بجدران متقشّرة وبعد التشطيب الكامل بدهان نظيف",
    w: 800,
    h: 1000,
  },
  {
    id: "room-renovation",
    title: "ترميم غرفة من الهيكل للتشطيب",
    city: "جدة",
    duration: "أسبوعين",
    scope: ["عزل", "ترميم", "تشطيب كامل"],
    story:
      "غرفة وصلتنا على الهيكل بعد ما انشال التشطيب القديم. سوّينا العزل والترميم والدهان والتشطيب من جديد، لين صارت غرفة جاهزة بالكامل للسكن.",
    before: "/work/renovation-1-before.jpg",
    after: "/work/renovation-1.jpg",
    alt: "غرفة قبل الترميم بالهيكل والعزل وبعد التشطيب الكامل",
    w: 800,
    h: 1000,
  },
  {
    id: "corridor-renovation",
    title: "تجديد ممر وتشطيبه بالكامل",
    city: "جدة",
    duration: "٥ أيام",
    scope: ["ترميم", "دهان", "تركيب إنارة"],
    story:
      "ممر كان على الهيكل الإنشائي بدون تشطيب. رمّمناه ودهنّاه وركّبنا الإنارة، وطلع ممر مرتّب ونظيف يربط البيت بشكل حلو.",
    before: "/work/renovation-2-before.jpg",
    after: "/work/renovation-2.jpg",
    alt: "ممر قبل الترميم بالهيكل الإنشائي وبعده بعد التشطيب والإنارة",
    w: 800,
    h: 600,
  },
];
