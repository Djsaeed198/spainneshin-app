import React, { useState, useEffect, useMemo } from "react";
import { CITIES, CATEGORIES, RECYCLING_GUIDES } from "./data";
import spainIranLogo from "./assets/images/spain_iran_logo_1779632614980.png";
import ExchangeRateBox from "./components/ExchangeRateBox";
import TaxCalculator from "./components/TaxCalculator";
import ResidenceTracker from "./components/ResidenceTracker";
import AIChatBot from "./components/AIChatBot";
import ServiceFinder from "./components/ServiceFinder";
import ForumDiscussion from "./components/ForumDiscussion";
import EventsMarketplace from "./components/EventsMarketplace";
import ImmigrationSuite from "./components/ImmigrationSuite";
import { motion, AnimatePresence } from "motion/react";

// Import New Sections
import CommunityGallery from "./components/CommunityGallery";
import SurvivalSpanish from "./components/SurvivalSpanish";
import CarpoolNetworking from "./components/CarpoolNetworking";
import GoldenRules from "./components/GoldenRules";

// Import Completed Smart Features
import LocalExperienceMapper from "./components/LocalExperienceMapper";
import FinancialSmartManager from "./components/FinancialSmartManager";
import IntegrationAcademy from "./components/IntegrationAcademy";
import SEOCenter from "./components/SEOCenter";

import ImmigrationMethods from "./components/ImmigrationMethods";
import SpainDigitalNomadWorkspace from "./components/SpainDigitalNomadWorkspace";

// Import 15 Super-App Modules
import AdminImmigrationHub from "./components/AdminImmigrationHub";
import CareerJobsHub from "./components/CareerJobsHub";
import FinanceTaxLegalHub from "./components/FinanceTaxLegalHub";
import HousingLivingHub from "./components/HousingLivingHub";
import EducationLanguageHub from "./components/EducationLanguageHub";
import HealthcareHub from "./components/HealthcareHub";
import FamilySeniorsHub from "./components/FamilySeniorsHub";
import BusinessTradeHub from "./components/BusinessTradeHub";
import TourismLifestyleHub from "./components/TourismLifestyleHub";

import {
  BookOpen,
  MapPin,
  Search,
  HelpCircle,
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  Mail,
  Sparkles,
  Building,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Newspaper,
  X,
  Map,
  BadgeAlert,
  Home,
  Briefcase,
  Users,
  Wrench,
  User,
  CheckCircle,
  Award,
  Bell,
  Activity,
  Calendar,
  Globe,
  Heart,
  ArrowUp,
  Compass,
  Laptop,
  GraduationCap,
  HeartPulse,
  Baby,
  Building2,
  UtensilsCrossed,
  Coins,
  FileCheck,
  Flame,
  Scale,
  TrendingUp,
  Play,
  Pause,
  Sun,
  Moon,
  Wifi,
  Instagram,
  MessageCircle,
  Send,
  Star,
  Quote,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                            */
/* ------------------------------------------------------------------ */

interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  readTime: string;
  sourceUrl?: string;
  tags?: string[];
  date?: string;
  author?: string;
}

interface CityInfo {
  id: string;
  name: string;
  province: string;
  image: string;
  averageRent: string;
  population: string;
  highlights: string[];
}

/* ------------------------------------------------------------------ */
/*  SEO & Structured Data Helpers                                    */
/* ------------------------------------------------------------------ */

const SITE_META = {
  title:
    "اسپانیانشین | پورتال جامع ایرانیان مقیم اسپانیا ۲۰۲۶ — اقامت، مالیات، مسکن و خدمات",
  description:
    "پورتال مستقل و جامع خدمات مهاجرتی، اقامتی، مالیاتی و اجتماعی ایرانیان مقیم اسپانیا. راهنمای Cita Previa، NIE/TIE، Beckham Law، ویزای نومد ۲۰۲۶، نرخ ارز لحظه‌ای و جامعه فارسی‌زبان.",
  keywords:
    "اسپانیا, ایرانیان اسپانیا, اقامت اسپانیا, NIE, TIE, Cita Previa, Beckham Law, ویزای نومد, ثبت شرکت SL, پادرون, Empadronamiento, مالیات اسپانیا, تابعیت اسپانیا, فارسی زبانان اسپانیا",
  url: "https://espana-neshin.com",
  image:
    "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=1200&q=80&auto=format&fit=crop",
  locale: "fa_IR",
  alternateLocale: "es_ES",
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": SITE_META.url,
      url: SITE_META.url,
      name: "اسپانیانشین",
      description: SITE_META.description,
      inLanguage: ["fa-IR", "es-ES"],
      publisher: {
        "@type": "Organization",
        name: "اسپانیانشین",
        logo: SITE_META.image,
      },
    },
    {
      "@type": "Organization",
      name: "اسپانیانشین",
      url: SITE_META.url,
      logo: SITE_META.image,
      sameAs: [
        "https://instagram.com/spaina.neshin",
        "https://wa.me/989306229790",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+98-21-9169-3955",
        contactType: "customer support",
        availableLanguage: ["Persian", "Spanish", "English"],
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Spain Cities Data (2026)                                         */
/* ------------------------------------------------------------------ */

const SPAIN_CITIES: CityInfo[] = [
  {
    id: "madrid",
    name: "مادرید",
    province: "Comunidad de Madrid",
    image:
      "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&q=80&auto=format&fit=crop",
    averageRent: "۹۵۰ – ۱,۳۰۰ € (تک‌خوابه)",
    population: "۳.۳ میلیون",
    highlights: ["پایتخت اقتصادی", "بزرگ‌ترین بازار کار", "IFEMA و نمایشگاه‌ها"],
  },
  {
    id: "barcelona",
    name: "بارسلونا",
    province: "Cataluña",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80&auto=format&fit=crop",
    averageRent: "۹۰۰ – ۱,۲۰۰ € (تک‌خوابه)",
    population: "۱.۶ میلیون",
    highlights: ["قطب فناوری و استارتاپ", "MWC Barcelona", "فرهنگ کاتالان"],
  },
  {
    id: "valencia",
    name: "والنسیا",
    province: "Comunidad Valenciana",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80&auto=format&fit=crop",
    averageRent: "۶۵۰ – ۸۵۰ € (تک‌خوابه)",
    population: "۸۰۰ هزار",
    highlights: ["کیفیت زندگی بالا", "هزینه پایین‌تر", "بندر تجاری مهم"],
  },
  {
    id: "malaga",
    name: "مالاگا",
    province: "Andalucía",
    image:
      "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?w=600&q=80&auto=format&fit=crop",
    averageRent: "۷۰۰ – ۹۰۰ € (تک‌خوابه)",
    population: "۵۸۰ هزار",
    highlights: ["قطب نومد دیجیتال", "ساحل کوستا دل سول", "آب و هوای مدیترانه‌ای"],
  },
  {
    id: "sevilla",
    name: "سویا",
    province: "Andalucía",
    image:
      "https://images.unsplash.com/photo-1559386484-97dfc0e15539?w=600&q=80&auto=format&fit=crop",
    averageRent: "۵۵۰ – ۷۵۰ € (تک‌خوابه)",
    population: "۶۹۰ هزار",
    highlights: ["میراث فرهنگی", "هزینه پایین", "قلب اندلس"],
  },
  {
    id: "bilbao",
    name: "بیلبائو",
    province: "País Vasco",
    image:
      "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80&auto=format&fit=crop",
    averageRent: "۸۰۰ – ۱,۰۰۰ € (تک‌خوابه)",
    population: "۳۵۰ هزار",
    highlights: ["صنعت و مهندسی", "موزه گوگنهایم", "کیفیت زندگی بالا"],
  },
];

/* ------------------------------------------------------------------ */
/*  Main Component                                                    */
/* ------------------------------------------------------------------ */

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [articleSliderIndex, setArticleSliderIndex] = useState<number>(0);
  const [isNewsSliderPlaying, setIsNewsSliderPlaying] = useState<boolean>(true);
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Newsletter
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [newsletterMessage, setNewsletterMessage] = useState<string>("");

  // Navigation
  const [activeSection, setActiveSection] = useState<
    | "home"
    | "nomad"
    | "admin_cita"
    | "careers"
    | "finance_tax"
    | "housing"
    | "education"
    | "healthcare"
    | "family_seniors"
    | "business_b2b"
    | "lifestyle_tourism"
    | "services"
    | "community"
    | "tools"
    | "profile"
    | "immigration"
  >("home");

  // Clocks
  const [madridTime, setMadridTime] = useState<string>("");
  const [tehranTime, setTehranTime] = useState<string>("");

  // Points
  const [espanaPoints, setEspanaPoints] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("sp_espana_points");
      return stored ? parseInt(stored, 10) : 240;
    } catch {
      return 240;
    }
  });
  const [pointsNotification, setPointsNotification] = useState<string | null>(
    null
  );

  const addEspanaPoints = (amount: number, reason: string) => {
    setEspanaPoints((prev) => {
      const next = prev + amount;
      localStorage.setItem("sp_espana_points", next.toString());
      return next;
    });
    setPointsNotification(`🎉 ${amount}+ امتیاز اسپانیا بابت: ${reason}`);
    setTimeout(() => setPointsNotification(null), 4500);
  };

  /* ------------------------- SEO: Document Head Injection ------------------------- */
  useEffect(() => {
    document.title = SITE_META.title;
    document.documentElement.lang = "fa";
    document.documentElement.dir = "rtl";

    // Meta description
    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", SITE_META.description);
    setMeta("keywords", SITE_META.keywords);
    setMeta("author", "اسپانیانشین");
    setMeta("robots", "index, follow, max-image-preview:large");
    setMeta("theme-color", "#dc2626");
    setMeta("og:title", SITE_META.title, "property");
    setMeta("og:description", SITE_META.description, "property");
    setMeta("og:image", SITE_META.image, "property");
    setMeta("og:url", SITE_META.url, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:locale", SITE_META.locale, "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", SITE_META.title);
    setMeta("twitter:description", SITE_META.description);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", SITE_META.url);

    // hreflang
    ["fa-IR", "es-ES", "en-US", "x-default"].forEach((lang) => {
      const link = document.createElement("link");
      link.setAttribute("rel", "alternate");
      link.setAttribute("hreflang", lang);
      link.setAttribute("href", `${SITE_META.url}/${lang}`);
      document.head.appendChild(link);
    });

    // JSON-LD
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(STRUCTURED_DATA);
    document.head.appendChild(script);

    return () => {
      document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
    };
  }, []);

  /* ------------------------- Live Clocks ------------------------- */
  useEffect(() => {
    const updateTime = () => {
      try {
        const date = new Date();
        setMadridTime(
          date.toLocaleTimeString("fa-IR", {
            timeZone: "Europe/Madrid",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            numberingSystem: "latn",
          })
        );
        setTehranTime(
          date.toLocaleTimeString("fa-IR", {
            timeZone: "Asia/Tehran",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            numberingSystem: "latn",
          })
        );
      } catch {
        const d = new Date();
        const pad = (v: number) => (v < 10 ? `0${v}` : `${v}`);
        setMadridTime(`${pad(d.getHours())}:${pad(d.getMinutes())}`);
        setTehranTime(
          `${pad((d.getHours() + 2) % 24)}:${pad(d.getMinutes())}`
        );
      }
    };
    updateTime();
    const timerId = setInterval(updateTime, 10000);
    return () => clearInterval(timerId);
  }, []);

  /* ------------------------- Newsletter ------------------------- */
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus("submitting");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail)) {
      setNewsletterStatus("error");
      setNewsletterMessage("لطفاً یک نشانی ایمیل معتبر وارد کنید.");
      return;
    }

    fetch("/api/newsletter-subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: newsletterEmail }),
    })
      .then((res) => {
        if (!res.ok)
          return res
            .json()
            .then((data) => {
              throw new Error(data.error || "خطایی در ثبت عضویت رخ داد.");
            });
        return res.json();
      })
      .then(() => {
        addEspanaPoints(30, "عضویت در خبرنامه هفتگی پایش تغییرات اقامتی");
        setNewsletterStatus("success");
        setNewsletterMessage(
          "اشتراک شما با موفقیت فعال شد! هر شنبه صبح آخرین تحولات قوانین مهاجرتی را دریافت خواهید کرد."
        );
        setNewsletterEmail("");
      })
      .catch((err: any) => {
        setNewsletterStatus("error");
        setNewsletterMessage(err.message || "خطایی در ثبت عضویت رخ داد.");
      });
  };

  /* ------------------------- Articles (2026) ------------------------- */
  const articles: Article[] = useMemo(
    () => [
      {
        id: "art_regularization_2026",
        category: "خبر جدید",
        title:
          "پیروزی حقوقی مهاجران: دیوان عالی درخواست توقف طرح عادی‌سازی ۲۰۲۶ را رد کرد",
        excerpt:
          "دیوان عالی اسپانیا با رد تعلیق موقت خواسته‌شده توسط انجمن‌ها، چراغ سبز نهایی را برای اجرای عادی‌سازی فوق‌العاده صادر کرد.",
        readTime: "۲ دقیقه مطالعه",
        date: "۱۴۰۵/۰۳/۰۲",
        author: "تحریریه اسپانیانشین",
        tags: ["Regularización", "Tribunal Supremo", "عادی‌سازی"],
        imageUrl:
          "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=800&auto=format&fit=crop&q=70",
        content: `دیوان عالی اسپانیا (Tribunal Supremo) درخواست تعلیق موقت یا توقف احتیاطی طرح دولت برای عادی‌سازی فوق‌العاده مهاجران را به طور قاطع رد کرد.

این تصمیم ارزشمند پیرو شکایت‌ها و اعتراض‌های متعددی حاصل شد که تعدادی از انجمن‌ها و گروه‌های جامعه مدنیِ مخالفِ مهاجرت، علیه بندهای فرمان سلطنتی (Real Decreto) به دادگاه تسلیم کرده بودند تا روند صدور مدارک موقتاً تا زمان مشخص شدن رای نهایی کل پرونده متوقف گردد.

دلایل رد تعلیق توسط دیوان عالی:
• عدم وجود اضطرار غیرقابل جبران: دادگاه معتقد است آغاز فرآیند اداری عادی‌سازی به خودی خود خسارت زایل‌نشدنی و آنی به ساختار قانون کشور وارد نمی‌آورد.
• برتری منافع عمومی و ثبات وضعیت مهاجران: دیوان عالی مصالح ادغام و ساماندهی مهاجران شاغل در کشور را در اولویت بالاتری دید.

این تصمیم پیروزمندانه به این معناست که طرح بزرگ عادی‌سازی و قانونی‌سازی همچنان با تمام قوا و بدون فوت وقت به مسیر خود ادامه خواهد داد.`,
        sourceUrl:
          "https://www.lavanguardia.com/politica/20260522/11545373/supremo-rechaza-paralizar-regularizacion-extraordinaria-acordada-gobierno.html",
      },
      {
        id: "art_golden_visa_removed",
        category: "اخبار و قوانین",
        title: "لغو قطعی ویزای طلایی اسپانیا (Golden Visa) در سال ۲۰۲۶",
        excerpt:
          "مسیر گلدن ویزای اسپانیا از طریق خرید ملک ۵۰۰,۰۰۰ یورویی رسماً بسته شد. جایگزین‌های قانونی کدامند؟",
        readTime: "۴ دقیقه مطالعه",
        date: "۱۴۰۵/۰۲/۱۵",
        author: "تحریریه اسپانیانشین",
        tags: ["Golden Visa", "اقامت", "No Lucrativa"],
        imageUrl:
          "https://images.unsplash.com/photo-1543051932-6ef9fecfbc80?w=800&auto=format&fit=crop&q=70",
        content: `طی تصمیم نهایی و اصلاحات قانونی صورت گرفته توسط دولت اسپانیا، یکی از محبوب‌ترین و مطمئن‌ترین روش‌های دریافت اقامت اروپا، یعنی «ویزای طلایی» (Golden Visa) از طریق خرید ملک مسکونی به ارزش ۵۰۰ هزار یورو یا بیشتر، به طور کامل لغو گردید.

نکات کلیدی این مقررات جدید:
۱. عدم پذیرش پرونده‌های جدید از ۳ آوریل ۲۰۲۵ به بعد.
۲. پرونده‌های در جریان: افرادی که پیش از اعلام رسمی قانون، خرید ملک خود را نهایی کرده‌اند، همچنان تحت فرآیندهای قبلی بررسی می‌شوند.
۳. گزینه‌های جایگزین برتر:
   • ویزای تمکن مالی (No Lucrativa): درآمد غیرفعال معادل ۴۰۰٪ IPREM.
   • ویزای دیجیتال نومد (Digital Nomad): درآمد ۲۰۰٪ حداقل دستمزد.
   • ویزای کارآفرینی و استارتاپ: تحت Ley de Startups.
   • اقامت تحصیلی و تبدیل به کاری.`,
        sourceUrl:
          "https://www.boe.es/buscar/act.php?id=BOE-A-2024-24099",
      },
      {
        id: "art_nomad_2026",
        category: "فریلنسری و دورکاری",
        title: "راهنمای جامع شرایط مالی ویزای دیجیتال نومد اسپانیا ۲۰۲۶",
        excerpt:
          "شرایط مالی شفاف‌تر، اثبات درآمدهای فریلنسری و تایید مدارک شرکتی برای فریلنسرها و پرسنل دورکاری",
        readTime: "۵ دقیقه مطالعه",
        date: "۱۴۰۵/۰۲/۰۸",
        author: "تیم حقوقی اسپانیانشین",
        tags: ["Digital Nomad", "Beckham Law", "UGE-CE"],
        imageUrl:
          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=70",
        content: `ویزای دیجیتال نومد اسپانیا (Visado para Nómadas Digitales) مناسب متخصصانی است که برای کارفرمای غیر اسپانیایی کار می‌کنند.

شرایط طلایی ۲۰۲۶:
۱. حداقل درآمد ماهانه: معادل ۲۰۰٪ حداقل دستمزد ملی اسپانیا (SMI) — حدود ۲,۶۴۰ یورو.
۲. سابقه همکاری: حداقل ۳ ماه سابقه کار دورکاری با شرکت خارج از اسپانیا.
۳. تحصیلات یا سابقه کار: مدرک دانشگاهی مرتبط یا ۳ سال سابقه کار تخصصی.
۴. پرینت حساب‌های بانکی با تراکنش‌های ماهانه پیوسته و تأیید کارفرما.
۵. قرارداد معتبر: شرکت کارفرما باید حداقل ۱ سال سابقه فعالیت داشته باشد.
۶. تسهیلات مالیاتی (Beckham Law): نرخ ثابت ۲۴٪ برای درآمد تا ۶۰۰,۰۰۰ یورو در ۶ سال اول.

مزایا:
• امکان کار برای خود (Autónomo) تا ۲۰٪ درآمد.
• اعتبار اولیه ۳ ساله با امکان تمدید ۲ ساله.
• امکان آوردن خانواده (همسر و فرزندان).`,
        sourceUrl:
          "https://www.boe.es/buscar/act.php?id=BOE-A-2022-21491",
      },
      {
        id: "art_non_lucrative_iprem",
        category: "تمکن مالی",
        title:
          "ضوابط جدید ویزای تمکن مالی اسپانیا بر مبنای شاخص IPREM ۲۰۲۶",
        excerpt:
          "بررسی منشأ درآمدها، میزان سپرده و سود سهام طبق آخرین ضرایب شاخص معیشتی IPREM",
        readTime: "۴ دقیقه مطالعه",
        date: "۱۴۰۵/۰۲/۰۱",
        author: "تیم حقوقی اسپانیانشین",
        tags: ["No Lucrativa", "IPREM", "تمکن مالی"],
        imageUrl:
          "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800&auto=format&fit=crop&q=70",
        content: `ویزای تمکن مالی یا بدون اجازه کار (No Lucrativa) همچنان یکی از گزینه‌های محبوب خانواده‌های مرفه ایرانی برای اقامت در اسپانیا است.

جزئیات ارزیابی تمکن مالی ۲۰۲۶:
۱. مبنای محاسباتی IPREM:
   • IPREM روزانه: ۲۰.۰۰ €
   • IPREM ماهانه: ۶۰۰ €
   • IPREM سالانه: ۸,۴۰۰ €
   • متقاضی اصلی: ۴۰۰٪ = ۲,۴۰۰ € در ماه (۲۸,۸۰۰ € سالانه).
   • هر همراه: ۱۰۰٪ اضافه = ۶۰۰ € در ماه.

۲. سخت‌گیری روی منبع درآمد (Source of Funds):
   • ارائه اسناد دقیق ثبتی ملک، تأییدیه مالیاتی رسمی و پرینت حساب‌ها با سابقه قوی بانکی الزامی است.
   • منشأ درآمد باید کاملاً شفاف و قابل ردیابی باشد.

۳. لزوم حضور فیزیکی: حداقل ۱۸۳ روز در سال برای اثبات اقامت واقعی.

۴. تمدید: پس از ۱ سال اول، امکان تمدید ۲ ساله وجود دارد و پس از ۵ سال امکان دریافت اقامت دائم.`,
        sourceUrl:
          "https://www.boe.es/buscar/act.php?id=BOE-A-2011-7703",
      },
      {
        id: "art_labor_market_2026",
        category: "بازار کار و تخصص",
        title:
          "چشم‌انداز رقابت شدید در بازار کار اسپانیا و ضرورت تسلط به زبان بومی",
        excerpt:
          "بررسی چالش‌های کاریابی برای غیر اسپانیایی‌زبان‌ها بدون تسلط به زبان اسپانیایی در بازارهای رقابتی",
        readTime: "۴ دقیقه مطالعه",
        date: "۱۴۰۵/۰۱/۲۵",
        author: "تیم کاریابی اسپانیانشین",
        tags: ["Empleo", "DELE B2", "Networking"],
        imageUrl:
          "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=70",
        content: `علیرغم فرصت‌های رو به رشد شغلی در شهرهایی نظیر بارسلون، مادرید و والنسیا، رقابت در تصاحب صندلی‌های شغلی به اوج خود رسیده است.

نکات کلیدی برای مهاجران ایرانی:
۱. زبان اسپانیایی، کلید بی‌جایگزین: بدون داشتن حداقل مدرک B2 زبان اسپانیایی (DELE)، شانس پیدا کردن کار تخصصی به شدت کاهش می‌یابد.

۲. شبکه‌سازی محلی (Networking): کارفرمایان اسپانیایی تمایل بالایی به استخدام‌های توصیه‌محور دارند. LinkedIn، Meetups و انجمن‌های صنفی محلی بسترهای مناسبی هستند.

۳. بومی‌سازی رزومه (CV): رزومه باید مطابق قالب‌های پذیرفته‌شده اسپانیا (تک‌صفحه‌ای، همراه با عکس پرسنلی حرفه‌ای) باشد.

۴. مدارک معادل‌سازی‌شده: Homologación مدارک دانشگاهی از وزارت علوم اسپانیا الزامی است.

۵. بخش‌های پرتقاضا: IT، گردشگری، کشاورزی، خدمات درمانی و لجستیک.`,
        sourceUrl:
          "https://www.sepe.es/HomeSepe/que-es-el-sepe.html",
      },
      {
        id: "art_housing_lau_2026",
        category: "مسکن و اجاره",
        title:
          "راهنمای گام‌به‌گام اجاره خانه در اسپانیا تحت قانون LAU ۲۰۲۶",
        excerpt:
          "یافتن خانه مناسب روندی حساس است. قوانین ودیعه، قراردادهای بلندمدت و اسناد هویتی مورد نیاز را بشناسید.",
        readTime: "۶ دقیقه مطالعه",
        date: "۱۴۰۵/۰۱/۱۸",
        author: "تیم مسکن اسپانیانشین",
        tags: ["LAU", "Arrendamiento", "Fianza"],
        imageUrl:
          "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&auto=format&fit=crop&q=70",
        content: `اجاره ملک مسکونی در اسپانیا تحت چتر قانون تعدیل اجاره‌های شهری (LAU) قرار دارد.

نکات کلیدی:
۱. قرارداد بلندمدت: ۵ سال (یا ۷ سال اگر مالک شرکت باشد) و تمدید آن بر عهده مستأجر است.

۲. پول پیش یا ودیعه (Fianza): قانوناً معادل ۱ ماه اجاره است، اما آژانس‌ها معمولاً ۲-۳ ماه تمکن مالی یا ضمانت اضافی می‌خواهند.

۳. مدارک مورد نیاز:
   • پرونده ثبت مالیاتی (Vida Laboral)
   • ۳ فیش حقوقی اخیر (Nóminas)
   • گواهی تمکن بانکی

۴. کمیسیون املاک (Inmobiliaria): طبق تغییرات قوانین ۲۰۲۴، هزینه کارمزد دلالان بر عهده مالک است.

۵. سقف افزایش اجاره‌بها: طبق قانون جدید مسکن ۲۰۲۳، افزایش سالانه به شاخص IRAV محدود شده است.`,
        sourceUrl:
          "https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003",
      },
      {
        id: "art_asylum_warning_2026",
        category: "هشدارهای حقوقی",
        title:
          "افزایش نظارت بر پرونده‌های پناهندگی و هشدارهای جدی ۲۰۲۶",
        excerpt:
          "نظارت شدید دولت بر پرونده‌ها، آمار ریجکتی بالا و دشواری‌های جدی معیشتی در کمپ‌ها",
        readTime: "۳ دقیقه مطالعه",
        date: "۱۴۰۵/۰۱/۱۰",
        author: "تیم حقوقی اسپانیانشین",
        tags: ["Asilo", "Protección Internacional", "CEAR"],
        imageUrl:
          "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=70",
        content: `دولت اسپانیا بر اساس تعهدات پیمان جدید مهاجرتی اتحادیه اروپا، مکانیزم‌های سخت‌گیرانه‌ای را برای کنترل پرونده‌های پناهندگی اعمال نموده است.

حقایق و چالش‌های مسیر پناهندگی ۲۰۲۶:
۱. محدودیت‌های فیزیکی کمپ‌ها: ازدحام بالا و کمبود ظرفیت مراقبت‌های اولیه کیفی.

۲. ابطال پرونده‌ها و حکم اخراج (Expulsión): در صورت ریجکت نهایی، فرد حق کار و اقامت را از دست می‌دهد.

۳. هشدار جدی انجمن‌های حقوقی: پناهندگی به عنوان مسیری فرساینده توصیه نمی‌شود. اکیداً توصیه می‌گردد متقاضیان از روش‌های قانونی دیگر چون اقامت تحصیلی، کارآفرینی و تمکن مالی اقدام کنند.

۴. حقوق متقاضیان: دریافت Hoja Blanca برای ۶ ماه اول، حق کار از ماه ششم، و دسترسی به خدمات درمانی رایگان.`,
        sourceUrl: "https://www.cear.es/",
      },
      {
        id: "art_cost_of_living_2026",
        category: "هزینه‌های زندگی",
        title:
          "مقایسه هزینه‌های زندگی در شهرهای گوناگون اسپانیا سال ۲۰۲۶",
        excerpt:
          "جدول مقایسه‌ای اجاره، خوراک، حمل و نقل و خدمات در ۶ شهر کلیدی اسپانیا",
        readTime: "۵ دقیقه مطالعه",
        date: "۱۴۰۵/۰۱/۰۵",
        author: "تحریریه اسپانیانشین",
        tags: ["Coste de Vida", "IRAV", "مسکن"],
        imageUrl:
          "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=800&auto=format&fit=crop&q=70",
        content: `هزینه‌های ماهانه زندگی مستقل برای یک نفر در کلان‌شهرهای اسپانیا:

• مادرید و بارسلونا:
  - اجاره تک‌خوابه: ۹۵۰ – ۱,۳۰۰ €
  - هزینه‌های جانبی: ۱۵۰ €
  - خوراک و معیشت: ۴۰۰ €
  - کل: ۱,۴۰۰ – ۱,۸۰۰ € در ماه

• والنسیا و سویا:
  - اجاره: ۶۵۰ – ۸۵۰ €
  - هزینه‌های عمومی: ۲۰٪ ارزان‌تر از بارسلونا
  - کل: ۱,۱۰۰ – ۱,۳۵۰ €

• آلیکانته، مالاگا و مورسیا:
  - اجاره: ۵۵۰ – ۹۰۰ €
  - کل: ۹۰۰ – ۱,۲۰۰ €

• بیلبائو و سان‌سباستین:
  - اجاره: ۸۰۰ – ۱,۱۰۰ €
  - کیفیت زندگی بالا، هزینه متوسط

توجه: نرخ تورم اسپانیا در ۲۰۲۶ حدود ۲.۵٪ پیش‌بینی شده است.`,
        sourceUrl: "https://www.ine.es/",
      },
    ],
    []
  );

  /* ------------------------- Auto-play slider ------------------------- */
  useEffect(() => {
    if (!isNewsSliderPlaying) return;
    const timer = setInterval(() => {
      setArticleSliderIndex((prev) => (prev + 1) % articles.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isNewsSliderPlaying, articles.length]);

  /* ------------------------- Data for nav ------------------------- */
  const navTabs = [
    { id: "home", label: "داشبورد", icon: Home },
    { id: "nomad", label: "کیس نومد", icon: Laptop },
    { id: "admin_cita", label: "اداری و Cita", icon: Calendar },
    { id: "careers", label: "شغل و رزومه", icon: Briefcase },
    { id: "finance_tax", label: "مالیات و بانک", icon: Coins },
    { id: "housing", label: "مسکن و زندگی", icon: Building },
    { id: "education", label: "آموزش و مدرک", icon: GraduationCap },
    { id: "healthcare", label: "بهداشت و درمان", icon: HeartPulse },
    { id: "family_seniors", label: "خانواده و ارث", icon: Baby },
    { id: "business_b2b", label: "تجارت و SL", icon: Building2 },
    { id: "lifestyle_tourism", label: "اصناف و تورها", icon: UtensilsCrossed },
    { id: "community", label: "جامعه", icon: Users },
    { id: "tools", label: "ابزارها", icon: Wrench },
  ];

  const quickNavPills = [
    { id: "home", label: "داشبورد", icon: Home },
    { id: "nomad", label: "کیس نومد ۲۰۲۶", icon: Laptop },
    { id: "admin_cita", label: "۱. اداری و Cita Previa", icon: Calendar },
    { id: "careers", label: "۲. شغل، کاریابی و ATS", icon: Briefcase },
    { id: "finance_tax", label: "۳. مالیات، بکهام و بانک", icon: Coins },
    { id: "housing", label: "۴. مسکن، اجاره و فنی‌کاران", icon: Building },
    { id: "education", label: "۵. آموزش و معادل‌سازی", icon: GraduationCap },
    { id: "healthcare", label: "۷. پزشکان، درمان و TSI", icon: HeartPulse },
    { id: "family_seniors", label: "۶ و ۸. خانواده و بازنشستگی", icon: Baby },
    { id: "business_b2b", label: "۱۰. تجارت، ثبت شرکت SL و گمرک", icon: Building2 },
    { id: "lifestyle_tourism", label: "۱۲-۱۵. اصناف، رستوران‌ها و پارتنری", icon: UtensilsCrossed },
    { id: "community", label: "جامعه مقیمان و گفتگو", icon: Users },
    { id: "services", label: "چک‌لیست اقامت", icon: FileCheck },
    { id: "immigration", label: "روش‌های مهاجرتی", icon: Compass },
    { id: "tools", label: "ابزارها و صرافی", icon: Wrench },
    { id: "profile", label: "فرهنگ و قوانین", icon: BookOpen },
  ];

  /* ================================================================ */
  /*  Render                                                          */
  /* ================================================================ */

  return (
    <div
      className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans selection:bg-red-500/10 selection:text-red-700"
      dir="rtl"
      lang="fa"
    >
      {/* ==================== SEO: Hidden H1 for crawlers ==================== */}
      <h1 className="sr-only">
        اسپانیانشین — پورتال جامع خدمات، اقامت، مالیات و جامعه ایرانیان مقیم
        اسپانیا ۲۰۲۶
      </h1>

      {/* ==================== Points Notification ==================== */}
      <AnimatePresence>
        {pointsNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            role="status"
            aria-live="polite"
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-amber-500/30 text-amber-400 font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2"
          >
            <span>{pointsNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== Header ==================== */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img
              src={spainIranLogo}
              alt="لوگوی اسپانیانشین — پرتال ایرانیان مقیم اسپانیا"
              className="w-11 h-11 rounded-full border border-red-200 object-cover shadow-sm cursor-pointer hover:rotate-3 transition-transform"
              onClick={() => setActiveSection("home")}
              referrerPolicy="no-referrer"
            />
            <div className="text-right">
              <p
                className="font-black text-base sm:text-lg text-slate-900 tracking-tight cursor-pointer"
                onClick={() => setActiveSection("home")}
              >
                اسپانیانشین
              </p>
              <span className="text-[10px] text-amber-600 font-black block">
                پورتال مستقل خدمات و همبستگی
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/60 overflow-x-auto max-w-[720px]"
            aria-label="ناوبری اصلی"
          >
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-black transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${
                      active ? "text-red-500" : "text-slate-400"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Points Badge */}
          <div className="flex items-center gap-2">
            <div
              className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-sm"
              title="امتیاز فعالیت شما در پورتال"
            >
              <Award className="w-4 h-4 text-amber-600 animate-bounce" />
              <div className="text-right">
                <span className="text-[9px] text-slate-400 block font-bold leading-none">
                  امتیاز اسپانیایی
                </span>
                <span className="text-xs sm:text-sm font-mono font-black text-slate-800 leading-none block mt-0.5">
                  {espanaPoints}{" "}
                  <span className="text-[10px] text-amber-600 font-black">
                    SP
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Pills */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto px-4 py-2 bg-slate-50/95 border-t border-slate-200/60 scrollbar-thin"
          role="tablist"
          aria-label="ناوبری سریع ماژول‌ها"
        >
          {quickNavPills.map((tab) => {
            const Icon = tab.icon;
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSection(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 ${
                    active ? "text-amber-400" : "text-slate-400"
                  }`}
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* ==================== Main ==================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        {/* ============ HOME ============ */}
        {activeSection === "home" && (
          <div className="space-y-9 animate-fade-in text-right">
            {/* Hero */}
            <section
              className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-[#0e172a] text-white rounded-3xl p-6 md:p-8 border border-slate-800 shadow-xl overflow-hidden"
              aria-label="معرفی پورتال اسپانیانشین"
            >
              <div
                className="absolute inset-0 opacity-15 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${SITE_META.image})`,
                }}
                aria-hidden="true"
              />
              <div className="absolute top-0 right-1/4 w-72 h-72 bg-red-500/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-[80px] pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-bold text-amber-400">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>
                      پورتال مستقل و صنفی ایرانیان مقیم اسپانیا — به‌روزرسانی ۲۰۲۶
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black leading-snug">
                    به پرتال هوشمند و جامعه همبستگی{" "}
                    <span className="bg-gradient-to-l from-red-400 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
                      اسپانیانشین
                    </span>{" "}
                    خوش آمدید
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-semibold max-w-2xl">
                    جامع‌ترین درگاه آنلاین خدمات زندگی در کشور ماتادورها؛ شامل
                    سامانه‌های هوشمند ردیابی پرونده‌های فیزیکی اقامت (NIE)،
                    محاسبات دقیق مالیاتی (IRPF و Beckham Law)، آکادمی بقای زبان
                    و ارتباطات، نرخ‌های واقعی برخط ارز، و همسفریابی ایمن.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {[
                      "Tasa 790-012",
                      "IPREM 2026",
                      "Ley Crea y Crece",
                      "Beckham Law",
                      "Nómada Digital",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] bg-white/10 border border-white/10 text-slate-300 px-2.5 py-1 rounded-lg font-mono font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 bg-white/5 backdrop-blur-md rounded-2xl p-5 border border-white/10 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono text-yellow-300 block">
                      ۱,۴۲۰+
                    </span>
                    <span className="text-[10px] text-amber-100 block font-black mt-1">
                      کسب‌وکار فعال
                    </span>
                  </div>
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono text-yellow-300 block">
                      ۱۲+
                    </span>
                    <span className="text-[10px] text-amber-100 block font-black mt-1">
                      رویداد امروز
                    </span>
                  </div>
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono text-yellow-300 block">
                      ۳۴۰+
                    </span>
                    <span className="text-[10px] text-amber-100 block font-black mt-1">
                      فارسی‌زبان آنلاین
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* ============ Spanish Cities Quick Access ============ */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-500" />
                    <span>شهرهای کلیدی اسپانیا برای مهاجران</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold mt-1">
                    اطلاعات به‌روز اجاره، جمعیت و ویژگی‌های هر شهر در سال ۲۰۲۶
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                  6 Ciudades
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SPAIN_CITIES.map((city, idx) => (
                  <motion.article
                    key={city.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    className="group relative rounded-2xl overflow-hidden border border-slate-200 hover:border-red-300 hover:shadow-lg transition-all cursor-pointer"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={city.image}
                        alt={`نمای شهر ${city.name} در ${city.province} اسپانیا`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-3 right-3 text-white">
                        <h4 className="font-black text-base">{city.name}</h4>
                        <span className="text-[10px] text-amber-300 font-mono">
                          {city.province}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 space-y-2 bg-white">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-bold">
                          اجاره ماهانه:
                        </span>
                        <span className="font-mono font-black text-red-600">
                          {city.averageRent}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-bold">
                          جمعیت:
                        </span>
                        <span className="font-mono font-black text-slate-800">
                          {city.population}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100">
                        {city.highlights.map((h, i) => (
                          <span
                            key={i}
                            className="text-[9.5px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-bold"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* ============ 15 Super-App Modules ============ */}
            <section
              className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6"
              aria-label="۱۵ ماژول اصلی سوپراپ"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-black border border-red-200">
                    <Sparkles className="w-3.5 h-3.5 text-red-600" />
                    <span>
                      سوپراپ جامع اسپانیانشین (۱۵ ماژول کاربردی و بومی‌سازی‌شده)
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    دسترسی مستقیم به صفحات اختصاصی خدمات اداری، شغلی، مالی و
                    اجتماعی
                  </h3>
                </div>
                <span className="text-xs font-mono font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                  15 Dedicated Hubs
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[
                  {
                    id: "admin_cita",
                    title: "۱. اداری، Cita و NIE/TIE",
                    desc: "رزرو وقت Cita Previa پلیس، راهنمای پادرون، مترجمان Jurado، تابعیت و پناهندگی.",
                    icon: Calendar,
                    badge: "Extranjería",
                    color: "text-indigo-600 bg-indigo-50 border-indigo-200",
                  },
                  {
                    id: "careers",
                    title: "۲. کاریابی، رزومه و ATS",
                    desc: "تخته شغل تخصصی، بهینه‌ساز رزومه اروپایی، شبیه‌ساز مصاحبه و راهنمای Autónomo.",
                    icon: Briefcase,
                    badge: "Empleo",
                    color: "text-blue-600 bg-blue-50 border-blue-200",
                  },
                  {
                    id: "finance_tax",
                    title: "۳. مالیات، بکهام و بانک",
                    desc: "محاسبه‌گر Beckham Law ۲۴٪، مدل‌های ۱۰۰/۳۰۳/۷۲۰، افتتاح حساب و بیمه‌ها.",
                    icon: Coins,
                    badge: "Hacienda",
                    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
                  },
                  {
                    id: "housing",
                    title: "۴. مسکن، اجاره و خدمات",
                    desc: "بانک خانه و اتاق، حقوق مستأجر طبق LAU، فنی‌کاران و اسباب‌کشی فارسی‌زبان.",
                    icon: Building,
                    badge: "Piso & LAU",
                    color: "text-amber-600 bg-amber-50 border-amber-200",
                  },
                  {
                    id: "education",
                    title: "۵. آموزش و معادل‌سازی",
                    desc: "مراحل Homologación، تمرین CCSE و DELE، پذیرش دانشگاه‌های اسپانیا.",
                    icon: GraduationCap,
                    badge: "Homologación",
                    color: "text-teal-600 bg-teal-50 border-teal-200",
                  },
                  {
                    id: "healthcare",
                    title: "۷. بهداشت، درمان و پزشکان",
                    desc: "دایرکتوری پزشکان و روانشناسان ایرانی، رزرو مترجم پزشکی و کارت TSI.",
                    icon: HeartPulse,
                    badge: "Médicos",
                    color: "text-rose-600 bg-rose-50 border-rose-200",
                  },
                  {
                    id: "family_seniors",
                    title: "۶ و ۸. خانواده و بازنشستگی",
                    desc: "مدارس دولتی و Concertado، مهدکودک، سنوات بازنشستگی و ارث و وصیت‌نامه.",
                    icon: Baby,
                    badge: "Familia",
                    color: "text-pink-600 bg-pink-50 border-pink-200",
                  },
                  {
                    id: "business_b2b",
                    title: "۱۰. تجارت و ثبت شرکت SL",
                    desc: "تاسیس SL، اخذ NIF، ترخیص گمرکی Aduanas، کد EORI و نمایشگاه‌های IFEMA.",
                    icon: Building2,
                    badge: "Empresa SL",
                    color: "text-cyan-600 bg-cyan-50 border-cyan-200",
                  },
                  {
                    id: "lifestyle_tourism",
                    title: "۱۲-۱۵. اصناف و پارتنری",
                    desc: "سوپرمارکت‌ها و رستوران‌های ایرانی، تورها، Pareja de Hecho و باشگاه‌های ورزشی.",
                    icon: UtensilsCrossed,
                    badge: "Bazaar",
                    color: "text-orange-600 bg-orange-50 border-orange-200",
                  },
                  {
                    id: "nomad",
                    title: "کیس ویزای نومد ۲۰۲۶",
                    desc: "آماده‌سازی مدارک ۱۱ مرحله‌ای، ماتریس ۲۴ سند، نوار پیشرفت و خروجی PDF وقت سفارت.",
                    icon: Laptop,
                    badge: "Digital Nomad",
                    color: "text-purple-600 bg-purple-50 border-purple-200",
                  },
                  {
                    id: "community",
                    title: "جامعه، همسفری و گفتگو",
                    desc: "تالار گفتگو، ثبت و جستجوی همسفر (Carpool)، گالری رویدادها و تخفیف‌های ویژه.",
                    icon: Users,
                    badge: "Foro",
                    color: "text-slate-700 bg-slate-100 border-slate-300",
                  },
                  {
                    id: "tools",
                    title: "ابزارها و صرافی لحظه‌ای",
                    desc: "نرخ آنلاین یورو و ارزها، رادار محله‌ها، محاسبه‌گر هزینه‌های زندگی و دستیار هوشمند.",
                    icon: Wrench,
                    badge: "Herramientas",
                    color: "text-amber-700 bg-amber-50 border-amber-300",
                  },
                ].map((mod, idx) => {
                  const Icon = mod.icon;
                  return (
                    <motion.button
                      key={mod.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={() => setActiveSection(mod.id as any)}
                      className="p-5 rounded-2xl border border-slate-200 hover:border-red-300 hover:shadow-lg transition-all cursor-pointer bg-slate-50/50 hover:bg-white flex flex-col justify-between group text-right"
                      aria-label={`ورود به ماژول ${mod.title}`}
                    >
                      <div className="space-y-3 w-full">
                        <div className="flex items-center justify-between">
                          <div className={`p-2.5 rounded-xl border ${mod.color}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-mono font-bold text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                            {mod.badge}
                          </span>
                        </div>
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 group-hover:text-red-600 transition-colors">
                          {mod.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-semibold leading-relaxed line-clamp-3">
                          {mod.desc}
                        </p>
                      </div>

                      <div className="w-full pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black text-slate-700 group-hover:text-red-600 transition-colors">
                        <span>ورود به صفحه اختصاصی</span>
                        <ArrowRight className="w-3.5 h-3.5 -scale-x-100 group-hover:-translate-x-1 transition-transform" />
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </section>

            {/* ============ Digital Nomad Callout ============ */}
            <section className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 md:p-8 border border-purple-500/20 shadow-xl relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-10 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1200&q=80&auto=format&fit=crop)",
                }}
                aria-hidden="true"
              />
              <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full text-xs font-black text-amber-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                    <span>
                      سامانه جدید: پرتال ویزای دیجیتال نومد اسپانیا ۲۰۲۶
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-black text-white">
                    آماده‌سازی مدارک، چک‌لیست ۲۴ سند، محاسبه‌گر درآمد ۲۰۲۶ و
                    دانلود نسخه رسمی
                  </h3>
                  <p className="text-xs text-slate-300 font-medium leading-relaxed max-w-2xl">
                    سامانه هوشمند آماده‌سازی پرونده با راهنمای گام‌به‌گام ۱۱
                    مرحله‌ای، نوار پیشرفت درصد تکمیل، چک‌لیست رسمی ۲۴ سند،
                    ممیزی مدارک و امکان دانلود و چاپ نسخه PDF رسمی وقت سفارت.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    onClick={() =>
                      document
                        .getElementById("home-nomad-workspace-anchor")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-6 py-3.5 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
                  >
                    <span>مشاهده پرونده و چک‌لیست ۱۱ مرحله‌ای</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </section>

            {/* Nomad Workspace Anchor */}
            <div id="home-nomad-workspace-anchor" className="space-y-6 pt-2">
              <SpainDigitalNomadWorkspace
                onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
              />
            </div>

            {/* ============ News Magazine Slider ============ */}
            <section
              className="space-y-6 bg-gradient-to-b from-white to-slate-50/50 rounded-3xl border border-slate-200 p-6 md:p-8 shadow-md relative overflow-hidden"
              aria-label="مجله و اخبار نبض اسپانیا"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-amber-400 to-red-600" />

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pt-1 gap-4">
                <div className="text-right">
                  <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-red-500 animate-pulse" />
                    <span>نبض اسپانیا (مجله و اخبار ۲۰۲۶)</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-extrabold mt-0.5">
                    دانستنی‌های تأییدشده، اخبار و کدهای اقامتی کشور ماتادورها
                    (اسلایدر هوشمند با چرخش خودکار)
                  </p>
                </div>

                <div className="flex items-center gap-3.5 self-end sm:self-auto" dir="ltr">
                  <button
                    onClick={() => setIsNewsSliderPlaying(!isNewsSliderPlaying)}
                    aria-label={
                      isNewsSliderPlaying
                        ? "توقف چرخش خودکار"
                        : "شروع چرخش خودکار"
                    }
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-extrabold transition-all cursor-pointer ${
                      isNewsSliderPlaying
                        ? "bg-red-50 border-red-200 text-red-600"
                        : "bg-slate-100 border-slate-300 text-slate-600"
                    }`}
                  >
                    {isNewsSliderPlaying ? (
                      <Pause className="w-3 h-3" />
                    ) : (
                      <Play className="w-3 h-3" />
                    )}
                    <span>{isNewsSliderPlaying ? "در حال پخش" : "متوقف"}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        setArticleSliderIndex(
                          (prev) => (prev - 1 + articles.length) % articles.length
                        )
                      }
                      className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-red-600 transition-all cursor-pointer bg-white active:scale-95"
                      aria-label="خبر قبلی"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span
                      className="text-[11px] font-mono font-black text-slate-500 min-w-[55px] text-center"
                      dir="rtl"
                    >
                      {articleSliderIndex + 1} از {articles.length}
                    </span>
                    <button
                      onClick={() =>
                        setArticleSliderIndex(
                          (prev) => (prev + 1) % articles.length
                        )
                      }
                      className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-red-600 transition-all cursor-pointer bg-white active:scale-95"
                      aria-label="خبر بعدی"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Tracks */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[0, 1, 2, 3].map((offset) => {
                  const targetIndex =
                    (articleSliderIndex + offset) % articles.length;
                  const art = articles[targetIndex];

                  const getCatStyle = (category: string) => {
                    switch (category) {
                      case "خبر جدید":
                        return "bg-gradient-to-l from-red-600 to-orange-500 text-white";
                      case "اخبار و قوانین":
                        return "bg-gradient-to-l from-rose-600 to-pink-500 text-white";
                      case "فریلنسری و دورکاری":
                        return "bg-gradient-to-l from-blue-600 to-cyan-600 text-white";
                      case "تمکن مالی":
                        return "bg-gradient-to-l from-emerald-600 to-teal-500 text-white";
                      case "هشدارهای حقوقی":
                        return "bg-gradient-to-l from-rose-600 to-pink-500 text-white";
                      case "بازار کار و تخصص":
                        return "bg-gradient-to-l from-purple-600 to-indigo-600 text-white";
                      case "مسکن و اجاره":
                        return "bg-gradient-to-l from-amber-600 to-orange-500 text-white";
                      case "هزینه‌های زندگی":
                        return "bg-gradient-to-l from-cyan-600 to-teal-500 text-white";
                      default:
                        return "bg-gradient-to-l from-slate-700 to-slate-900 text-white";
                    }
                  };

                  return (
                    <motion.article
                      key={art.id + "_" + offset + "_" + articleSliderIndex}
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.4, delay: offset * 0.05 }}
                      onClick={() => setActiveArticle(art)}
                      onMouseEnter={() => setIsNewsSliderPlaying(false)}
                      onMouseLeave={() => setIsNewsSliderPlaying(true)}
                      className={`bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-red-500/30 hover:shadow-[0_12px_32px_rgba(239,68,68,0.11)] transition-all duration-300 cursor-pointer flex-col justify-between group h-full relative hover:-translate-y-2 select-none ${
                        offset === 0
                          ? "flex"
                          : offset === 1
                          ? "hidden md:flex"
                          : offset === 2
                          ? "hidden lg:flex"
                          : "hidden xl:flex"
                      }`}
                    >
                      <div>
                        <div className="relative aspect-[16/10.5] overflow-hidden">
                          <img
                            src={art.imageUrl}
                            alt={art.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95 group-hover:brightness-100"
                          />
                          <span
                            className={`absolute top-3 right-3 text-[9px] font-black px-2.5 py-1 rounded-lg ${getCatStyle(
                              art.category
                            )}`}
                          >
                            {art.category}
                          </span>
                        </div>

                        <div className="p-5 text-right space-y-2">
                          <div className="flex items-center justify-end gap-2 text-[10px] text-slate-400 font-extrabold">
                            <span>{art.readTime}</span>
                            {art.date && (
                              <>
                                <span className="w-1 h-1 bg-red-400 rounded-full" />
                                <span>{art.date}</span>
                              </>
                            )}
                          </div>
                          <h4 className="font-extrabold text-slate-950 text-xs sm:text-[13px] leading-relaxed line-clamp-2 h-11 group-hover:text-red-600 transition-colors">
                            {art.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 font-bold line-clamp-2 leading-relaxed h-10">
                            {art.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="p-3.5 mx-4 mb-4 rounded-xl border border-slate-100 bg-slate-50/50 group-hover:bg-red-50/20 group-hover:border-red-100 text-right flex justify-between items-center text-[10px] text-red-600 font-black transition-all">
                        <span className="flex items-center gap-1 font-extrabold group-hover:translate-x-1 transition-transform">
                          مطالعه کامل{" "}
                          <ArrowRight className="w-3.5 h-3.5 -scale-x-100" />
                        </span>
                        <span className="text-[9px] text-slate-400">
                          دانشنامه رسمی
                        </span>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Dots */}
              <div className="flex flex-wrap justify-center items-center gap-1.5 pt-4">
                {articles.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setArticleSliderIndex(idx)}
                    aria-label={`رفتن به خبر شماره ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      articleSliderIndex === idx
                        ? "bg-red-600 w-6"
                        : "bg-slate-200 w-2 hover:bg-slate-300"
                    }`}
                    type="button"
                  />
                ))}
              </div>
            </section>

            {/* ============ About & Contact ============ */}
            <section
              id="about-and-contact-section"
              className="bg-white rounded-[2rem] border border-slate-200 p-6 md:p-8 shadow-sm relative overflow-hidden text-right space-y-6"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-l from-red-600 via-amber-400 to-red-600" />

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="space-y-1">
                  <h3 className="font-black text-slate-900 text-lg sm:text-xl flex items-center gap-2">
                    <span>🏢 درباره ما و راه‌های ارتباطی با اسپانیانشین</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-extrabold">
                    پورتال مستقل، مرجع راهنماهای تأییدشده و صنف ایرانیان مقیم
                    اسپانیا
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <span className="text-[10px] bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-xl font-black">
                    پشتیبانی ۲۴ ساعته
                  </span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-xl font-black">
                    پاسخگویی سریع
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-4">
                  <h4 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                    <span className="text-amber-500">✨</span>
                    <span>رسالت و اهداف پورتال مستقل اسپانیانشین</span>
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    <strong>اسپانیانشین</strong>، دستیار هوشمند و پلتفرم مستقل
                    خدمات، اقامت و همبستگی ایرانیان مقیم اسپانیا است. این پرتال
                    با هدف ارائه خدمات نوین مهاجرتی، ردیابی آنلاین وضعیت کارت
                    اقامت فیزیکی (NIE)، راهبری‌های قانونی دقیق، نرخ‌های لحظه‌ای
                    ارز، محاسبات مالیاتی اسپانیا و آموزش زبان اسپانیایی فعالیت
                    می‌کند.
                  </p>
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-50">
                    {[
                      { icon: "⚖️", label: "مقررات تأییدشده" },
                      { icon: "🤝", label: "همبستگی صنفی" },
                      { icon: "🎯", label: "صحت داده‌ها" },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="p-3 bg-slate-50/70 rounded-2xl text-center space-y-1"
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span className="block text-[10px] font-black text-slate-800">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-[1.75rem] p-5 sm:p-6 flex flex-col justify-between border border-slate-800 relative overflow-hidden">
                  <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-800/80">
                      <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/20 flex items-center justify-center text-amber-400 text-sm">
                        📞
                      </div>
                      <div>
                        <h4 className="font-extrabold text-white text-xs">
                          شماره‌های تماس پشتیبانی رسمی
                        </h4>
                        <p className="text-[9.5px] text-slate-400 font-semibold mt-0.5">
                          ثبت سوالات و موارد اضطراری
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {[
                        { label: "تلفن ثابت ۱", value: "02191693955" },
                        { label: "تلفن ثابت ۲", value: "02188073287" },
                        { label: "تلفن ثابت ۳", value: "02188095702" },
                      ].map((phone, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl"
                        >
                          <span className="text-slate-400 font-bold">
                            {phone.label}:
                          </span>
                          <a
                            href={`tel:${phone.value}`}
                            className="font-mono text-amber-400 font-extrabold hover:underline"
                          >
                            {phone.value}
                          </a>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2 pt-3 border-t border-slate-800/80">
                      <span className="text-[10px] text-amber-400 block font-black mb-1">
                        💬 پیام‌رسان‌ها:
                      </span>
                      <div className="grid grid-cols-1 gap-2 text-xs">
                        <a
                          href="https://instagram.com/spaina.neshin"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group"
                        >
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <Instagram className="w-3.5 h-3.5 text-pink-500" />
                            <span>اینستاگرام:</span>
                          </span>
                          <span className="font-mono text-amber-400 font-black group-hover:underline">
                            @spaina.neshin
                          </span>
                        </a>
                        <a
                          href="https://wa.me/989306229790"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group"
                        >
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                            <span>واتساپ (ایران):</span>
                          </span>
                          <span className="font-mono text-white font-black group-hover:underline">
                            09306229790
                          </span>
                        </a>
                        <a
                          href="https://wa.me/436889763256"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group"
                        >
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                            <span>واتساپ (اروپا):</span>
                          </span>
                          <span className="font-mono text-white font-black group-hover:underline">
                            +436889763256
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ============ SERVICES ============ */}
        {activeSection === "services" && (
          <div className="space-y-9 animate-fade-in text-right">
            <ImmigrationSuite
              onChecklistInteract={() =>
                addEspanaPoints(10, "بروزرسانی مدارک تیک‌خورده ویزا")
              }
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
            <ResidenceTracker />
            <TaxCalculator />
          </div>
        )}

        {/* ============ COMMUNITY ============ */}
        {activeSection === "community" && (
          <div className="space-y-9 animate-fade-in text-right">
            <CommunityGallery />
            <CarpoolNetworking />
            <ForumDiscussion
              onPostInteract={() =>
                addEspanaPoints(
                  25,
                  "پاسخ به چالش‌ها و سوالات جامعه ایرانیان"
                )
              }
            />
            <EventsMarketplace />
          </div>
        )}

        {/* ============ TOOLS ============ */}
        {activeSection === "tools" && (
          <div className="space-y-9 animate-fade-in text-right">
            <LocalExperienceMapper />
            <FinancialSmartManager />
            <SEOCenter
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-8">
                <div id="services-directory">
                  <ServiceFinder
                    selectedCity={selectedCity}
                    setSelectedCity={setSelectedCity}
                  />
                </div>
              </div>
              <div className="lg:col-span-4 space-y-8">
                <ExchangeRateBox />
                <AIChatBot />
              </div>
            </div>
          </div>
        )}

        {/* ============ PROFILE ============ */}
        {activeSection === "profile" && (
          <div className="space-y-9 animate-fade-in text-right">
            <IntegrationAcademy />
            <SurvivalSpanish />
            <GoldenRules />

            {/* Recycling */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500" />
              <div className="flex items-center gap-3 mb-5 pt-1">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-lg">
                  ♻️
                </div>
                <div className="text-right">
                  <h3 className="font-bold text-slate-800 text-lg">
                    راهنمای هوشمند زباله و تفکیک دپو (Reciclaje)
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    آموزش تفکیک پسماند برای حفاظت از زیست‌بوم و اجتناب از
                    جریمه‌های شهرداری
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {RECYCLING_GUIDES.map((guide, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-xl border ${guide.borderColor} text-right space-y-2 bg-slate-50/50 hover:bg-white transition-colors`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3.5 h-3.5 rounded-full ${guide.color}`}
                      />
                      <h4 className="font-extrabold text-xs text-slate-800">
                        {guide.containerName}
                      </h4>
                    </div>
                    <div className="text-xs text-slate-700 leading-relaxed font-semibold">
                      <strong>موارد مجاز:</strong> {guide.items}
                    </div>
                    <p className="text-[11px] text-slate-400 bg-slate-100/50 p-2.5 rounded-lg border border-slate-200">
                      ⚠️ {guide.notes}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ============ IMMIGRATION ============ */}
        {activeSection === "immigration" && (
          <div className="space-y-9 animate-fade-in text-right">
            <ImmigrationMethods
              onOpenNomadPortal={() => setActiveSection("nomad")}
            />
          </div>
        )}

        {/* ============ NOMAD ============ */}
        {activeSection === "nomad" && (
          <div className="space-y-9 animate-fade-in text-right">
            <SpainDigitalNomadWorkspace
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 1 ============ */}
        {activeSection === "admin_cita" && (
          <div className="space-y-9 animate-fade-in text-right">
            <AdminImmigrationHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 2 ============ */}
        {activeSection === "careers" && (
          <div className="space-y-9 animate-fade-in text-right">
            <CareerJobsHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 3 ============ */}
        {activeSection === "finance_tax" && (
          <div className="space-y-9 animate-fade-in text-right">
            <FinanceTaxLegalHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 4 ============ */}
        {activeSection === "housing" && (
          <div className="space-y-9 animate-fade-in text-right">
            <HousingLivingHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 5 ============ */}
        {activeSection === "education" && (
          <div className="space-y-9 animate-fade-in text-right">
            <EducationLanguageHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 7 ============ */}
        {activeSection === "healthcare" && (
          <div className="space-y-9 animate-fade-in text-right">
            <HealthcareHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 6 & 8 ============ */}
        {activeSection === "family_seniors" && (
          <div className="space-y-9 animate-fade-in text-right">
            <FamilySeniorsHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 10 ============ */}
        {activeSection === "business_b2b" && (
          <div className="space-y-9 animate-fade-in text-right">
            <BusinessTradeHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULES 12-15 ============ */}
        {activeSection === "lifestyle_tourism" && (
          <div className="space-y-9 animate-fade-in text-right">
            <TourismLifestyleHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}
      </main>

      {/* ==================== Article Reader Modal ==================== */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            role="dialog"
            aria-modal="true"
            aria-label={activeArticle.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-slate-200 shadow-2xl flex flex-col text-right"
            >
              <div className="p-5 border-b border-slate-150 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
                <span className="text-xs bg-orange-100 text-orange-800 px-2.5 py-1 rounded-md font-bold">
                  {activeArticle.category}
                </span>
                <button
                  onClick={() => setActiveArticle(null)}
                  aria-label="بستن مقاله"
                  className="p-1.5 px-2.5 hover:bg-slate-100 active:scale-95 text-slate-500 rounded-lg hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 inline-block" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <img
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover rounded-2xl"
                />
                <h2 className="text-lg md:text-xl font-extrabold text-slate-900 leading-snug">
                  {activeArticle.title}
                </h2>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-bold font-mono border-b border-slate-100 pb-3">
                  <span>{activeArticle.readTime}</span>
                  {activeArticle.date && (
                    <span>📅 {activeArticle.date}</span>
                  )}
                  {activeArticle.author && (
                    <span>✍️ {activeArticle.author}</span>
                  )}
                </div>

                <div className="text-xs md:text-sm text-slate-700 leading-relaxed font-semibold whitespace-pre-wrap font-sans">
                  {activeArticle.content}
                </div>

                {activeArticle.tags && activeArticle.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeArticle.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg font-bold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {activeArticle.sourceUrl && (
                  <div className="pt-4 border-t border-slate-100">
                    <a
                      href={activeArticle.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2.5 rounded-xl transition-all font-black"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>مشاهده منبع رسمی خبر</span>
                    </a>
                  </div>
                )}
              </div>

              <div className="p-5 border-t border-slate-150 bg-slate-50 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  بستن و بازگشت به داشبورد
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== Footer ==================== */}
      <footer className="bg-[#0b0f1a] border-t border-slate-800 text-slate-300 mt-24 pt-16 pb-8 rounded-t-[2.5rem] relative overflow-hidden shadow-[0_-12px_40px_rgba(0,0,0,0.15)]">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-yellow-500 to-red-600" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-slate-800">
            {/* Brand */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4 flex flex-col space-y-4 text-right">
              <div className="flex items-center gap-4">
                <img
                  src={spainIranLogo}
                  className="w-14 h-14 rounded-full border-2 border-red-500/30 object-cover shadow-2xl hover:rotate-6 hover:scale-105 transition-all duration-500 shrink-0"
                  alt="لوگوی اسپانیانشین"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-black text-xl text-white tracking-tight">
                    اسپانیانشین
                  </h4>
                  <span className="text-[11px] text-amber-500 font-bold block mt-0.5">
                    درگاه خدمات هوشمند و زندگی ایرانیان اسپانیا
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                مرجع ردیابی آنلاین پرونده‌های قانونی، محاسبات مالیاتی، آکادمی
                بقای زبان بومی و اشتراک‌گذاری ایمن تجارب دست‌اول زندگی در
                شبه‌جزیره ایبریا برای مهاجران و هموطنان گرامی.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full font-black">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  قوانین تأییدشده ۲۰۲۶
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-red-500/10 text-red-200 border border-red-500/20 px-2.5 py-1 rounded-full font-black">
                  مستقل و کاملاً صنفی
                </span>
              </div>
            </div>

            {/* Contact */}
            <div className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4 flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500">
                  <PhoneCall className="w-3.5 h-3.5" />
                </span>
                <span>ارتباط با ما</span>
              </h5>

              <div className="space-y-3 text-xs font-semibold">
                <div className="space-y-2 bg-white/[0.01] border border-slate-800/60 p-3.5 rounded-2xl">
                  <span className="text-[10px] text-amber-500 block font-black mb-1.5">
                    📞 تلفن‌های دفتر ایران:
                  </span>
                  {["02191693955", "02188073287", "02188095702"].map(
                    (phone, i) => (
                      <a
                        key={i}
                        href={`tel:${phone}`}
                        className="flex items-center justify-between bg-slate-950/50 border border-slate-800 hover:border-amber-500/30 hover:bg-slate-900/80 px-2.5 py-1.5 rounded-xl transition-all group"
                      >
                        <span className="text-[9.5px] text-slate-500 font-bold group-hover:text-amber-400">
                          تلفن {i + 1}
                        </span>
                        <span className="text-amber-400 font-extrabold font-mono">
                          {phone}
                        </span>
                      </a>
                    )
                  )}
                </div>

                <div className="space-y-2 bg-white/[0.01] border border-slate-800/60 p-3.5 rounded-2xl">
                  <span className="text-[10px] text-amber-500 block font-black mb-1.5">
                    💬 پیام‌رسان‌ها:
                  </span>
                  <a
                    href="https://instagram.com/spaina.neshin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-slate-950/50 border border-slate-800 p-2.5 rounded-xl hover:border-pink-500/30 transition-all"
                  >
                    <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                      <Instagram className="w-3.5 h-3.5 text-pink-500" />
                      <span>اینستاگرام:</span>
                    </span>
                    <span className="font-mono text-amber-400 font-bold">
                      @spaina.neshin
                    </span>
                  </a>
                  <a
                    href="https://wa.me/989306229790"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-slate-950/50 border border-slate-800 p-2.5 rounded-xl hover:border-emerald-500/30 transition-all"
                  >
                    <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                      <span>واتساپ (ایران):</span>
                    </span>
                    <span className="font-mono text-amber-400 font-bold">
                      09306229790
                    </span>
                  </a>
                  <a
                    href="https://wa.me/436889763256"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-slate-950/50 border border-slate-800 p-2.5 rounded-xl hover:border-emerald-500/30 transition-all"
                  >
                    <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                      <span>واتساپ (اروپا):</span>
                    </span>
                    <span className="font-mono text-amber-400 font-bold">
                      +436889763256
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Clocks */}
            <div className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-500" />
                <span>ساعت زنده پایتخت‌ها</span>
              </h5>
              <p className="text-[11px] text-slate-400 mb-4 font-semibold">
                اطلاع سریع از تفاوت ساعت جهت تسهیل ارتباطات اداری و خانوادگی:
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-white/[0.02] border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center text-center">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-base">🇪🇸</span>
                    <span className="text-xs text-slate-300 font-extrabold">
                      مادرید
                    </span>
                  </div>
                  <span className="font-mono text-xl sm:text-2xl font-black tracking-wider text-amber-400">
                    {madridTime || "00:00"}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold mt-1">
                    CET
                  </span>
                </div>
                <div className="p-3.5 bg-white/[0.02] border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center text-center">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-base">🇮🇷</span>
                    <span className="text-xs text-slate-300 font-extrabold">
                      تهران
                    </span>
                  </div>
                  <span className="font-mono text-xl sm:text-2xl font-black tracking-wider text-emerald-400">
                    {tehranTime || "00:00"}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold mt-1">
                    IRST
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-span-12 md:col-span-6 lg:col-span-2 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4">
                ابزارهای کلیدی
              </h5>
              <div className="flex flex-col space-y-2.5 text-xs font-bold text-slate-400">
                {[
                  { label: "محاسبه‌گر مالیات و درآمد", icon: Coins, target: "finance_tax" },
                  { label: "پیگیری تمدید اقامت", icon: FileCheck, target: "services" },
                  { label: "آکادمی بقای اسپانیایی", icon: GraduationCap, target: "profile" },
                  { label: "کیس ویزای نومد ۲۰۲۶", icon: Laptop, target: "nomad" },
                ].map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <button
                      key={i}
                      onClick={() => {
                        setActiveSection(link.target as any);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="hover:text-amber-500 text-slate-400 transition-colors flex items-center gap-2 cursor-pointer group text-right w-full"
                    >
                      <Icon className="w-3.5 h-3.5 group-hover:text-amber-500" />
                      <span>{link.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="mt-12 pt-10 border-t border-slate-800">
            <div className="bg-white/[0.02] border border-slate-800/60 rounded-[2rem] p-6 sm:p-8 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="text-right space-y-2 max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 text-sm">
                    📬
                  </span>
                  <h4 className="font-extrabold text-white text-base sm:text-lg">
                    اشتراک در خبرنامه مهاجرتی اسپانیانشین
                  </h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                  تحولات قوانین مهاجرتی، تمدید اقامت، زمان‌بندی نوبت‌های سفارت و
                  رویدادهای اجتماعی را هفتگی دریافت کنید.
                </p>
              </div>

              <div className="w-full lg:w-auto shrink-0 min-w-[280px] sm:min-w-[420px]">
                {newsletterStatus === "success" ? (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl text-xs font-bold leading-relaxed text-right">
                    {newsletterMessage}
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="submit"
                        disabled={newsletterStatus === "submitting"}
                        className="bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-xs px-6 py-3.5 rounded-xl transition-all active:scale-95 cursor-pointer shadow-md disabled:opacity-50 shrink-0 w-full sm:w-auto"
                      >
                        {newsletterStatus === "submitting"
                          ? "در حال عضویت..."
                          : "عضویت در خبرنامه"}
                      </button>
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterStatus === "error")
                            setNewsletterStatus("idle");
                        }}
                        placeholder="نشانی ایمیل شما (custom@example.com)"
                        aria-label="نشانی ایمیل"
                        className="flex-grow bg-[#0c1222] border border-slate-800 hover:border-slate-700 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-xs text-white placeholder:text-slate-500 text-left font-mono focus:outline-none transition-all focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                    {newsletterStatus === "error" && (
                      <p className="text-[11px] text-rose-400 font-bold text-right mr-1">
                        ⚠️ {newsletterMessage}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 border-t border-slate-800">
            <div className="text-center md:text-right">
              <span className="block font-bold text-slate-300">
                اسپانیانشین (درگاه خدمات و همبستگی ایرانیان مقیم اسپانیا)
              </span>
              <span className="block text-[10px] mt-1 font-semibold text-slate-500">
                کلیه حقوق مادی و معنوی محفوظ است © ۲۰۲۴-۲۰۲۶
              </span>
            </div>

            <div className="flex items-center justify-center gap-1 bg-white/[0.02] border border-slate-800/80 px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-400">
              <span>ساخته شده با</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse inline-block" />
              <span>برای همبستگی فارسی‌زبانان عزیز مقیم اسپانیا</span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="mailto:support@espanyanexen.com"
                className="hover:text-amber-500 text-slate-400 transition-colors flex items-center gap-1.5 font-bold"
              >
                <Mail className="w-4 h-4 text-slate-500" /> پشتیبانی
              </a>
              <span className="text-slate-800">|</span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="bg-white/5 hover:bg-white/10 text-white rounded-xl px-4 py-2 border border-white/10 transition-all hover:border-amber-500/30 flex items-center gap-1.5 font-extrabold active:scale-95 cursor-pointer"
                aria-label="بازگشت به بالای صفحه"
              >
                <span>بازگشت به بالا</span>
                <ArrowUp className="w-3 h-3 animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Global styles */}
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 6px;
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </div>
  );
}