/* ═══════════════════════════════════════════════════════════
   DAR BAKERY — config.js
   Customize your bakery settings, products, and location here
═══════════════════════════════════════════════════════════ */

const BAKERY_CONFIG = {
  name: 'دار بيكري',
  nameEn: 'Dar Bakery',
  instagram: 'https://www.instagram.com/darbakery.sa/',
  // ─────────────────────────────────────────────────────────
  // IMPORTANT: Update these coordinates to match your exact
  // location. You can find them by:
  //   1. Opening address.gov.sa and searching RUKA6487
  //   2. Opening Google Maps, right-clicking your location
  //      and selecting "What's here?" — copy the lat/lng
  // ─────────────────────────────────────────────────────────
  location: {
    shortAddress: 'RUKA6487',
    lat: 24.7136,   // ← Update with your exact latitude
    lng: 46.6753,   // ← Update with your exact longitude
    radiusKm: 5     // Delivery radius in kilometres
  },
  workingHours: { open: 9, close: 22 }, // 9 AM – 10 PM
  deliveryFee: 15,  // SAR
  whatsappNumber: '966',  // ← Replace with your full number e.g. 966512345678
  currency: 'ريال',
  currencyEn: 'SAR'
};

/* ─── Products ─────────────────────────────────────────────
   Fields:
     id       – unique string
     name     – Arabic product name
     nameEn   – English name (optional)
     desc     – short description (Arabic)
     price    – number (SAR)
     category – 'bread' | 'pastry' | 'cake' | 'cookies' | 'special'
     image    – URL to product image (Unsplash shown; replace with your own photos)
     badge    – optional: 'new' | 'hot' | 'مميز'
     available – true/false
     tags     – array of strings (shown as meta chips in product detail)
─────────────────────────────────────────────────────────── */
const PRODUCTS = [
  {
    id: 'sourdough',
    name: 'خبز العجين المخمر',
    nameEn: 'Sourdough Bread',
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
    nameEn: 'Butter Croissant',
    desc: 'كرواسان فرنسي أصيل بالزبدة الطازجة، طبقات هشة وريحة تجنن.',
    price: 12,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80',
    badge: 'hot',
    available: true,
    tags: ['زبدة طازجة', 'فرنسي', 'هش']
  },
  {
    id: 'cinnamon_roll',
    name: 'رول القرفة',
    nameEn: 'Cinnamon Roll',
    desc: 'رول القرفة الكلاسيكي مع صوص الكريم تشيز، حلو ومبهج.',
    price: 18,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?w=500&q=80',
    badge: 'new',
    available: true,
    tags: ['قرفة', 'كريم تشيز', 'دافئ']
  },
  {
    id: 'choc_cake',
    name: 'كيك الشوكولاته',
    nameEn: 'Chocolate Cake',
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
    nameEn: 'Date Maamoul',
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
    nameEn: 'Cheese Bread',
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
    nameEn: 'Homemade Baklava',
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
    nameEn: 'Strawberry Cake',
    desc: 'إسفنجة ناعمة مع كريمة خفيفة وشرائح فراولة طازجة.',
    price: 95,
    category: 'cake',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500&q=80',
    badge: 'new',
    available: true,
    tags: ['فراولة طازجة', 'كريمة', 'طلبات مسبقة']
  },
  {
    id: 'oat_cookies',
    name: 'بسكويت الشوفان',
    nameEn: 'Oat Cookies',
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
    nameEn: 'Pain au Chocolat',
    desc: 'كرواسان محشو بالشوكولاتة الداكنة الفاخرة، هش من الخارج وذائب من الداخل.',
    price: 14,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=500&q=80',
    badge: null,
    available: true,
    tags: ['شوكولاتة', 'فرنسي', 'هش']
  },
  {
    id: 'saudi_bread',
    name: 'خبز الحوّة (سعودي)',
    nameEn: 'Saudi Hawa Bread',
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
    nameEn: 'Luqaimat',
    desc: 'لقيمات ذهبية ومقرمشة بالعسل والسمسم، الحلوى الخليجية الأصيلة.',
    price: 22,
    category: 'special',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80',
    badge: 'hot',
    available: true,
    tags: ['عسل', 'سمسم', 'خليجي', 'مقرمش']
  }
];
