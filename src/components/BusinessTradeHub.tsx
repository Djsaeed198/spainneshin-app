import React, { useState } from "react";
import {
  Building2,
  Globe2,
  TrendingUp,
  FileText,
  Briefcase,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  ExternalLink,
  Users,
  Award,
  Euro,
  MapPin,
  Clock,
  Scale,
  Landmark,
  Truck,
  Container,
  Plane,
  Ship,
  Warehouse,
  BadgeCheck,
  AlertTriangle,
  BookOpen,
  Handshake,
  FileSignature,
  Gavel,
  Stamp,
  Download,
  QrCode,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/* ------------------------------------------------------------------ */
/*  Types & Interfaces                                                */
/* ------------------------------------------------------------------ */

interface BusinessTradeHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

type ActiveTab = "company_creation" | "import_export" | "fairs" | "contracts";

/* ------------------------------------------------------------------ */
/*  Images (Unsplash)                                                 */
/* ------------------------------------------------------------------ */

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=1200&q=80&auto=format&fit=crop",
  companyCreation:
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80&auto=format&fit=crop",
  importExport:
    "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80&auto=format&fit=crop",
  fairs:
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80&auto=format&fit=crop",
  contracts:
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80&auto=format&fit=crop",
};

/* ------------------------------------------------------------------ */
/*  Component                                                         */
/* ------------------------------------------------------------------ */

export default function BusinessTradeHub({
  onPointsAdded,
}: BusinessTradeHubProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("company_creation");

  /* ------------------------- Company Steps (2026) ------------------------- */
  const companySteps = [
    {
      step: 1,
      title: "گواهی انحصار نام شرکت",
      subtitle: "Certificado Negativo de Denominación",
      desc: "درخواست استعلام نام از ثبت شرکت‌های مرکزی (Registro Mercantil Central). ثبت تا ۵ نام پیشنهادی برای انتخاب یک نام بدون تعارض.",
      icon: FileSignature,
      link: "https://www.rmc.es/DenominacionesSociales.aspx",
      linkLabel: "ثبت نام آنلاین در RMC",
    },
    {
      step: 2,
      title: "افتتاح حساب بانکی و سرمایه اولیه",
      subtitle: "Capital Social",
      desc: "طبق Ley 18/2022 (Crea y Crece)، حداقل سرمایه SL به ۱ یورو کاهش یافت. اما با کمتر از ۳,۰۰۰ یورو، ۲۰٪ سود سالانه باید به ذخیره قانونی تخصیص یابد و در صورت انحلال، شرکا مسئولیت تضامنی تا ۳,۰۰۰ یورو دارند.",
      icon: Euro,
      link: "https://www.boe.es/buscar/act.php?id=BOE-A-2022-15818",
      linkLabel: "متن کامل Ley 18/2022 در BOE",
    },
    {
      step: 3,
      title: "امضای اساسنامه نزد دفتر اسناد رسمی",
      subtitle: "Escritura Pública Notarial",
      desc: "تنظیم اساسنامه (Estatutos Sociales)، تعیین مدیرعامل (Administrador Único) و امضای رسمی نزد نوتر با پاسپورت یا کارت اقامت تمام شرکا.",
      icon: Stamp,
      link: "https://www.notariado.org/portal/",
      linkLabel: "جستجوی دفتر اسناد رسمی",
    },
    {
      step: 4,
      title: "اخذ NIF موقت و ثبت نهایی در BORME",
      subtitle: "NIF Provisional y Registro",
      desc: "ثبت در اداره مالیات (Hacienda Modelo 036)، اخذ NIF موقت و نهایی، و ثبت در روزنامه رسمی ثبت شرکت‌ها (BORME).",
      icon: Landmark,
      link: "https://sede.agenciatributaria.gob.es/Sede/procedimientos/G322.shtml",
      linkLabel: "ثبت‌نام در AEAT",
    },
  ];

  /* ------------------------- Tax Rates 2026 ------------------------- */
  const taxRates = [
    {
      label: "نرخ عمومی مالیات بر درآمد شرکت‌ها (IS)",
      rate: "۲۵٪",
      note: "نرخ استاندارد برای اکثر شرکت‌ها",
    },
    {
      label: "استارتاپ‌های نوپا (Empresas Emergentes)",
      rate: "۱۵٪",
      note: "برای ۴ دوره مالی اول با پایه مالیاتی مثبت",
    },
    {
      label: "شرکت‌های تازه تاسیس (ENC)",
      rate: "۱۵٪",
      note: "برای ۲ دوره مالی اول با پایه مالیاتی مثبت",
    },
    {
      label: "میکروشرکت‌ها (INCN < ۱M€) — تا ۵۰,۰۰۰€",
      rate: "۱۹٪",
      note: "در سال ۲۰۲۶ کاهش یافته است",
    },
  ];

  /* ------------------------- Import/Export Data ------------------------- */
  const eoriInfo = {
    title: "کد شناسه اقتصادی گمرک (Número EORI)",
    desc: "برای هرگونه ورود و خروج محموله تجاری به قلمرو گمرکی اسپانیا، اخذ کد EORI از اداره مالیات (AEAT Aduanas) الزامی است. برای فعالان مستقر در اسپانیا، کد EORI از پیشوند ES + NIF تشکیل می‌شود (مثال: ESB12345678).",
    link: "https://www3.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/folleto-actividades-economicas/1-declaracion-censal/1_6-numero-registro-identificacion-operadores-eori.html",
    linkLabel: "راهنمای رسمی AEAT برای EORI",
  };

  const soivreInfo = {
    title: "قرنطینه و استانداردهای بهداشتی (SOIVRE)",
    desc: "از ۱۲ آوریل ۲۰۲۶، برنامه کنترل تقویت‌شده SOIVRE برای واردات و صادرات محصولات منتخب اعمال می‌شود. این کنترل‌ها شامل کالاهای مصرفی (الکترونیک، منسوجات) و مواد غذایی است و ممکن است منجر به تأخیر در ترخیص گمرکی و نیاز به مدارک اضافی شود.",
    link: "https://www.chrobinson.com/en-sg/resources/insights-and-advisories/client-advisories/2026q2/04-02-26-client-advisory-eu-soivre/",
    linkLabel: "جزئیات برنامه جدید SOIVRE ۲۰۲۶",
  };

  /* ------------------------- Trade Fairs 2026 ------------------------- */
  const fairsList = [
    {
      name: "کنگره جهانی موبایل (MWC Barcelona)",
      location: "Fira Gran Via، بارسلونا",
      date: "۲ تا ۵ مارس ۲۰۲۶",
      industry: "فناوری اطلاعات، مخابرات و هوش مصنوعی",
      desc: "بزرگ‌ترین گردهمایی ارتباطات و نوآوری جهان با حضور بیش از ۱۰۹,۰۰۰ متخصص از سراسر دنیا.",
      website: "https://www.mwcbarcelona.com/",
      icon: Plane,
    },
    {
      name: "نمایشگاه بین‌المللی صنایع غذایی (Alimentaria Barcelona)",
      location: "Fira de Barcelona",
      date: "۲۳ تا ۲۶ مارس ۲۰۲۶",
      industry: "مواد غذایی، خشکبار، زعفران و صنایع بسته‌بندی",
      desc: "فرصتی بی‌نظیر برای صادرکنندگان پسته، زعفران و محصولات ایرانی جهت عقد قرارداد با سوپرمارکت‌های زنجیره‌ای اروپا.",
      website: "https://www.alimentaria.com/",
      icon: Container,
    },
    {
      name: "نمایشگاه بین‌المللی گردشگری فیتور (FITUR Madrid)",
      location: "IFEMA Madrid",
      date: "۲۱ تا ۲۵ ژانویه ۲۰۲۶",
      industry: "گردشگری، هتلداری و خطوط هوایی",
      desc: "بزرگ‌ترین نمایشگاه صنعت گردشگری کشورهای ایبرو-آمریکایی و اروپا با حضور پاویون‌های رسمی گردشگری.",
      website: "https://www.ifema.es/en/fitur",
      icon: Globe2,
    },
    {
      name: "نمایشگاه بین‌المللی لجستیک و زنجیره تأمین (SIL Barcelona)",
      location: "Fira de Barcelona",
      date: "۳ تا ۵ ژوئن ۲۰۲۶",
      industry: "لجستیک، حمل‌ونقل و انبارداری",
      desc: "بزرگ‌ترین رویداد لجستیک در جنوب اروپا با تمرکز بر نوآوری، دیجیتالی‌سازی و پایداری زنجیره تأمین.",
      website: "https://www.silbcn.com/",
      icon: Truck,
    },
    {
      name: "نمایشگاه بین‌المللی خودروهای تجاری (FIAA Madrid)",
      location: "IFEMA Madrid",
      date: "۲۲ تا ۲۴ سپتامبر ۲۰۲۶",
      industry: "خودروهای تجاری، اتوبوس و کامیون",
      desc: "نمایشگاه تخصصی خودروهای تجاری با حضور برندهای پیشرو و فرصت‌های B2B در حوزه حمل‌ونقل عمومی.",
      website: "https://www.ifema.es/en/fiaa",
      icon: Ship,
    },
    {
      name: "نمایشگاه مواد غذایی و نوشیدنی (Salón Gourmets Madrid)",
      location: "IFEMA Madrid",
      date: "۱۳ تا ۱۶ آوریل ۲۰۲۶",
      industry: "غذای لوکس، محصولات ارگانیک و نوشیدنی",
      desc: "نمایشگاه تخصصی محصولات غذایی لوکس و باکیفیت با حضور خریداران بین‌المللی از سراسر اروپا.",
      website: "https://www.salon-gourmets.com/",
      icon: Award,
    },
  ];

  /* ------------------------- Contract Data ------------------------- */
  const contractTypes = [
    {
      title: "قرارداد نمایندگی فروش",
      subtitle: "Contrato de Agencia Comercial",
      desc: "مطابق با Ley 12/1992، نماینده تجاری مستقل به نمایندگی از یک شرکت فعالیت می‌کند. این قرارداد شامل حق انحصار فروش، کمیسیون و شرایط فسخ است.",
      icon: Handshake,
      link: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-12300",
      linkLabel: "متن کامل Ley 12/1992",
    },
    {
      title: "قرارداد توزیع کالا",
      subtitle: "Contrato de Distribución",
      desc: "توزیع‌کننده به نام خود و به حساب خود کالا خریداری و مجدداً می‌فروشد. این قرارداد تحت اصول آزادی قراردادی (اصل ۱۲۵۵ قانون مدنی) تنظیم می‌شود و شامل تعهدات خرید و قیمت‌گذاری است.",
      icon: Truck,
      link: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763",
      linkLabel: "قانون مدنی اسپانیا (Código Civil)",
    },
    {
      title: "قرارداد محرمانگی",
      subtitle: "Acuerdo de Confidencialidad (NDA)",
      desc: "برای حفاظت از اطلاعات تجاری حساس در مذاکرات B2B. بر اساس اصل آزادی قراردادی و رویه قضایی، طرفین می‌توانند شرایط و مدت محرمانگی را تعیین کنند.",
      icon: ShieldCheck,
      link: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-8544",
      linkLabel: "قانون حق رقابت (Ley 3/1991)",
    },
  ];

  return (
    <article className="space-y-8 text-right" dir="rtl" aria-label="هاب تجارت و بازرگانی اسپانیا">
      {/* ============ Header Banner ============ */}
      <header className="relative bg-gradient-to-br from-slate-900 via-cyan-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-cyan-500/20 shadow-2xl overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMAGES.hero})` }}
          aria-hidden="true"
        />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 text-xs font-black">
              <Building2 className="w-4 h-4 text-cyan-400" />
              <span>ماژول دهم: تجارت، بازرگانی B2B و ثبت شرکت در اسپانیا — به‌روزرسانی ۲۰۲۶</span>
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight">
              ثبت شرکت SL، صادرات و واردات (Aduanas) و نمایشگاه‌های تجاری Fira / IFEMA
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              راهبر جامع کارآفرینی و مبادلات بازرگانی ایران-اسپانیا؛ از تاسیس سریع شرکت مسئولیت محدود (Sociedad Limitada)، ترخیص گمرکی، کدهای اقتصادی EORI تا حضور در بزرگ‌ترین رویدادهای B2B مادرید و بارسلونا.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Ley Crea y Crece", "Ley 18/2022", "Modelo 036", "EORI", "SOIVRE 2026"].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] bg-white/10 border border-white/10 text-slate-300 px-2.5 py-1 rounded-lg font-mono font-bold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[180px]">
            <span className="text-[10px] text-cyan-300 block font-black">مالیات بر درآمد شرکت‌ها (IS)</span>
            <span className="text-lg font-black font-mono text-white mt-1 block">۲۵٪ / ۱۵٪</span>
            <span className="text-[9.5px] text-slate-300 block mt-1">نرخ عمومی / استارتاپ‌ها</span>
            <div className="mt-2 flex items-center justify-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">طبق آخرین اصلاحات ۲۰۲۶</span>
            </div>
          </div>
        </div>

        {/* ============ Sub-Tabs Navigation ============ */}
        <nav className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10" aria-label="تب‌های ماژول تجارت">
          {[
            { id: "company_creation" as ActiveTab, label: "ثبت شرکت SL", icon: Building2 },
            { id: "import_export" as ActiveTab, label: "گمرک و واردات (Aduanas)", icon: Globe2 },
            { id: "fairs" as ActiveTab, label: "نمایشگاه‌های تجاری", icon: Calendar },
            { id: "contracts" as ActiveTab, label: "قراردادهای تجاری", icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                aria-current={active ? "page" : undefined}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-cyan-400 text-slate-950 shadow-md scale-105"
                    : "bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* ============ Tab Content ============ */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {/* ---------- TAB 1: COMPANY CREATION ---------- */}
          {activeTab === "company_creation" && (
            <section className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
                <div className="space-y-1">
                  <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-cyan-600" />
                    <span>مراحل تاسیس شرکت با مسئولیت محدود (S.L.)</span>
                  </h2>
                  <p className="text-xs text-slate-600 font-semibold">
                    امکان سهام‌داری ۱۰۰٪ توسط اتباع خارجی بدون نیاز به شریک محلی اسپانیایی با مسئولیت محدود به میزان سرمایه.
                  </p>
                </div>

                {/* Image */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                  <img
                    src={IMAGES.companyCreation}
                    alt="ثبت شرکت و امضای اسناد در دفتر اسناد رسمی اسپانیا"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {companySteps.map((st, idx) => {
                    const Icon = st.icon;
                    return (
                      <motion.div
                        key={st.step}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5 hover:border-cyan-300 hover:shadow-md transition-all"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-full bg-cyan-100 text-cyan-800 font-black text-xs flex items-center justify-center font-mono">
                            {st.step}
                          </span>
                          <Icon className="w-4 h-4 text-cyan-600" />
                        </div>
                        <h3 className="font-black text-xs sm:text-sm text-slate-900 leading-snug">
                          {st.title}
                        </h3>
                        <span className="text-[10px] font-mono text-cyan-600 font-bold block">
                          {st.subtitle}
                        </span>
                        <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                          {st.desc}
                        </p>
                        <a
                          href={st.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[10px] text-cyan-600 font-bold hover:underline pt-1"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>{st.linkLabel}</span>
                        </a>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Tax Table */}
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <h3 className="font-black text-xs text-slate-900 flex items-center gap-2">
                    <Euro className="w-4 h-4 text-emerald-600" />
                    <span>نرخ‌های مالیات بر درآمد شرکت‌ها (Impuesto de Sociedades) در ۲۰۲۶</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {taxRates.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200"
                      >
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-slate-700">{item.label}</span>
                          <span className="text-[10px] text-slate-500 font-semibold">{item.note}</span>
                        </div>
                        <span className="font-mono font-black text-emerald-700 text-sm shrink-0 mr-2">
                          {item.rate}
                        </span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://sede.agenciatributaria.gob.es/Sede/en_gb/impuesto-sobre-sociedades/que-base-imponible-se-determina-sociedades/tipo-impositivo.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] text-cyan-600 font-bold hover:underline mt-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>جدول کامل نرخ‌های AEAT</span>
                  </a>
                </div>
              </div>
            </section>
          )}

          {/* ---------- TAB 2: IMPORT/EXPORT ---------- */}
          {activeTab === "import_export" && (
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <Globe2 className="w-5 h-5 text-cyan-600" />
                <span>قوانین گمرک اسپانیا، کد EORI و استانداردهای اتحادیه اروپا</span>
              </h2>

              {/* Image */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                <img
                  src={IMAGES.importExport}
                  alt="ترخیص گمرکی و انبار کالا در بندر اسپانیا"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* EORI Card */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <BadgeCheck className="w-4 h-4 text-cyan-600" />
                    <h3 className="font-black text-xs text-cyan-700">{eoriInfo.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                    {eoriInfo.desc}
                  </p>
                  <a
                    href={eoriInfo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-cyan-600 font-bold hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{eoriInfo.linkLabel}</span>
                  </a>
                </motion.div>

                {/* SOIVRE Card */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="p-5 bg-amber-50 rounded-2xl border border-amber-200 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <h3 className="font-black text-xs text-amber-800">{soivreInfo.title}</h3>
                  </div>
                  <p className="text-xs text-amber-900 font-semibold leading-relaxed">
                    {soivreInfo.desc}
                  </p>
                  <a
                    href={soivreInfo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] text-amber-700 font-bold hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>{soivreInfo.linkLabel}</span>
                  </a>
                </motion.div>
              </div>

              {/* Additional Info */}
              <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200 space-y-2">
                <h3 className="font-black text-xs text-indigo-900 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  نکات کلیدی برای واردکنندگان
                </h3>
                <ul className="text-[11px] text-indigo-800 space-y-1.5 font-semibold list-disc list-inside">
                  <li>کد EORI برای هرگونه عملیات گمرکی الزامی است و ظرف ۲۴ ساعت فعال می‌شود.</li>
                  <li>محصولات کشاورزی نیازمند گواهی سلامت و رعایت استانداردهای MRL اتحادیه اروپا هستند.</li>
                  <li>از ۱۲ آوریل ۲۰۲۶، کنترل‌های SOIVRE بر کالاهای مصرفی و غذایی تشدید شده است.</li>
                  <li>برای محصولات ارگانیک، گواهی‌نامه‌های اضافی اتحادیه اروپا الزامی است.</li>
                </ul>
              </div>
            </section>
          )}

          {/* ---------- TAB 3: TRADE FAIRS ---------- */}
          {activeTab === "fairs" && (
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-600" />
                <span>تقویم نمایشگاه‌های بین‌المللی شاخص در IFEMA مادرید و Fira بارسلونا (۲۰۲۶)</span>
              </h2>

              {/* Image */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                <img
                  src={IMAGES.fairs}
                  alt="نمایشگاه بین‌المللی تجاری در IFEMA مادرید"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="space-y-4">
                {fairsList.map((f, idx) => {
                  const Icon = f.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-cyan-300 hover:shadow-md transition-all space-y-2.5"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-cyan-600 shrink-0" />
                          <h3 className="font-black text-sm text-slate-900">{f.name}</h3>
                        </div>
                        <span className="text-xs font-bold text-cyan-700 bg-cyan-50 px-2.5 py-1 rounded-xl shrink-0">
                          {f.date}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 font-bold">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {f.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3" />
                          {f.industry}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-semibold leading-relaxed">{f.desc}</p>
                      <a
                        href={f.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] text-cyan-600 font-bold hover:underline pt-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>وب‌سایت رسمی نمایشگاه</span>
                      </a>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          )}

          {/* ---------- TAB 4: CONTRACTS ---------- */}
          {activeTab === "contracts" && (
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-600" />
                <span>تنظیم قراردادهای تجاری دوزبانه (Contratos Mercantiles) و خدمات داوری</span>
              </h2>

              {/* Image */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                <img
                  src={IMAGES.contracts}
                  alt="امضای قرارداد تجاری بین شرکت‌های ایرانی و اسپانیایی"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                الگوهای استاندارد قراردادهای نمایندگی فروش (Agencia Comercial)، قرارداد توزیع کالا (Distribución) و محرمانگی (NDA) مطابق با حقوق تجارت اسپانیا و اتاق بازرگانی بین‌المللی (ICC).
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {contractTypes.map((ct, idx) => {
                  const Icon = ct.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5 hover:border-cyan-300 transition-all"
                    >
                      <Icon className="w-5 h-5 text-cyan-600" />
                      <h3 className="font-black text-xs sm:text-sm text-slate-900">{ct.title}</h3>
                      <span className="text-[10px] font-mono text-cyan-600 font-bold block">
                        {ct.subtitle}
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                        {ct.desc}
                      </p>
                      <a
                        href={ct.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] text-cyan-600 font-bold hover:underline pt-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>{ct.linkLabel}</span>
                      </a>
                    </motion.div>
                  );
                })}
              </div>

              {/* Arbitration Note */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <h3 className="font-black text-xs text-slate-900 flex items-center gap-2">
                  <Scale className="w-4 h-4 text-cyan-600" />
                  خدمات داوری و حل اختلاف
                </h3>
                <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                  در صورت بروز اختلاف در قراردادهای تجاری بین‌المللی، می‌توان از خدمات داوری اتاق بازرگانی بین‌المللی (ICC) یا دادگاه داوری مادرید (Corte de Arbitraje de Madrid) استفاده کرد. درج شرط داوری در قرارداد، از هزینه‌های بالای دعاوی دادگاهی جلوگیری می‌کند.
                </p>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ============ Footer Disclaimer ============ */}
      <footer className="text-center pt-2">
        <p className="text-[9.5px] text-slate-500 font-medium">
          ⚡ اطلاعات بر اساس قوانین جاری اسپانیا (BOE 2026) · برای موارد حقوقی خاص با وکیل یا مشاور مالیاتی مشورت کنید.
        </p>
      </footer>
    </article>
  );
}