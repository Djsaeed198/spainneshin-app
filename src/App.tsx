import React, { useState, useEffect } from "react";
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
import ImmigrationAdvisorSystem from "./components/ImmigrationAdvisorSystem";
import ImmigrationMethods from "./components/ImmigrationMethods";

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
  Compass
} from "lucide-react";

interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  readTime: string;
  sourceUrl?: string;
}

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [articleSliderIndex, setArticleSliderIndex] = useState<number>(0);
  const [isNewsSliderPlaying, setIsNewsSliderPlaying] = useState<boolean>(true);

  // Newsletter subscription states
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [newsletterMessage, setNewsletterMessage] = useState<string>("");

  // Bottom Navigation state
  const [activeSection, setActiveSection] = useState<"home" | "services" | "community" | "tools" | "profile" | "immigration">("home");

  // Dynamic clocks for Spain & Iran (UTC times for dual-capitals)
  const [madridTime, setMadridTime] = useState<string>("");
  const [tehranTime, setTehranTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const date = new Date();
        const mTime = date.toLocaleTimeString("fa-IR", {
          timeZone: "Europe/Madrid",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          numberingSystem: "latn"
        });
        const tTime = date.toLocaleTimeString("fa-IR", {
          timeZone: "Asia/Tehran",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          numberingSystem: "latn"
        });
        setMadridTime(mTime);
        setTehranTime(tTime);
      } catch (err) {
        const d = new Date();
        const formatNum = (v: number) => v < 10 ? `0${v}` : `${v}`;
        setMadridTime(`${formatNum(d.getHours())}:${formatNum(d.getMinutes())}`);
        setTehranTime(`${formatNum((d.getHours() + 2) % 24)}:${formatNum(d.getMinutes())}`);
      }
    };
    updateTime();
    const timerId = setInterval(updateTime, 10000);
    return () => clearInterval(timerId);
  }, []);

  // Spain Points Gamification States
  const [espanaPoints, setEspanaPoints] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("sp_espana_points");
      return stored ? parseInt(stored, 10) : 240;
    } catch {
      return 240;
    }
  });

  const [pointsNotification, setPointsNotification] = useState<string | null>(null);

  const addEspanaPoints = (amount: number, reason: string) => {
    setEspanaPoints((prev) => {
      const next = prev + amount;
      localStorage.setItem("sp_espana_points", next.toString());
      return next;
    });
    setPointsNotification(`🎉 ${amount}+ امتیاز اسپانیا بابت: ${reason}`);
    setTimeout(() => {
      setPointsNotification(null);
    }, 4500);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setNewsletterStatus("submitting");

    setTimeout(() => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(newsletterEmail)) {
        setNewsletterStatus("error");
        setNewsletterMessage("لطفاً یک نشانی ایمیل معتبر وارد کنید.");
        return;
      }

      const subscribers = localStorage.getItem("sp_subscribers") || "[]";
      try {
        const parsed = JSON.parse(subscribers);
        if (!parsed.includes(newsletterEmail)) {
          parsed.push(newsletterEmail);
          localStorage.setItem("sp_subscribers", JSON.stringify(parsed));
          addEspanaPoints(30, "عضویت در خبرنامه هفتگی پایش تغییرات اقامتی");
        }
      } catch (err) {
        console.error(err);
      }

      setNewsletterStatus("success");
      setNewsletterMessage("اشتراک شما با موفقیت فعال شد! هر شنبه صبح آخرین تحولات قوانین مهاجرتی را دریافت خواهید کرد.");
      setNewsletterEmail("");
    }, 1000);
  };

  // High quality articles specifically tailored to Persian immigrants in Spain
  const articles: Article[] = [
    {
      id: "art_news_supreme_court_allows_regularization",
      category: "خبر جدید",
      title: "پیروزی حقوقی مهاجران: دیوان عالی درخواست توقف طرح عادی‌سازی را رد کرد",
      excerpt:
        "دیوان عالی اسپانیا با رد تعلیق موقت خواسته‌شده توسط انجمن‌ها، چراغ سبز نهایی را برای اجرای عادی‌سازی فوق‌العاده صادر کرد.",
      readTime: "۲ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=500&auto=format&fit=crop&q=60",
      content: `دیوان عالی اسپانیا (Tribunal Supremo) درخواست تعلیق موقت یا توقف احتیاطی طرح دولت برای عادی‌سازی فوق‌العاده مهاجران را به طور قاطع رد کرد.

این تصمیم ارزشمند پیرو شکایت‌ها و اعتراض‌های متعددی حاصل شد که تعدادی از انجمن‌ها و گروه‌های جامعه مدنیِ مخالفِ مهاجرت، علیه بندهای فرمان سلطنتی (Real Decreto) به دادگاه تسلیم کرده بودند تا روند صدور مدارک موقتاً تا زمان مشخص شدن رای نهایی کل پرونده متوقف گردد.

دلایل رد تعلیق توسط دیوان عالی:
• عدم وجود اضطرار غیرقابل جبران: دادگاه معتقد است آغاز فرآیند اداری عادی‌سازی به خودی خود خسارت زایل‌نشدنی و آنی به ساختار قانون کشور وارد نمی‌آورد.
• برتری منافع عمومی و ثبات وضعیت مهاجران: دیوان عالی مصالح ادغام و ساماندهی مهاجران شاغل در کشور را در اولویت بالاتری دید.

این تصمیم پیروزمندانه به این معناست که طرح بزرگ عادی‌سازی و قانونی‌سازی همچنان با تمام قوا و بدون فوت وقت به مسیر خود ادامه خواهد داد و متقاضیان متبحر و واجد شرایط می‌توانند مدارک خود را طبق تقویم زمان‌بندی به ادارات مربوطه ارائه فرمایند.`,
      sourceUrl: "https://www.lavanguardia.com/politica/20260522/11545373/supremo-rechaza-paralizar-regularizacion-extraordinaria-acordada-gobierno.html"
    },
    {
      id: "art_news_government_ts_regularization",
      category: "خبر جدید",
      title: "دفاع قاطع دولت در دادگاه عالی علیه تعلیق طرح ویژه قانونی‌سازی مهاجران",
      excerpt:
        "دولت اسپانیا ضمن پافشاری بر ترویج طرح فوق‌العاده قانونی‌سازی مهاجران غیرقانونی تاکید کرد این افراد در انتخابات بعدی حق رای ندارند.",
      readTime: "۲ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=500&auto=format&fit=crop&q=60",
      content: `دولت اسپانیا روز جمعه در دیوان عالی کشور، تعلیق طرح ویژه قانونی‌سازی مهاجران تصویب‌شده در ۱۴ آوریل را رد کرد.

این طرح خبرساز که امیدهای زیادی برای مهاجران غیرقانونی جهت دریافت حق اقامت در اسپانیا زنده کرده است، با مخالفت‌ها و شکایت‌های گوناگونی از سوی تجمعات راست‌گرا و احزاب مخالف روبرو شده بود که درصدد لغو دائم یا موقت آن از طریق دادگاه عالی بودند.

دفاعیه دولت در دادگاه عالی بر دو محور استواری متکی بود:
۱. رد ادعاهای مبنی بر هرج‌مرج اداری: دولت مستندات متقنی ارائه داد که نشان می‌دهد سیستم پردازش با شیوه‌ها و بودجه معین طراحی گردیده است.
۲. برطرف نمودن دغدغه حق رای و مداخله سیاسی: دولت به طور شفاف اعلام کرده و اطمینان بخشید که «هیچ‌یک از متقاضیان این طرح فوق‌العاده، واجد شرایط رای دادن در فرآیندهای انتخاباتی پیش رو و بعدی نخواهند بود»، زیرا فرآیند دستیابی به تابعیت و حق رای روندی مجزا، طولانی و فراتر از صرفاً سازماندهی اقامت اولیه است.

این ایستادگی قاطع و عزم راسخ دولت اسپانیا برای اجرای این طرح، بار دیگر تعهد به اهداف ادغام اقتصادی و اجتماعی نیروهای فعالِ فاقد اوراق هویتی را در مواجهه با چالش‌های حقوقی و قضایی به رخ منتقدان کشید.`,
      sourceUrl: "https://www.europapress.es/epsocial/migracion/noticia-gobierno-ts-contra-suspension-regularizacion-ninguno-podra-votar-siguientes-elecciones-20260522164144.html"
    },
    {
      id: "art_news_prices_alert",
      category: "گزارش اقتصادی",
      title: "چشم‌انداز تابستان داغ گران‌بهاترین میوه‌های تابستانی اسپانیا تحت بحران خاورمیانه",
      excerpt:
        "هندوانه و خربزه، محصولات پرطرفدار سنت تابستانی اسپانیایی‌ها، با افزایش قیمت‌ها به دلیل بحران‌های خارجی روبرو هستند.",
      readTime: "۳ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?w=500&auto=format&fit=crop&q=60",
      content: `سنت محبوب تابستانی اسپانیایی‌ها یعنی تناول هندوانه و خربزه، در آستانه ورود به تابستان ۲۰۲۶ طعمِ افزایش قیمت و ابهام شدید در تامین به خود گرفته است.

افزایش مداوم نرخ انرژی و تنش‌های پدیدار شده به دلیل بحران‌های جدید در خاورمیانه، هزینه‌های ترانزیت دریایی، کشتیرانی و سوخت دیزل را به سطوحی بالا رسانده و به صورت مستقیم بر زنجیره حمل عمیق میوه‌ها در بنادر و بازارهای عمده‌فروشی اسپانیا سایه افکنده است.

جزئیات چالش‌های پیش‌رو:
۱. افزایش قیمت تمام‌شده نهاده‌ها: هزینه‌های پمپاژ آب و کودهای ارگانیک افزایش ملموسی یافته است.
۲. رفع موقت دغدغه اتحادیه اروپا و مراکش: هرچند با تدابیر اتخاذشده تهدید و جنجال‌های مربوط به واردات بی‌رویه خربزه و هندوانه از مراکش موقتاً خنثی و مدیریت گردیده، اما نگرانی از بابت بسته‌های حمایتی کماکان ذهن کشاورزان بومی آندلس و مورسیا را به خود مشغول ساخته است.
۳. تاثیر متقابل بر جیب مصرف‌کننده‌های مقیم: پیش‌بینی می‌شود میوه‌های پرآب و پرطرفدار فصل گرما با افزایشی معادل ۱۵ الی ۲۵ درصد کار خود را آغاز کنند، که این مسئله توجه جامعه فارسی‌زبان مقیم را به تغییر اندک در سبد هزینه‌ای محصولات تازه فصلی جلب می‌نماید.`,
      sourceUrl: "https://www.abc.es/economia/sandia-melon-ante-verano-incierto-subida-precios-20260524013229-nt.html"
    },
    {
      id: "art_golden_visa",
      category: "اخبار و قوانین",
      title: "لغو قطعی ویزای طلایی اسپانیا (Golden Visa) در سال ۲۰۲۶",
      excerpt:
        "مسیر گلدن ویزای اسپانیا از طریق خرید ملک با ارزش ۵۰۰،۰۰۰ یورو رسماً بسته شد. راهکارهای جایگزین کدامند؟",
      readTime: "۴ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1543051932-6ef9fecfbc80?w=500&auto=format&fit=crop&q=60",
      content: `طی تصمیم نهایی و اصلاحات قانونی صورت گرفته توسط دولت اسپانیا، یکی از محبوب‌ترین و مطمئن‌ترین روش‌های دریافت اقامت اروپا، یعنی «ویزای طلایی» (Golden Visa) از طریق خرید ملک مسکونی به ارزش ۵۰۰ هزار یورو یا بیشتر، به طور کامل لغو گردید.

این قانون که از اواخر سال ۲۰۲۴ مطرح و در اوایل سال ۲۰۲۶ به مرحله اجرای صد در صدی رسیده است، تلاشی از سوی دولت اسپانیا برای متوقف کردن بحران مسکن و مهار رشد بی‌رویه قیمت اجاره‌بها در کلان‌شهرهایی چون مادرید، بارسلون و والنسیا بوده است.

نکات کلیدی این مقررات جدید:
۱. عدم پذیرش پرونده‌های جدید: از این تاریخ هیچ پرونده‌ی جدیدی بر مبنای ثبت سند ملک پذیرفته نخواهد شد.
۲. کسانی که پرونده‌ی در جریان دارند: افرادی که پیش از اعلام رسمی قانون، خرید ملک خود را نهایی کرده و پرونده ثبت نموده‌اند، همچنان تحت فرآیندهای قبلی بررسی و تایید خواهند شد.
۳. گزینه‌های مهاجرتی جایگزین برتر: در پی لغو این روش، تمرکز اصلی متقاضیان روی ویزای تمکن مالی (No Lucrativa)، ویزای استارت‌آپ و کارآفرینی و همچنین ویزای دیجیتال نومد (Digital Nomad) متمرکز گردیده است که هرکدام نیازمند رعایت شرایط خاص مالی و شغلی می‌باشند.`,
    },
    {
      id: "art_nomad_2026",
      category: "فریلنسری و دورکاری",
      title: "راهنمای جامع و آخرین به‌روزرسانی شرایط مالی ویزای دیجیتال نومد اسپانیا سال ۲۰۲۶",
      excerpt: "شرایط مالی شفاف‌تر، اثبات درآمدهای فریلنسری و تایید مدارک شرکتی برای فریلنسرها و پرسنل کار از راه دور",
      readTime: "۵ دقیقه مطالعه",
      imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&auto=format&fit=crop&q=60",
      content: `ویزای دیجیتال نومد اسپانیا (Visado para Nómadas Digitales) مناسب متخصصانی است که برای کارفرمای غیر اسپانیایی کار می‌کنند.
       
شرایط طلایی:
۱. حداقل درآمد ماهانه: معادل ۲۰۰٪ حداقل دستمزد ملی اسپانیا است که در حال حاضر حدود ۲۶۴۰ یورو برآورد می‌شود.
۲. سابقه همکاری: متقاضی باید حداقل ۳ ماه سابقه کار دورکاری با شرکت خارج از اسپانیا داشته باشد.
۳. تحصیلات یا سابقه کار: داشتن مدرک دانشگاهی مرتبط یا حداقل ۳ سال سابقه کار تخصصی در حوزه مربوطه.
۴. خلاف گمانه‌زنی‌های گذشته، پرینت حساب‌های بانکی با ثبت تراکنش‌های ماهانه پیوسته و تایید شده توسط کارفرما و صدور فاکتور الزامی است.
۵. قرار داد معتبر و کتبی: شرکت کارفرما باید دارای قدمت کار بالای ۱ سال باشد و به وضوح در یک رضایت‌نامه رسمی قید کند که کارمند مجاز به انجام وظایف به صورت دورکاری در خاک اسپانیا است.
۶. تسهیلات ویژه مالیاتی (Beckham Law): کسانی که تحت قانون نومد پذیرفته می‌شوند می‌توانند با ارائه درخواست خود از نرخ ثابت مالیاتی مطلوب (مثلاً ۱۵٪ الی ۲۴٪) تحت شرایط خاص بهره‌مند شده و مالیات تصاعدی عمومی را دور بزنند.`,
    },
    {
      id: "art_non_lucrative_iprem",
      category: "تمکن مالی",
      title: "ضوابط جدید ویزای تمکن مالی اسپانیا (مبنای جدید شاخص IPREM)",
      excerpt: "بررسی منشأ درآمدها و میزان سپرده و سود سهام طبق آخرین ضرایب شاخص معیشتی IPREM در سال ۲۰۲۶",
      readTime: "۴ دقیقه مطالعه",
      imageUrl: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=500&auto=format&fit=crop&q=60",
      content: `ویزای تمکن مالی یا بدون اجازه کار (No Lucrativa)، همچنان یکی از گزینه‌های محبوب خانواده‌های مرفه ایرانی برای اقامت در کشور اسپانیا به شمار می‌رود. با این حال، در قوانین جدید کنترل و نظارت روی منشأ ثروت ملموس‌تر شده است.

جزئیات ارزیابی تمکن مالی:
۱. مبنای محاسباتی شاخص معیشتی (IPREM): شما باید نشان دهید که درآمد ماهانه غیرفعال معادل ۴۰۰٪ شاخص IPREM اسپانیا را دارا هستید. برای سال ۲۰۲۶، این مبلغ برای متقاضی اصلی معادل حداقل ۲,۵۰۰ یورو در ماه درآمد غیرفعال (از محل اجاره املاک، سود سهام مطمئن، یا مستمری بازنشستگی) است. همراهان نیز به ۱۰۰٪ مازاد شاخص IPREM یعنی حدود ۶۳۰ یورو نیاز دارند.
۲. سخت‌گیری روی منبع درآمد (Source of Funds): سفارت اسپانیا در تهران و مراجع مهاجرتی در اسپانیا، حساسیت فوق‌العاده‌ای روی فرارهای مالیاتی و مبهم بودن درآمدها نشان می‌دهند. ارائه اسناد دقیق ثبتی ملک، تاییدیه مالیاتی رسمی پایاپای و پرینت حساب‌ها با سابقه قوی بانکی الزامی است.
۳. لزوم حضور در اسپانیا به مدت حداقل ۱۸۳ روز در سال: توجه داشته باشید که برای متقاعد کردن مراجع جهت تمدیدهای بعدی، حضور فیزیکی مهاجر در نیمه بیشتر سال جهت اثبات اقامتگاه واقعی الزامی است که این امر تبعات مالیاتی در اسپانیا به همراه دارد.`,
    },
    {
      id: "art_asylum_warning",
      category: "هشدارهای حقوقی",
      title: "افزایش حداکثری نظارت بر پرونده‌های پناهندگی و هشدارهای جدی ۲۰۲۶",
      excerpt: "نظارت شدید دولت بر پرونده‌ها، آمار ریجکتی بالا و دشواری‌های جدی معیشتی و زندگی در کمپ‌ها",
      readTime: "۳ دقیقه مطالعه",
      imageUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=500&auto=format&fit=crop&q=60",
      content: `دولت اسپانیا بر اساس تعهدات پیمان جدید مهاجرتی اتحادیه اروپا، مکانیزم‌های سخت‌گیرانه‌ای را برای کنترل پرونده‌های پناهندگی اعمال نموده است. مقامات مهاجرتی اطلاعات نادرست پرونده‌ها را به دقت بررسی کرده و نرخ ریجکتی به شدتی بی‌سابقه افزایش یافته است.

حقایق و چالش‌های مسیر پناهندگی در سال ۲۰۲۶:
۱. محدودیت‌های فیزیکی کمپ‌ها: کمپ‌های پناهندگی با ازدحام بالا روبرو هستند و ظرفیت مراقبت‌های اولیه کیفی را ندارند. زندگی در این کمپ‌ها شرایطی بغرنج و دلسردکننده دارد.
۲. ابطال پرونده‌ها و حکم اخراج (Expulsión): در صورت ریجکت شدن نهایی پرونده، فرد حق کار و زندگی موقت را به کل از دست داده و ثبت حکم اخراج، هرگونه شانس قانونی برای دریافت مجدد اقامت‌های کاری یا تحصیلی را برای همیشه می‌سوزاند.
۳. هشدار صریح انجمن‌های حقوقی ایرانیان: پناهندگی به عنوان مسیری فاقد کرامت انسانی و فرساینده شناخته می‌شود. اکیداً توصیه می‌گردد متقاضیان از روش‌های قانونی دیگر چون اقامت تحصیلی، کارآفرینی و تمکن مالی اقدام نمایند.`,
    },
    {
      id: "art_labor_market_competition",
      category: "بازار کار و تخصص",
      title: "چشم‌انداز رقابت شدید در بازار کار اسپانیا و ضرورت تسلط به زبان بومی",
      excerpt: "بررسی چالش‌های کاریابی برای غیر اسپانیایی‌زبان‌ها بدون تسلط به زبان اسپانیایی در بازارهای رقابتی",
      readTime: "۴ دقیقه مطالعه",
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&auto=format&fit=crop&q=60",
      content: `علیرغم وجود فرصت‌های رو به رشد شغلی در شهرهایی نظیر بارسلون, مادرید و والنسیا، هجوم مداوم استعدادهای بین‌المللی موجب شده تا رقابت در تصاحب صندلی‌های شغلی به اوج خود برسد.

نکاتی که مهاجران ایرانی باید برای ورود موفق به اقتصاد اسپانیا مدنظر داشته باشند:
۱. زبان اسپانیایی، کلید بی‌جایگزین: درصد بسیار کمی از کارهای تیمی و دفتری در شرکت‌های داخلی مایل به جذب نیروهای انگلیسی‌زبان مطلق هستند. بدون داشتن حداقل مدرک سطح B2 زبان اسپانیایی (DELE)، شانس پیدا کردن کار تخصصی در بازه متوسط جامعه کاهش چشمگیری دارد.
۲. نیاز به شبکه‌سازی محلی (Networking): کارفرماهای اسپانیایی تمایل بسیار بالایی به استخدام‌های توصیه‌محور و مبتنی بر شناخت روابط متقابل دارند. مراجع لینکدین، میت‌آپ‌ها (Meetups) و انجمن‌های صنفی محلی بسترهای خوبی برای این مهم هستند.
۳. بومی‌سازی رزومه (CV): رزومه شما باید مطابق قالب‌های پذیرفته شده اسپانیا (معمولاً تک‌صفحه‌ای، متمرکز بر نتایج ملموس عددی و ترجیحاً همراه با عکس بسیار حرفه‌ای و پرسنلی در گوشه کار) نگارش شود.`,
    },
    {
      id: "art1",
      category: "مسکن و اجاره",
      title: "راهنمای گام‌به‌گام اجاره خانه در اسپانیا (تحت قانون LAU)",
      excerpt: "یافتن خانه مناسب روندی حساس در اسپانیاست. قوانین ودیعه، قراردادهای بلندمدت و اسناد هویتی مورد نیاز مراجع املاک را در این مطلب بشناسید.",
      readTime: "۶ دقیقه مطالعه",
      imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&auto=format&fit=crop&q=60",
      content: `اجاره ملک مسکونی در اسپانیا تحت چتر قانون تعدیل اجاره‌های شهری (Ley de Arrendamientos Urbanos - LAU) قرار دارد. نکاتی که باید بدانید:
      
۱. قرارداد بلندمدت (Contrato de Larga Duración): به طور استاندارد ۵ سال (یا ۷ سال اگر مالک شرکت باشد) تمدید آن بر عهده مستاجر است و مالک نمی‌تواند زودتر از آن شما را بدون علت قانونی مندرج در قرارداد بیرون کند.
۲. پول پیش یا ودیعه (Fianza): قانوناً معادل ۱ ماه اجاره برای مسکن معمولی است اما آژانس‌ها معمولاً ۲ الی ۳ ماه تمکن مالی یا ضمانت اضافی (Garantía Adicional) می‌خواهند.
۳. مدارک مورد نیاز: ارائه پرونده ثبت مالیاتی (Vida Laboral)، ۳ فیش حقوقی اخیر اسپانیا (Nóminas) یا گواهی معتبر تمکن ارزی تحصیلی/بانکی.
۴. کمیسیون املاک (Inmobiliaria): طبق تغییرات قوانین سال ۲۰۲۴ به بعد، پرداخت هزینه کارمزد دلالان املاک در تعهد مالک ملک است و مستاجر نباید آن را بپردازد مگر در موارد قراردادهای فصلی موقت.`,
    },
    {
      id: "art2",
      category: "هزینه‌های زندگی",
      title: "مقایسه هزینه‌های زندگی در شهرهای گوناگون اسپانیا سال ۲۰۲۶",
      excerpt: "مقایسه هزینه‌های زندگی در شهرهای گوناگون اسپانیا سال ۲۰۲۶",
      readTime: "۵ دقیقه مطالعه",
      imageUrl: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=500&auto=format&fit=crop&q=60",
      content: `هزینه‌های ماهانه زندگی مستقل برای یک نفر در کلان‌شهرهای متمایز اسپانیا به طور خلاصه بدین ترتیب شرح داده می‌شود:
 
• مادرید و بارسلون: اجاره مسکن متوسط تک‌خوابه حدود ۸۵۰ الی ۱۲۰۰ یورو است. هزینه‌های جانبی خانه (برق، آب، اینترنت) حدود ۱۵۰ یورو. هزینه کل خوراک و معیشت ماهانه در حدود ۴۰۰ یورو. کل مخارج پایه: ۱,۴۰۰ الی ۱,۸۰۰ یورو در ماه.
• والنسیا و سویا: اجاره همان شرایط بین ۶۰۰ الی ۸۰۰ یورو است. هزینه‌های عمومی جابه‌جایی و تفریح تا ۲۰٪ ارزان‌تر از بارسلون است. کل مخارج پایه: ۱,۱۰۰ الی ۱,۳۵۰ یورو در ماه.
• آلیکانته و مورسیا: اجاره‌ها از ۴۵۰ یورو نیز یافت می‌شوند. خوراک دریایی تازه و تفریحات محله‌ها هزینه‌ای ملایم دارند. کل مخارج پایه: ۸۵۰ الی ۱,۱۰۰ یورو در ماه.`,
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans selection:bg-red-500/10 selection:text-red-700" dir="rtl">
      {/* Dynamic Points Alert Notification */}
      <AnimatePresence>
        {pointsNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-amber-500/30 text-amber-400 font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2"
          >
            <span>{pointsNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Header Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <img 
              src={spainIranLogo} 
              alt="لوگو اسپانیانشین" 
              className="w-11 h-11 rounded-full border border-red-200 object-cover shadow-xs cursor-pointer hover:rotate-3 transition-transform" 
              onClick={() => setActiveSection("home")}
              referrerPolicy="no-referrer"
            />
            <div className="text-right">
              <h1 className="font-black text-base sm:text-lg text-slate-900 tracking-tight cursor-pointer" onClick={() => setActiveSection("home")}>
                اسپانیانشین
              </h1>
              <span className="text-[10px] text-amber-600 font-black block">پورتال مستقل خدمات و همبستگی</span>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/70 p-1 rounded-2xl border border-slate-200/50">
            {[
              { id: "home", label: "داشبورد", icon: Home },
              { id: "services", label: "خدمات اقامتی", icon: Briefcase },
              { id: "community", label: "جامعه مقیمان", icon: Users },
              { id: "immigration", label: "روش‌های مهاجرتی", icon: Compass },
              { id: "tools", label: "ابزارهای مفید", icon: Wrench },
              { id: "profile", label: "فرهنگ و قوانین", icon: BookOpen },
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSection(tab.id as any)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    isActive
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${isActive ? "text-red-500" : "text-slate-400"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Points Display Badge */}
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-xs">
              <Award className="w-4 h-4 text-amber-600 animate-bounce" />
              <div className="text-right">
                <span className="text-[9px] text-slate-400 block font-bold leading-none">امتیاز اسپانیایی</span>
                <span className="text-xs sm:text-sm font-mono font-black text-slate-800 leading-none block mt-0.5">
                  {espanaPoints} <span className="text-[10px] text-amber-600 font-black">SP</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
        {/* --- SECTION 1: DASHBOARD (HOME) --- */}
        {activeSection === "home" && (
          <div className="space-y-9 animate-fade-in text-right">
            {/* Ambient Hero Card with dual clock and statistics panel */}
            <div className="bg-gradient-to-br from-slate-900 via-slate-950 to-[#0e172a] text-white rounded-3xl p-6 md:p-8 border border-slate-850 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-1/4 w-72 h-72 bg-red-650/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-650 via-yellow-400 to-red-650 shadow-sm" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs font-bold text-amber-400">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>پورتال مستقل و صنفی ایرانیان مقیم اسپانیا</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-black leading-snug">
                    به پرتال هوشمند و جامعه همبستگی <span className="bg-gradient-to-l from-red-450 via-amber-400 to-yellow-300 bg-clip-text text-transparent">اسپانیانشین</span> خوش آمدید
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-semibold max-w-2xl">
                    جامع‌ترین درگاه آنلاین خدمات زندگی در کشور ماتادورها؛ شامل سامانه‌های هوشمند ردیابی پرونده‌های فیزیکی اقامت (NIE)، محاسبات دقیق مالیاتی (IRPF)، آکادمی بقای زبان و ارتباطات، نرخ‌های واقعی برخط ارز، و همسفریابی ایمن.
                  </p>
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
            </div>

            {/* Quick overview of España Guidelines */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-150 p-5 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-4 text-right">
              <div className="space-y-1">
                <h4 className="font-extrabold text-indigo-950 text-sm flex items-center justify-end md:justify-start gap-1.5">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  <span>آموزش زبان، راهنماهای تفکیک و رفتار مدنی 🇪🇸</span>
                </h4>
                <p className="text-xs text-indigo-900 leading-relaxed font-semibold">
                  برای شروع یادگیری کلمات کلیدی بقا در اسپانیا، آداب نانوشته معاشرت بومی، راهنمای مصور تفکیک زباله و قوانین طلایی زندگی به بخش فرهنگ و قوانین مراجعه کنید.
                </p>
              </div>
              <button
                onClick={() => { setActiveSection("profile"); }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-4.5 py-2.5 rounded-xl block cursor-pointer shrink-0 transition-all active:scale-95 shadow-md hover:shadow-indigo-200"
              >
                مشاهده قوانین و فرهنگ
              </button>
            </div>

            {/* Magazine and Community Articles Block ("نبض اسپانیا") */}
            <section className="space-y-6 bg-gradient-to-b from-white to-slate-50/50 rounded-3xl border border-slate-200 p-6 md:p-8 shadow-md relative overflow-hidden transition-all duration-300">
              {/* Dynamic shining Spanish ambient flag glow top line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-amber-400 to-red-600 shadow-sm shadow-red-500/10"></div>

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pt-1 gap-4">
                <div className="text-right">
                  <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-red-650 animate-pulse" />
                    <span>نبض اسپانیا (مجله و اخبار کارهای اداری)</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-extrabold mt-0.5">
                    دانستنی‌های تاییدشده، اخبار و کدهای اقامتی کشور ماتادورها (اسلایدر هوشمند آنلاین با چرخش خودکار)
                  </p>
                </div>

                {/* Slider Navigation Controls including Play/Pause Toggle */}
                <div className="flex items-center gap-3.5 self-end sm:self-auto" dir="ltr">
                  {/* Play/Pause state button */}
                  <button
                    onClick={() => setIsNewsSliderPlaying(!isNewsSliderPlaying)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-extrabold transition-all duration-300 cursor-pointer ${
                      isNewsSliderPlaying 
                        ? "bg-red-50 border-red-200 text-red-650 hover:bg-red-100/50" 
                        : "bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200/65"
                    }`}
                    title={isNewsSliderPlaying ? "توقف چرخش خودکار" : "شروع چرخش خودکار"}
                  >
                    <span className="relative flex h-2 w-2">
                      {isNewsSliderPlaying && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>}
                      <span className={`relative inline-flex rounded-full h-2 w-2 ${isNewsSliderPlaying ? "bg-red-500" : "bg-slate-400"}`}></span>
                    </span>
                    <span>{isNewsSliderPlaying ? "درحال پخش" : "متوقف شده"}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setArticleSliderIndex((prev) => (prev - 1 + articles.length) % articles.length)}
                      className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-red-650 transition-all cursor-pointer shadow-tiny bg-white active:scale-95 flex items-center justify-center"
                      title="خبر قبلی"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-[11px] font-mono font-black text-slate-500 min-w-[55px] text-center" dir="rtl">
                      {articleSliderIndex + 1} از {articles.length}
                    </span>
                    <button
                      onClick={() => setArticleSliderIndex((prev) => (prev + 1) % articles.length)}
                      className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-red-650 transition-all cursor-pointer shadow-tiny bg-white active:scale-95 flex items-center justify-center"
                      title="خبر بعدی"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Visible Tracks */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-300">
                {[0, 1, 2, 3].map((offset) => {
                  const targetIndex = (articleSliderIndex + offset) % articles.length;
                  const art = articles[targetIndex];
                  
                  // Helper for color-coded category badge
                  const getCategoryBadgeStyles = (category: string) => {
                    switch (category) {
                      case "خبر جدید":
                        return "bg-gradient-to-l from-red-600 to-orange-500 text-white shadow-xs";
                      case "امور تحصیلی و شغلی":
                        return "bg-gradient-to-l from-purple-600 to-indigo-600 text-white shadow-xs";
                      case "فریلنسری و دورکاری":
                        return "bg-gradient-to-l from-blue-600 to-cyan-600 text-white shadow-xs";
                      case "تمکن مالی":
                        return "bg-gradient-to-l from-emerald-600 to-teal-500 text-white shadow-xs";
                      case "هشدارهای حقوقی":
                        return "bg-gradient-to-l from-rose-600 to-pink-500 text-white shadow-xs";
                      default:
                        return "bg-gradient-to-l from-slate-700 to-slate-900 text-white shadow-xs";
                    }
                  };

                  return (
                    <motion.div
                      key={art.id + "_" + offset + "_" + articleSliderIndex}
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.4, ease: "easeOut", delay: offset * 0.05 }}
                      onClick={() => setActiveArticle(art)}
                      onMouseEnter={() => setIsNewsSliderPlaying(false)}
                      onMouseLeave={() => setIsNewsSliderPlaying(true)}
                      className={`isolate bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-red-500/30 hover:shadow-[0_12px_32px_rgba(239,68,68,0.11)] transition-all duration-300 cursor-pointer flex flex-col justify-between group h-full relative hover:-translate-y-2 select-none ${
                        offset === 0 ? "flex" : ""
                      } ${
                        offset === 1 ? "hidden md:flex" : ""
                      } ${
                        offset === 2 ? "hidden lg:flex" : ""
                      } ${
                        offset === 3 ? "hidden xl:flex" : ""
                      }`}
                    >
                      {/* Beautiful shine effect on card hover */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent translate-y-full group-hover:-translate-y-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                      <div>
                        {/* Image section with Zoom on hover and Glass badge */}
                        <div className="relative aspect-[16/10.5] overflow-hidden">
                          <img
                            src={art.imageUrl}
                            alt={art.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95 group-hover:brightness-100"
                          />
                          <span className={`absolute top-3 right-3 text-[9px] font-black px-2.5 py-1 rounded-lg ${getCategoryBadgeStyles(art.category)}`}>
                            {art.category}
                          </span>
                        </div>

                        {/* Title and Excerpt */}
                        <div className="p-5 text-right space-y-2">
                          <span className="text-[10px] text-slate-400 font-extrabold flex items-center justify-end gap-1">
                            <span>{art.readTime}</span>
                            <span className="w-1 h-1 bg-red-400 rounded-full" />
                          </span>
                          <h4 className="font-extrabold text-slate-950 text-xs sm:text-[13px] leading-relaxed line-clamp-2 h-11 group-hover:text-red-650 transition-colors duration-300">
                            {art.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 font-bold line-clamp-2 leading-relaxed h-10 overflow-hidden">
                            {art.excerpt}
                          </p>
                        </div>
                      </div>

                      {/* Interactive Footer element */}
                      <div className="p-3.5 mx-4 mb-4 rounded-xl border border-slate-100 bg-slate-50/50 group-hover:bg-red-50/20 group-hover:border-red-100 text-right flex justify-between items-center text-[10px] text-red-650 font-black transition-all duration-300 mt-2">
                        <span className="flex items-center gap-1 font-extrabold group-hover:translate-x-1 transition-transform">
                          مطالعه کامل مقاله{" "}
                          <ArrowRight className="w-3.5 h-3.5 -scale-x-100" />
                        </span>
                        <span className="text-[9px] text-slate-400 group-hover:text-red-650 transition-colors">دانشنامه رسمی</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Slider Dots Indicators */}
              <div className="flex flex-wrap justify-center items-center gap-1.5 pt-4">
                {articles.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setArticleSliderIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      articleSliderIndex === idx 
                        ? "bg-red-650 w-6" 
                        : "bg-slate-200 w-2 hover:bg-slate-350"
                    }`}
                    title={`انتقال به برگ ${idx + 1}`}
                    type="button"
                  />
                ))}
              </div>
            </section>

            {/* سامانه هوشمند پیشنهاد مهاجرتی دیاکو مهاجر (Diako Mohajer) */}
            <ImmigrationAdvisorSystem onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)} />

            {/* --- SECTION: ABOUT US & CONTACTS --- */}
            <section id="about-and-contact-section" className="bg-white rounded-[2rem] border border-slate-200 p-6 md:p-8 shadow-xs relative overflow-hidden text-right space-y-6">
              {/* Spanish Caramel Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-l from-red-650 via-amber-400 to-red-650" />
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="space-y-1">
                  <h3 className="font-black text-slate-900 text-lg sm:text-xl flex items-center gap-2 justify-start">
                    <span>🏢 درباره ما و راه‌های ارتباطی با اسپانیانشین</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-extrabold">
                    پورتال مستقل، مرجع رسمی راهنماهای تاییدشده و صنف ایرانیان مقیم اسپانیا
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <span className="text-[10px] bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-xl font-black">
                    پشتیبانی ۲۴ ساعته برخط
                  </span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-xl font-black">
                    پاسخگویی سریع
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* About Us Column */}
                <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3.5">
                    <h4 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                      <span className="text-amber-500">✨</span>
                      <span>رسالت و اهداف پورتال مستقل اسپانیانشین</span>
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      <strong>اسپانیانشین</strong>، دستیار هوشمند و پلتفرم مستقل خدمات، اقامت و همبستگی ایرانیان مقیم اسپانیا است. این پرتال با هدف ارائه خدمات نوین مهاجرتی، ردیابی آنلاین وضعیت کارت اقامت فیزیکی (NIE)، راهبری‌های قانونی و دقیق همسفران ایرانی، نرخ‌های لحظه‌ای ارز، محاسبات دقیق درصد مالیاتی اسپانیا و آموزش زبان اسپانیایی در جهت همبستگی هرچه بیشتر جامعه ایرانیان و فارسی‌زبانان عزیز در شبه‌جزیره ایبریا فعالیت می‌کند.
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      ما بر این باوریم که ارائه مستندات دقیق، دسترسی به اطلاعات معتبر بازار، و حمایت بی‌وقفه و همه‌جانبه از هموطنان مقیم، پایه‌گذار جامعه‌ای یکپارچه، امن و موفق در کشور زیبای اسپانیا خواهد بود.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-50">
                    <div className="p-3 bg-slate-50/70 rounded-2xl text-center space-y-1 hover:bg-slate-50 transition-colors">
                      <span className="text-lg">⚖️</span>
                      <span className="block text-[10px] font-black text-slate-800">مقررات تاییدشده</span>
                    </div>
                    <div className="p-3 bg-slate-50/70 rounded-2xl text-center space-y-1 hover:bg-slate-50 transition-colors">
                      <span className="text-lg">🤝</span>
                      <span className="block text-[10px] font-black text-slate-800">همبستگی صنفی</span>
                    </div>
                    <div className="p-3 bg-slate-50/70 rounded-2xl text-center space-y-1 hover:bg-slate-50 transition-colors">
                      <span className="text-lg">🎯</span>
                      <span className="block text-[10px] font-black text-slate-800">صحت داده‌ها</span>
                    </div>
                  </div>
                </div>

                {/* Contacts & Support Channels Column */}
                <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-[1.75rem] p-5 sm:p-6 flex flex-col justify-between border border-slate-850 relative overflow-hidden shadow-xs">
                  {/* Glowing decorative ambient circle */}
                  <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
                  
                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-800/80">
                      <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/20 flex items-center justify-center text-amber-400 text-sm">
                        📞
                      </div>
                      <div>
                        <h4 className="font-extrabold text-white text-xs">شماره‌های تماس پشتیبانی رسمی</h4>
                        <p className="text-[9.5px] text-slate-400 font-semibold mt-0.5">ثبت سوالات، مشکلات فنی و وقت‌های اضطراری</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors">
                        <span className="text-slate-400 font-bold">تلفن ثابت ۱:</span>
                        <a href="tel:02191693955" className="font-mono text-amber-400 font-extrabold hover:underline">02191693955</a>
                      </div>
                      <div className="flex items-center justify-between text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors">
                        <span className="text-slate-400 font-bold">تلفن ثابت ۲:</span>
                        <a href="tel:02188073287" className="font-mono text-amber-400 font-extrabold hover:underline">02188073287</a>
                      </div>
                      <div className="flex items-center justify-between text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors">
                        <span className="text-slate-400 font-bold">تلفن ثابت ۳:</span>
                        <a href="tel:02188095702" className="font-mono text-amber-400 font-extrabold hover:underline">02188095702</a>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-slate-800/80">
                      <span className="text-[10px] text-amber-400 block font-black mb-1">💬 پیام‌رسان‌ها و شبکه‌های اجتماعی:</span>
                      
                      <div className="grid grid-cols-1 gap-2 text-xs">
                        <a href="https://instagram.com/spaina.neshin" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group">
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <span className="text-pink-500 text-sm">📸</span>
                            <span>اینستاگرام رسمی:</span>
                          </span>
                          <span className="font-mono text-amber-400 font-black group-hover:underline">@spaina.neshin</span>
                        </a>
                        <a href="https://wa.me/989306229790" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group">
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <span className="text-emerald-500 text-sm">💬</span>
                            <span>واتساپ (ایران):</span>
                          </span>
                          <span className="font-mono text-white font-black group-hover:underline">09306229790</span>
                        </a>
                        <a href="https://wa.me/436889763256" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group">
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <span className="text-emerald-500 text-sm">💬</span>
                            <span>واتساپ (اروپا):</span>
                          </span>
                          <span className="font-mono text-white font-black group-hover:underline">+436889763256</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* --- SECTION 2: SERVICES (ویزاهای اقامتی و مدارک) --- */}
        {activeSection === "services" && (
          <div className="space-y-9 animate-fade-in text-right">
            
            {/* Portal Immigration and Visa Suite Checklist */}
            <ImmigrationSuite
              onChecklistInteract={() => addEspanaPoints(10, "بروزرسانی مدارک تیک‌خورده ویزا")}
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />

            {/* Legal Checks and Stepper Steps */}
            <ResidenceTracker />

            {/* Salary tax computation for professionals */}
            <TaxCalculator />
          </div>
        )}

        {/* --- SECTION 3: COMMUNITY (تالار گفتگو و گالری) --- */}
        {activeSection === "community" && (
          <div className="space-y-9 animate-fade-in text-right">
            
            {/* Community Picture gallery by city tags */}
            <CommunityGallery />

            {/* Carpooling Iran-Spain companion and local honorary guides */}
            <CarpoolNetworking />

            {/* Forum discussions group with España points increments on answer */}
            <ForumDiscussion onPostInteract={() => addEspanaPoints(25, "پاسخ به چالش‌ها و سوالات جامعه ایرانیان")} />

            {/* Events, Marketplace, Discounts flyers */}
            <EventsMarketplace />
          </div>
        )}

        {/* --- SECTION 4: USEFUL TOOLS (دایرکتوری و نرخ ارز) --- */}
        {activeSection === "tools" && (
          <div className="space-y-9 animate-fade-in text-right">
            
            {/* GPS Map Radar, neighborhood hangout points, in-depth mercadillos guide */}
            <LocalExperienceMapper />

            {/* Smart Expense analytics, superpower conversion index & supermarket cost comparisons */}
            <FinancialSmartManager />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Geographic search Persian Directory */}
              <div className="lg:col-span-8 space-y-8">
                <div id="services-directory">
                  <ServiceFinder
                    selectedCity={selectedCity}
                    setSelectedCity={setSelectedCity}
                  />
                </div>
              </div>

              {/* Right Column: AI Assistant Advisor & Live Exchange Conversions */}
              <div className="lg:col-span-4 space-y-8">
                {/* Live Exchange Rate box */}
                <ExchangeRateBox />

                {/* AI Advisor Chat Bot */}
                <AIChatBot />
              </div>
            </div>
          </div>
        )}

        {/* --- SECTION 5: PROFILE & SETTINGS (امتیاز دهی و آموزش زبان) --- */}
        {activeSection === "profile" && (
          <div className="space-y-9 animate-fade-in text-right">
            
            {/* Integration Academy (Weekly integration challenges, Culture, Support and Rebajas) */}
            <IntegrationAcademy />

            {/* Survival Spanish (daily flashcards, podcasts) */}
            <SurvivalSpanish />

            {/* Golden Rules (Dos & Don'ts) */}
            <GoldenRules />

            {/* Interactive Waste Recycling Guide (Spaniard Recycling codes) */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>

              <div className="flex items-center gap-3 mb-5 pt-1">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-lg">
                  ♻️
                </div>
                <div className="text-right">
                  <h3 className="font-bold text-slate-800 text-lg">
                    راهنمای هوشمند زباله و تفکیک دپو (Reciclaje)
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    آموزش تفکیک پسماند برای حفاظت از زیست‌بوم و اجتناب از هرگونه
                    جریمه شهرداری در اسپانیا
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
                      <div className={`w-3.5 h-3.5 rounded-full ${guide.color}`} />
                      <h4 className="font-extrabold text-xs text-slate-850">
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

            {/* --- SECTION: ABOUT US & CONTACTS --- */}
            <section id="profile-about-and-contact-section" className="bg-white rounded-[2rem] border border-slate-200 p-6 md:p-8 shadow-xs relative overflow-hidden text-right space-y-6">
              {/* Spanish Caramel Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-l from-red-650 via-amber-400 to-red-650" />
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="space-y-1">
                  <h3 className="font-black text-slate-900 text-lg sm:text-xl flex items-center gap-2 justify-start">
                    <span>🏢 درباره ما و راه‌های ارتباطی با اسپانیانشین</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-extrabold">
                    پورتال مستقل، مرجع رسمی راهنماهای تاییدشده و صنف ایرانیان مقیم اسپانیا
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <span className="text-[10px] bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-xl font-black">
                    پشتیبانی ۲۴ ساعته برخط
                  </span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-xl font-black">
                    پاسخگویی سریع
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* About Us Column */}
                <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3.5">
                    <h4 className="font-extrabold text-slate-800 text-sm flex items-center gap-1.5">
                      <span className="text-amber-500">✨</span>
                      <span>رسالت و اهداف پورتال مستقل اسپانیانشین</span>
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      <strong>اسپانیانشین</strong>، دستیار هوشمند و پلتفرم مستقل خدمات، اقامت و همبستگی ایرانیان مقیم اسپانیا است. این پرتال با هدف ارائه خدمات نوین مهاجرتی، ردیابی آنلاین وضعیت کارت اقامت فیزیکی (NIE)، راهبری‌های قانونی و دقیق همسفران ایرانی، نرخ‌های لحظه‌ای ارز، محاسبات دقیق درصد مالیاتی اسپانیا و آموزش زبان اسپانیایی در جهت همبستگی هرچه بیشتر جامعه ایرانیان و فارسی‌زبانان عزیز در شبه‌جزیره ایبریا فعالیت می‌کند.
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                      ما بر این باوریم که ارائه مستندات دقیق، دسترسی به اطلاعات معتبر بازار، و حمایت بی‌وقفه و همه‌جانبه از هموطنان مقیم، پایه‌گذار جامعه‌ای یکپارچه، امن و موفق در کشور زیبای اسپانیا خواهد بود.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-50">
                    <div className="p-3 bg-slate-50/70 rounded-2xl text-center space-y-1 hover:bg-slate-50 transition-colors">
                      <span className="text-lg">⚖️</span>
                      <span className="block text-[10px] font-black text-slate-800">مقررات تاییدشده</span>
                    </div>
                    <div className="p-3 bg-slate-50/70 rounded-2xl text-center space-y-1 hover:bg-slate-50 transition-colors">
                      <span className="text-lg">🤝</span>
                      <span className="block text-[10px] font-black text-slate-800">همبستگی صنفی</span>
                    </div>
                    <div className="p-3 bg-slate-50/70 rounded-2xl text-center space-y-1 hover:bg-slate-50 transition-colors">
                      <span className="text-lg">🎯</span>
                      <span className="block text-[10px] font-black text-slate-800">صحت داده‌ها</span>
                    </div>
                  </div>
                </div>

                {/* Contacts & Support Channels Column */}
                <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-[1.75rem] p-5 sm:p-6 flex flex-col justify-between border border-slate-850 relative overflow-hidden shadow-xs">
                  {/* Glowing decorative ambient circle */}
                  <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-amber-500/10 rounded-full blur-xl pointer-events-none" />
                  
                  <div className="space-y-4 relative z-10">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-800/80">
                      <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/20 flex items-center justify-center text-amber-400 text-sm">
                        📞
                      </div>
                      <div>
                        <h4 className="font-extrabold text-white text-xs">شماره‌های تماس پشتیبانی رسمی</h4>
                        <p className="text-[9.5px] text-slate-400 font-semibold mt-0.5">ثبت سوالات، مشکلات فنی و وقت‌های اضطراری</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors">
                        <span className="text-slate-400 font-bold">تلفن ثابت ۱:</span>
                        <a href="tel:02191693955" className="font-mono text-amber-400 font-extrabold hover:underline">02191693955</a>
                      </div>
                      <div className="flex items-center justify-between text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors">
                        <span className="text-slate-400 font-bold">تلفن ثابت ۲:</span>
                        <a href="tel:02188073287" className="font-mono text-amber-400 font-extrabold hover:underline">02188073287</a>
                      </div>
                      <div className="flex items-center justify-between text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.04] transition-colors">
                        <span className="text-slate-400 font-bold">تلفن ثابت ۳:</span>
                        <a href="tel:02188095702" className="font-mono text-amber-400 font-extrabold hover:underline">02188095702</a>
                      </div>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-slate-800/80">
                      <span className="text-[10px] text-amber-400 block font-black mb-1">💬 پیام‌رسان‌ها و شبکه‌های اجتماعی:</span>
                      
                      <div className="grid grid-cols-1 gap-2 text-xs">
                        <a href="https://instagram.com/spaina.neshin" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group">
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <span className="text-pink-500 text-sm">📸</span>
                            <span>اینستاگرام رسمی:</span>
                          </span>
                          <span className="font-mono text-amber-400 font-black group-hover:underline">@spaina.neshin</span>
                        </a>
                        <a href="https://wa.me/989306229790" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group">
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <span className="text-emerald-500 text-sm">💬</span>
                            <span>واتساپ (ایران):</span>
                          </span>
                          <span className="font-mono text-white font-black group-hover:underline">09306229790</span>
                        </a>
                        <a href="https://wa.me/436889763256" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-2.5 rounded-xl hover:bg-white/[0.05] transition-all group">
                          <span className="flex items-center gap-1.5 font-bold text-slate-300">
                            <span className="text-emerald-500 text-sm">💬</span>
                            <span>واتساپ (اروپا):</span>
                          </span>
                          <span className="font-mono text-white font-black group-hover:underline">+436889763256</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* --- SECTION 6: IMMIGRATION METHODS (روش‌های مهاجرتی) --- */}
        {activeSection === "immigration" && (
          <div className="space-y-9 animate-fade-in text-right">
            <ImmigrationMethods />
          </div>
        )}

      </main>

      {/* Elegant Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 bg-stone-955 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-hidden">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-stone-200/80 shadow-2xl flex flex-col text-right">
            {/* Modal Header */}
            <div className="p-5 border-b border-stone-150 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md">
              <span className="text-xs bg-orange-100 text-orange-850 px-2.5 py-1 rounded-md font-bold">
                {activeArticle.category}
              </span>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-1 px-2.5 hover:bg-stone-100 active:scale-95 text-stone-500 rounded-lg hover:text-stone-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 inline-block" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              <img
                src={activeArticle.imageUrl}
                alt={activeArticle.title}
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/9] object-cover rounded-2xl"
              />
              <h3 className="text-lg md:text-xl font-extrabold text-stone-850 leading-snug">
                {activeArticle.title}
              </h3>
              <p className="text-xs text-stone-400 font-bold font-mono border-b border-stone-100 pb-3">
                {activeArticle.readTime}
              </p>

              <div className="text-xs md:text-sm text-stone-700 leading-relaxed font-semibold whitespace-pre-wrap font-sans">
                {activeArticle.content}
              </div>

              {activeArticle.sourceUrl && (
                <div className="pt-4 border-t border-stone-100 flex items-center justify-start">
                  <a
                    href={activeArticle.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2.5 rounded-xl transition-all font-black"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>مشاهده منبع رسمی خبر (رسانه اسپانیایی)</span>
                  </a>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-stone-150 bg-stone-550/20 bg-stone-50 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="bg-stone-900 hover:bg-stone-850 text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer"
              >
                بستن و بازگشت به داشبورد
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Unified modern carbon glassmorphism footer */}
      <footer className="bg-[#0b0f1a] border-t border-slate-800 text-slate-300 mt-24 pt-16 pb-8 rounded-t-[2.5rem] relative overflow-hidden shadow-[0_-12px_40px_rgba(0,0,0,0.15)]">
        {/* Subtle, ambient colorful glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-650/5 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Modern Spanish Caramel Gold top line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-yellow-500 to-red-600 shadow-sm" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-slate-850">
            
            {/* Branding Column */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4 flex flex-col space-y-4 text-right">
              <div className="flex items-center gap-4">
                <img 
                  src={spainIranLogo} 
                  className="w-14 h-14 rounded-full border-2 border-red-500/30 object-cover shadow-2xl hover:rotate-6 hover:scale-105 transition-all duration-500 shrink-0" 
                  alt="لوگو اسپانیانشین" 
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
                مرجع ردیابی آنلاین پرونده‌های قانونی، محاسبات دقیق مالیاتی، آکادمی تخصصی بقای زبان بومی و اشتراک‌گذاری ایمن تجارب دست‌اول زندگی در شبه‌جزیره ایبریا برای مهاجران و هموطنان گرامی.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 justify-start lg:justify-start">
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full font-black">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  قوانین تایید شده ۲۰۲۶
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-red-500/10 text-red-200 border border-red-500/20 px-2.5 py-1 rounded-full font-black">
                  مستقل و کاملاً صنفی
                </span>
              </div>
            </div>

            {/* Contact & Social Networks Column */}
            <div className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4 flex items-center justify-start gap-2">
                <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500">
                  <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
                </span>
                <span>ارتباط با ما و پشتیبانی</span>
              </h5>
              
              <div className="space-y-4 text-xs font-semibold">
                {/* Landline Section */}
                <div className="space-y-2 bg-white/[0.01] border border-slate-800/60 p-3.5 rounded-2xl">
                  <span className="text-[10px] text-amber-500 block font-black mb-1.5 flex items-center gap-1">
                    <span>📞</span>
                    <span>تلفن‌های ثابت دفتر ایران:</span>
                  </span>
                  
                  <div className="flex flex-col gap-1.5 font-mono text-slate-300">
                    <a 
                      href="tel:02191693955" 
                      className="flex items-center justify-between bg-slate-950/50 border border-slate-850 hover:border-amber-500/30 hover:bg-slate-900/80 px-2.5 py-1.5 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[9.5px] text-slate-500 font-bold group-hover:text-amber-400 transition-colors">تلفن ثابت ۱</span>
                      <span className="hover:text-amber-400 transition-colors text-amber-400 font-extrabold">02191693955</span>
                    </a>
                    <a 
                      href="tel:02188073287" 
                      className="flex items-center justify-between bg-slate-950/50 border border-slate-850 hover:border-amber-500/30 hover:bg-slate-900/80 px-2.5 py-1.5 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[9.5px] text-slate-500 font-bold group-hover:text-amber-400 transition-colors">تلفن ثابت ۲</span>
                      <span className="hover:text-amber-400 transition-colors text-amber-400 font-extrabold">02188073287</span>
                    </a>
                    <a 
                      href="tel:02188095702" 
                      className="flex items-center justify-between bg-slate-950/50 border border-slate-850 hover:border-amber-500/30 hover:bg-slate-900/80 px-2.5 py-1.5 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[9.5px] text-slate-500 font-bold group-hover:text-amber-400 transition-colors">تلفن ثابت ۳</span>
                      <span className="hover:text-amber-400 transition-colors text-amber-400 font-extrabold">02188095702</span>
                    </a>
                  </div>
                </div>

                {/* Social Networks & Messaging Section */}
                <div className="space-y-2 bg-white/[0.01] border border-slate-800/60 p-3.5 rounded-2xl">
                  <span className="text-[10px] text-amber-500 block font-black mb-1.5 flex items-center gap-1">
                    <span>💬</span>
                    <span>شبکه‌های اجتماعی و پیام‌رسان‌ها:</span>
                  </span>
                  
                  <div className="space-y-1.5">
                    {/* Instagram */}
                    <a 
                      href="https://instagram.com/spaina.neshin" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center justify-between bg-slate-950/50 border border-slate-850 hover:border-pink-500/30 hover:bg-gradient-to-r hover:from-purple-900/20 hover:to-pink-900/20 p-2.5 rounded-xl transition-all duration-300 group"
                    >
                      <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                        <span className="text-pink-500 text-sm group-hover:scale-110 transition-transform">📸</span>
                        <span>اینستاگرام:</span>
                      </span>
                      <span className="font-mono text-amber-400 font-bold group-hover:underline">@spaina.neshin</span>
                    </a>

                    {/* WhatsApp Iran */}
                    <a 
                      href="https://wa.me/989306229790" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center justify-between bg-slate-950/50 border border-slate-850 hover:border-emerald-500/30 hover:bg-emerald-950/10 p-2.5 rounded-xl transition-all duration-300 group"
                    >
                      <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                        <span className="text-emerald-500 text-sm group-hover:scale-110 transition-transform">💬</span>
                        <span>واتساپ (ایران):</span>
                      </span>
                      <span className="font-mono text-amber-400 font-bold group-hover:underline">09306229790</span>
                    </a>

                    {/* WhatsApp Europe */}
                    <a 
                      href="https://wa.me/436889763256" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center justify-between bg-slate-950/50 border border-slate-850 hover:border-emerald-500/30 hover:bg-emerald-950/10 p-2.5 rounded-xl transition-all duration-300 group"
                    >
                      <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                        <span className="text-emerald-500 text-sm group-hover:scale-110 transition-transform">💬</span>
                        <span>واتساپ (اروپا):</span>
                      </span>
                      <span className="font-mono text-amber-400 font-bold group-hover:underline">+436889763256</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Dual Capitals Time Widget */}
            <div className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4 flex items-center justify-start md:justify-end lg:justify-start gap-2">
                <Globe className="w-4 h-4 text-amber-500 animate-spin-slow" />
                <span>ساعت زنده پایتخت‌ها (نبض زمانی)</span>
              </h5>
              <p className="text-[11px] text-slate-400 mb-4 font-semibold">
                اطلاع سریع از تفاوت ساعت جهت تسهیل ارتباطات اداری، تجاری و خانوادگی با سرزمین مادری:
              </p>
              <div className="grid grid-cols-2 gap-4">
                {/* Madrid Card */}
                <div className="p-3.5 bg-white/[0.02] border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center text-center shadow-inner hover:bg-white/[0.05] hover:border-slate-700/60 transition-all duration-300">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-base">🇪🇸</span>
                    <span className="text-xs text-slate-300 font-extrabold">مادرید</span>
                  </div>
                  <span className="font-mono text-xl sm:text-2xl font-black tracking-wider text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.1)]">
                    {madridTime || "00:00"}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold mt-1">اروپا (CET)</span>
                </div>

                {/* Tehran Card */}
                <div className="p-3.5 bg-white/[0.02] border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center text-center shadow-inner hover:bg-white/[0.05] hover:border-slate-700/60 transition-all duration-300">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-base">🇮🇷</span>
                    <span className="text-xs text-slate-300 font-extrabold">تهران</span>
                  </div>
                  <span className="font-mono text-xl sm:text-2xl font-black tracking-wider text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.1)]">
                    {tehranTime || "00:00"}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold mt-1">ایران (IRST)</span>
                </div>
              </div>
            </div>

            {/* Quick Navigation Sections */}
            <div className="col-span-12 md:col-span-6 lg:col-span-2 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4">
                ابزارهای کلیدی پرتال
              </h5>
              <div className="flex flex-col space-y-2.5 text-xs font-bold text-slate-400">
                <button 
                  onClick={() => {
                    const el = document.getElementById("tax-calculator-container") || document.querySelector("h2");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-amber-500 text-slate-400 transition-colors flex items-center justify-start gap-2 cursor-pointer group text-right w-full"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 group-hover:bg-amber-500 transition-all"></span>
                  <span>محاسبه‌گر هوشمند مالیات و درآمد</span>
                </button>
                <button 
                  onClick={() => {
                    window.scrollTo({ top: 300, behavior: "smooth" });
                  }}
                  className="hover:text-amber-500 text-slate-400 transition-colors flex items-center justify-start gap-2 cursor-pointer group text-right w-full"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:bg-amber-500 transition-all"></span>
                  <span>پیگیری و رصد تمدید اقامت</span>
                </button>
                <button 
                  onClick={() => {
                    const el = document.getElementById("integration-academy") || document.querySelector("h2");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-amber-500 text-slate-400 transition-colors flex items-center justify-start gap-2 cursor-pointer group text-right w-full"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 group-hover:bg-amber-500 transition-all"></span>
                  <span>آکادمی بقای اسپانیایی و ادغام</span>
                </button>
                <button 
                  onClick={() => {
                    const el = document.getElementById("advanced-suite-heading") || document.getElementById("tools-tabs");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-amber-500 text-slate-400 transition-colors flex items-center justify-start gap-2 cursor-pointer group text-right w-full"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:bg-amber-500 transition-all"></span>
                  <span>ابزارهای تحصیلی، معادل‌سازی و حقوقی</span>
                </button>
              </div>
            </div>

          </div>

          {/* Newsletter Subscription Section */}
          <div className="mt-12 pt-10 border-t border-slate-850">
            <div className="bg-white/[0.02] border border-slate-800/60 rounded-[2rem] p-6 sm:p-8 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
              {/* Decorative Glow */}
              <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="text-right space-y-2 max-w-2xl">
                <div className="flex items-center gap-2.5 justify-start">
                  <span className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 text-sm">
                    📬
                  </span>
                  <h4 className="font-extrabold text-white text-base sm:text-lg">
                    اشتراک در خبرنامه مهاجرتی و رویدادهای اسپانیانشین
                  </h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                  تحولات و تغییرات قوانین مهاجرتی، تمدید اقامت‌های اسپانیا، زمان‌بندی نوبت‌های سفارت و رویدادهای اجتماعی جامعه فارسی‌زبان را هفتگی در پست الکترونیکی خود دریافت کنید.
                </p>
              </div>

              {/* Input Form Column */}
              <div className="w-full lg:w-auto shrink-0 min-w-[280px] sm:min-w-[420px]">
                {newsletterStatus === "success" ? (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl text-xs font-bold leading-relaxed text-right animate-fade-in">
                    {newsletterMessage}
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="submit"
                        disabled={newsletterStatus === "submitting"}
                        className="bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-xs px-6 py-3.5 rounded-xl transition-all duration-300 active:scale-95 cursor-pointer shadow-md disabled:opacity-50 shrink-0 w-full sm:w-auto"
                      >
                        {newsletterStatus === "submitting" ? "در حال عضویت..." : "عضویت در خبرنامه"}
                      </button>
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterStatus === "error") setNewsletterStatus("idle");
                        }}
                        placeholder="نشانی ایمیل شما (مثلاً: custom@example.com)"
                        className="flex-grow bg-[#0c1222] border border-slate-850/80 hover:border-slate-800 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-xs text-white placeholder:text-slate-500 text-left font-mono focus:outline-none transition-all focus:ring-2 focus:ring-amber-500/20"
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

          {/* Bottom Bar containing legal text, support link, heart badge, and top anchor */}
          <div className="mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 border-t border-slate-850">
            
            <div className="text-center md:text-right">
              <span className="block font-bold text-slate-350">
                اسپانیانشین (درگاه خدمات و همبستگی ایرانیان مقیم اسپانیا)
              </span>
              <span className="block text-[10px] mt-1 font-semibold text-slate-500">
                کلیه حقوق مادی و معنوی محفوظ است © ۲۰۲۶-۲۰۲۴. هیچ بخشی از پرونده‌ها یا مستندات برخط برداشته نمی‌شود.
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
                <Mail className="w-4 h-4 text-slate-500" /> پشتیبانی پرتال
              </a>
              <span className="text-slate-800">|</span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="bg-white/5 hover:bg-white/10 text-white rounded-xl px-4 py-2 border border-white/10 transition-all hover:border-amber-500/30 flex items-center gap-1.5 font-extrabold active:scale-95 cursor-pointer"
              >
                <span>بازگشت به بالا</span>
                <ArrowUp className="w-3 h-3 animate-bounce" />
              </button>
            </div>

          </div>
        </div>
      </footer>
    </div>
  );
}
