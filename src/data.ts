import { City, CategoryInfo, Business, ChecklistItem, ForumPost, EventItem, MarketplaceItem, DiscountProduct } from './types';

export const CITIES: City[] = [
  { id: 'all', name: 'همه‌ی شهرهای اسپانیا', enName: 'All Cities' },
  { id: 'madrid', name: 'مادرید (Madrid)', enName: 'Madrid' },
  { id: 'barcelona', name: 'بارسلون (Barcelona)', enName: 'Barcelona' },
  { id: 'valencia', name: 'والنسیا (Valencia)', enName: 'Valencia' },
  { id: 'malaga', name: 'مالاگا (Málaga)', enName: 'Málaga' },
  { id: 'alicante', name: 'آلیکانته (Alicante)', enName: 'Alicante' },
  { id: 'sevilla', name: 'سویا (Sevilla)', enName: 'Sevilla' },
];

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'physicians',
    title: 'پزشکان',
    icon: '🩺',
    description: 'لیست پزشکان و دندانپزشکان متخصص فارسی‌زبان در اسپانیا',
    color: 'from-teal-50 to-teal-100 hover:from-teal-100 hover:to-teal-200 text-teal-700'
  },
  {
    id: 'legal',
    title: 'امور حقوقی و ویزا',
    icon: '⚖️',
    description: 'وکلا و مشاورین برتر مهاجرتی، ویزای مدرک تحصیلی، کاری و تمکن مالی',
    color: 'from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-blue-700'
  },
  {
    id: 'stores',
    title: 'فروشگاه‌ها',
    icon: '🛒',
    description: 'سوپرمارکت‌های ایرانی و مواد غذایی حلال در اسپانیا',
    color: 'from-amber-50 to-amber-100 hover:from-amber-100 hover:to-amber-200 text-amber-700'
  },
  {
    id: 'translators',
    title: 'مترجمان رسمی',
    icon: '🌐',
    description: 'لیست مترجمان سوگندخورده (Traductor Jurado) به زبان اسپانیایی',
    color: 'from-violet-50 to-violet-100 hover:from-violet-100 hover:to-violet-200 text-violet-700'
  },
  {
    id: 'emergency',
    title: 'تلفن‌های اضطراری',
    icon: '🚨',
    description: 'شماره تماس‌های حیاتی، اورژانس، پلیس و سفارت ایران در مادرید',
    color: 'from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 text-red-700'
  },
  {
    id: 'currency',
    title: 'تبدیل ارز زنده',
    icon: '💱',
    description: 'مشاهده و محاسبه زنده قیمت یورو به تومان اسپانیانشین',
    color: 'from-emerald-50 to-emerald-100 hover:from-emerald-100 hover:to-emerald-200 text-emerald-700'
  }
];

export const INITIAL_BUSINESSES: Business[] = [
  // Physicians
  {
    id: 'dr1',
    name: 'دکتر شیما رحیمی (متخصص دندانپزشکی)',
    category: 'physicians',
    city: 'madrid',
    phone: '+34 912 345 678',
    email: 'dr.rahimi@espanyanexen.es',
    address: 'Calle de Alcalá, 120, 28009 Madrid',
    rating: 4.9,
    reviewCount: 42,
    description: 'جراح و دندانپزشک فارغ‌التحصیل از دانشگاه کمپلوتنسه مادرید با بیش از ۱۰ سال سابقه کار تخصصی درمان‌های زیبایی و ایمپلنت.',
    verified: true,
    featured: true,
    avatarLetter: 'ش'
  },
  {
    id: 'dr2',
    name: 'دکتر آرش باقری (پزشک عمومی و تغذیه)',
    category: 'physicians',
    city: 'barcelona',
    phone: '+34 931 876 543',
    address: 'Avinguda Diagonal, 450, 08006 Barcelona',
    rating: 4.8,
    reviewCount: 31,
    description: 'مشاور تغذیه و کنترل سلامت عمومی، پذیرش با تعیین وقت قبلی (Cita Previa) در کلینیک دیاموند بارسلون.',
    verified: true,
    avatarLetter: 'آ'
  },
  {
    id: 'dr3',
    name: 'دکتر مریم مهدوی (متخصص زنان و زایمان)',
    category: 'physicians',
    city: 'valencia',
    phone: '+34 963 111 222',
    address: 'Carrer de Colon, 15, 46004 Valencia',
    rating: 5.0,
    reviewCount: 19,
    description: 'پزشک متخصص زنان و زایمان با درمان‌های مدرن، مشاور سلامت بانوان و غربالگری‌های بارداری در استان والنسیا.',
    verified: true,
    avatarLetter: 'م'
  },

  // Legal & Visas
  {
    id: 'leg1',
    name: 'موسسه حقوقی نوین اسپانیا (وکیل ماریا لورنزو و حمید صدر)',
    category: 'legal',
    city: 'madrid',
    phone: '+34 605 123 456',
    email: 'info@novinspain.com',
    address: 'Paseo de la Castellana, 85, 28046 Madrid',
    rating: 4.9,
    reviewCount: 88,
    description: 'ارائه‌دهنده مشاوره تخصصی در ویزای تمکن مالی (No Lucrativa)، تحصیلی، ویزای طلایی (Golden Visa) و ویزای محبوب دیجیتال نومد (Digital Nomad Visa). تیمی زبده مرکب از وکلای اسپانیایی و همراه فارسی‌زبان.',
    verified: true,
    featured: true,
    avatarLetter: 'ن'
  },
  {
    id: 'leg2',
    name: 'دفتر وکالت اسپانیایی کاتالونیا (Catalonia Abogados)',
    category: 'legal',
    city: 'barcelona',
    phone: '+34 932 777 888',
    address: 'Plaça de Catalunya, 4, 08002 Barcelona',
    rating: 4.7,
    reviewCount: 56,
    description: 'نماینده قضایی رسمی، ثبت شرکت در کاتالونیا، تمدید اقامت‌های استارتاپی و پرونده‌های پناهندگی و ثبت سند املاک.',
    verified: true,
    avatarLetter: 'ک'
  },
  {
    id: 'leg3',
    name: 'امور مهاجرتی آلیانته (Alicante Immigration Hub)',
    category: 'legal',
    city: 'alicante',
    phone: '+34 965 999 000',
    address: 'Av. de Alfonso El Sabio, 21, 03001 Alicante',
    rating: 4.6,
    reviewCount: 22,
    description: 'کلیه خدمات اخذ شماره NIE، کارت اقامت TIE، ثبت نام شهرداری (Empadronamiento) و ترخیص خودرو.',
    verified: false,
    avatarLetter: 'آ'
  },

  // Stores & Supermarkets
  {
    id: 'store1',
    name: 'سوپرمارکت پرسپولیس مادرید',
    category: 'stores',
    city: 'madrid',
    phone: '+34 911 222 333',
    address: 'Calle de los Reyes, 8, 28015 Madrid',
    rating: 4.8,
    reviewCount: 110,
    description: 'تهیه و عرضه انواع مواد غذایی اصیل ایرانی: برنج شمال، زعفران باکیفیت قائنات، دوغ، انواع ترشیجات، سبزی قورمه، عرقیجات سنتی و شیرینی ایرانی.',
    verified: true,
    featured: true,
    avatarLetter: 'پ'
  },
  {
    id: 'store2',
    name: 'زعفران و خرمای بارسلون (Saffron Market)',
    category: 'stores',
    city: 'barcelona',
    phone: '+34 933 123 456',
    address: 'Carrer de Balmes, 88, 08008 Barcelona',
    rating: 4.7,
    reviewCount: 64,
    description: 'خواربارفروشی ایرانی و خاورمیانه در مرکز بارسلون با تنوع عالی، خرماهای مضافتی با کیفیت بالا و سماق ناب، به همراه خدمات ارسال پستی به سراسر کاتالونیا.',
    verified: true,
    avatarLetter: 'ز'
  },

  // Sworn Translators
  {
    id: 'trans1',
    name: 'مریم ابراهیمی - مترجم رسمی تاییدشده وزارت خارجه اسپانیا',
    category: 'translators',
    city: 'madrid',
    phone: '+34 622 333 444',
    email: 'm.ebrahimi.jurado@gmail.com',
    address: 'Calle Gran Vía, 50, 28013 Madrid',
    rating: 5.0,
    reviewCount: 95,
    description: 'ارائه ترجمه کاملاً رسمی و معتبر تمامی مدارک شناسایی، عقدنامه، ریز نمرات و اسناد ملکی با مهر تایید وزارت امور خارجه اسپانیا (Traducción Jurada) معتبر در تمام ادارات دولتی، دفاتر اسناد رسمی و دانشگاه‌ها.',
    verified: true,
    featured: true,
    avatarLetter: 'م'
  },
  {
    id: 'trans2',
    name: 'حسین رادفر (دفتر رسمی ترجمه سوگند کاتالونیا)',
    category: 'translators',
    city: 'barcelona',
    phone: '+34 688 899 900',
    address: 'Carrer de Mallorca, 272, 08037 Barcelona',
    rating: 4.9,
    reviewCount: 74,
    description: 'ترجمه اسپانیایی به فارسی و بالعکس با حداکثر سرعت و تعهد بالا. امکان ارسال فایل از طریق واتساپ و تحویل سریع پستی به کل اسپانیا.',
    verified: true,
    avatarLetter: 'ح'
  },

  // Emergency Numbers
  {
    id: 'eme1',
    name: 'سفارت جمهوری اسلامی ایران در مادرید',
    category: 'emergency',
    city: 'madrid',
    phone: '+34 913 450 112',
    address: 'Calle de Jerez, 5, 28016 Madrid',
    rating: 4.0,
    reviewCount: 5,
    description: 'خدمات کنسولی، تمدید پاسپورت، شناسنامه، ثبت ازدواج و طلاق و وکالت‌نامه‌های سامانه میخک.',
    verified: true,
    featured: true,
    avatarLetter: 'س'
  },
  {
    id: 'eme2',
    name: 'اورژانس پزشکی ملی اسپانیا',
    category: 'emergency',
    city: 'all',
    phone: '112 / 061',
    address: 'سراسر خاک اسپانیا (بدون نیاز به سیم‌کارت فعال)',
    rating: 5.0,
    reviewCount: 1,
    description: 'تلفن اورژانس عمومی و همگانی پزشکی جهت درخواست اعزام سریع آمبولانس در تصادفات و بیماران اورژانسی شدید.',
    verified: true,
    avatarLetter: 'ا'
  },
  {
    id: 'eme3',
    name: 'پلیس ملی (Policía Nacional) و گاردیا سیویل',
    category: 'emergency',
    city: 'all',
    phone: '091 / 062',
    address: 'سراسر شهرهای اسپانیا',
    rating: 4.9,
    reviewCount: 1,
    description: 'جهت موارد مربوط به سرقت، کیف‌قاپی، دعواهای شهری یا گزارش مفقودی و کارهای گذرنامه.',
    verified: true,
    avatarLetter: 'پ'
  }
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk1',
    title: 'ثبت‌نام شهرداری (Empadronamiento)',
    description: 'حضور در شهرداری منطقه (Ayuntamiento) برای ثبت رسمی آدرس منزل. این گام مبنای دریافت سیستم‌های درمانی و تمام خدمات دولتی بعدی است.',
    step: 1,
    category: 'شهرداری و مسکن',
    completed: false
  },
  {
    id: 'chk2',
    title: 'دریافت شماره هویت خارجی (NIE)',
    description: 'مراجعه به اداره مهاجرت (Oficina de Extranjería) یا پاسگاه پلیس برای دریافت شماره NIE و سپس تولید کارت اقامت فیزیکی (TIE).',
    step: 2,
    category: 'اقامت قانونی',
    completed: false
  },
  {
    id: 'chk3',
    title: 'افتتاح حساب بانکی اسپانیایی',
    description: 'افتتاح حساب در بانک‌هایی مثل Sabadell، BBVA یا CaixaBank. داشتن حساب رسمی جهت پرداخت قبوض، دریافت حقوق و تمکن مالی الزامی است.',
    step: 3,
    category: 'امور بانکی',
    completed: false
  },
  {
    id: 'chk4',
    title: 'ثبت در سیستم تامین اجتماعی',
    description: 'دریافت شماره Seguridad Social از اداره امور اجتماعی تسلطی کارمندان یا خوداشتغال‌ها (Autónomos) جهت مالیات و بازنشستگی.',
    step: 4,
    category: 'کار و بیمه',
    completed: false
  },
  {
    id: 'chk5',
    title: 'ثبت‌نام در مرکز سلامت و بیمه دولتی (TSI)',
    description: 'مراجعه به نزدیک‌ترین مرکز سلامت محلی (Centro de Salud) با ارائه مدرک ثبت شهرداری برای دریافت دفترچه و کارت بیمه درمانی رایگان (Tarjeta TSI).',
    step: 5,
    category: 'بهداشت و درمان',
    completed: false
  }
];

export const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 'post1',
    title: 'تجربه دریافت ویزای تحصیلی اسپانیا و باز کردن حساب بانکی بدون بلاک مالی',
    content: 'دوستان عزیز سلام. من بالاخره موفق شدم حساب خودم را در شعبه مرکزی بانک Sabadell بارسلون باز کنم. هیچ پولی برای بلوکه کردن نخواستند فقط ترجمه رسمی گواهی اشتغال به تحصیل ایران و کارت اقامت (TIE) لازم بود. اگر نیاز به آدرس دقیق این شعبه دارید که کارمندانش با ایرانی‌ها راه می‌آیند، کامنت بگذارید تا برایتان بفرستم.',
    author: 'امید حبیبی',
    upvotes: 24,
    repliesCount: 3,
    category: 'students',
    date: '۲۰۲۶-۰۵-۱۰',
    replies: [
      {
        id: 'rep1_1',
        author: 'سارا کریمی',
        content: 'ممنون امید جان! آیا ترجمه رسمی مدارکت باید مهر تایید وزارت امور خارجه اسپانیا (مترجم رسمی سوگندخورده) رو داشته باشه؟ یا همون دادگستری ایران کافیه؟',
        upvotes: 8,
        date: '۲۰۲۶-۰۵-۱۱'
      },
      {
        id: 'rep1_2',
        author: 'امید حبیبی',
        content: 'بله سارا جان حتماً باید ترجمه رسمی سوگندخورده یا مهر تایید سفارت باشه. من دادم به خانم ابراهیمی مترجم رسمی در مادرید، دو روزه آنلاین برام فرستاد که بانک سریع قبول کرد.',
        upvotes: 5,
        date: '۲۰۲۶-۰۵-۱۲'
      },
      {
        id: 'rep1_3',
        author: 'امیر قاسمی',
        content: 'خیلی عالی، لطفاً لوکیشن شعبه رو دقیقا برای من بفرستید. من هفته پیش بانک بیلبائو (BBVA) رفتم و متاسفانه قبول نکردند.',
        upvotes: 2,
        date: '۲۰۲۶-۰۵-۱۴'
      }
    ]
  },
  {
    id: 'post2',
    title: 'تفاوت‌های اساسی هزینه‌های اجاره خانه در بارسلون در مقابل والنسیا',
    content: 'بعد از دو سال زندگی در بارسلون، برای صرفه‌جویی مالی به والنسیا مهاجرت کردم. جالب است بدانید در بارسلون برای یک آپارتمان دوخوابه معمولی حداقل ۱۲۰۰ یورو پرداخت می‌کردم که الان همان شرایط را در منطقه سرسبز والنسیا با ۷۵۰ یورو اجاره کرده‌ام. اگر برای کار به صورت دورکار محدود به شهر خاصی نیستید حتماً والنسیا را مدنظر قرار دهید.',
    author: 'مریم صالحی',
    upvotes: 38,
    repliesCount: 2,
    category: 'housing',
    date: '۲۰۲۶-۰۵-۱۸',
    replies: [
      {
        id: 'rep2_1',
        author: 'بهزاد نژاد',
        content: 'آیا پیدا کردن کار محلی در والنسیا سخت‌تر از کاتالونیا است؟ سطح زبان چقدر تاثیر داره؟',
        upvotes: 11,
        date: '۲۰۲۶-۰۵-۱۹'
      },
      {
        id: 'rep2_2',
        author: 'مریم صالحی',
        content: 'برای کار محلی بله، بارسلون و مادرید بازار پویاتری برای کارهای حضوری دارند اما در والنسیا هم استارتاپ‌های تکنولوژی در حال رشد هستند. در کل تسلط به اسپانیایی (Castellano) در همه جا کلید کار است.',
        upvotes: 7,
        date: '۲۰۲۶-۰۵-۲۰'
      }
    ]
  },
  {
    id: 'post3',
    title: 'راهنمای ثبت نام به عنوان Autónomo (خویش‌فرما) در اسپانیا و تخفیف سال اول',
    content: 'دوستان خودشاغل، به یاد داشته باشید که در اسپانیا به عنوان یک فریلنسر تازه‌کار، می‌توانید از تعرفه ثابت ماهانه به میزان ۸۰ یورو (Tarifa Plana) برای کل سال اول تامین اجتماعی بهره‌مند شوید. حتماً از وکیل بپرسید تا اشتباهاً نرخ عادی ۳۰۰ یورویی را از ابتدا برایتان فعال نکنند.',
    author: 'علی رضوانی',
    upvotes: 31,
    repliesCount: 1,
    category: 'jobs',
    date: '۲۰۲۶-۰۵-۲۲',
    replies: [
      {
        id: 'rep3_1',
        author: 'مهسا تهرانی',
        content: 'واقعاً کاربردی بود علی آقا. این نرخ ثابت سال اول برای کسی که ویزای دیجیتال نومد گرفته هم اعمال میشه؟',
        upvotes: 4,
        date: '۲۰۲۶-۰۵-۲۳'
      }
    ]
  }
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'ev1',
    title: 'کنسرت بزرگ موسیقی ایرانی در مادرید (سالن تئاتر سالامانکا)',
    location: 'Teatro Salamanca, Madrid',
    date: '۲۵ ژوئن ۲۰۲۶',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=60',
    category: 'کنسرت و موسیقی',
    price: '۴۵ یورو'
  },
  {
    id: 'ev2',
    title: 'گردهمایی استارتاپ‌ها و متخصصان تکنولوژی فارسی‌زبان (بارسلون)',
    location: 'Barcelona Tech City (Carrer Pier 01)',
    date: '۱۲ ژوئیه ۲۰۲۶',
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=500&auto=format&fit=crop&q=60',
    category: 'شبکه‌سازی و کاریابی',
    price: 'رایگان (نیاز به رزرو)'
  },
  {
    id: 'ev3',
    title: 'نمایش فیلم سینمایی همایون به زبان اصلی به همراه زیرنویس اسپانیایی',
    location: 'Cine Yelmo Ideal, Madrid',
    date: '۰۵ ژوئیه ۲۰۲۶',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=60',
    category: 'اجتماعی و سینما',
    price: '۱۲ یورو'
  }
];

export const INITIAL_MARKETPLACE: MarketplaceItem[] = [
  {
    id: 'mkt1',
    title: 'تلویزیون هوشمند ال‌جی ۴۳ اینچ ۴K در حد نو',
    price: 180,
    location: 'مادرید - منطقه Salamanca',
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500&auto=format&fit=crop&q=60',
    contact: '@madrid_buyer',
    date: '۱۹ دقیقه پیش',
    category: 'لوازم خانگی'
  },
  {
    id: 'mkt2',
    title: 'اجاره اتاق دونفره شیک در آپارتمان مشترک (Piso Compartido)',
    price: 450,
    location: 'بارسلون - نزدیک ایستگاه Sants',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=500&auto=format&fit=crop&q=60',
    contact: '+34 611 222 999',
    date: '۲ ساعت پیش',
    category: 'املاک و اتاق'
  },
  {
    id: 'mkt3',
    title: 'دوچرخه شهری مارک Decathlon بسیار تمیز',
    price: 90,
    location: 'والنسیا - خیابان Blasco Ibáñez',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500&auto=format&fit=crop&q=60',
    contact: 'مسیج در تلگرام @Val_bike',
    date: '۱ روز پیش',
    category: 'ورزشی و تفریحی'
  }
];

export const INITIAL_DISCOUNTS: DiscountProduct[] = [
  {
    id: 'disc1',
    store: 'Mercadona',
    title: 'روغن زیتون فرابکر اسپانیایی (Aceite de Oliva Extra Virgen - 1L)',
    originalPrice: '۹.۵۰ €',
    discountedPrice: '۷.۸۰ €',
    category: 'مواد غذایی',
    validUntil: '۳۱ مه ۲۰۲۶',
    badge: 'تخفیف ویژه ۱۸٪'
  },
  {
    id: 'disc2',
    store: 'Carrefour',
    title: 'قهوه کپسولی نسپرسو بسته ۳۰ عددی فشرده',
    originalPrice: '۱۲.۲۰ €',
    discountedPrice: '۹.۹۹ €',
    category: 'سوپرمارکت',
    validUntil: '۰۵ ژوئن ۲۰۲۶',
    badge: 'پیشنهاد طلایی'
  },
  {
    id: 'disc3',
    store: 'MediaMarkt',
    title: 'هدفون بی‌سیم شیائومی Redmi Buds 5 با نویزکنسلینگ',
    originalPrice: '۳۹.۹۰ €',
    discountedPrice: '۲۷.۰۰ €',
    category: 'تکنولوژی',
    validUntil: '۲۸ مه ۲۰۲۶',
    badge: 'پرفروش‌ترین'
  }
];

export const RECYCLING_GUIDES = [
  {
    color: 'bg-blue-600',
    textColor: 'text-blue-900',
    borderColor: 'border-blue-200',
    containerName: 'Contenedor Azul (سطل آبی)',
    items: 'کاغذ، پوشه‌ها، جعبه‌های کارتنی مسطح، پاکت‌ها، روزنامه و مجلات.',
    notes: 'کارتن‌ها را کاملاً صاف کنید تا فضای کمتری بگیرند. هرگز پلاستیک داخل یا شیشه نیندازید.'
  },
  {
    color: 'bg-amber-400',
    textColor: 'text-amber-950',
    borderColor: 'border-amber-200',
    containerName: 'Contenedor Amarillo (سطل زرد)',
    items: 'بطری‌های پلاستیکی، قوطی‌های فلزی (کنسرو، نوشابه)، کارتن‌های نوع تتراپک (شیر و آبمیوه)، نایلون‌ها و فویل‌های آلومینیومی.',
    notes: 'قبل از انداختن قوطی‌های کنسرو، آن‌ها را اندکی شستشو دهید تا از بوی بد جلوگیری گردد.'
  },
  {
    color: 'bg-green-600',
    textColor: 'text-green-950',
    borderColor: 'border-green-200',
    containerName: 'Contenedor Verde (سطل سبز)',
    items: 'شیشه‌ها، بطری‌های شیشه‌ای نوشیدنی، ظروف شیشه‌ای سس، مربا و ادویه‌جات.',
    notes: 'درپوش‌های فلزی یا پلاستیکی شیشه‌ها را جداگانه در سطل زرد بیندازید. کریستال، لیوان معمولی یا سرامیک شکستنی ممنوع است.'
  },
  {
    color: 'bg-amber-800',
    textColor: 'text-amber-50',
    borderColor: 'border-amber-900',
    containerName: 'Contenedor Marrón (سطل قهوه‌ای / خاکستری)',
    items: 'پسماندهای مرطوب غذایی، تفاله قهوه و چای، پوست میوه و سبزیجات، دستمال کاغذی کثیف شده با مواد غذایی.',
    notes: 'پسماندهای آلی پس از جمع‌آوری تبدیل به کمپوست عالی جهت باغداری در اراضی اسپانیا می‌شوند.'
  }
];
