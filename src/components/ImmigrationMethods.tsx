import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { 
  Compass, 
  Briefcase, 
  GraduationCap, 
  TrendingUp, 
  Coins, 
  Users, 
  Search, 
  Sparkles, 
  Clock, 
  FileText, 
  CheckCircle2, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Calculator, 
  AlertTriangle, 
  Building, 
  Globe, 
  Heart, 
  ShieldCheck, 
  HelpCircle,
  MapPin,
  FlameKindling,
  Printer,
  Info
} from "lucide-react";

interface ServiceDetails {
  iran: string[];
  spain: string[];
}

interface VisaMethod {
  id: string;
  number: number;
  title: string;
  englishTitle: string;
  tagline: string;
  category: "lucrative" | "nomad" | "golden" | "study" | "work" | "family";
  imageUrl: string;
  monthlyIncomeRequired: number; // in EUR, 0 if not simple income
  capitalRequired: number; // in EUR
  canWork: boolean;
  processingTime: string;
  highlights: string[];
  requirements: string[];
  documents: string[];
  services: ServiceDetails;
  suitabilityScoreChecklist: string[];
}

interface ImmigrationMethodsProps {
  onOpenNomadPortal?: () => void;
  onOpenContact?: () => void;
}

export default function ImmigrationMethods({ onOpenNomadPortal, onOpenContact }: ImmigrationMethodsProps = {}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);
  
  // Quick Calculator state
  const [userIncome, setUserIncome] = useState<number>(2000);
  const [userCapital, setUserCapital] = useState<number>(20000);
  const [needsWorkPermission, setNeedsWorkPermission] = useState<boolean>(true);
  const [hasFamilyAlong, setHasFamilyAlong] = useState<boolean>(false);
  const [showCalculator, setShowCalculator] = useState<boolean>(false);

  // Self-Evaluation check states
  const [checkedRequirements, setCheckedRequirements] = useState<Record<string, string[]>>({});

  // 1. Interactive Document Checklist state (with localStorage persistence)
  const [preparedDocuments, setPreparedDocuments] = useState<Record<string, string[]>>(() => {
    try {
      const saved = localStorage.getItem("prepared_immigration_documents");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleDocumentPrepared = (visaId: string, doc: string) => {
    setPreparedDocuments((prev) => {
      const current = prev[visaId] || [];
      const updated = current.includes(doc)
        ? current.filter((d) => d !== doc)
        : [...current, doc];
      const next = { ...prev, [visaId]: updated };
      try {
        localStorage.setItem("prepared_immigration_documents", JSON.stringify(next));
      } catch (err) {
        console.error("Error saving prepared documents", err);
      }
      return next;
    });
  };

  // 2. Cost calculator states (card-specific)
  const [calcFamilyCount, setCalcFamilyCount] = useState<Record<string, number>>({});
  const [calcInsuranceTier, setCalcInsuranceTier] = useState<Record<string, boolean>>({});

  // Helper for Cost Calculations
  const calculateVisaCost = (visaId: string, familyCount: number, isPremiumInsurance: boolean) => {
    const baseCount = 1 + familyCount;
    let govFeePerPerson = 120;
    let translationBase = 200;
    let translationPerPerson = 80;
    let insurancePerPerson = 500;

    switch (visaId) {
      case "nlv":
        govFeePerPerson = 150;
        translationBase = 250;
        translationPerPerson = 100;
        insurancePerPerson = isPremiumInsurance ? 720 : 540;
        break;
      case "nomad":
        govFeePerPerson = 200;
        translationBase = 300;
        translationPerPerson = 120;
        insurancePerPerson = isPremiumInsurance ? 780 : 580;
        break;
      case "golden":
        govFeePerPerson = 500;
        translationBase = 400;
        translationPerPerson = 150;
        insurancePerPerson = isPremiumInsurance ? 850 : 650;
        break;
      case "study":
        govFeePerPerson = 80;
        translationBase = 150;
        translationPerPerson = 80;
        insurancePerPerson = isPremiumInsurance ? 480 : 360;
        break;
      case "work":
        govFeePerPerson = 250;
        translationBase = 350;
        translationPerPerson = 120;
        insurancePerPerson = isPremiumInsurance ? 780 : 580;
        break;
      case "family":
        govFeePerPerson = 120;
        translationBase = 200;
        translationPerPerson = 100;
        insurancePerPerson = isPremiumInsurance ? 700 : 520;
        break;
    }

    const govFeesTotal = govFeePerPerson * baseCount;
    const translationTotal = translationBase + (familyCount * translationPerPerson);
    const insuranceTotal = insurancePerPerson * baseCount;
    const grandTotal = govFeesTotal + translationTotal + insuranceTotal;

    return {
      govFeesTotal,
      translationTotal,
      insuranceTotal,
      grandTotal
    };
  };

  // 3. FAQ Accordion specific data & states
  const [openFaqIndex, setOpenFaqIndex] = useState<Record<string, number | null>>({});

  const toggleFaq = (visaId: string, index: number) => {
    setOpenFaqIndex((prev) => ({
      ...prev,
      [visaId]: prev[visaId] === index ? null : index
    }));
  };

  const visaFAQs: Record<string, { q: string; a: string }[]> = {
    nlv: [
      {
        q: "آیا در سال اول واقعاً هیچ جوره نمی‌توان در اسپانیا کار کرد؟",
        a: "خیر، با این ویزا در سال اول حق کار استخدامی در داخل اسپانیا ندارید. اما از سال دوم به بعد می‌توانید درخواست تبدیل اقامت به اقامت کاری یا کارآفرینی بدهید."
      },
      {
        q: "سپرده بانکی باید حتما در اسپانیا باشد یا در ایران هم قبول است؟",
        a: "نامه تمکن اولیه باید از ایران ارائه شود، اما پس از ورود به اسپانیا، داشتن حساب فعال با سپرده معتبر در بانک‌های معتبر اسپانیایی مثل Santander یا BBVA برای تمدیدهای بعدی حیاتی است."
      },
      {
        q: "آیا فرزندان بالای ۱۸ سال هم می‌توانند همراه ما باشند؟",
        a: "در قوانین جدید سال ۲۰۲۶، فرزندان مجرد وابسته مالی تا سن ۲۶ سال (مانند دانشجویان) به شرط اثبات عدم استقلال مالی می‌توانند به عنوان همراه پذیرفته شوند."
      }
    ],
    nomad: [
      {
        q: "آیا می‌توان برای شرکت‌های ایرانی به صورت دورکاری کار کرد؟",
        a: "خیر، کارفرماها یا مشتریان شما باید کاملاً خارج از اسپانیا باشند و مراجع مهاجرتی نیاز به اثبات تراکنش‌های بانکی مطمئن ارزی و فاقد تحریم دارند."
      },
      {
        q: "پروسه بررسی پرونده UGE چقدر طول می‌کشد؟",
        a: "در صورت اقدام مستقیم از داخل خاک اسپانیا (با ویزای توریستی شنگن)، پرونده آنلاین شما توسط اداره کل کارآفرینان (UGE) ظرف مدت ۱۵ الی ۳۰ روز کاری بررسی می‌گردد."
      },
      {
        q: "نرخ ترجیحی قانون بکهام (Beckham Law) چیست؟",
        a: "یک معافیت مالیاتی جذاب است که به مهاجران متخصص اجازه می‌دهد به جای مالیات تصاعدی (تا ۴۷٪)، تا سقف مشخصی مالیات ثابت ۲۴٪ بر درآمد خود پرداخت کنند."
      }
    ],
    golden: [
      {
        q: "آیا خرید ملک ۵۰۰ هزار یورویی کماکان معتبر است؟",
        a: "بله، خرید ملک با ارزش بیش از ۵۰۰ هزار یورو بدون وام بانکی، خرید سهام شرکت‌ها یا سپرده بانکی ۱ میلیون یورویی کماکان جزء مسیرهای صددرصد قانونی و معتبر در سال ۲۰۲۶ هستند."
      },
      {
        q: "آیا برای حفظ اقامت طلایی باید ۱۸۳ روز در سال در اسپانیا باشیم؟",
        a: "خیر! این بزرگترین مزیت ویزای طلایی است؛ شما نیازی به حضور فیزیکی مستمر ندارید و فقط کافیست سالی ۱ بار به اسپانیا سفر کنید تا اقامتتان باطل نشود."
      }
    ],
    study: [
      {
        q: "آیا با ویزای تحصیلی اجازه کار داریم؟",
        a: "بله، دانشجویان در اسپانیا اجازه کار پاره‌وقت خودکار تا ۳۰ ساعت در هفته را دارند، به شرطی که زمان کار با ساعات کلاس‌های آموزشی تداخل نداشته باشد."
      },
      {
        q: "آیا محدودیت سنی برای کالج زبان وجود دارد؟",
        a: "محدودیت قانونی مشخصی نیست، اما سفارت اسپانیا در تهران برای متقاضیان دوره‌های زبان بالای ۳۵ الی ۴۰ سال سخت‌گیری بیشتری اعمال می‌کند."
      }
    ],
    work: [
      {
        q: "آیا بدون داشتن پیشنهاد کاری (Job Offer) می‌توان اقدام کرد؟",
        a: "برای ویزای کاری استخدامی حتماً باید کارفرمای اسپانیایی پرونده شما را در اداره کار ثبت کند. اما برای ویزای استارتاپی، نیازی به کارفرما نیست و ایده نوآورانه شما کافی است."
      },
      {
        q: "شرط تایید نهاد ENISA چیست؟",
        a: "طرح استارتاپ شما باید نوآورانه، دارای ارزش افزوده بالا برای اقتصاد اسپانیا، پتانسیل اشتغال‌زایی و مقیاس‌پذیری فنی مناسب باشد تا تاییدیه این سازمان را بگیرد."
      }
    ],
    family: [
      {
        q: "بازرسی مسکن توسط شهرداری برای چیست؟",
        a: "کارشناس شهرداری اسپانیا به خانه شما می‌آید تا مطمئن شود خانه دارای متراژ، اتاق خواب کافی و بهداشت مناسب برای اسکان همسر و فرزندان شماست."
      },
      {
        q: "همسر الحاق شده چه زمانی اجازه کار دارد؟",
        a: "به محض صادر شدن کارت اقامت فیزیکی (TIE) همسر ملحق شده، وی اجازه کار تمام وقت استخدامی یا خوداشتغالی قانونی در اسپانیا را خواهد داشت."
      }
    ]
  };

  // 4. Printing state
  const [printingVisa, setPrintingVisa] = useState<VisaMethod | null>(null);

  const triggerPrint = (visa: VisaMethod) => {
    setPrintingVisa(visa);
    setTimeout(() => {
      window.print();
    }, 150);
  };

  const visaMethods: VisaMethod[] = [
    {
      id: "nlv",
      number: 1,
      title: "ویزای تمکن مالی",
      englishTitle: "Non-Lucrative Visa (NLV)",
      tagline: "ایده‌آل برای افرادی با درآمد غیرفعال قوی که قصد کار در اسپانیا را ندارند.",
      category: "lucrative",
      imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=80",
      monthlyIncomeRequired: 2400,
      capitalRequired: 28800,
      canWork: false,
      processingTime: "۳ تا ۶ ماه",
      highlights: [
        "عدم نیاز به خرید ملک سنگین یا سرمایه‌گذاری پرخطر",
        "امکان همراهی اعضای خانواده از اولین روز ورود",
        "بدون نیاز به ارائه مدرک زبان انگلیسی یا اسپانیایی",
        "معافیت از بیمه عمومی کارآفرینی"
      ],
      requirements: [
        "اثبات درآمد ماهیانه غیرفعال مستمر (مانند اجاره ملک، حقوق بازنشستگی یا سود سهام مطمئن) معادل ۴۰۰٪ شاخص معیشتی IPREM (حدود ۲,۴۰۰ یورو برای متقاضی اصلی در سال ۲۰۲۶).",
        "اثبات وجود حداقل مبلغ ۲۸,۸۰۰ یورو (۴۰۰٪ شاخص IPREM سالیانه) در حساب بانکی اسپانیا یا ایران به عنوان پشتوانه نقدینگی متقاضی اصلی.",
        "برای هر همراه اضافی، اثبات ۱۰۰٪ شاخص IPREM معادل حدود ۶۰۰ یورو در ماه درآمد یا ۷,۲۰۰ یورو سپرده سالیانه دیگر ضروری است.",
        "حضور فیزیکی در اسپانیا حداقل ۱۸۳ روز در سال (که منجر به اقامت مالیاتی می‌شود).",
        "عدم وجود سوء‌سابقه کیفری در ۵ سال گذشته در ایران و کشورهای محل اقامت قبلی.",
        "تهیه بیمه درمانی خصوصی جامع از شرکت‌های معتبر داخل اسپانیا بدون فرانشیز."
      ],
      documents: [
        "پاسپورت معتبر با حداقل ۱۲ ماه اعتبار و کپی تمام صفحات آن.",
        "شناسنامه و کارت ملی متقاضی و همراهان با ترجمه رسمی و تایید دادگستری و وزارت خارجه ممهور به مهر آپوستیل.",
        "گواهی تمکن مالی لاتین صادر شده توسط بانک‌های ایران به همراه گردش حساب ۶ ماهه قوی.",
        "اسناد رسمی مالکیت ملک به همراه اجاره‌نامه‌های رسمی ثبتی تایید شده جهت اثبات منبع درآمد غیرفعال.",
        "گواهی رسمی عدم سوء‌پیشینه با تایید سفارت و آپوستیل معتبر.",
        "گواهی سلامت پزشکی رسمی مبنی بر عدم ابتلا به بیماری‌های واگیردار بین‌المللی بر اساس مقررات بهداشتی سال ۲۰۰۵.",
        "قرارداد رسمی بیمه درمانی خصوصی اسپانیایی تمام‌کاور (بدون Copago)."
      ],
      services: {
        iran: [
          "ارزیابی دقیق مدارک مالی، اسناد اجاره و چیدمان بهینه حساب‌های بانکی برای کسب تاییدیه پرونده در سفارت تهران",
          "ترجمه رسمی حقوقی تمام مدارک توسط مترجمان قسم‌خورده رسمی وزارت امور خارجه اسپانیا (Traducción Jurada)",
          "صدور و فعال‌سازی فوری بیمه درمانی مجاز بدون فرانشیز و دوره انتظار مستقیم از نمایندگی‌های مجاز اسپانیایی",
          "تنظیم چک‌لیست نهایی مدارک و رزرو وقت مصاحبه و انگشت‌نگاری در دفاتر کارگزاری سفارت اسپانیا (BLS Tehran)"
        ],
        spain: [
          "اخذ فوری گواهی ثبت‌نام شهرداری (Empadronamiento) در لوکیشن انتخابی شما در شهرهای مادرید، بارسلون، والنسیا یا مالاگا",
          "گرفتن وقت‌های تضمینی انگشت‌نگاری اداره پلیس (Cita Previa TIE) برای دریافت کارت فیزیکی اقامت",
          "همراهی مترجم و نماینده حقوقی فارسی‌زبان اسپانیانشین در مراجع دولتی اسپانیا جهت سهولت انگشت‌نگاری",
          "پشتیبانی در باز کردن حساب‌های جاری ممتاز در معتبرترین بانک‌های کشور اسپانیا مانند BBVA و Santander"
        ]
      },
      suitabilityScoreChecklist: [
        "منبع درآمد ماهانه غیرفعال بالای ۲,۴۰۰ یورو دارم (اجاره ملک، سود سپرده، سود سهام، حقوق بازنشستگی).",
        "سپرده نقدینگی معادل حداقل ۲۸,۸۰۰ یورو در حساب شخصی برای متقاضی اصلی دارم.",
        "آمادگی حضور حداقل ۱۸۳ روز در سال در خاک اسپانیا را دارم.",
        "قصد ندارم بلافاصله در استخدام شرکت‌های داخلی اسپانیا کار کنم.",
        "دارای سوء‌پیشینه کیفری در ۵ سال گذشته نیستم."
      ]
    },
    {
      id: "nomad",
      number: 2,
      title: "ویزای دیجیتال نومد",
      englishTitle: "Digital Nomad Visa",
      tagline: "مخصوص متخصصان، فریلنسرها و کارمندانی که از راه دور برای شرکت‌های خارجی کار می‌کنند.",
      category: "nomad",
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=80",
      monthlyIncomeRequired: 2849,
      capitalRequired: 0,
      canWork: true,
      processingTime: "۱ تا ۳ ماه (۲ تا ۲.۵ ماه میانگین)",
      highlights: [
        "امکان کار و درآمد ارزی قانونی همزمان با زندگی در اسپانیا",
        "امکان اقدام مستقیم و سریع از داخل خاک اسپانیا با ویزای توریستی",
        "صدور کارت اقامت ۳ ساله از همان ابتدا (در صورت ثبت در خاک)",
        "برخورداری از نرخ‌های ویژه کاهش مالیاتی (قانون بکهام / ۲۴٪ ثابت)"
      ],
      requirements: [
        "اثبات درآمد ماهانه حداقل ۲۰۰٪ دستمزد ملی اسپانیا (SMI) که در سال ۲۰۲۶ معادل ۲,۸۴۹ یورو برای متقاضی اصلی است (بر مبنای SMI سالانه ۱۷,۰۹۴ یورو).",
        "اثبات همکاری مستمر با شرکت‌های خارج از اسپانیا با حداقل ۳ ماه سابقه کاری مستند و ثبت شرکت کارفرما بیش از ۱ سال پیش.",
        "ارائه رضایت‌نامه رسمی کارفرما یا قراردادهای معتبر فریلنسری که صراحتاً اجازه کار از راه دور در خاک اسپانیا را قید کند.",
        "داشتن مدرک تحصیلی لیسانس به بالا مرتبط با رشته یا اثبات حداقل ۳ سال تجربه کاری در حوزه مورد نظر."
      ],
      documents: [
        "قرارداد رسمی همکاری با شرکت‌های بین‌المللی غیر اسپانیایی.",
        "رضایت‌نامه ممهور به مهر شرکت خارجی که تایید کند شما مجاز به انجام وظایف به صورت دورکاری در اسپانیا هستید.",
        "پرینت ۳ تا ۶ ماهه حساب بانکی حاوی تراکنش‌های مستمر حقوق دریافتی ماهیانه.",
        "رزومه حرفه‌ای مکتوب به زبان انگلیسی یا اسپانیایی به همراه کپی مدارک تحصیلی آپوستیل شده.",
        "گواهی تایید ثبت قانونی و فعال بودن شرکت کارفرما در کشور مبدا.",
        "گواهی عدم سوء‌پیشینه آپوستیل شده."
      ],
      services: {
        iran: [
          "مشاوره در زمینه اصلاح و تنظیم قراردادهای فریلنسری یا قرارداد کار برای انطباق کامل با کدهای مراجع مهاجرت اسپانیا",
          "بررسی رزومه و تهیه مستندات سابقه کاری حرفه‌ای به منظور تایید بی‌نقص سطح دانش فنی متقاضی",
          "ترجمه رسمی قسم‌خورده مدارک هویتی و سوابق شرکت‌های کارفرما به زبان اسپانیایی"
        ],
        spain: [
          "ثبت پرونده تخصصی شما به صورت کاملاً آنلاین در اداره کل کارآفرینان بزرگ مادرید (UGE-CE) جهت اخذ اقامت ۳ ساله مستقیم",
          "اخذ سریع شماره شناسایی مهاجرین (NIE) و ثبت کدهای تامین اجتماعی رسمی (Seguridad Social) در اسپانیا",
          "مشاوره فوق تخصصی مالیاتی جهت بهره‌مندی از نرخ ترجیحی مالیات بر درآمد (قانون بکهام با مالیات ثابت جذاب)",
          "نوبت‌دهی VIP اداره پلیس و همراهی تا تحویل کارت اقامت فیزیکی"
        ]
      },
      suitabilityScoreChecklist: [
        "درآمد ماهیانه ثابت بالای ۲,۶۴۰ یورو از منابع غیر اسپانیایی دارم.",
        "دارای لپ‌تاپ و توانایی کامل کار تخصصی به صورت آنلاین و دورکاری هستم.",
        "قرارداد رسمی فعال با یک یا چند شرکت خارجی با قدمت بیش از ۳ ماه دارم.",
        "دارای مدرک تحصیلی معتبر دانشگاهی یا حداقل ۳ سال سابقه کار تخصصی قابل اثبات هستم.",
        "می‌خواهم همزمان با زندگی در اسپانیا، اجازه کار قانونی و آزاد ارزی داشته باشم."
      ]
    },
    {
      id: "golden",
      number: 3,
      title: "ویزای طلایی (سرمایه‌گذاری)",
      englishTitle: "Golden Visa",
      tagline: "مسیر طلایی و فوق‌العاده سریع برای سرمایه‌گذاران مرفه بدون نیاز به اقامت دائم فیزیکی.",
      category: "golden",
      imageUrl: "https://images.unsplash.com/photo-1543051932-6ef9fecfbc80?w=600&auto=format&fit=crop&q=80",
      monthlyIncomeRequired: 0,
      capitalRequired: 1000000,
      canWork: true,
      processingTime: "۱۵ تا ۳۰ روز",
      highlights: [
        "عدم نیاز به حضور مستمر فیزیکی در اسپانیا (فقط ۱ بار سفر در سال کافی است)",
        "سریع‌ترین و لوکس‌ترین فرآیند صدور مجوز اقامت در کل اتحادیه اروپا",
        "حق کار تمام‌وقت آزاد هم برای متقاضی اصلی و هم برای تمام اعضای همراه خانواده",
        "امکان الحاق فرزندان بالای ۱۸ سال وابسته و والدین سالخورده از همان روز اول"
      ],
      requirements: [
        "سرمایه‌گذاری حداقل ۱ میلیون یورو در سپرده‌های بانکی موسسات مالی اسپانیا یا خرید سهام شرکت‌های فعال اسپانیایی.",
        "یا خرید اوراق قرضه دولتی اسپانیا به ارزش حداقل ۲ میلیون یورو.",
        "اثبات منبع قانونی و شفاف انتقال سرمایه به بانک‌های اروپایی.",
        "داشتن تمکن مالی جانبی کافی برای معیشت خانواده بدون نیاز به کار در اسپانیا (هرچند حق کار دارند)."
      ],
      documents: [
        "گواهی رسمی کارگزاری بورس یا بانک مرکزی اسپانیا مبنی بر تایید انجام سرمایه‌گذاری به مبالغ مصوب قانون.",
        "سند انتقال حواله‌های ارزی مطمئن نشان‌دهنده مسیر قانونی ورود پول به اتحادیه اروپا.",
        "پاسپورت معتبر، گواهی عدم سوء‌پیشینه آپوستیل شده و گواهی سلامت پزشکی.",
        "ترجمه رسمی قسم‌خورده اسناد رابطه خانوادگی (شناسنامه‌ها و سند ازدواج) همراه با آپوستیل."
      ],
      services: {
        iran: [
          "همکاری مستقیم با صرافی‌های معتبر و شبکه بانکی بین‌المللی جهت تسهیل انتقال کاملاً ایمن و قانونی سرمایه‌های سنگین",
          "مشاوره و چیدمان پرونده‌های تمکن فرعی جهت تایید هویت و صلاحیت مالی متقاضی در مراجع بین‌المللی",
          "ترجمه رسمی فوری اسناد و اخذ آپوستیل‌های دادگستری و وزارت خارجه بدون نوبت"
        ],
        spain: [
          "ارتباط با بهترین موسسات مالی و بانکداری خصوصی اسپانیا (Private Banking) جهت افتتاح حساب کارگزاری و خرید بورس",
          "ثبت سریع پرونده سرمایه‌گذاری در مادرید با وکالتنامه رسمی بدون نیاز به حضور فیزیکی متقاضی در مراحل اولیه",
          "اخذ سریع اقامت ۳ ساله خانواده و پیگیری ویژه پرونده‌های فرزندان وابسته دانشجو تا سنین بالا",
          "پشتیبانی همه‌جانبه حقوقی، ثبتی و مالیاتی سالیانه در اسپانیا توسط وکلای اسپانیایی مقیم"
        ]
      },
      suitabilityScoreChecklist: [
        "توانایی انتقال و سرمایه‌گذاری حداقل ۱ میلیون یورو پول نقد در حساب‌های اسپانیا را دارم.",
        "نمی‌خواهم مجبور به حضور فیزیکی ۱۸۳ روزه در سال باشم (برای فرار از مالیات جهانی بر درآمد).",
        "تمایل دارم کل اعضای خانواده‌ام (حتی فرزندان بزرگ‌تر و والدینم) همزمان اقامت و حق کار بگیرند.",
        "خواهان سریع‌ترین روش اخذ اقامت در اتحادیه اروپا هستم.",
        "منبع منشأ سرمایه من کاملاً قانونی، شفاف و مستند است."
      ]
    },
    {
      id: "study",
      number: 4,
      title: "ویزای تحصیلی اسپانیا",
      englishTitle: "Student Visa",
      tagline: "مسیری سریع، کم‌هزینه و پرطرفدار برای ورود به دانشگاه‌ها و بازار کار پیشرفته اروپا.",
      category: "study",
      imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop&q=80",
      monthlyIncomeRequired: 650,
      capitalRequired: 7200,
      canWork: true,
      processingTime: "۱ تا ۲ ماه",
      highlights: [
        "ساده‌ترین شرایط اخذ اقامت اولیه بدون نیاز به رزومه پیچیده مالی",
        "حق کار پاره‌وقت خودکار در حین تحصیل (تا ۳۰ ساعت در هفته)",
        "امکان تبدیل به اقامت کاری در اسپانیا پس از فارغ‌التحصیلی یا معادل‌سازی",
        "دسترسی به آموزش باکیفیت دانشگاهی اروپایی با هزینه‌های بسیار مناسب"
      ],
      requirements: [
        "اخذ پذیرش رسمی از دانشگاه‌ها، مدارس عالی یا کالج‌های معتبر زبان اسپانیایی تایید شده توسط مراجع دولتی.",
        "دوره آموزشی انتخابی باید حداقل ۲۰ ساعت کلاس در هفته داشته باشد.",
        "اثبات تمکن مالی کافی برای کل مدت تحصیل (حداقل معادل ۱۰۰٪ شاخص IPREM که حدود ۷,۲۰۰ یورو برای ۱ سال تحصیل است).",
        "ارائه مدرک اسکان معتبر در شهر مقصد (قرارداد خوابگاه دانشجویی، اجاره‌نامه مسکن یا گواهی معتبر اسکان)."
      ],
      documents: [
        "نامه پذیرش رسمی (Carta de Admisión) صادر شده توسط مرکز آموزشی معتبر در اسپانیا.",
        "برنامه درسی تفصیلی دوره و تاییدیه پرداخت هزینه‌های ثبت‌نام کالج.",
        "گواهی تمکن مالی به زبان انگلیسی نشان‌دهنده سپرده معادل حداقل ۷,۲۰۰ یورو.",
        "اجاره‌نامه رسمی اتاق یا خانه یا تاییدیه رزرو قطعی خوابگاه دانشجویی.",
        "بیمه درمانی ویژه دانشجویی تمام‌کاور اسپانیایی بدون فرانشیز.",
        "گواهی عدم سوء‌پیشینه آپوستیل شده و گواهی پزشکی سلامت."
      ],
      services: {
        iran: [
          "اخذ پذیرش تضمینی و رسمی از کالج‌های معتبر زبان اسپانیایی در برترین شهرهای اسپانیا (مادرید، بارسلون، والنسیا و آلیکانته)",
          "نگارش و ادیت حرفه‌ای انگیزه‌نامه تحصیلی (SOP) و رزومه متقاضی بر اساس استانداردهای سخت‌گیرانه افسران پرونده سفارت",
          "صدور و ارسال بیمه دانشجویی تایید شده سفارت اسپانیا با بهترین قیمت‌های دانشجویی مصوب",
          "تکمیل پرونده، پر کردن فرم‌های ویزای ملی تحصیلی و هماهنگی نوبت ثبت پرونده"
        ],
        spain: [
          "کمک به یافتن اتاق یا هم‌خانه‌ای‌های مطمئن دانشجویی و ثبت برگه امپادرونامیینتو شهرداری",
          "اقدام برای دریافت کارت فیزیکی دانشجویی اسپانیا (کارت Nie دانشجو - Tarjeta de Estudiante)",
          "مشاوره و پشتیبانی حقوقی در تمدیدهای سالیانه ویزای تحصیلی از داخل خاک اسپانیا به صورت آنلاین",
          "راهنمایی صفر تا صد و وکالت قانونی جهت تبدیل اقامت تحصیلی به اقامت کاری تمام‌وقت (Modificación de Estudiante a Trabajo) پس از اتمام تحصیل"
        ]
      },
      suitabilityScoreChecklist: [
        "علاقه‌مند به یادگیری زبان اسپانیایی یا تحصیل در رشته‌های دانشگاهی اروپا هستم.",
        "حداقل سپرده مالی معادل ۷,۲۰۰ یورو برای ارائه به سفارت را دارم.",
        "خواهان روشی اقتصادی و سریع برای ورود قانونی به خاک اسپانیا و شنگن هستم.",
        "می‌خواهم در حین تحصیل کار پاره‌وقت قانونی داشته باشم تا هزینه‌های خود را پوشش دهم.",
        "پذیرش رسمی یا قصد ثبت‌نام در یک دوره آموزشی معتبر ۲۰ ساعته در هفته را دارم."
      ]
    },
    {
      id: "work",
      number: 5,
      title: "ویزای کاری و کارآفرینی",
      englishTitle: "Work / Startup Visa",
      tagline: "جهت متخصصان ماهر دارای پیشنهاد شغلی یا کارآفرینانی با ایده‌های نوآورانه.",
      category: "work",
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80",
      monthlyIncomeRequired: 0,
      capitalRequired: 0,
      canWork: true,
      processingTime: "۳ تا ۶ ماه",
      highlights: [
        "حقوق و مزایای قانونی کامل مطابق با قوانین پیشرفته وزارت کار اسپانیا",
        "امکان کسب اقامت دائم اتحادیه اروپا (بلو کارت) برای تخصص‌های بالا",
        "امکان راه‌اندازی کسب‌وکار خود اشتغالی مستقل (Autónomo)",
        "برخورداری از حمایت‌های دولتی و اعتبارات استارتاپی در صورت پذیرش ایده"
      ],
      requirements: [
        "داشتن یک پیشنهاد شغلی رسمی (Job Offer) از یک کارفرمای مجاز اسپانیایی که فاقد نیروی جایگزین در کل اتحادیه اروپا باشد.",
        "یا داشتن رزومه فوق‌تخصصی در رشته‌های مورد نیاز شدید اسپانیا جهت ویزای نخبگان (Highly Skilled Professional).",
        "یا طراحی و ارائه بیزینس پلن (طرح توجیهی اقتصادی) بسیار قوی برای ویزای استارتاپی که به تایید نهاد ENISA در اسپانیا برسد.",
        "تطبیق و هومولوگاسیون مدارک تحصیلی تخصصی متقاضی بر اساس قوانین دولتی اسپانیا."
      ],
      documents: [
        "پیشنهاد شغلی یا قرارداد کار رسمی امضا شده با ذکر حقوق و ساعت کار قانونی.",
        "تاییدیه اولیه صادر شده از اداره مهاجرت و وزارت کار اسپانیا (Autorización de Trabajo).",
        "رزومه کاری تفصیلی به همراه مدارک سابقه‌های بیمه‌ای مکتوب.",
        "طرح توجیهی اقتصادی تایید شده توسط انجمن کارآفرینان (برای کارآفرینی و استارتاپ).",
        "گواهی هومولوگاسیون یا تاییدیه مدارک تحصیلی دانشگاهی صادر شده توسط وزارت علوم اسپانیا.",
        "گواهی عدم سوء‌پیشینه آپوستیل شده."
      ],
      services: {
        iran: [
          "ارزیابی صلاحیت رزومه‌های مهندسی، پزشکی و فنی جهت انطباق با لیست مشاغل دارای کمبود شدید نیرو در اسپانیا",
          "نگارش و تدوین طرح‌های توجیهی اقتصادی (Business Plan) منطبق بر کدهای تجاری کشور اسپانیا",
          "کمک به مکاتبات و سابمیت پرونده در پلتفرم‌های بین‌المللی ارزیابی استارتاپی مراجع ذی‌صلاح"
        ],
        spain: [
          "پیگیری مستقیم و وکلای پایه یک پرونده‌های کارآفرینی در وزارت صنایع و پلتفرم دولتی شتاب‌دهنده ENISA",
          "اخذ تاییدیه کار با نام (Autorización de Residencia y Trabajo) از ادارات مربوطه در شهرهای اسپانیا",
          "تکمیل کدهای اداری تامین اجتماعی، افتتاح حساب کاربری مالیاتی کارفرما و خوداشتغالی (Alta de Autónomo)",
          "نوبت‌دهی انگشت‌نگاری و صدور کارت اقامت کاری ۳ ساله قابل تمدید"
        ]
      },
      suitabilityScoreChecklist: [
        "دارای پیشنهاد شغلی (Job Offer) معتبر از یک کارفرمای مقیم اسپانیا هستم.",
        "رزومه بسیار قوی تخصص فنی، مهندسی یا برنامه‌نویسی در سطح بین‌المللی دارم.",
        "یک ایده خلاقانه یا کسب‌وکار نوآورانه برای راه‌اندازی استارتاپ در اروپا دارم.",
        "خواستار اقامت کاری طولانی مدت با پرداخت حق بیمه و بازنشستگی اسپانیایی هستم.",
        "مدرک تحصیلی من آماده ارزیابی و معادل‌سازی در وزارت علوم اسپانیا است."
      ]
    },
    {
      id: "family",
      number: 6,
      title: "ویزای همراه و پیوست خانواده",
      englishTitle: "Family Reunification Visa",
      tagline: "الحاق ایمن و قانونی اعضای خانواده به فرد دارای اقامت قانونی مقیم اسپانیا.",
      category: "family",
      imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&auto=format&fit=crop&q=80",
      monthlyIncomeRequired: 0,
      capitalRequired: 0,
      canWork: true,
      processingTime: "۲ تا ۴ ماه",
      highlights: [
        "افزایش سن فرزندان مجرد وابسته از ۱۸ سال به ۲۶ سال در قوانین جدید ۲۰۲۶",
        "امکان پیوستن پدربزرگ‌ها و مادربزرگ‌ها تحت شرایط معیشتی انسانی تسهیل شده",
        "اعطای حق کار سریع و قانونی به همسر الحاق شده در خاک اسپانیا",
        "حفظ کانون گرم خانواده همگام با مسیر اقامت و شهروندی اروپا"
      ],
      requirements: [
        "متقاضی اصلی باید حداقل ۱ سال اقامت قانونی تمدید شده داشته باشد (مگر در ویزای طلایی یا نومد که همزمان اقدام می‌شود).",
        "اثبات تمکن مالی کافی برای حمایت از کل اعضای خانواده (حدود ۱۵۰٪ شاخص IPREM برای همراه اول و ۵۰٪ مازاد برای هر همراه دیگر).",
        "داشتن مسکن مناسب و تایید شده توسط شهرداری محلی اسپانیا (نیاز به بازرسی حضوری شهرداری از خانه دارد).",
        "روابط خانوادگی باید کاملاً واقعی و مستند به مدارک رسمی ثبت شده باشد."
      ],
      documents: [
        "کارت اقامت معتبر و تمدید شده متقاضی اصلی در اسپانیا (TIE).",
        "سند رسمی ازدواج و شناسنامه‌های کلیه همراهان با ترجمه رسمی قسم‌خورده و ممهور به مهر آپوستیل وزارت امور خارجه.",
        "گزارش رسمی تایید مسکن مناسب (Informe de Vivienda Adecuada) صادر شده توسط شهرداری منطقه سکونت در اسپانیا.",
        "گواهی‌های تمکن مالی، فیش‌های حقوقی اخیر (Nóminas) یا اظهارنامه‌های مالیاتی قوی متقاضی اصلی در اسپانیا.",
        "گواهی عدم سوء‌پیشینه همراهان بالای ۱۸ سال و بیمه درمانی تمام‌کاور اسپانیایی برای کلیه اعضا."
      ],
      services: {
        iran: [
          "مشاوره تخصصی در جمع‌آوری و چیدمان مدارک اثبات رابطه عاطفی واقعی، جهت پیشگیری از ریجکتی به بهانه‌های صوری بودن ازدواج",
          "ترجمه رسمی قسم‌خورده شناسنامه‌ها و سند ازدواج به صورت فوری در مترجمان رسمی اسپانیا",
          "هماهنگی نوبت ویزای الحاق خانواده در دفاتر کارگزاری BLS در تهران"
        ],
        spain: [
          "ارائه درخواست رسمی به شهرداری جهت بازدید کارشناس از منزل شما و اخذ گواهی مسکن مناسب (Informe de Adecuación de la Vivienda)",
          "ثبت و پیگیری پرونده الحاق در اداره مهاجرت اسپانیا (Extranjería) تا صدور برگه تاییدیه نهایی (Resolución Favorable)",
          "اخذ نوبت انگشت‌نگاری و صدور کارت اقامت TIE برای همسر و فرزندان در اداره پلیس ملی اسپانیا"
        ]
      },
      suitabilityScoreChecklist: [
        "یکی از اعضای درجه یک خانواده من دارای اقامت قانونی و معتبر در اسپانیا است.",
        "توانایی اثبات تمکن مالی بر اساس شاخص معیشتی جهت حمایت از همراهان را داریم.",
        "منزلی با فضا و شرایط مناسب متناسب با تعداد اعضای خانواده در اسپانیا اجاره کرده‌ایم.",
        "دارای مدارک رسمی و ثبتی معتبر (سند ازدواج، شناسنامه) با ترجمه آپوستیل شده هستیم.",
        "می‌خواهم همسرم در اسپانیا اجازه کار رسمی و فرزندانم حق تحصیل رایگان داشته باشند."
      ]
    }
  ];

  // Quick Matcher calculations
  const recommendedVisa = useMemo(() => {
    let bestMatch: VisaMethod | null = null;
    let highestScore = -1;

    for (const visa of visaMethods) {
      let score = 0;

      // Income check
      if (visa.monthlyIncomeRequired > 0) {
        if (userIncome >= visa.monthlyIncomeRequired) {
          score += 40;
        } else {
          score -= 30; // Penalize if doesn't meet minimum income
        }
      }

      // Capital check
      if (visa.capitalRequired > 0) {
        if (userCapital >= visa.capitalRequired) {
          score += 40;
        } else {
          score -= 40; // High capital required but user lacks it
        }
      }

      // Work permission check
      if (needsWorkPermission) {
        if (visa.canWork) score += 20;
        else score -= 10;
      } else {
        if (!visa.canWork) score += 20;
      }

      // Family check
      if (hasFamilyAlong) {
        if (visa.category === "golden" || visa.category === "lucrative" || visa.category === "family") {
          score += 15;
        }
      }

      // Special Golden Visa match
      if (visa.category === "golden" && userCapital >= 1000000) {
        score += 50;
      }

      if (score > highestScore) {
        highestScore = score;
        bestMatch = visa;
      }
    }

    return bestMatch;
  }, [userIncome, userCapital, needsWorkPermission, hasFamilyAlong]);

  // Handle requirement check toggle
  const toggleRequirementCheck = (visaId: string, req: string) => {
    setCheckedRequirements((prev) => {
      const current = prev[visaId] || [];
      const updated = current.includes(req)
        ? current.filter((r) => r !== req)
        : [...current, req];
      return { ...prev, [visaId]: updated };
    });
  };

  const getEligibilityPercentage = (visa: VisaMethod) => {
    const checked = checkedRequirements[visa.id] || [];
    const total = visa.suitabilityScoreChecklist.length;
    return Math.round((checked.length / total) * 100);
  };

  const filteredMethods = visaMethods.filter((visa) => {
    const matchesSearch = 
      visa.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visa.englishTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visa.tagline.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === "all" || visa.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div id="immigration-methods-section" className="space-y-9 text-right" dir="rtl">
      
      {/* Premium Hero Title Block with Spain colors and modern glass backdrop */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 rounded-[2.5rem] p-8 md:p-12 text-white relative overflow-hidden border border-slate-800 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-650 via-amber-500 to-red-650" />
        
        <div className="relative z-10 space-y-6 max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-red-550 to-amber-500 text-white font-black text-[10px] md:text-xs px-4 py-1.5 rounded-full uppercase tracking-wider border border-red-500/30">
            <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
            <span>راهنمای جامع، رسمی و فوق‌العاده هوشمند مهاجرت به اسپانیا - سال ۲۰۲۶</span>
          </span>
          
          <h2 className="text-2xl md:text-4xl font-black leading-tight bg-gradient-to-r from-white via-slate-100 to-amber-200 bg-clip-text text-transparent">
            روش‌های مهاجرتی قانونی و دریافت اقامت دائم اسپانیا
          </h2>
          
          <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-semibold max-w-2xl">
            اسپانیا به دلیل کیفیت بالای زندگی، آب‌وهوای بی‌نظیر مدیترانه‌ای، خدمات رفاهی و اجتماعی عالی و دسترسی بدون مرز به بازارهای بزرگ اتحادیه اروپا، همواره یکی از محبوب‌ترین مقاصد برای هموطنان است. در این پورتال تمام مسیرهای قانونی دریافت کارت اقامت فیزیکی (TIE) به همراه جزییات مدارک، شرایط، زمان‌بندی دقیق و خدمات انحصاری دپارتمان اسپانیانشین در تهران و اسپانیا برای شما به تصویر کشیده شده است.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => setShowCalculator(!showCalculator)}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black px-6 py-3.5 rounded-2xl flex items-center gap-2.5 transition-all duration-300 shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer"
            >
              <Calculator className="w-4 h-4 text-slate-950" />
              <span>ماشین حساب سنجش سریع روش اقامتی</span>
            </button>
            <button
              type="button"
              onClick={() => document.getElementById("methods-list")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-white/10 hover:bg-white/15 border border-white/10 text-white text-xs font-black px-6 py-3.5 rounded-2xl flex items-center gap-2.5 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-red-500" />
              <span>مشاهده مستقیم کارتها</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Instant Matcher Calculator Box */}
      {showCalculator && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-amber-50/70 to-orange-50/40 border border-amber-200/60 rounded-3xl p-6 md:p-8 shadow-sm space-y-6 relative"
        >
          <div className="absolute top-4 left-4">
            <button 
              onClick={() => setShowCalculator(false)}
              className="w-8 h-8 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-950 flex items-center justify-center text-xs font-black cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex items-center gap-3 border-b border-amber-200/50 pb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-base md:text-lg">ماشین حساب هوشمند پیشنهاد روش اقامت اسپانیا</h3>
              <p className="text-xs text-slate-500 font-extrabold mt-0.5">بر اساس ورودی‌های مالی و شرایط فردی خود، بهترین گزینه را پیدا کنید.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
            {/* Income Slider */}
            <div className="space-y-2 bg-white/65 p-4 rounded-2xl border border-slate-200/60 shadow-tiny">
              <label className="block text-xs font-black text-slate-800">
                درآمد ماهیانه یورو (یا معادل ریالی):
              </label>
              <div className="flex justify-between items-center text-xs font-mono font-black text-amber-650">
                <span>{userIncome.toLocaleString()} EUR</span>
              </div>
              <input
                type="range"
                min="0"
                max="10000"
                step="200"
                value={userIncome}
                onChange={(e) => setUserIncome(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400 font-bold block">برای تمکن مالی حداقل ۲,۴۰۰ و نومد ۲,۶۴۰ یورو نیاز است.</span>
            </div>

            {/* Capital Slider */}
            <div className="space-y-2 bg-white/65 p-4 rounded-2xl border border-slate-200/60 shadow-tiny">
              <label className="block text-xs font-black text-slate-800">
                کل سرمایه نقدی آماده (یورو):
              </label>
              <div className="flex justify-between items-center text-xs font-mono font-black text-amber-650">
                <span>{userCapital.toLocaleString()} EUR</span>
              </div>
              <input
                type="range"
                min="0"
                max="1500000"
                step="5000"
                value={userCapital}
                onChange={(e) => setUserCapital(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400 font-bold block">برای تمکن مالی حدود ۲۸,۸۰۰ یورو و سرمایه‌گذاری ۱ میلیون یورو.</span>
            </div>

            {/* Needs work permission */}
            <div className="space-y-3 bg-white/65 p-4 rounded-2xl border border-slate-200/60 shadow-tiny h-full flex flex-col justify-center">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={needsWorkPermission}
                  onChange={(e) => setNeedsWorkPermission(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500/20 cursor-pointer"
                />
                <span className="text-xs font-black text-slate-800">به اجازه کار قانونی در اسپانیا نیاز دارم</span>
              </label>
              <p className="text-[10px] text-slate-400 font-semibold leading-relaxed mr-6">ویزای تمکن مالی (NLV) اجازه کار استخدامی در سال اول را نمی‌دهد.</p>
            </div>

            {/* Has Family along */}
            <div className="space-y-3 bg-white/65 p-4 rounded-2xl border border-slate-200/60 shadow-tiny h-full flex flex-col justify-center">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={hasFamilyAlong}
                  onChange={(e) => setHasFamilyAlong(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500/20 cursor-pointer"
                />
                <span className="text-xs font-black text-slate-800">همراهی اعضای خانواده از ابتدا</span>
              </label>
              <p className="text-[10px] text-slate-400 font-semibold leading-relaxed mr-6">دریافت همزمان اقامت برای همسر و فرزندان زیر ۲۶ سال در سال ۲۰۲۶.</p>
            </div>
          </div>

          {/* Quick Result Recommendation Panel */}
          {recommendedVisa && (
            <div className="bg-gradient-to-r from-slate-900 to-slate-950 p-5 rounded-2xl text-white border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-5 mt-4">
              <div className="space-y-2 text-right w-full lg:w-auto">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping shrink-0" />
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-black px-2.5 py-0.5 rounded-full">پیشنهاد هوشمند سیستم</span>
                </div>
                <h4 className="font-black text-white text-base">
                  مناسب‌ترین گزینه برای شما: <span className="text-amber-300 font-black text-lg">{recommendedVisa.title} ({recommendedVisa.englishTitle})</span>
                </h4>
                <p className="text-xs text-slate-400 font-semibold leading-relaxed max-w-2xl">
                  {recommendedVisa.tagline} این مسیر با توجه به درآمد ماهیانه {userIncome.toLocaleString()} یورو و سرمایه شما، بیشترین شانس موافقت پرونده را دارا می‌باشد.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end lg:self-auto">
                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block font-bold">زمان پردازش حدودی:</span>
                  <span className="text-xs text-amber-300 font-black font-mono block">{recommendedVisa.processingTime}</span>
                </div>
                <button
                  onClick={() => {
                    setExpandedCardId(recommendedVisa.id);
                    const el = document.getElementById(`visa-card-${recommendedVisa.id}`);
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black px-4.5 py-2.5 rounded-xl transition-all duration-300 active:scale-95 cursor-pointer shadow-md"
                >
                  مشاهده جزییات کامل
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Filter and Search Controls Row */}
      <div id="methods-list" className="bg-white border border-slate-200/80 p-5 rounded-3xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Categories Tabs */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2.5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              selectedCategory === "all"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            همه روش‌ها
          </button>
          <button
            onClick={() => setSelectedCategory("lucrative")}
            className={`px-4 py-2.5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              selectedCategory === "lucrative"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            تمکن مالی (NLV)
          </button>
          <button
            onClick={() => setSelectedCategory("nomad")}
            className={`px-4 py-2.5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              selectedCategory === "nomad"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            دیجیتال نومد
          </button>
          <button
            onClick={() => setSelectedCategory("golden")}
            className={`px-4 py-2.5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              selectedCategory === "golden"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            ویزای طلایی
          </button>
          <button
            onClick={() => setSelectedCategory("study")}
            className={`px-4 py-2.5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              selectedCategory === "study"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            ویزای تحصیلی
          </button>
          <button
            onClick={() => setSelectedCategory("work")}
            className={`px-4 py-2.5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              selectedCategory === "work"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            کاری و استارتاپ
          </button>
          <button
            onClick={() => setSelectedCategory("family")}
            className={`px-4 py-2.5 text-xs font-black rounded-xl transition-all duration-300 cursor-pointer ${
              selectedCategory === "family"
                ? "bg-slate-900 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            پیوست خانواده
          </button>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80 shrink-0">
          <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجوی روش یا مدرک مورد نیاز..."
            className="w-full bg-slate-50/70 border border-slate-200 focus:border-red-500/50 rounded-2xl pr-10 pl-4 py-3 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none transition-all focus:ring-2 focus:ring-red-500/10"
          />
        </div>
      </div>

      {/* 6 Grid/List Cards */}
      <div className="space-y-6">
        {filteredMethods.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200">
            <p className="text-xs text-slate-500 font-extrabold">هیچ روش مهاجرتی متناسب با جستجوی شما یافت نشد. لطفاً فیلترها را بررسی کنید.</p>
          </div>
        ) : (
          filteredMethods.map((visa) => {
            const isExpanded = expandedCardId === visa.id;
            const eligibilityPercent = getEligibilityPercentage(visa);

            return (
              <div
                key={visa.id}
                id={`visa-card-${visa.id}`}
                className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden shadow-xs hover:shadow-md ${
                  isExpanded ? "border-slate-350 ring-1 ring-slate-200" : "border-slate-200/80"
                }`}
              >
                {/* Card Top Section: Overview and Image */}
                <div className="flex flex-col lg:flex-row items-stretch">
                  
                  {/* Visual Image Banner Column */}
                  <div className="w-full lg:w-1/3 relative min-h-[200px] lg:min-h-auto overflow-hidden bg-slate-100">
                    <img
                      src={visa.imageUrl}
                      alt={visa.title}
                      className="w-full h-full object-cover absolute inset-0 transition-transform duration-700 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-slate-950/90 via-slate-900/40 to-transparent" />
                    
                    {/* Spain Badging on top left of image */}
                    <div className="absolute top-4 right-4 flex gap-1.5">
                      <span className="bg-red-650 text-white text-[9px] font-black px-2.5 py-1 rounded-lg">
                        {visa.number}. {visa.englishTitle}
                      </span>
                    </div>

                    <div className="absolute bottom-4 right-4 left-4 text-white space-y-1">
                      <span className="text-[10px] text-amber-300 font-black block">کارت ویژه ۲۰۲۶</span>
                      <h3 className="text-lg font-black leading-tight">{visa.title}</h3>
                    </div>
                  </div>

                  {/* Summary Details Column */}
                  <div className="w-full lg:w-2/3 p-6 flex flex-col justify-between space-y-5">
                    
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-red-650" />
                          <h4 className="font-extrabold text-slate-800 text-sm">
                            {visa.title} <span className="font-mono text-xs text-slate-400">({visa.englishTitle})</span>
                          </h4>
                        </div>

                        {/* Badging conditions */}
                        <div className="flex items-center gap-2">
                          {visa.canWork ? (
                            <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 font-black px-2.5 py-0.5 rounded-full">
                              حق کار قانونی دارد
                            </span>
                          ) : (
                            <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-200 font-black px-2.5 py-0.5 rounded-full">
                              کار در سال اول غیرمجاز
                            </span>
                          )}
                          <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>{visa.processingTime}</span>
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                        {visa.tagline}
                      </p>

                      {/* Quick highlights bullets */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2">
                        {visa.highlights.map((hl, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs text-slate-700 font-bold">
                            <span className="text-amber-500 text-sm">✦</span>
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Financial details bar */}
                    <div className="bg-slate-50 border border-slate-200/65 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                      {visa.monthlyIncomeRequired > 0 && (
                        <div>
                          <span className="text-slate-400 block font-bold">حداقل درآمد ماهیانه:</span>
                          <span className="font-mono font-black text-slate-800">{visa.monthlyIncomeRequired.toLocaleString()} یورو</span>
                        </div>
                      )}
                      {visa.capitalRequired > 0 && (
                        <div>
                          <span className="text-slate-400 block font-bold">حداقل نقدینگی حساب:</span>
                          <span className="font-mono font-black text-slate-800">{visa.capitalRequired.toLocaleString()} یورو</span>
                        </div>
                      )}
                      <div>
                        <span className="text-slate-400 block font-bold">زمان پردازش نهایی:</span>
                        <span className="font-mono font-black text-red-650">{visa.processingTime}</span>
                      </div>
                      <button
                        onClick={() => setExpandedCardId(isExpanded ? null : visa.id)}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-black px-4 py-2 rounded-xl transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer text-xs"
                      >
                        <span>{isExpanded ? "بستن جزییات" : "مشاهده جزییات کامل و مدارک"}</span>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>

                  </div>
                </div>

                {/* Expanded Details and Accordion Section */}
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-slate-100 p-6 bg-slate-50/40 space-y-8 relative"
                  >
                    {/* Print/Save Document Button (Top-Left Corner) */}
                    <div className="absolute top-6 left-6 z-20">
                      <button
                        onClick={() => triggerPrint(visa)}
                        className="bg-white hover:bg-slate-100 text-slate-800 font-black text-xs px-3.5 py-2.5 rounded-xl border border-slate-250 shadow-xs flex items-center gap-1.5 transition-all duration-200 active:scale-95 cursor-pointer"
                        title="چاپ یا ذخیره به عنوان PDF"
                      >
                        <Printer className="w-3.5 h-3.5 text-red-650" />
                        <span>چاپ و ذخیره فیش</span>
                      </button>
                    </div>

                    {/* Digital Nomad Dedicated Portal Banner */}
                    {visa.id === "nomad" && onOpenNomadPortal && (
                      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-purple-950 text-white rounded-2xl p-5 border border-indigo-500/30 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="space-y-1 text-right">
                          <span className="text-[10px] bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded-md inline-block">
                            سامانه اختصاصی پرونده نومد ۲۰۲۶ (Your Case)
                          </span>
                          <h5 className="font-black text-sm md:text-base text-white">
                            پرتال هوشمند پیگیری پرونده، چک‌لیست ۲۴ سند و ارتباط با کارشناسان ارشد اسپانیایی
                          </h5>
                          <p className="text-xs text-slate-300 font-medium">
                            راهنمای تعاملی ۱۱ مرحله‌ای، محاسبه‌گر دقیق درآمد خانواده (€2,849 متقاضی / €1,068 همسر)، تکمیل خودکار فرم‌های MI-T و رزرو مشاوره مستقیم.
                          </p>
                        </div>
                        <button
                          onClick={onOpenNomadPortal}
                          className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-5 py-3 rounded-xl shadow-lg transition-all active:scale-95 shrink-0 flex items-center gap-2 cursor-pointer"
                        >
                          <span>ورود به پرتال پرونده نومد (Migrun Style)</span>
                          <ArrowRight className="w-4 h-4 -scale-x-100" />
                        </button>
                      </div>
                    )}

                    {/* Live Suitability Self-Checklist Tool */}
                    <div className="bg-white rounded-2xl border border-slate-200/65 p-4 md:p-5 shadow-tiny space-y-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-3">
                        <div className="space-y-0.5">
                          <h5 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-emerald-500 animate-pulse" />
                            <span>ارزیاب و خودسنجی هوشمند شرایط شما</span>
                          </h5>
                          <p className="text-[10px] text-slate-500 font-extrabold">مواردی که واجد شرایط هستید را تیک بزنید تا شانس قبولی محاسبه گردد.</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-slate-500 font-black">درصد واجد شرایط بودن:</span>
                          <span className={`font-mono text-sm font-black px-3 py-1 rounded-xl ${
                            eligibilityPercent >= 80 
                              ? "bg-emerald-50 text-emerald-700" 
                              : eligibilityPercent >= 50 
                              ? "bg-amber-50 text-amber-700" 
                              : "bg-red-50 text-red-700"
                          }`}>{eligibilityPercent}%</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {visa.suitabilityScoreChecklist.map((item, index) => {
                          const isChecked = (checkedRequirements[visa.id] || []).includes(item);
                          return (
                            <label
                              key={index}
                              onClick={() => toggleRequirementCheck(visa.id, item)}
                              className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer select-none transition-all duration-200 text-xs font-semibold ${
                                isChecked 
                                  ? "bg-emerald-50/50 border-emerald-200 text-emerald-900" 
                                  : "bg-slate-50/50 border-slate-200 hover:border-slate-300 text-slate-700"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={isChecked}
                                readOnly
                                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500/10 cursor-pointer mt-0.5 shrink-0"
                              />
                              <span>{item}</span>
                            </label>
                          );
                        })}
                      </div>

                      {/* Score message based on percent */}
                      <div className="text-[11px] font-bold text-right pt-2 text-slate-500">
                        {eligibilityPercent === 100 ? (
                          <span className="text-emerald-600">🎉 تبریک! شما تمام شرایط اولیه این ویزا را دارید. جهت اقدام فوری با کارشناسان اسپانیانشین مکاتبه کنید.</span>
                        ) : eligibilityPercent >= 60 ? (
                          <span className="text-amber-600">💼 شرایط شما مساعد است. با تکمیل مدارک باقی‌مانده پرونده فوق‌العاده‌ای خواهید داشت.</span>
                        ) : (
                          <span className="text-slate-400">💡 مواردی را که واجد شرایط هستید تیک بزنید. ما می‌توانیم در چیدمان مابقی موارد به شما کمک کنیم.</span>
                        )}
                      </div>
                    </div>

                    {/* Detailed Requirements & Interactive Documents Checklist */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                      
                      {/* Requirements Column */}
                      <div className="bg-white rounded-2xl border border-slate-200/60 p-5 space-y-4">
                        <h5 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5 border-b border-slate-100 pb-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span>شرایط دقیق و قوانین سال ۲۰۲۶</span>
                        </h5>
                        <ul className="space-y-2.5">
                          {visa.requirements.map((req, index) => (
                            <li key={index} className="text-xs text-slate-700 leading-relaxed font-semibold flex items-start gap-2">
                              <span className="text-slate-400 shrink-0 mt-1">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Documents Column with Interactive Checklist */}
                      <div className="bg-white rounded-2xl border border-slate-200/60 p-5 space-y-4">
                        <div className="flex justify-between items-center border-b border-slate-100 pb-2 flex-wrap gap-2">
                          <h5 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
                            <FileText className="w-4 h-4 text-red-500" />
                            <span>مدارک مورد نیاز جهت سفارت (چک‌لیست تعاملی)</span>
                          </h5>
                          {/* Progress text */}
                          <span className="text-[10px] bg-red-50 text-red-650 font-black px-2.5 py-0.5 rounded-lg">
                            {preparedDocuments[visa.id]?.length || 0} از {visa.documents.length} مدرک آماده است
                          </span>
                        </div>

                        {/* Checklist progress bar */}
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-red-600 to-amber-500 h-full transition-all duration-300"
                            style={{ width: `${Math.round(((preparedDocuments[visa.id]?.length || 0) / visa.documents.length) * 100)}%` }}
                          />
                        </div>

                        <ul className="space-y-2.5">
                          {visa.documents.map((doc, index) => {
                            const isDocPrepared = (preparedDocuments[visa.id] || []).includes(doc);
                            return (
                              <li 
                                key={index} 
                                onClick={() => toggleDocumentPrepared(visa.id, doc)}
                                className={`text-xs leading-relaxed font-semibold flex items-start gap-3 p-2.5 rounded-xl border transition-all duration-200 cursor-pointer select-none ${
                                  isDocPrepared 
                                    ? "bg-emerald-50/40 border-emerald-200/80 text-slate-700 font-extrabold" 
                                    : "bg-slate-50/50 border-slate-150 hover:bg-slate-50 text-slate-700"
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={isDocPrepared}
                                  readOnly
                                  className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500/10 cursor-pointer mt-0.5 shrink-0"
                                />
                                <span className={isDocPrepared ? "line-through text-slate-400" : ""}>
                                  {doc}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                    </div>

                    {/* Initial Cost Calculator Widget */}
                    {(() => {
                      const familyCount = calcFamilyCount[visa.id] || 0;
                      const isPremium = calcInsuranceTier[visa.id] !== false; // defaults to true
                      const costs = calculateVisaCost(visa.id, familyCount, isPremium);

                      return (
                        <div className="bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-5 space-y-5">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center">
                                <Calculator className="w-4 h-4 text-amber-400" />
                              </div>
                              <div>
                                <h5 className="font-black text-slate-900 text-xs sm:text-sm">محاسبه‌گر هزینه اولیه مهاجرت ({visa.title})</h5>
                                <p className="text-[10px] text-slate-500 font-extrabold mt-0.5">تخمینی از عوارض قانونی دولتی، ترجمه‌ها و هزینه‌های سال اول بیمه درمانی سال ۲۰۲۶</p>
                              </div>
                            </div>
                            
                            <span className="text-[10px] bg-amber-100 text-amber-800 font-black px-2.5 py-1 rounded-full border border-amber-200 shrink-0">
                              ارز محاسباتی: یورو (EUR)
                            </span>
                          </div>

                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                            {/* Inputs Column */}
                            <div className="lg:col-span-1 space-y-4 bg-white/70 p-4 rounded-xl border border-slate-200/50">
                              {/* Family members count selection */}
                              <div className="space-y-2">
                                <span className="block text-xs font-extrabold text-slate-800">تعداد همراهان (خانواده):</span>
                                <div className="grid grid-cols-4 gap-1.5">
                                  {[0, 1, 2, 3].map((num) => (
                                    <button
                                      key={num}
                                      onClick={() => setCalcFamilyCount(prev => ({ ...prev, [visa.id]: num }))}
                                      className={`py-2 text-xs font-black rounded-lg transition-all border cursor-pointer ${
                                        familyCount === num
                                          ? "bg-slate-900 text-white border-slate-900 shadow-tiny"
                                          : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                                      }`}
                                    >
                                      {num === 0 ? "فقط خودم" : `${num} همراه`}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {/* Insurance package selection */}
                              <div className="space-y-2">
                                <span className="block text-xs font-extrabold text-slate-800">نوع پوشش بیمه درمانی:</span>
                                <div className="grid grid-cols-2 gap-2">
                                  <button
                                    onClick={() => setCalcInsuranceTier(prev => ({ ...prev, [visa.id]: false }))}
                                    className={`py-2 text-[11px] font-black rounded-lg transition-all border cursor-pointer ${
                                      !isPremium
                                        ? "bg-slate-900 text-white border-slate-900 shadow-tiny"
                                        : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                                    }`}
                                  >
                                    استاندارد (با فرانشیز)
                                  </button>
                                  <button
                                    onClick={() => setCalcInsuranceTier(prev => ({ ...prev, [visa.id]: true }))}
                                    className={`py-2 text-[11px] font-black rounded-lg transition-all border cursor-pointer ${
                                      isPremium
                                        ? "bg-slate-900 text-white border-slate-900 shadow-tiny"
                                        : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                                    }`}
                                  >
                                    ویژه بدون فرانشیز
                                  </button>
                                </div>
                                <span className="text-[9px] text-slate-400 font-semibold block leading-relaxed mt-1">بیمه بدون فرانشیز (Sin Copago) مورد تایید ۱۰۰٪ سفارت اسپانیا است.</span>
                              </div>
                            </div>

                            {/* Cost breakdown columns */}
                            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                              <div className="p-3.5 rounded-xl border border-slate-200/50 bg-white/50 space-y-1 text-right">
                                <span className="text-[10px] text-slate-400 font-extrabold block">هزینه‌های دولتی کل:</span>
                                <span className="font-mono text-sm font-black text-slate-800">{costs.govFeesTotal.toLocaleString()} EUR</span>
                                <span className="text-[9px] text-slate-400 block font-semibold">عوارض سفارت و اداره مهاجرت</span>
                              </div>

                              <div className="p-3.5 rounded-xl border border-slate-200/50 bg-white/50 space-y-1 text-right">
                                <span className="text-[10px] text-slate-400 font-extrabold block">هزینه ترجمه رسمی:</span>
                                <span className="font-mono text-sm font-black text-slate-800">~{costs.translationTotal.toLocaleString()} EUR</span>
                                <span className="text-[9px] text-slate-400 block font-semibold">تخمین ترجمه قسم‌خورده مدارک</span>
                              </div>

                              <div className="p-3.5 rounded-xl border border-slate-200/50 bg-white/50 space-y-1 text-right">
                                <span className="text-[10px] text-slate-400 font-extrabold block">بیمه درمانی خصوصی کل:</span>
                                <span className="font-mono text-sm font-black text-slate-800">{costs.insuranceTotal.toLocaleString()} EUR</span>
                                <span className="text-[9px] text-slate-400 block font-semibold">پرداخت سال اول برای {1 + familyCount} نفر</span>
                              </div>

                              {/* Total Card */}
                              <div className="sm:col-span-3 bg-slate-900 rounded-xl p-4 flex items-center justify-between text-white border border-slate-800">
                                <div className="space-y-0.5">
                                  <span className="text-xs font-extrabold text-slate-400 block">مجموع برآورد هزینه‌های اولیه قانونی:</span>
                                  <p className="text-[10px] text-amber-300 font-extrabold">این مبلغ مستقیماً به مراجع مربوطه (سفارت، بیمه و مترجم) پرداخت می‌شود.</p>
                                </div>
                                <div className="text-left font-mono">
                                  <span className="text-xl font-black text-amber-400">{costs.grandTotal.toLocaleString()} EUR</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Spaina-neshin Exclusive Services (Iran & Spain) */}
                    <div className="bg-gradient-to-br from-red-50/30 to-amber-50/20 border border-red-100/60 rounded-2xl p-5 space-y-5">
                      <div className="flex items-center gap-2 border-b border-red-100/60 pb-3">
                        <FlameKindling className="w-5 h-5 text-red-650" />
                        <h5 className="font-black text-slate-900 text-xs sm:text-sm">خدمات انحصاری دپارتمان اسپانیانشین</h5>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Services in Iran */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-base">🇮🇷</span>
                            <span className="font-extrabold text-slate-800 text-xs">مجموعه خدمات ویژه در ایران:</span>
                          </div>
                          <ul className="space-y-2">
                            {visa.services.iran.map((srv, idx) => (
                              <li key={idx} className="text-xs text-slate-650 leading-relaxed font-semibold flex items-start gap-2">
                                <span className="text-red-500 mt-1 shrink-0">◀</span>
                                <span>{srv}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Services in Spain */}
                        <div className="space-y-3">
                          <div className="flex items-center gap-1.5">
                            <span className="text-base">🇪🇸</span>
                            <span className="font-extrabold text-slate-800 text-xs">پشتیبانی و همیاری در اسپانیا (بدو ورود):</span>
                          </div>
                          <ul className="space-y-2">
                            {visa.services.spain.map((srv, idx) => (
                              <li key={idx} className="text-xs text-slate-650 leading-relaxed font-semibold flex items-start gap-2">
                                <span className="text-amber-500 mt-1 shrink-0">◀</span>
                                <span>{srv}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                      </div>
                    </div>

                    {/* Frequently Asked Questions Accordion */}
                    {visaFAQs[visa.id] && (
                      <div className="bg-white rounded-2xl border border-slate-200/60 p-5 space-y-4">
                        <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
                          <HelpCircle className="w-4 h-4 text-amber-500" />
                          <h5 className="font-black text-slate-900 text-xs sm:text-sm">سوالات پرتکرار این روش (پرسش و پاسخ اختصاصی)</h5>
                        </div>

                        <div className="space-y-3 text-right">
                          {visaFAQs[visa.id].map((faq, idx) => {
                            const isOpen = openFaqIndex[visa.id] === idx;
                            return (
                              <div 
                                key={idx}
                                className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50/20 transition-all duration-200"
                              >
                                <button
                                  onClick={() => toggleFaq(visa.id, idx)}
                                  className="w-full text-right p-4 flex items-center justify-between gap-3 hover:bg-slate-50/60 focus:outline-none cursor-pointer"
                                >
                                  <span className="text-xs font-black text-slate-800 flex items-center gap-2">
                                    <span className="text-amber-500 font-bold">Q.</span>
                                    {faq.q}
                                  </span>
                                  <ChevronDown 
                                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                                      isOpen ? "rotate-180" : ""
                                    }`} 
                                  />
                                </button>
                                
                                {isOpen && (
                                  <div className="p-4 pt-0 text-xs text-slate-600 leading-relaxed font-semibold border-t border-slate-100 bg-white/80 animate-fade-in">
                                    <div className="flex gap-2 items-start mt-3">
                                      <span className="text-emerald-600 font-black shrink-0">A.</span>
                                      <span>{faq.a}</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Footer call-to-action */}
                    <div className="flex items-center justify-between p-4 bg-slate-900 rounded-2xl text-white text-xs">
                      <p className="font-semibold text-slate-300">نیاز به هماهنگی مصاحبه و خدمات ترجمه دارید؟ با وکلای ما تماس بگیرید.</p>
                      <button 
                        onClick={() => {
                          if (onOpenContact) {
                            onOpenContact();
                          } else {
                            const contactEl = document.getElementById("page-content-anchor");
                            contactEl?.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                        className="bg-amber-400 hover:bg-amber-500 text-slate-950 px-4 py-2 rounded-xl font-black cursor-pointer transition-all active:scale-95 text-xs"
                      >
                        تماس با پشتیبانی پرتال
                      </button>
                    </div>

                  </motion.div>
                )}

              </div>
            );
          })
        )}
      </div>

      {/* Info FAQ Alert */}
      <div className="bg-blue-50 border border-blue-200 rounded-3xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 text-right">
          <h4 className="font-extrabold text-blue-950 text-xs flex items-center justify-start gap-1.5">
            <HelpCircle className="w-4 h-4 text-blue-600" />
            <span>نکته بسیار مهم در خصوص تبدیل ویزاها (Modificación)</span>
          </h4>
          <p className="text-[11px] text-blue-900 leading-relaxed font-semibold">
            قوانین مهاجرتی جدید اسپانیا در سال ۲۰۲۶ این امکان را فراهم ساخته است تا در صورت ورود با هر نوع ویزای قانونی اولیه (حتی توریستی و تحصیلی)، بتوانید تحت شرایط مشخص، بدون نیاز به بازگشت به ایران، پرونده خود را در داخل خاک اسپانیا به ویزای کاری، دیجیتال نومد یا استارتاپ تغییر دهید.
          </p>
        </div>
      </div>

      {/* Printable Section (hidden normally, visible during printing) */}
      {printingVisa && (
        <div id="print-section" className="hidden print:block text-right" dir="rtl">
          <style dangerouslySetInnerHTML={{ __html: `
            @media print {
              body * {
                visibility: hidden !important;
              }
              #print-section, #print-section * {
                visibility: visible !important;
              }
              #print-section {
                position: absolute !important;
                left: 0 !important;
                top: 0 !important;
                width: 100% !important;
                background: white !important;
                color: black !important;
                padding: 20px !important;
                direction: rtl !important;
              }
              .no-print {
                display: none !important;
              }
            }
          `}} />
          <div className="border-b-4 border-red-650 pb-4 mb-6 flex justify-between items-end">
            <div>
              <h1 className="text-2xl font-black text-slate-900">{printingVisa.title}</h1>
              <p className="text-sm font-bold text-slate-500">{printingVisa.englishTitle} — جزئیات کامل و مدارک مورد نیاز سال ۲۰۲۶</p>
            </div>
            <div className="text-left">
              <span className="text-xs text-slate-400 block font-bold">زمان پردازش تقریبی:</span>
              <span className="text-sm font-black text-red-650">{printingVisa.processingTime}</span>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl mb-6 border border-slate-200">
            <h4 className="text-xs font-black text-slate-800 mb-1">توضیح خلاصه روش:</h4>
            <p className="text-xs text-slate-650 leading-relaxed font-bold">{printingVisa.tagline}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 items-start mb-6">
            <div className="border border-slate-200 rounded-xl p-4">
              <h3 className="text-xs font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">۱. شرایط و قوانین اصلی</h3>
              <ul className="space-y-2 text-xs">
                {printingVisa.requirements.map((req, idx) => (
                  <li key={idx} className="flex gap-1.5 items-start">
                    <span className="text-slate-400 font-bold">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-200 rounded-xl p-4">
              <h3 className="text-xs font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">۲. مدارک مورد نیاز سفارت</h3>
              <ul className="space-y-2 text-xs">
                {printingVisa.documents.map((doc, idx) => {
                  const isChecked = (preparedDocuments[printingVisa.id] || []).includes(doc);
                  return (
                    <li key={idx} className="flex gap-1.5 items-start">
                      <span className="text-emerald-600 font-bold">{isChecked ? "☑" : "☐"}</span>
                      <span className={isChecked ? "line-through text-slate-400 font-semibold" : ""}>{doc}</span>
                    </li>
                  );
                })}
              </ul>
              <div className="text-[10px] text-slate-400 mt-3 text-left font-black">
                {preparedDocuments[printingVisa.id]?.length || 0} از {printingVisa.documents.length} مدارک تیک زده و آماده شده است.
              </div>
            </div>
          </div>

          <div className="border border-slate-200 rounded-xl p-4 mb-6">
            <h3 className="text-xs font-black text-slate-900 border-b border-slate-200 pb-2 mb-3">۳. خدمات انحصاری دپارتمان اسپانیانشین</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-[11px] font-black text-slate-800 mb-2">🇮🇷 مجموعه خدمات ویژه در ایران:</h4>
                <ul className="space-y-1.5 text-xs">
                  {printingVisa.services.iran.map((srv, idx) => (
                    <li key={idx} className="flex gap-1 items-start text-[11px]">
                      <span className="text-red-500">◀</span>
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[11px] font-black text-slate-800 mb-2">🇪🇸 پشتیبانی و همیاری در اسپانیا (بدو ورود):</h4>
                <ul className="space-y-1.5 text-xs">
                  {printingVisa.services.spain.map((srv, idx) => (
                    <li key={idx} className="flex gap-1 items-start text-[11px]">
                      <span className="text-amber-500">◀</span>
                      <span>{srv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center text-[10px] text-slate-400 mt-12 border-t border-dashed pt-4">
            این سند به صورت خودکار از پورتال هوشمند مهاجرتی اسپانیانشین چاپ شده است. قوانین ممکن است در زمان ارائه تغییر یابند.
          </div>
        </div>
      )}

    </div>
  );
}
