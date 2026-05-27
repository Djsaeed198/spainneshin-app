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
import CostOfLiving from "./components/CostOfLiving";
import CommunityGallery from "./components/CommunityGallery";
import SurvivalSpanish from "./components/SurvivalSpanish";
import CarpoolNetworking from "./components/CarpoolNetworking";
import GoldenRules from "./components/GoldenRules";
import AdvToolsSuite from "./components/AdvToolsSuite";
import SmartAdditionsSuite from "./components/SmartAdditionsSuite";

// Import Completed Smart Features
import GoogleCalendarSync from "./components/GoogleCalendarSync";
import AILegalNavigator from "./components/AILegalNavigator";
import LocalExperienceMapper from "./components/LocalExperienceMapper";
import FinancialSmartManager from "./components/FinancialSmartManager";
import DigitalPaperworkWizard from "./components/DigitalPaperworkWizard";
import IntegrationAcademy from "./components/IntegrationAcademy";
import WorkspaceIntegrationHub from "./components/WorkspaceIntegrationHub";
import ImmigrationAdvisorSystem from "./components/ImmigrationAdvisorSystem";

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
  ArrowUp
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

  // Bottom Navigation state
  const [activeSection, setActiveSection] = useState<"home" | "services" | "community" | "tools" | "profile">("home");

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
۲. کسانی که پرونده‌ی در جریان دارند: افرادی که پیش از اعلام رسمی قانون، خرید ملک خود را نهایی کرده و فیش ورودی ثبت پرونده دارند، ممکن است طبق حق مکتسبه تحت شرایط خاص مورد بررسی قرار گیرند.
۳. ویزای طلایی تجاری: سایر دسته‌های ویزای طلایی مانند سرمایه‌گذاری‌های بورسی سنگین یا سرمایه‌گذاری در اوراق قرضه دولتی یا ثبت پروژه‌های استارتاپی با ایجاد شغل گسترده همچنان پابرجاست، اما نیازمند تزریق مبالغ بالاتر با شرایط اداری سخت‌گیرانه‌تری است.

راه‌حل‌های جایگزین برای ایرانیان:
در غیاب ویزای طلایی، متقاضیان ایرانی عمدتاً به دو مسیر اصلی دیگر روی آورده‌اند:
• ویزای تمکن مالی (خودحمایتی): برای کسانی که درآمد غیرفعال و ثابت دارند اما اجازه کار استخدامی در اسپانیا را ندارند.
• ویزای دیجیتال نومد: برای متخصصان فناوری اطلاعات و فریلنسرهایی که با شرکت‌های غیر اسپانیایی کار می‌کنند و درآمد آنلاین ماهیانه بالای ۲۶۰۰ یورو دارند.`,
    },
    {
      id: "art_family_reunification",
      category: "اقامت و خانواده",
      title: "تسهیل بی‌سابقه در فرآیند پیوست خانواده (الحاق متقاضیان)",
      excerpt:
        "قوانین الحاق جدید اسپانیا سن فرزندان وابسته را از ۱۸ به ۲۶ سال افزایش داد و امکان پیوستن پدربزرگ‌ها و مادربزرگ‌ها را هموار کرد.",
      readTime: "۳ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&auto=format&fit=crop&q=60",
      content: `دولت اسپانیا با هدف افزایش رفاه و پایداری کانون خانواده‌های مهاجر مقیم، اصلاحات انقلابی جدیدی را در قانون پیوست خانواده (Reagrupación Familiar) اعمال کرده است.

این تغییرات شامل موارد زیر است:
۱. افزایش سن فرزندان وابسته: در قوانین پیشین، تنها فرزندان زیر ۱۸ سال واجد الحاق بودند. بر اساس بخشنامه جدید، فرزندان مجرد و وابسته تا سن ۲۶ سالگی که در حال تحصیل بوده و فاقد استقلال مالی هستند، می‌توانند به عنوان همراه به پرونده والدین الحاق شوند.
۲. ادغام آسان‌تر پدربزرگ‌ها و مادربزرگ‌ها: شرایط پیشین برای پیوستن والدین سالخورده نیازمند اثبات سخت‌گیرانه سنین بالای ۶۵ سال با مدارک مالی غیرقابل انعطاف بود. اکنون این فرآیند ساده‌تر شده و دولت با رویکرد انسانی، حضور پدربزرگ‌ها و مادربزرگ‌ها را برای مهار چالش‌های مراقبت از کودکان تسهیل کرده است.
۳. پذیرش مراقبان قانونی (Caretakers): افرادی که مسئولیت اثبات‌شده نگهداری از اعضای ناتوان یا بیمار خانواده را بر عهده دارند نیز تحت شرایط خاص امکان الحاق در قوانین جدید را یافته‌اند.
۴. هم‌پوشانی همزمان با حق کار: همسران و همراهان الحاق شده بر خلاف سال‌های گذشته، سریع‌تر حق ورود به بازار کار و ثبت در تامین اجتماعی را دریافت می‌کنند.`,
    },
    {
      id: "art_skilled_jobs_visa",
      category: "بازار کار و تخصص",
      title: "رونمایی از ویزای جدید جستجوی کار برای متخصصان و جویندگان کار ماهر",
      excerpt:
        "اسپانیا ویزای ویژه‌ای برای نیروهای متبحر حوزه‌های مهندسی، آی‌تی و پزشکی جهت پر کردن خلاء شدید بازار کار عرضه کرد.",
      readTime: "۴ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=60",
      content: `کشور اسپانیا مانند بسیاری از همتایان اروپایی خود با کمبود شدید نیروی کار آزموده و متخصص خصوصاً در حوزه‌های فناوری اطلاعات، مهندسی صنایع، انرژی‌های نو و بخش‌های بهداشتی روبروست. برای برون‌رفت از این مسئله، وزیر مهاجرت اسپانیا از «ویزای جستجوی کار متخصصان ماهر» (Visado de Búsqueda de Empleo para Profesionales Cualificados) رونمایی کرد.

ویژگی‌های منحصر به فرد این ویزای جدید:
۱. مدت اعتبار اولیه در خاک اسپانیا: این مجوز به متقاضیان اجازه می‌دهد بدون داشتن کارفرمای اولیه، وارد خاک اسپانیا شده و تا سقف ۱۲ ماه به دنبال کار بگردند.
۲. نحوه امتیاز دهی (Point-Based System): پذیرش بر اساس بررسی مدارک دانشگاهی معتبر، رزومه کاری مستند، سطح آشنایی با زبان‌های خارجی (ترجیحا اسپانیایی و انگلیسی) و رنج سنی متقاضی صورت می‌گیرد.
۳. عدم لزوم خروج از کشور در زمان بستن قرارداد: به محض یافتن پیشنهاد شغلی متناسب با تحصیلات و توافق با کارفرمای اسپانیایی، اقامت فرد مستقیماً از داخل خاک اسپانیا به اقامت کاری طولانی‌مدت (با قابلیت تمدید صعودی) ویرایش می‌گردد.
۴. پوشش کامل حوزه‌های دارای اولویت: رشته‌های فناوری، هوش مصنوعی، کادرهای تخصصی درمانی، مهندسی برق و عمران از امتیازات فوق‌العاده بالایی در این سازوکار برخوردارند.`,
    },
    {
      id: "art_visa_duration",
      category: "قوانین اقامت",
      title: "تحلیل تغییرات عمده در مدت اعتبار ویزاها و روند اخذ اقامت دائم",
      excerpt:
        "جزئیات صدور ویزاهای یک‌ساله اولیه و امکان تبدیل اقامت درون‌خاکی به دائم بدون نیاز به خروج از کشور",
      readTime: "۴ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&auto=format&fit=crop&q=60",
      content: `روند اداری صدور اقامت در اسپانیا دستخوش یک بازطراحی ساختاری شده است. سیاست کلان کشور به سمت کاهش زمان صدور کارت اول به یک سال رفته، اما در مقابل، راه‌های تغییر وضعیت (Modificación) به شدت روان‌تر شده‌اند.

تغییرات جزئی به شرح زیر است:
۱. دوره ۱ ساله اولیه: تقریباً تمام اقامت‌ها (تغییر یافته یا بدو ورود) در پروسه اولیه برای مدت ۱ سال ارائه می‌شوند تا سوابق مالیاتی، بیمه‌ای یا تحصیلی متقاضی راستی‌آزمایی گردد.
۲. تبدیل مستقیم به اقامت دائم (Larga Duración): بزرگ‌ترین مزیت قوانین مصوب ۲۰۲۶ این است که بروکراسی‌های زمان‌بر حذف شده‌اند. مهاجران قانونی پس از گذراندن سقف تجمیعی ۵ سال سکونت مستمر در کشور، دیگر نیازی به خروج از کشور یا ارسال درخواست‌های مجزا به سفارت‌ها ندارند.
۳. ساده‌سازی مدارک اداری: برای تمدیدها و تبدیل کارت‌های موقت (مثلا تمدیدهای دو ساله یا تبدیل به دائم)، نیازی به ارسال مکرر تست عدم سوءپیشینه از کشور مبدا نیست، به شرط اینکه متقاضی در طی سال‌های اقامت در اسپانیا فاقد پرونده کیفری ثبت‌شده باشد.
۴. امکان ثبت دیجیتال از طریق سیستم کلاوه (Cl@ve): سیستم‌های پردازشی شهرداری‌ها و امور مهاجرت کاملا یکپارچه شده‌اند تا پاسخ تمدید کارت‌ها در بازه ۳۰ روزه انجام گیرد.`,
    },
    {
      id: "art_work_from_day1",
      category: "اشتغال و کار",
      title: "قانون کار همزمان: امکان کار قانونی مهاجران از روز اول صدور مجوز",
      excerpt:
        "اصلاحات سال ۲۰۲۶ مجوزهای اقامتی را به صورت خودکار مجهز به حق کار قانونی از روز نخست کار می‌نماید.",
      readTime: "۳ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500&auto=format&fit=crop&q=60",
      content: `یکی از بزرگترین سدهای پیش‌روی مهاجران در گذشته، دوران طولانی انتظار بین دریافت مجوز اقامت و اجازه کار بود. در قوانین پیشین، فرآیند تبدیل اقامت غیرکاری به اقامت با حق کار مستلزم بوروکراسی طولانی‌مدت و گاهی ریجکتی‌های بهانه‌گیرانه بود.

بر اساس قوانین بهورزشده ۲۰۲۶:
۱. ادغام مجوز اقامت و حق کار (Autorización Única): بخش زیادی از ویزاهای صادره اعم از ویزاهای تحصیلی پیشرفته (مقطع کارشناسی ارشد و دکتری) و ویزاهای خانوادگی به طور خودکار شامل بند "حق کار" (Trabajar por cuenta ajena y propia) از اولین روز اعتبار کارت اقامت هستند.
۲. حذف محدودیت ۳۰ ساعت در هفته برای دانشجوهای بین‌المللی: در قوانین کنونی اسپانیا، دانشجویانی که در دوره‌های رسمی ثبت‌نام کرده‌اند، لزومی به سپری کردن حداقل ۳ سال تحصیل برای دریافت حق کار تمام‌وقت ندارند و می‌توانند به کارهای تخصصی تحت نظارت دسترسی پیدا کنند.
۳. ثبت مانیفست اداری آنلاین: کارفرمایان می‌توانند بلافاصله با دریافت شماره NIE هویت متقاضی، کد تامین اجتماعی (Seguridad Social) او را فعال کرده و حقوق و دستمزد وی را پرداخت و مالیات مربوطه را اعمال کنند.`,
    },
    {
      id: "art_homologation_speed",
      category: "امور تحصیلی و شغلی",
      title: "سیستم هوشمند دیجیتال و سرعت بی‌سابقه در هومولوگاسیون مدارک تحصیلی",
      excerpt:
        "پایان انتظار چندساله پزشکان و مهندسان؛ فرآیند تایید مدارک تحصیلی خارجی در سال ۲۰۲۶ تماماً الکترونیک شد.",
      readTime: "۵ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&auto=format&fit=crop&q=60",
      content: `سال‌های طولانی انتظار (گاهی تا ۳۶ ماه) برای تایید مدارک تحصیلی پزشکان، کادر درمان و مهندسان غیراروپایی در وزارت علوم اسپانیا همواره یکی از نقاط تاریک بوروکراسی بود. با ورود به سال ۲۰۲۶، دولت از سیستم متمرکز پردازش دیجیتال خودکار مدارک رونمایی کرده است.

آخرین جزئیات این سیستم پلتفرمی جدید:
۱. کاهش دوره پاسخ‌دهی به ۶ الی ۹ ماه: به لطف پلتفرم یکپارچه هوش مصنوعی وزارت علوم، مدارک تایید شده توسط مراجع ذی‌صلاح در خارج از کشور، پس از بارگذاری الکترونیکی در سیستم با سرعت بالا تطبیق داده می‌شوند.
۲. استفاده از امضای دیجیتال و بستر بلاک‌چین: برای اصالت‌سنجی ریزنمره‌ها و گواهینامه‌های رسمی، نیازی به مراجعات مکرر به سفارتخانه‌ها یا وزارتخانه‌های مادرید نیست.
۳. تسهیل ورود کادر پزشکی به سازمان بهداشت عمومی: کمبود محسوس کادر پزشکی در مناطق خودمختار اسپانیا سبب شده فرآیند معادلسازی پزشکان عمومی و متخصصان فوریت‌های درمانی در سرلیست بررسی فوری قرار بگیرد.
۴. ضرورت آپوستیل (Apostille) و ترجمه رسمی خوورادو (Traducción Jurada): توجه داشته باشید که با وجود دیجیتالی شدن، مدارک همچنان باید ممهور به مهر آپوستیل وزارت امور خارجه بوده و توسط مترجمان رسمی قسم‌خورده وزارت خارجه اسپانیا ترجمه شده باشند.`,
    },
    {
      id: "art_nomad_2026",
      category: "فریلنسری و دورکاری",
      title: "راهنمای جامع و آخرین به‌روزرسانی شرایط مالی ویزای دیجیتال نومد ۲۰۲۶",
      excerpt:
        "شرایط مالی شفاف‌تر، اثبات درآمدهای فریلنسری و تایید مدارک شرکتی برای فریلنسرها و پرسنل کار از راه دور",
      readTime: "۵ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=60",
      content: `طرح ویزای فریلنسری یا دیجیتال نومد اسپانیا (Digital Nomad) پس از چند سال آزمون و خطا، به بلوغ و ثمردهی کامل در سال ۲۰۲۶ رسیده است. شرایط درآمدی و مالیاتی هم‌اکنون برای متقاضیان شفاف‌تر و امن‌تر شده است.

مشخصات و الزامات دقیق تایید صلاحیت:
۱. سقف درآمد ماهیانه: مقدار درآمد با توجه به تغییرات حداقل دستمزد اسپانیا (SMI) به‌روز شده و برای متقاضی اصلی معادل ۲,۶۴۰ یورو در ماه است. برای همراه اول (مثلا همسر) حدود ۱,۰۰۰ یورو اضافی و فرزندان بعدی هر کدام ۳۳۰ یورو ماهیانه است.
۲. بررسی عمیق تراکنش‌ها: بر خلاف گمانه‌زنی‌های گذشته، پرینت حساب‌های بانکی با ثبت تراکنش‌های ماهانه پیوسته و تایید شده توسط کارفرما و صدور فاکتور الزامی است.
۳. قرار داد معتبر و کتبی: شرکت کارفرما باید دارای قدمت کار بالای ۱ سال باشد و به وضوح در یک رضایت‌نامه رسمی قید کند که کارمند مجاز به انجام وظایف به صورت دورکاری در خاک اسپانیا است.
۴. تسهیلات ویژه مالیاتی (Beckham Law): کسانی که تحت قانون نومد پذیرفته می‌شوند می‌توانند با ارائه درخواست خود از نرخ ثابت مالیاتی مطلوب (مثلاً ۱۵٪ الی ۲۴٪) تحت شرایط خاص بهره‌مند شده و مالیات تصاعدی عمومی را دور بزنند.`,
    },
    {
      id: "art_non_lucrative_iprem",
      category: "تمکن مالی",
      title: "ضوابط جدید ویزای تمکن مالی اسپانیا (مبنای جدید شاخص IPREM)",
      excerpt:
        "بررسی منشأ درآمدها و میزان سپرده و سود سهام طبق آخرین ضرایب شاخص معیشتی IPREM در سال ۲۰۲۶",
      readTime: "۴ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=500&auto=format&fit=crop&q=60",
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
      excerpt:
        "نظارت شدید دولت بر پرونده‌ها، آمار ریجکتی بالا و دشواری‌های جدی معیشتی و زندگی در کمپ‌ها",
      readTime: "۳ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=500&auto=format&fit=crop&q=60",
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
      excerpt:
        "بررسی چالش‌های کاریابی برای غیر اسپانیایی‌زبان‌ها بدون تسلط به زبان اسپانیایی در بازارهای رقابتی",
      readTime: "۴ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=500&auto=format&fit=crop&q=60",
      content: `علیرغم وجود فرصت‌های رو به رشد شغلی در شهرهایی نظیر بارسلون، مادرید و والنسیا، هجوم مداوم استعدادهای بین‌المللی موجب شده تا رقابت در تصاحب صندلی‌های شغلی به اوج خود برسد.

نکاتی که مهاجران ایرانی باید برای ورود موفق به اقتصاد اسپانیا مدنظر داشته باشند:
۱. زبان اسپانیایی، کلید بی‌جایگزین: درصد بسیار کمی از کارهای تیمی و دفتری در شرکت‌های داخلی مایل به جذب نیروهای انگلیسی‌زبان مطلق هستند. بدون داشتن حداقل مدرک سطح B2 زبان اسپانیایی (DELE)، شانس پیدا کردن کار تخصصی در بازه متوسط جامعه کاهش چشمگیری دارد.
۲. نیاز به شبکه‌سازی محلی (Networking): کارفرماهای اسپانیایی تمایل بسیار بالایی به استخدام‌های توصیه‌محور و مبتنی بر شناخت روابط متقابل دارند. مراجع لینکدین، میت‌آپ‌ها (Meetups) و انجمن‌های صنفی محلی بسترهای خوبی برای این مهم هستند.
۳. بومی‌سازی رزومه (CV): رزومه شما باید مطابق قالب‌های پذیرفته شده اسپانیا (معمولاً تک‌صفحه‌ای، متمرکز بر نتایج ملموس عددی و ترجیحاً همراه با عکس بسیار حرفه‌ای و پرسنلی در گوشه کار) نگارش شود.`,
    },
    {
      id: "art1",
      category: "مسکن و اجاره",
      title: "راهنمای گام‌به‌گام اجاره خانه در اسپانیا (تحت قانون LAU)",
      excerpt:
        "یافتن خانه مناسب روندی حساس در اسپانیاست. قوانین ودیعه، قراردادهای بلندمدت و اسناد هویتی مورد نیاز مراجع املاک را در این مطلب بشناسید.",
      readTime: "۶ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&auto=format&fit=crop&q=60",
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
      excerpt:
        "بارسلون و مادرید در صدر فهرست گران‌ترین شهرهای اسپانیا هستند. اما در شهرهایی چون والنسیا، مالاگا یا آلیکانته چقدر می‌توان صرفه‌جویی کرد؟",
      readTime: "۵ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=500&auto=format&fit=crop&q=60",
      content: `هزینه‌های ماهانه زندگی مستقل برای یک نفر در کلان‌شهرهای متمایز اسپانیا به طور خلاصه بدین ترتیب شرح داده می‌شود:
 
• مادرید و بارسلون: اجاره مسکن متوسط تک‌خوابه حدود ۸۵۰ الی ۱۲۰۰ یورو است. هزینه‌های جانبی خانه (برق، آب، اینترنت) حدود ۱۵۰ یورو. هزینه کل خوراک و معیشت ماهانه در حدود ۴۰۰ یورو. کل مخارج پایه: ۱,۴۰۰ الی ۱,۸۰۰ یورو در ماه.
• والنسیا و سویا: اجاره همان شرایط بین ۶۰۰ الی ۸۰۰ یورو است. هزینه‌های عمومی جابه‌جایی و تفریح تا ۲۰٪ ارزان‌تر از بارسلون است. کل مخارج پایه: ۱,۱۰۰ الی ۱,۳۵۰ یورو در ماه.
• آلیکانته و مورسیا: اجاره‌ها از ۴۵۰ یورو نیز یافت می‌شوند. خوراک دریایی تازه و فیاس محله‌ها هزینه‌ای ملایم دارند. کل مخارج پایه: ۸۵۰ الی ۱,۰۰۰ یورو در ماه.
نتیجه‌گیری: اگر در استخدام شرکت بین‌المللی با کار از راه دور (Digital Nomad) هستید، آلیکانته یا والنسیا بهترین توازن بین کیفیت آفتاب و ذخیره مالی را دارا هستند.`,
    },
    {
      id: "art3",
      category: "بهداشت و سلامت",
      title: "چطور خدمات درمانی و دارویی رایگان دولتی اسپانیا را فعال کنیم؟",
      excerpt:
        "ثبت‌نام در سازمان تامین اجتماعی و گرفتن کارت درمانی محلی (TSI) حق مسلم هر ساکن رسمی اسپانیاست. مراحل آن را بیاموزید.",
      readTime: "۴ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=500&auto=format&fit=crop&q=60",
      content: `سیستم سلامت عمومی اسپانیا (Sistema Nacional de Salud) یکی از برترین سیستم‌های رفاهی اروپا است. مراحل ورود به شرح زیر است:
 
۱. پیش‌نیاز: باید گواهی ثبت‌نام شهرداری فعال (Empadronamiento) داشته باشید.
۲. مراجعه به شعبه تامین اجتماعی (TGSS): به صورت حضوری یا آنلاین با مدرک اقامت مدارک کاری خود را ارائه دهید تا شماره Seguridad Social برایتان تخصیص یابد.
۳. گرفتن وقت کلینیک محلی (Centro de Ambulatorio): همراه با برگه امپادرونامیینتو و کدهای کارت هویت به مرکز درمانی نزدیک خود مراجعه و پزشک خانواده (Médico de Cabecera) شخصی انتخاب کنید.
۴. کارت TSI فیزیکی: کارت درمانی شما از طریق پست ارسال می‌شود. با ارائه این کارت داروهای تجویزی پزشک را با بیش از ۶۰٪ تخفیف دولتی از هر داروخانه‌ای (Farmacia) تحویل بگیرید.`,
    },
    {
      id: "art4",
      category: "کارآفرینی و قوانین",
      title: "شرایط دریافت و تغییر ویزای توریستی به دیجیتال نومد اسپانیا",
      excerpt:
        "قانون استارت‌آپ‌های اسپانیا شرایط جذابی برای زندگی و کار فریلنسرهای ماورای بحار ایجاد کرده است. شرایط درآمد ثابت ۲۶۰۰ یورویی.",
      readTime: "۷ دقیقه مطالعه",
      imageUrl:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=60",
      content: `ویزای دیجیتال نومد اسپانیا (Visado para Nómadas Digitales) مناسب متخصصانی است که برای کارفرمای غیر اسپانیایی کار می‌کنند.
       
شرایط طلایی:
۱. حداقل درآمد ماهانه: معادل ۲۰۰٪ حداقل دستمزد ملی اسپانیا است که برای سال ۲۰۲۶ حدود ۲,۶۴۰ یورو ماهانه محاسبه می‌گردد.
۲. اثبات سابقه کار کارفرما: باید نشان دهید بیش از ۳ ماه است با شرکت خارجی کار می‌کنید و شرکت اجازه کار راه دور به شما می‌دهد.
۳. مدارک دانشگاهی: مدرک اتمام تحصیلات لیسانس یا اثبات ۳ سال تجربه حرفه‌ای قوی در رشته مربوطه.
۴. روش اقدام: می‌توانید مستقیم از داخل اسپانیا (با ویزای توریستی معتبر) درخواست ۳ ساله بدهید که مستقیماً به ثبت اقامت دائمی منجر می‌گردد.`,
    },
  ];

  // News Auto-rotation engine
  useEffect(() => {
    if (!isNewsSliderPlaying) return;
    const interval = setInterval(() => {
      setArticleSliderIndex((prev) => (prev + 1) % articles.length);
    }, 7000); // Cycles every 7 seconds for pleasant reading pace
    return () => clearInterval(interval);
  }, [isNewsSliderPlaying, articles.length]);

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-red-550 selection:text-white flex flex-col font-sans pb-24 md:pb-8">

      {/* Modern High-End Floating-Glass Header Section */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200/60 z-40 transition-all duration-300 shadow-[0_4px_30px_rgba(0,0,0,0.03)] selection:bg-red-500">
        {/* Sleek top ambient Spain colors line */}
        <div className="h-1 w-full bg-gradient-to-r from-red-600 via-yellow-400 to-red-600 animate-pulse-slow shrink-0" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3.5">
            <div className="relative cursor-pointer shrink-0 group" onClick={() => setActiveSection("home")}>
              <div className="absolute -inset-1.5 bg-gradient-to-r from-red-600 to-yellow-400 rounded-full opacity-30 group-hover:opacity-75 blur-xs transition-opacity duration-300" />
              <img 
                src={spainIranLogo} 
                width="48"
                height="48"
                fetchPriority="high"
                className="relative w-12 h-12 rounded-full border-2 border-white object-cover shadow-md group-hover:scale-105 transition-transform duration-300" 
                alt="اسپانیانشین" 
                referrerPolicy="no-referrer" 
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center animate-bounce-slow" title="سیستم هوشمند انحصاری فعال">
                <span className="w-1.5 h-1.5 bg-white rounded-full" />
              </span>
            </div>
            
            <div className="flex flex-col items-start text-right">
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight cursor-pointer hover:bg-gradient-to-r hover:from-red-600 hover:to-orange-500 hover:bg-clip-text hover:text-transparent transition-all duration-300" onClick={() => setActiveSection("home")}>
                  اسپانیانشین
                </h1>
                <span className="hidden sm:inline-block text-[8.5px] bg-red-50 text-red-650 ring-1 ring-red-500/20 font-extrabold px-2 py-0.5 rounded-full tracking-wider animate-pulse">
                  پیشگامان ۲۰۲۶
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-500 font-extrabold tracking-wide mt-0.5 flex items-center gap-1">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500" />
                <span>درگاه هوشمند خدمات و همیاری ایرانیان اسپانیا</span>
              </p>
            </div>
          </div>

          {/* Desktop Direct Navigation Tabs List (Sophisticated Capsule Navigation) */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-slate-100/75 border border-slate-200/50 p-1.5 rounded-2xl shadow-inner">
            <button
              onClick={() => setActiveSection("home")}
              className={`px-4 py-2 text-xs font-black rounded-xl transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeSection === "home" 
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-103" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Home className={`w-3.5 h-3.5 transition-transform duration-300 ${activeSection === "home" ? "text-red-500 scale-110" : "text-slate-400"}`} />
              <span>داشبورد خانه</span>
            </button>
            <button
              onClick={() => setActiveSection("services")}
              className={`px-4 py-2 text-xs font-black rounded-xl transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeSection === "services" 
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-103" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Briefcase className={`w-3.5 h-3.5 transition-transform duration-300 ${activeSection === "services" ? "text-amber-500 scale-110" : "text-slate-400"}`} />
              <span>خدمات اقامتی</span>
            </button>
            <button
              onClick={() => setActiveSection("community")}
              className={`px-4 py-2 text-xs font-black rounded-xl transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeSection === "community" 
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-103" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Users className={`w-3.5 h-3.5 transition-transform duration-300 ${activeSection === "community" ? "text-blue-500 scale-110" : "text-slate-400"}`} />
              <span>تالار جامعه</span>
            </button>
            <button
              onClick={() => setActiveSection("tools")}
              className={`px-4 py-2 text-xs font-black rounded-xl transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeSection === "tools" 
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-103" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <Wrench className={`w-3.5 h-3.5 transition-transform duration-300 ${activeSection === "tools" ? "text-violet-500 scale-110" : "text-slate-400"}`} />
              <span>ابزارهای مفید</span>
            </button>
            <button
              onClick={() => setActiveSection("profile")}
              className={`px-4 py-2 text-xs font-black rounded-xl transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeSection === "profile" 
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/10 scale-103" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/80"
              }`}
            >
              <BookOpen className={`w-3.5 h-3.5 transition-transform duration-300 ${activeSection === "profile" ? "text-emerald-500 scale-110" : "text-slate-400"}`} />
              <span>فرهنگ و قوانین</span>
            </button>
          </nav>

          {/* City filter selection in Header Left */}
          <div className="flex items-center gap-2.5">
            {/* City Dropdown Selector */}
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/90 rounded-2xl px-3 py-2 focus-within:ring-2 focus-within:ring-red-500/15 focus-within:border-red-500/80 transition-all duration-300 shadow-tiny">
              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <label htmlFor="city-filter-dropdown" className="sr-only">فیلتر منطقه و شهرها</label>
              <select
                id="city-filter-dropdown"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-transparent text-[11px] font-black text-slate-750 focus:outline-none cursor-pointer max-w-[95px] md:max-w-[130px] text-right"
              >
                {CITIES.map((city) => (
                  <option
                    key={city.id}
                    value={city.id}
                    className="text-slate-800 text-right font-black"
                  >
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Trust bar: نوار وضعیت لحظه ای */}
      <div className="bg-amber-100/70 border-b border-amber-200/50 py-2.5 px-4 text-center text-xs font-bold text-amber-950 flex items-center justify-center gap-2">
        <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-ping shrink-0" />
        <span>امروز، ۲۳ مه ۲۰۲۶ - اداره مهاجرت اصلی در مادرید باز است. ۱۲ نفر از هموطنان اسپانیانشین امروز موفق به دریافت کارت ده ساله TIE شدند. 🇪🇸</span>
      </div>

      {/* Bottom Floating Super-App Navigation Menu */}
      <div className="fixed bottom-4 left-4 right-4 bg-slate-955/95 backdrop-blur-xl border border-white/10 z-50 py-3 px-1 rounded-2xl shadow-[0_24px_50px_-10px_rgba(0,0,0,0.5)] flex justify-around items-center md:hidden transition-all duration-300">
        <button
          onClick={() => setActiveSection("home")}
          className={`flex flex-col items-center gap-1.5 text-[9px] font-black cursor-pointer transition-all duration-300 ${
            activeSection === "home" 
              ? "text-red-400 scale-110 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" 
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Home className="w-5 h-5" />
          <span>داشبورد (Home)</span>
        </button>
        <button
          onClick={() => setActiveSection("services")}
          className={`flex flex-col items-center gap-1.5 text-[9px] font-black cursor-pointer transition-all duration-300 ${
            activeSection === "services" 
              ? "text-amber-400 scale-110 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" 
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Briefcase className="w-5 h-5" />
          <span>خدمات اقامتی</span>
        </button>
        <button
          onClick={() => setActiveSection("community")}
          className={`flex flex-col items-center gap-1.5 text-[9px] font-black cursor-pointer transition-all duration-300 ${
            activeSection === "community" 
              ? "text-blue-400 scale-110 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" 
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Users className="w-5 h-5" />
          <span>جامعه مقیمان</span>
        </button>
        <button
          onClick={() => setActiveSection("tools")}
          className={`flex flex-col items-center gap-1.5 text-[9px] font-black cursor-pointer transition-all duration-300 ${
            activeSection === "tools" 
              ? "text-violet-400 scale-110 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" 
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Wrench className="w-5 h-5" />
          <span>ابزارهای مفید</span>
        </button>
        <button
          onClick={() => setActiveSection("profile")}
          className={`flex flex-col items-center gap-1.5 text-[9px] font-black cursor-pointer transition-all duration-300 ${
            activeSection === "profile" 
              ? "text-indigo-400 scale-110 drop-shadow-[0_0_8px_rgba(99,102,241,0.5)]" 
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span>فرهنگ و قوانین</span>
        </button>
      </div>

      {/* HEADER TABS switcher for Larger desktop devices */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 hidden md:block">
        <div className="bg-slate-900/95 border border-slate-800/80 p-2 rounded-3xl shadow-[0_20px_45px_-12px_rgba(15,23,42,0.25)] flex justify-around relative overflow-hidden backdrop-blur-xl">
          {/* Subtle neon glowing horizontal strip reflecting Spanish colors */}
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-red-650 via-amber-500 to-red-650 opacity-90" />
          
          <button
            onClick={() => setActiveSection("home")}
            className={`flex-1 py-3.5 px-4 text-xs font-black rounded-2xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer relative group ${
              activeSection === "home" 
                ? "bg-white text-slate-950 shadow-[0_8px_25px_-5px_rgba(255,255,255,0.2)] scale-[1.03] z-10" 
                : "text-slate-400 hover:text-white hover:bg-white/5 active:scale-95"
            }`}
          >
            <div className="relative">
              <Home className={`w-4 h-4 transition-transform duration-300 group-hover:scale-115 ${activeSection === "home" ? "text-red-600" : "text-slate-400"}`} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full" />
            </div>
            <span className="tracking-tight">داشبورد بومی (Home)</span>
            {activeSection === "home" && (
              <span className="absolute bottom-1 w-8 h-1 bg-red-650 rounded-full animate-fade-in" />
            )}
          </button>

          <button
            onClick={() => setActiveSection("services")}
            className={`flex-1 py-3.5 px-4 text-xs font-black rounded-2xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer relative group ${
              activeSection === "services" 
                ? "bg-white text-slate-950 shadow-[0_8px_25px_-5px_rgba(255,255,255,0.2)] scale-[1.03] z-10" 
                : "text-slate-400 hover:text-white hover:bg-white/5 active:scale-95"
            }`}
          >
            <div className="relative">
              <Briefcase className={`w-4 h-4 transition-transform duration-300 group-hover:scale-115 ${activeSection === "services" ? "text-amber-500" : "text-slate-400"}`} />
            </div>
            <span className="tracking-tight">ویزای طلایی و خدمات اقامتی</span>
            {activeSection === "services" && (
              <span className="absolute bottom-1 w-8 h-1 bg-amber-500 rounded-full animate-fade-in" />
            )}
          </button>

          <button
            onClick={() => setActiveSection("community")}
            className={`flex-1 py-3.5 px-4 text-xs font-black rounded-2xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer relative group ${
              activeSection === "community" 
                ? "bg-white text-slate-950 shadow-[0_8px_25px_-5px_rgba(255,255,255,0.2)] scale-[1.03] z-10" 
                : "text-slate-400 hover:text-white hover:bg-white/5 active:scale-95"
            }`}
          >
            <div className="relative">
              <Users className={`w-4 h-4 transition-transform duration-300 group-hover:scale-115 ${activeSection === "community" ? "text-blue-500" : "text-slate-400"}`} />
            </div>
            <span className="tracking-tight">باشگاه و تالار گفتگو جامعه</span>
            {activeSection === "community" && (
              <span className="absolute bottom-1 w-8 h-1 bg-blue-500 rounded-full animate-fade-in" />
            )}
          </button>

          <button
            onClick={() => setActiveSection("tools")}
            className={`flex-1 py-3.5 px-4 text-xs font-black rounded-2xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer relative group ${
              activeSection === "tools" 
                ? "bg-white text-slate-950 shadow-[0_8px_25px_-5px_rgba(255,255,255,0.2)] scale-[1.03] z-10" 
                : "text-slate-400 hover:text-white hover:bg-white/5 active:scale-95"
            }`}
          >
            <div className="relative">
              <Wrench className={`w-4 h-4 transition-transform duration-300 group-hover:scale-115 ${activeSection === "tools" ? "text-violet-500" : "text-slate-400"}`} />
            </div>
            <span className="tracking-tight">ابزارهای مفید و دایرکتوری</span>
            {activeSection === "tools" && (
              <span className="absolute bottom-1 w-8 h-1 bg-violet-500 rounded-full animate-fade-in" />
            )}
          </button>

          <button
            onClick={() => setActiveSection("profile")}
            className={`flex-1 py-3.5 px-4 text-xs font-black rounded-2xl transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer relative group ${
              activeSection === "profile" 
                ? "bg-white text-slate-950 shadow-[0_8px_25px_-5px_rgba(255,255,255,0.2)] scale-[1.03] z-10" 
                : "text-slate-400 hover:text-white hover:bg-white/5 active:scale-95"
            }`}
          >
            <div className="relative">
              <BookOpen className={`w-4 h-4 transition-transform duration-300 group-hover:scale-115 ${activeSection === "profile" ? "text-indigo-500" : "text-slate-400"}`} />
            </div>
            <span className="tracking-tight">فرهنگ، زبان و قوانین طلایی</span>
            {activeSection === "profile" && (
              <span className="absolute bottom-1 w-8 h-1 bg-indigo-500 rounded-full animate-fade-in" />
            )}
          </button>
        </div>
      </div>

      {/* Main Container Layout */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-9 w-full">
        
        {/* ================= PANELS ROUTER ================= */}

        {/* --- SECTION 1: DASHBOARD (HOME) --- */}
        {activeSection === "home" && (
          <div className="space-y-9 animate-fade-in text-right">
            
            {/* Intro Hero with Live Portal Statistics */}
            <div className="bg-gradient-to-r from-red-650 via-amber-600 to-red-650 bg-red-650 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-md">
              {/* Decorative Spanish Flag line on top */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>

              {/* Ambient shapes */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 backdrop-blur-md rounded-full -translate-y-1/2 translate-x-1/3 border border-white/20 shadow-lg pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-60 h-60 bg-black/10 rounded-full translate-y-1/3 -translate-x-1/4 blur-xl" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-right">
                <div className="lg:col-span-8 space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-[10px] bg-white/20 border border-white/15 px-2.5 py-1 rounded-full font-extrabold text-amber-50">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                    <span>به جامعه بزرگ ایرانیان خوش‌نام اسپانیا بپیوندید</span>
                  </span>
                  <h2 className="text-xl md:text-3xl font-black leading-tight text-white">
                    اسپانیانشین: دستیار جامع خدمات، اقامت و همبستگی ایرانیان اسپانیا
                  </h2>
                  <p className="text-xs md:text-sm text-amber-50/90 font-medium leading-relaxed max-w-2xl">
                    خدمات نوین، دستیار هوشمند حقوقی متصل به اسناد دولتی، ردیاب
                    آنلاین کارت اقامت فیزیکی (NIE)، راهبری‌های دقیق همسفران ایرانی،
                    نرخ‌های لحظه‌ای ارز اسپانیا و محاسبات دقیق درصد مالیاتی اسپانیا
                    (IRPF).
                  </p>
                </div>

                {/* Portal Stats Panel */}
                <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono text-yellow-300">
                      ۱,۴۲۰+
                    </span>
                    <span className="text-[10px] text-amber-100 block font-bold mt-1">
                      کسب‌وکار فعال
                    </span>
                  </div>
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono text-yellow-300">
                      ۱۲+
                    </span>
                    <span className="text-[10px] text-amber-100 block font-bold mt-1">
                      رویداد امروز
                    </span>
                  </div>
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono text-yellow-300">
                      ۳۴۰+
                    </span>
                    <span className="text-[10px] text-amber-100 block font-bold mt-1">
                      فارسی‌زبان آنلاین
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Additions suite featuring requested items */}
            <SmartAdditionsSuite onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)} />

            {/* COST OF LIVING INDEX COMPONENT */}
            <CostOfLiving />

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
          </div>
        )}

        {/* --- SECTION 2: SERVICES (ویزاهای اقامتی و مدارک) --- */}
        {activeSection === "services" && (
          <div className="space-y-9 animate-fade-in text-right">
            
            {/* Google Workspace and Firebase Integration Suite */}
            <WorkspaceIntegrationHub onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)} />
            
            {/* Google Calendar official Integration (Events sync & triggers) */}
            <GoogleCalendarSync />

            {/* AI Admin Interview Simulator & Official dictionary */}
            <AILegalNavigator />

            {/* Paper form OCR scanner & document archive expiry tracker */}
            <DigitalPaperworkWizard />

            {/* Interactive Cita Previa Tracker + Vault + Resume maker */}
            <AdvToolsSuite />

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
            <div className="col-span-12 lg:col-span-5 flex flex-col space-y-4 text-right">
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
              <p className="text-xs text-slate-400 leading-relaxed font-semibold max-w-md">
                مرجع ردیابی آنلاین پرونده‌های قانونی، محاسبات دقیق مالیاتی، آکادمی تخصصی بقای زبان بومی و اشتراک‌گذاری ایمن تجارب دست‌اول زندگی در شبه‌جزیره ایبریا برای مهاجران و هموطنان گرامی.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 justify-start md:justify-end lg:justify-start">
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full font-black">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  قوانین تایید شده ۲۰۲۶
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-red-500/10 text-red-00 border border-red-500/20 px-2.5 py-1 rounded-full font-black">
                  مستقل و کاملاً صنفی
                </span>
              </div>
            </div>

            {/* Live Dual Capitals Time Widget */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4 flex flex-col text-right">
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
            <div className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col text-right">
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
