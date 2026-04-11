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
   الفئات: 'sweet' | 'savory' | 'special'
─────────────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 'croissant_butter',
    name: 'كرواسان زبدة',
    desc: 'الكرواسان الكلاسيكي بالزبدة الطازجة، طبقات هشة وذهبية اللون.',
    price: 12,
    category: 'sweet',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80',
    badge: 'مميز',
    available: true,
    tags: ['زبدة طازجة', 'كلاسيكي', 'هش']
  },
  {
    id: 'croissant_nutella',
    name: 'كرواسان نوتيلا',
    desc: 'كرواسان محشو بالنوتيلا الكريمية وملوّح بالبندق المطحون من الخارج.',
    price: 16,
    category: 'sweet',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=500&q=80',
    badge: 'رائج',
    available: true,
    tags: ['نوتيلا', 'بندق', 'حلو']
  },
  {
    id: 'croissant_almond',
    name: 'كرواسان اللوز',
    desc: 'كرواسان مملوء بكريمة اللوز الفرنسية ومغطى بشرائح اللوز المحمصة.',
    price: 18,
    category: 'sweet',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80',
    badge: 'جديد',
    available: true,
    tags: ['لوز محمص', 'كريمة فرنسية', 'مميز']
  },
  {
    id: 'croissant_strawberry',
    name: 'كرواسان الفراولة',
    desc: 'كرواسان بكريمة الفانيليا وتوبينج الفراولة الطازجة، حلو ومنعش.',
    price: 17,
    category: 'sweet',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80',
    badge: null,
    available: true,
    tags: ['فراولة طازجة', 'فانيليا', 'منعش']
  },
  {
    id: 'croissant_choc',
    name: 'كرواسان الشوكولاته',
    desc: 'كرواسان بالشوكولاتة الداكنة الذائبة، هش من الخارج وناعم من الداخل.',
    price: 15,
    category: 'sweet',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80',
    badge: null,
    available: true,
    tags: ['شوكولاتة داكنة', 'ناعم', 'طازج']
  },
  {
    id: 'croissant_honey_walnut',
    name: 'كرواسان العسل والجوز',
    desc: 'كرواسان مصبوب بالعسل الطبيعي ومرشوش بالجوز المطحون، طعم أصيل.',
    price: 19,
    category: 'sweet',
    image: 'https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?w=500&q=80',
    badge: 'مميز',
    available: true,
    tags: ['عسل طبيعي', 'جوز', 'أصيل']
  },
  {
    id: 'croissant_cheese',
    name: 'كرواسان الجبنة',
    desc: 'كرواسان محشو بمزيج من الجبن المذاب، مالح ولذيذ، مثالي للفطور.',
    price: 14,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=500&q=80',
    badge: 'رائج',
    available: true,
    tags: ['جبنة مذابة', 'فطور', 'مالح']
  },
  {
    id: 'croissant_zaatar',
    name: 'كرواسان الزعتر',
    desc: 'كرواسان مدهون بزيت الزيتون ومرشوش بمزيج الزعتر الطازج.',
    price: 13,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500&q=80',
    badge: null,
    available: true,
    tags: ['زعتر', 'زيت زيتون', 'صحي']
  },
  {
    id: 'croissant_egg_cheese',
    name: 'كرواسان البيض والجبنة',
    desc: 'كرواسان محشو بالبيض المخفوق والجبنة الذائبة، وجبة فطور كاملة.',
    price: 20,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=500&q=80',
    badge: 'جديد',
    available: true,
    tags: ['بيض', 'جبنة', 'فطور متكامل']
  },
  {
    id: 'croissant_chicken',
    name: 'كرواسان الدجاج',
    desc: 'كرواسان محشو بقطع الدجاج المتبّل مع صوص الثوم الكريمي.',
    price: 22,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&q=80',
    badge: null,
    available: true,
    tags: ['دجاج متبّل', 'صوص ثوم', 'وجبة']
  },
  {
    id: 'croissant_spinach_cheese',
    name: 'كرواسان السبانخ والجبنة',
    desc: 'كرواسان محشو بالسبانخ الطازجة والجبن الأبيض، خفيف ومغذٍّ.',
    price: 18,
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80',
    badge: null,
    available: true,
    tags: ['سبانخ', 'جبن أبيض', 'صحي']
  },
  {
    id: 'croissant_box',
    name: 'صندوق كرواسان مشكّل',
    desc: 'صندوق يحتوي على ٦ قطع كرواسان مشكّلة من تشكيلتنا الحلوة والمالحة.',
    price: 85,
    category: 'special',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=500&q=80',
    badge: 'مميز',
    available: true,
    tags: ['٦ قطع', 'مشكّل', 'هدية', 'طلبات مسبقة']
  }
];
