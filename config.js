/* ═══════════════════════════════════════════════════════════
   دار بيكري — config.js
   عدّل إعدادات المخبز والمنتجات والموقع من هنا
═══════════════════════════════════════════════════════════ */

const BAKERY_CONFIG = {
  name: 'دار بيكري',
  instagram: 'https://www.instagram.com/darbakery.sa/',
  // ─────────────────────────────────────────────────────────
  // مهم: حدّث الإحداثيات أدناه بموقعك الفعلي
  //   ١. افتح address.gov.sa وابحث عن RUKA6487
  //   ٢. أو افتح خرائط قوقل، انقر على موقعك بزر الفأرة الأيمن
  //      واختر "ما هذا المكان؟" ثم انسخ خط العرض/الطول
  // ─────────────────────────────────────────────────────────
  location: {
    shortAddress: 'RUKA6487',
    lat: 24.7136,   // ← حدّث بخط العرض الفعلي
    lng: 46.6753,   // ← حدّث بخط الطول الفعلي
    radiusKm: 5     // نطاق التوصيل بالكيلومتر
  },
  workingHours: { open: 9, close: 22 }, // ٩ صباحاً – ١٠ مساءً
  deliveryFee: 15,  // ريال سعودي
  whatsappNumber: '966',  // ← ضع رقمك الكامل مثل 966512345678
  currency: 'ريال'
};

/* ─── المنتجات ──────────────────────────────────────────────
   الحقول:
     id        – معرّف فريد
     name      – اسم المنتج بالعربية
     desc      – وصف قصير بالعربية
     price     – السعر (ريال)
     category  – 'bread' | 'pastry' | 'cake' | 'cookies' | 'special'
     image     – رابط صورة المنتج (استبدله بصورك الخاصة)
     badge     – اختياري: 'جديد' | 'رائج' | 'مميز'
     available – true/false
     tags      – مصفوفة من الوسوم (تظهر في تفاصيل المنتج)
─────────────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 'sourdough',
    name: 'خبز العجين المخمر',
    desc: 'خبز مخمر طازج مصنوع بعناية، قشرة مقرمشة وداخل طري اللمسة الكلاسيكية في كل شريحة.',
    price: 25,
    category: 'bread',
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=500&q=80',
    badge: 'مميز',
    available: true,
    tags: ['طازج', 'يومي', 'بدون مواد حافظة']
  },
  {
    id: 'croissant',
    name: 'كرواسان زبدة',
    desc: 'كرواسان فرنسي أصيل بالزبدة الطازجة، طبقات هشة وريحة تجنن.',
    price: 12,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80',
    badge: 'رائج',
    available: true,
    tags: ['زبدة طازجة', 'هش', 'فطور']
  },
  {
    id: 'cinnamon_roll',
    name: 'رول القرفة',
    desc: 'رول القرفة الكلاسيكي مع صوص الكريم تشيز، حلو ومبهج.',
    price: 18,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?w=500&q=80',
    badge: 'جديد',
    available: true,
    tags: ['قرفة', 'كريم تشيز', 'دافئ']
  },
  {
    id: 'choc_cake',
    name: 'كيك الشوكولاته',
    desc: 'كيك شوكولاته فاخر بالشوكولاتة الداكنة، رطب وغني وطازج يومياً.',
    price: 85,
    category: 'cake',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80',
    badge: null,
    available: true,
    tags: ['شوكولاتة داكنة', 'طازج', 'كامل']
  },
  {
    id: 'date_maamoul',
    name: 'معمول التمر',
    desc: 'معمول محشو بالتمر العجوة الفاخر، حلواني منزلي بوصفة أصيلة.',
    price: 35,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=500&q=80',
    badge: 'مميز',
    available: true,
    tags: ['تمر عجوة', 'منزلي', 'أصيل']
  },
  {
    id: 'cheese_bread',
    name: 'خبز الجبن',
    desc: 'أرغفة خبز طرية محشوة بالجبن المذاب، مثالية للفطور.',
    price: 20,
    category: 'bread',
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=500&q=80',
    badge: null,
    available: true,
    tags: ['جبن', 'فطور', 'طازج']
  },
  {
    id: 'baklava',
    name: 'بقلاوة منزلية',
    desc: 'بقلاوة بالفستق الحلبي والقطر الطازج، تتشابك أطباقها في فم متذوق.',
    price: 55,
    category: 'special',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500&q=80',
    badge: 'مميز',
    available: true,
    tags: ['فستق حلبي', 'قطر طازج', 'تقليدي']
  },
  {
    id: 'strawberry_cake',
    name: 'كيك الفراولة',
    desc: 'إسفنجة ناعمة مع كريمة خفيفة وشرائح فراولة طازجة.',
    price: 95,
    category: 'cake',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80',
    badge: 'جديد',
    available: true,
    tags: ['فراولة طازجة', 'كريمة', 'طلبات مسبقة']
  },
  {
    id: 'oat_cookies',
    name: 'بسكويت الشوفان',
    desc: 'بسكويت شوفان بزبيب والشوكولاتة، خفيف وشهي، ١٢ قطعة في العبوة.',
    price: 28,
    category: 'cookies',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80',
    badge: null,
    available: true,
    tags: ['شوفان', 'شوكولاتة', 'زبيب', '١٢ قطعة']
  },
  {
    id: 'pain_au_chocolat',
    name: 'بان أو شوكولا',
    desc: 'كرواسان محشو بالشوكولاتة الداكنة الفاخرة، هش من الخارج وذائب من الداخل.',
    price: 14,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=500&q=80',
    badge: null,
    available: true,
    tags: ['شوكولاتة', 'هش', 'مخبوز']
  },
  {
    id: 'saudi_bread',
    name: 'خبز الحوّة (سعودي)',
    desc: 'خبز طابق منفوخ طازج بكل ربطة، ١٠ أرغفة، مثالي للوجبات.',
    price: 10,
    category: 'bread',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500&q=80',
    badge: null,
    available: true,
    tags: ['سعودي', 'طازج', 'يومي', '١٠ أرغفة']
  },
  {
    id: 'luqaimat',
    name: 'لقيمات بالعسل',
    desc: 'لقيمات ذهبية ومقرمشة بالعسل والسمسم، الحلوى الخليجية الأصيلة.',
    price: 22,
    category: 'special',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80',
    badge: 'رائج',
    available: true,
    tags: ['عسل', 'سمسم', 'خليجي', 'مقرمش']
  }
];
