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
  Calendar
} from "lucide-react";

interface Article {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  readTime: string;
}

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  // Bottom Navigation state
  const [activeSection, setActiveSection] = useState<"home" | "services" | "community" | "tools" | "profile">("home");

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

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-red-550 selection:text-white flex flex-col font-sans pb-24 md:pb-8">
      
      {/* Dynamic Points Notification Toast */}
      {pointsNotification && (
        <div className="fixed top-20 left-4 bg-emerald-900 border border-emerald-500/30 text-emerald-100 text-xs font-black px-4 py-3 rounded-2xl shadow-xl z-50 flex items-center gap-2 animate-bounce">
          <Award className="w-4 h-4 text-amber-400" />
          <span>{pointsNotification}</span>
        </div>
      )}

      {/* Smart Header Section */}
      <header className="sticky top-0 bg-white/70 backdrop-blur-xl border-b border-slate-200/40 z-40 shadow-xs transition-transform duration-350">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-4">
            <img 
              src={spainIranLogo} 
              className="w-12 h-12 rounded-full border border-red-500/20 object-cover shadow-xs shrink-0" 
              alt="اسپانیانشین" 
              referrerPolicy="no-referrer" 
            />
            <div className="flex flex-col items-start text-right">
              <span className="text-2xl font-black text-red-650 leading-none">
                اسپانیانشین
              </span>
              <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-1">
                SPAIN-NESHIN COMMUNITY • ESPANYANEXEN
              </span>
            </div>
          </div>

          {/* Slogan and gamification display in Header */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            {/* Real-time points display */}
            <div className="flex items-center gap-1.5 bg-amber-500/15 border border-amber-300 text-amber-900 px-3 py-1.5 rounded-xl cursor-pointer"
              onClick={() => { setActiveSection("profile"); }}
              title="امتیازهای کسب‌شده شما در فروم تفریحی"
            >
              <Award className="w-4 h-4 text-amber-600 shrink-0" />
              <span className="text-xs font-black">امتیاز اسپانیا:</span>
              <span className="text-xs font-mono font-black">{espanaPoints}</span>
            </div>

            <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl px-3 py-1.5 w-full md:w-48 focus-within:border-red-400/80 transition-colors">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-750 focus:outline-none w-full cursor-pointer"
              >
                {CITIES.map((city) => (
                  <option
                    key={city.id}
                    value={city.id}
                    className="text-slate-800 text-right"
                  >
                    {city.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Profile Avatar Badge */}
            <div
              className="w-9 h-9 rounded-full bg-red-100 border-2 border-white shadow-sm flex items-center justify-center text-red-650 font-bold text-xs shrink-0 cursor-pointer"
              onClick={() => setActiveSection("profile")}
            >
              AM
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
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-50 py-2.5 shadow-xl flex justify-around items-center md:hidden">
        <button
          onClick={() => setActiveSection("home")}
          className={`flex flex-col items-center gap-1 text-[10px] font-black cursor-pointer transition-colors ${
            activeSection === "home" ? "text-red-650" : "text-slate-400"
          }`}
        >
          <Home className="w-5 h-5" />
          <span>داشبورد (Home)</span>
        </button>
        <button
          onClick={() => setActiveSection("services")}
          className={`flex flex-col items-center gap-1 text-[10px] font-black cursor-pointer transition-colors ${
            activeSection === "services" ? "text-red-650" : "text-slate-400"
          }`}
        >
          <Briefcase className="w-5 h-5" />
          <span>خدمات اقامتی</span>
        </button>
        <button
          onClick={() => setActiveSection("community")}
          className={`flex flex-col items-center gap-1 text-[10px] font-black cursor-pointer transition-colors ${
            activeSection === "community" ? "text-red-650" : "text-slate-400"
          }`}
        >
          <Users className="w-5 h-5" />
          <span>جامعه مقیمان</span>
        </button>
        <button
          onClick={() => setActiveSection("tools")}
          className={`flex flex-col items-center gap-1 text-[10px] font-black cursor-pointer transition-colors ${
            activeSection === "tools" ? "text-red-650" : "text-slate-400"
          }`}
        >
          <Wrench className="w-5 h-5" />
          <span>ابزارهای مفید</span>
        </button>
        <button
          onClick={() => setActiveSection("profile")}
          className={`flex flex-col items-center gap-1 text-[10px] font-black cursor-pointer transition-colors ${
            activeSection === "profile" ? "text-red-650" : "text-slate-400"
          }`}
        >
          <User className="w-5 h-5" />
          <span>پروفایل و تنظیمات</span>
        </button>
      </div>

      {/* HEADER TABS switcher for Larger desktop devices */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 hidden md:block">
        <div className="bg-white border border-slate-200 p-1.5 rounded-2xl shadow-xs flex justify-around">
          <button
            onClick={() => setActiveSection("home")}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeSection === "home" ? "bg-slate-900 text-white shadow-xs" : "text-slate-550 hover:bg-slate-100"
            }`}
          >
            <Home className="w-4 h-4" />
            <span>داشبورد بومی (Home)</span>
          </button>
          <button
            onClick={() => setActiveSection("services")}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeSection === "services" ? "bg-slate-900 text-white shadow-xs" : "text-slate-550 hover:bg-slate-100"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>ویزای طلایی و خدمات اقامتی</span>
          </button>
          <button
            onClick={() => setActiveSection("community")}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeSection === "community" ? "bg-slate-900 text-white shadow-xs" : "text-slate-550 hover:bg-slate-100"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>باشگاه و تالار گفتگو جامعه</span>
          </button>
          <button
            onClick={() => setActiveSection("tools")}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeSection === "tools" ? "bg-slate-900 text-white shadow-xs" : "text-slate-550 hover:bg-slate-100"
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>ابزارهای مفید و دایرکتوری</span>
          </button>
          <button
            onClick={() => setActiveSection("profile")}
            className={`flex-1 py-3 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
              activeSection === "profile" ? "bg-slate-900 text-white shadow-xs" : "text-slate-550 hover:bg-slate-100"
            }`}
          >
            <User className="w-4 h-4" />
            <span>امتیازها، زبان و قوانین طلایی</span>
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
                  <span className="inline-flex items-center gap-1.5 text-[10px] bg-white/20 border border-white/10 px-2.5 py-1 rounded-full font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
                    <span>به جامعه بزرگ ایرانیان خوش‌نام اسپانیا بپیوندید</span>
                  </span>
                  <h2 className="text-xl md:text-3xl font-black leading-tight">
                    اسپانیانشین: از هموار کردن کارهای اداری تا کشف بازار کار
                  </h2>
                  <p className="text-xs md:text-sm text-slate-100 font-medium leading-relaxed max-w-2xl">
                    خدمات نوین، دستیار هوشمند حقوقی متصل به اسناد دولتی، ردیاب
                    آنلاین کارت اقامت فیزیکی (NIE)، راهبری‌های دقیق همسفران ایرانی،
                    نرخ‌های لحظه‌ای ارز اسپانیا و محاسبات دقیق درصد مالیاتی اسپانیا
                    (IRPF).
                  </p>
                </div>

                {/* Portal Stats Panel */}
                <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono">
                      ۱,۴۲۰+
                    </span>
                    <span className="text-[10px] text-slate-200 block font-semibold mt-1">
                      کسب‌وکار فعال
                    </span>
                  </div>
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono">
                      ۱۲+
                    </span>
                    <span className="text-[10px] text-slate-200 block font-semibold mt-1">
                      رویداد امروز
                    </span>
                  </div>
                  <div>
                    <span className="text-lg md:text-2xl font-black font-mono">
                      ۳۴۰+
                    </span>
                    <span className="text-[10px] text-slate-200 block font-semibold mt-1">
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

            {/* Quick overview of España Points */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 p-5 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="space-y-1">
                <h4 className="font-extrabold text-amber-950 text-sm flex items-center justify-end md:justify-start gap-1">
                  <span>باشگاه جوایز و بازی‌سازی؛ امتیاز اسپانیا! 🎖️</span>
                </h4>
                <p className="text-xs text-amber-900 font-semibold">
                  با نوشتن تجربیات در تلگرام فروم، آپلود مدارک اداری در صندوق امانات یا تایید باربری همسفران، امتیاز کسب کنید و کد تخفیف مشاوره دریافت کنید.
                </p>
              </div>
              <button
                onClick={() => { setActiveSection("profile"); }}
                className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-black px-4 py-2.5 rounded-xl block cursor-pointer shrink-0"
              >
                مشاهده چالش‌ها و جوایز من
              </button>
            </div>

            {/* Magazine and Community Articles Block ("نبض اسپانیا") */}
            <section className="space-y-5 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>

              <div className="flex justify-between items-end mb-6 pt-1">
                <div className="text-right">
                  <h3 className="font-black text-slate-800 text-lg">
                    نبض اسپانیا (مجله و اخبار کارهای اداری)
                  </h3>
                  <p className="text-xs text-slate-400 font-semibold">
                    دانستنی‌های تاییدشده، اخبار و کدهای اقامتی کشور ماتادورها
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {articles.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => setActiveArticle(art)}
                    className="bg-slate-50/60 border border-slate-200 rounded-2xl overflow-hidden hover:bg-white hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div>
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={art.imageUrl}
                          alt={art.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                        />
                        <span className="absolute top-2.5 right-2 aic-badge text-[9px] bg-slate-900/80 text-white font-bold px-2 py-0.5 rounded">
                          {art.category}
                        </span>
                      </div>

                      <div className="p-4 text-right space-y-2">
                        <h4 className="font-bold text-slate-800 text-xs sm:text-sm leading-snug line-clamp-2 h-11 group-hover:text-red-600 transition-colors">
                          {art.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 font-medium line-clamp-2">
                          {art.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 pt-0 text-right flex justify-between items-center text-[10px] text-red-600 font-extrabold border-t border-slate-100 mt-2">
                      <span>{art.readTime}</span>
                      <span className="flex items-center gap-1 hover:underline">
                        مطالعه کامل مقاله{" "}
                        <ArrowRight className="w-3.5 h-3.5 -scale-x-100" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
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
            <IntegrationAcademy onChallengeComplete={(pts, reason) => addEspanaPoints(pts, reason)} />

            {/* GAMIFICATION INTERACTIVE CENTER */}
            <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-amber-500 via-yellow-400 to-amber-500"></div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-5 text-right w-full">
                <div>
                  <h3 className="font-extrabold text-slate-800 text-lg">باشگاه همسفران طلایی؛ درگاه امتیاز اسپانیا! 🎖️</h3>
                  <p className="text-xs text-slate-500 font-medium mt-1">امتیازهای خود را با خدمات داوطلبانه افزایش داده و کوپن تخفیف مشاورین بگیرید</p>
                </div>

                <div className="bg-amber-100 border-2 border-amber-300 text-amber-950 px-5 py-3 rounded-2xl text-center shadow-xs shrink-0">
                  <span className="text-xl font-black font-mono block">{espanaPoints}</span>
                  <span className="text-[10px] font-black">کل امتیازهای فعال</span>
                </div>
              </div>

              {/* Challenges list */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-4">
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-right flex justify-between items-start">
                  <button
                    onClick={() => addEspanaPoints(15, "بازدید از راهنمای زباله‌ها")}
                    className="text-[10px] bg-indigo-650 text-white font-bold px-2 py-1 rounded cursor-pointer"
                  >
                    انجام مأموریت
                  </button>
                  <div>
                    <h5 className="font-black text-slate-800 text-xs text-emerald-700">دپوی تفکیک زباله</h5>
                    <p className="text-[10px] text-slate-400 font-semibold mt-1">مطالعه قوانین زباله شهرداری</p>
                    <span className="text-[10px] text-amber-600 font-extrabold mt-1 block">۱۵+ امتیاز اسپانیا</span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-right flex justify-between items-start">
                  <button
                    onClick={() => addEspanaPoints(25, "ارسال نظر برای خدمات پزشکان بومی")}
                    className="text-[10px] bg-indigo-650 text-white font-bold px-2 py-1 rounded cursor-pointer"
                  >
                    انجام مأموریت
                  </button>
                  <div>
                    <h5 className="font-black text-slate-800 text-xs text-emerald-700">ثبت دیدگاه معتبر</h5>
                    <p className="text-[10px] text-slate-400 font-semibold mt-1">ثبت نظر برای یک کسب‌وکار بومی</p>
                    <span className="text-[10px] text-amber-600 font-extrabold mt-1 block">۲۵+ امتیاز اسپانیا</span>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-right flex justify-between items-start">
                  <button
                    disabled={espanaPoints < 300}
                    onClick={() => {
                      if (espanaPoints >= 300) {
                        setEspanaPoints(prev => prev - 300);
                        alert("🎉 کوپن طلایی تخفیف فعال شد! کد تخفیف شما: JURADO_ESPANYA_2026 هدیه انحصاری مترجم رسمی قسم داده شده مادرید.");
                      }
                    }}
                    className={`text-[10px] font-bold px-2 py-1 rounded cursor-pointer ${
                      espanaPoints >= 300 ? "bg-amber-600 text-white hover:bg-amber-700" : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    طرح مطالبه تخفیف
                  </button>
                  <div>
                    <h5 className="font-black text-slate-800 text-xs">مطالبه کوپن تخفیف ۲۰٪</h5>
                    <p className="text-[10px] text-slate-400 font-semibold mt-1">نیاز به حداقل ۳۰۰ امتیاز اسپانیا</p>
                  </div>
                </div>
              </div>
            </div>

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

      {/* Unified professional footer */}
      <footer className="bg-stone-900/80 backdrop-blur-lg border-t border-stone-800/60 text-stone-400 mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-right">
            <img 
              src={spainIranLogo} 
              className="w-12 h-12 rounded-full border border-white/10 object-cover shadow-sm shrink-0" 
              alt="لوگو اسپانیانشین" 
              referrerPolicy="no-referrer" 
            />
            <div>
              <h4 className="font-extrabold text-sm text-stone-200">
                اسپانیانشین (درگاه ایرانیان مقیم اسپانیا)
              </h4>
              <p className="text-[10px] text-stone-500 font-semibold mt-1">
                کلیه حقوق محفوظ است © ۲۰۲۶. ساخته شده متناسب با نیازهای
                فارسی‌زبانان.
              </p>
            </div>
          </div>
          <div className="flex gap-4 text-xs font-semibold">
            <a
              href="mailto:support@espanyanexen.com"
              className="hover:text-amber-500 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" /> پشتیبانی پرتال
            </a>
            <span className="text-stone-700">|</span>
            <span className="text-[10px] text-stone-500 font-mono">
              APP_URL:{" "}
              {(import.meta as any).env.VITE_APP_URL || "espanyanexen.es"}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
