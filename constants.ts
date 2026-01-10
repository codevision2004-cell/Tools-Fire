
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'الكل', icon: 'LayoutGrid' },
  { id: 'power-tools', name: 'أدوات كهربائية', icon: 'Zap' },
  { id: 'hand-tools', name: 'أدوات يدوية', icon: 'Hammer' },
  { id: 'safety', name: 'معدات السلامة', icon: 'ShieldCheck' },
  { id: 'drills', name: 'مثاقب ودريلات', icon: 'Disc' },
  { id: 'measuring', name: 'أدوات قياس', icon: 'Ruler' },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "مثقاب لاسلكي احترافي 18 فولت",
    category: "power-tools",
    price: 450,
    description: "مثقاب قوي مع بطاريتين ليثيوم وشاحن سريع. مثالي للأعمال الشاقة والمنزلية.",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800",
    specs: ["سرعة دوران 1500 دورة/دقيقة", "عزم دوران 45 نيوتن", "وزن خفيف 1.2 كجم"]
  },
  {
    id: 2,
    name: "طقم مفكات براغي 42 قطعة",
    category: "hand-tools",
    price: 120,
    description: "طقم متكامل من رؤوس المفكات المصنوعة من الفولاذ المقاوم للصدأ مع مقبض مريح.",
    image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800",
    specs: ["مغناطيسية قوية", "حقيبة حمل متينة", "تنوع في القياسات"]
  },
  {
    id: 3,
    name: "خوذة سلامة مع قناع حماية",
    category: "safety",
    price: 85,
    description: "خوذة معتمدة توفر حماية فائقة للرأس والوجه أثناء العمل في المواقع الإنشائية.",
    image: "https://images.unsplash.com/photo-1513467535987-fd81bc7d62f8?auto=format&fit=crop&q=80&w=800",
    specs: ["نظام تهوية متطور", "حزام قابل للتعديل", "وزن مريح للاستخدام الطويل"]
  },
  {
    id: 4,
    name: "منشار دائري كهربائي 1200 واط",
    category: "power-tools",
    price: 650,
    description: "دقة عالية في القطع مع محرك قوي ونظام شفط للأتربة لبيئة عمل نظيفة.",
    image: "https://images.unsplash.com/photo-1540103390176-119331ad9998?auto=format&fit=crop&q=80&w=800",
    specs: ["عمق قطع 65 مم", "زاوية ميل حتى 45 درجة", "قفل أمان"]
  },
  {
    id: 5,
    name: "ميزان ليزر 360 درجة",
    category: "measuring",
    price: 320,
    description: "جهاز ميزان ليزر احترافي لضبط الاستواء بدقة متناهية في جميع الاتجاهات.",
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=800",
    specs: ["مدى 30 متر", "خطوط خضراء واضحة", "مقاوم للماء والغبار"]
  },
  {
    id: 6,
    name: "طقم مفاتيح ربط 12 قطعة",
    category: "hand-tools",
    price: 180,
    description: "مفاتيح ربط عالية الجودة بتصميم يسهل الوصول للأماكن الضيقة.",
    image: "https://images.unsplash.com/photo-1530124560676-586cad320bb0?auto=format&fit=crop&q=80&w=800",
    specs: ["فولاذ كروم فاناديوم", "حقيبة تنظيم قماشية", "قياسات متدرجة"]
  }
];

export const SLIDER_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&q=80&w=1600",
    title: "أفضل المعدات لمشاريعك الإنشائية",
    subtitle: "جودة احترافية تدوم طويلاً"
  },
  {
    url: "https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?auto=format&fit=crop&q=80&w=1600",
    title: "خصومات تصل إلى 40% على الأدوات اليدوية",
    subtitle: "تسوق الآن واغتنم الفرصة"
  },
  {
    url: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1600",
    title: "دقة لا تضاهى مع أدوات القياس الحديثة",
    subtitle: "تقنيات الليزر المتقدمة بين يديك"
  }
];
