import React, { useState } from "react";
import {
  BookOpen,
  Scale,
  ExternalLink,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  FileText,
  Landmark,
  HelpCircle,
  ArrowLeft,
  Calendar,
  Coins,
  Laptop,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface SpainGeoKnowledgeHubProps {
  onNavigate?: (sectionId: string) => void;
}

const BLUF_ANSWERS = [
  {
    id: "q-nie-tie-nif",
    question: "تفاوت NIE، TIE و NIF چیست و آیا داشتن NIE به معنی اقامت است؟",
    bluf: "NIE مخفف Número de Identidad de Extranjero و شماره شناسایی اختصاصی اتباع خارجی برای امور اداری، بانکی و محضری است؛ دریافت NIE به‌تنهایی به معنای داشتن مجوز اقامت یا کار نیست. TIE کارت فیزیکی اقامت دارای عکس و اثر انگشت است و NIF شناسه مالیاتی نزد سازمان Agencia Tributaria محسوب می‌شود.",
    lawRef: "منبع: Policía Nacional & Ministerio de Inclusión (RD 1155/2024)",
  },
  {
    id: "q-digital-nomad",
    question: "آیا با ویزای دیجیتال نومد اسپانیا می‌توان برای خانواده اقامت گرفت؟",
    bluf: "بله، بر اساس قانون استارتاپ‌ها (Ley 14/2013)، دارندگان ویزا یا اقامت دیجیتال نومد اسپانیا می‌توانند هم‌زمان یا پس از تایید پرونده، برای همسر و فرزندان وابسته درخواست اقامت همراه ثبت کنند. احراز تمکن مالی تکمیلی، رابطه خانوادگی رسمی و بیمه درمانی معتبر مطابق مقررات جاری الزامی است.",
    lawRef: "منبع: Ley 14/2013 / Unidad de Grandes Empresas (UGE-CE)",
  },
  {
    id: "q-non-lucrative",
    question: "آیا اقامت تمکن مالی اسپانیا (Non-Lucrative) اجازه کار می‌دهد؟",
    bluf: "خیر، اقامت تمکن مالی اسپانیا اصولاً بدون مجوز فعالیت شغلی صادر می‌شود و متقاضی باید منابع مالی کافی یا درآمد غیرفعال خارج از اشتغال در اسپانیا ارائه دهد. در صورت تمایل به اشتغال در آینده، تغییر وضعیت اقامت مطابق مقررات Real Decreto 1155/2024 در اداره Extranjería بررسی می‌شود.",
    lawRef: "منبع: Ministerio de Inclusión & Real Decreto 1155/2024",
  },
  {
    id: "q-beckham-law",
    question: "قانون مالیاتی بکهام (Beckham Law) برای چه کسانی قابل استفاده است؟",
    bluf: "رژیم ویژه مالیاتی بکهام به افراد واجد شرایطی که در ۵ سال گذشته مقیم مالیاتی اسپانیا نبوده‌اند و به واسطه قرارداد کاری اسپانیایی یا مجوز دیجیتال نومد به اسپانیا نقل مکان می‌کنند اجازه می‌دهد در صورت تایید Agencia Tributaria بر درآمد مشمول داخل اسپانیا نرخ ویژه بپردازند؛ تشخیص نهایی به شرایط فردی بستگی دارد.",
    lawRef: "منبع: Agencia Tributaria (IRPF / Modelo 149)",
  },
];

const COMPARISON_ROWS = [
  {
    route: "دیجیتال نومد (Digital Nomad)",
    legalBasis: "Ley 14/2013 (UGE-CE)",
    purpose: "فعالیت دورکاری واجد شرایط برای شرکت یا مشتریان خارج از اسپانیا",
    workRight: "مجاز برای کارفرمای خارجی و تا سقف مجاز در اسپانیا طبق قانون",
    financialProof: "درآمد مستمر واجد شرایط و سابقه شغلی/قراردادی معتبر",
    family: "امکان همراهی همسر و فرزندان با احراز تمکن اضافه",
  },
  {
    route: "تمکن مالی (Non-Lucrative)",
    legalBasis: "LO 4/2000 & RD 1155/2024",
    purpose: "اقامت بدون انجام فعالیت شغلی یا حرفه‌ای در اسپانیا",
    workRight: "اصولاً بدون اجازه کار در خاک اسپانیا",
    financialProof: "منابع مالی یا درآمد غیرفعال کافی مطابق شاخص IPREM سال جاری",
    family: "امکان الحاق یا همراهی خانواده طبق ضوابط مالی",
  },
  {
    route: "اقامت تحصیلی (Estancia por Estudios)",
    legalBasis: "RD 1155/2024",
    purpose: "تحصیل تمام‌وقت در دانشگاه یا مرکز آموزشی رسمی",
    workRight: "امکان کار پاره وقت دانشجویی طبق سقف قانونی ساعت هفتگی",
    financialProof: "پذیرش تحصیلی + تمکن معیشتی ماهانه و بیمه درمانی کامل",
    family: "امکان همراهی خانواده در مقاطع و شرایط مقرر قانونی",
  },
  {
    route: "خوداشتغالی و شرکت (Autónomo / SL)",
    legalBasis: "Ley 14/2013 & LO 4/2000",
    purpose: "راه‌اندازی کسب‌وکار، فریلنسری یا ثبت شرکت SL در اسپانیا",
    workRight: "مجوز فعالیت تجاری و ثبت در Seguridad Social",
    financialProof: "طرح توجیهی اقتصادی تاییدشده + سرمایه و توان مالی اجرایی",
    family: "امکان درخواست اقامت همراهان طبق مقررات اقامتی",
  },
];

const SPANISH_ENTITIES = [
  { term: "NIE", meaning: "شماره شناسایی اتباع خارجی (فاقد اعتبار اقامتی به‌تنهایی)" },
  { term: "TIE", meaning: "کارت فیزیکی شناسایی اقامت اتباع خارجی (دارای چیپ و عکس)" },
  { term: "NIF", meaning: "شناسه مالیاتی اشخاص حقیقی و حقوقی نزد اداره مالیات" },
  { term: "Empadronamiento", meaning: "ثبت رسمی آدرس محل سکونت در شهرداری (Padrón Municipal)" },
  { term: "Cita Previa", meaning: "سامانه نوبت‌گیری اینترنتی برای ادارات پلیس و مهاجرت" },
  { term: "Extranjería", meaning: "اداره امور اتباع خارجی و بررسی پرونده‌های اقامتی" },
  { term: "Cl@ve / Certificado Digital", meaning: "گواهی امضای الکترونیکی برای انجام آنلاین امور دولتی و مالیاتی" },
  { term: "IRPF / IRNR", meaning: "مالیات بر درآمد مقیمان (IRPF) و غیرمقیمان مالیاتی (IRNR)" },
  { term: "Modelo 100 / 720", meaning: "اظهارنامه سالانه مالیات بر درآمد (۱۰۰) و گزارش دارایی خارج (۷۲۰)" },
  { term: "Homologación", meaning: "معادل‌سازی رسمی مدارک دانشگاهی نزد وزارت علوم اسپانیا" },
  { term: "Tarjeta Sanitaria", meaning: "کارت دسترسی به خدمات درمانی و پزشک خانواده (Seguridad Social)" },
  { term: "Arraigo", meaning: "انواع مجوز اقامت مبتنی بر شرایط مقرر قانونی و استقرار" },
];

const OFFICIAL_SPAIN_SOURCES = [
  {
    title: "وزارت مهاجرت و شمول اجتماعی اسپانیا",
    domain: "inclusion.gob.es/web/migraciones",
    url: "https://www.inclusion.gob.es/web/migraciones",
    scope: "فرم‌های رسمی EX، دستورالعمل‌های اقامت و قوانین مهاجرتی",
  },
  {
    title: "روزنامه رسمی قوانین اسپانیا (BOE)",
    domain: "boe.es",
    url: "https://www.boe.es",
    scope: "متن قوانین لازم‌الاجرا مانند Ley 14/2013 و RD 1155/2024",
  },
  {
    title: "پلیس ملی اسپانیا (Cita و Tasa 790-012)",
    domain: "policia.es",
    url: "https://www.policia.es",
    scope: "صدور کارت TIE، انگشت‌نگاری و پرداخت عوارض پلیس",
  },
  {
    title: "سازمان امور مالیاتی اسپانیا (Agencia Tributaria)",
    domain: "sede.agenciatributaria.gob.es",
    url: "https://sede.agenciatributaria.gob.es",
    scope: "مالیات IRPF، قانون بکهام، IVA و مدل‌های ۱۰۰ و ۷۲۰",
  },
  {
    title: "سازمان تأمین اجتماعی (Seguridad Social)",
    domain: "seg-social.es",
    url: "https://www.seg-social.es",
    scope: "ثبت‌نام Autónomo، شماره تأمین اجتماعی و حقوق کار",
  },
  {
    title: "پورتال خدمات الکترونیک و وزارت خارجه",
    domain: "administracion.gob.es | exteriores.gob.es",
    url: "https://administracion.gob.es",
    scope: "اخذ Cita Previa، امور کنسولی و مدارک رسمی",
  },
];

const FAQ_ITEMS = [
  {
    q: "آیا داشتن شماره NIE به معنی داشتن اقامت قانونی در اسپانیاست؟",
    a: "خیر. NIE یک شماره شناسایی اداری و مالی است که برای اموری مثل افتتاح حساب یا قرارداد ضروری است، اما به‌تنهایی مجوز اقامت یا کار محسوب نمی‌شود. وضعیت اقامتی شما بر اساس کارت TIE یا برگه‌های رسمی Extranjería تعیین می‌گردد.",
  },
  {
    q: "آیا دانشجو می‌تواند پس از تحصیل نوع اقامت خود را تغییر دهد؟",
    a: "بله، مطابق قوانین جاری و چارچوب Real Decreto 1155/2024، دانشجویان در صورت داشتن پیشنهاد شغلی واجد شرایط، راه‌اندازی کسب‌وکار یا احراز شرایط مسیرهای اقامتی دیگر می‌توانند درخواست تغییر وضعیت (Modificación) ثبت کنند؛ جزئیات دقیق باید در زمان اقدام بررسی شود.",
  },
  {
    q: "تفاوت اقامت مهاجرتی و اقامت مالیاتی در اسپانیا چیست؟",
    a: "اقامت مهاجرتی به مجوز حضور قانونی (TIE) مربوط است، اما اقامت مالیاتی معمولاً بر اساس حضور بیش از ۱۸۳ روز در سال تقویمی یا مرکز منافع اقتصادی در اسپانیا تعریف می‌شود و تعیین‌کننده تعهد پرداخت IRPF است.",
  },
  {
    q: "آیا نرخ مالیات IRPF در تمام شهرهای اسپانیا یکسان است؟",
    a: "خیر. مالیات بر درآمد در اسپانیا ترکیبی از بخش کشوری (Estatal) و بخش منطقه‌ای (Autonómica) است؛ بنابراین بسته به منطقه خودمختار (مانند مادرید، کاتالونیا یا والنسیا) و سطح درآمد، نرخ نهایی متفاوت خواهد بود.",
  },
  {
    q: "برای دریافت کارت TIE پس از ورود به اسپانیا چه مراحلی باید طی شود؟",
    a: "ابتدا ثبت آدرس در شهرداری (Empadronamiento)، دریافت نوبت پلیس (Cita Previa)، تکمیل فرم EX-17، پرداخت فیش Tasa 790-012 و حضور برای انگشت‌نگاری (Toma de Huellas) الزامی است؛ کارت فیزیکی معمولاً طی چند هفته با شماره Lote قابل تحویل می‌شود.",
  },
];

export default function SpainGeoKnowledgeHub({
  onNavigate,
}: SpainGeoKnowledgeHubProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-8 text-right"
      dir="rtl"
      aria-label="مرجع دانش تخصصی مهاجرت، اقامت و مالیات اسپانیا"
    >
      {/* هدر مرجع + متادیتای اعتبارسنجی E-E-A-T */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5 text-red-600" />
            <span>دانشنامه مرجع اسپانیا‌نشین (Spain-Neshin | Spain-iran.ir)</span>
          </div>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900">
            مرجع تخصصی قوانین اقامت، NIE/TIE، مالیات و زندگی در اسپانیا
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-semibold max-w-3xl leading-relaxed">
            پاسخ‌های دقیق، ساختاریافته و مستند به قوانین رسمی دولت اسپانیا برای تصمیم‌گیری آگاهانه از اولین قدم مهاجرت تا استقرار کامل.
          </p>
        </div>

        {/* E-E-A-T Verification Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1.5 shrink-0 min-w-[250px]">
          <div className="flex items-center gap-2 text-xs font-black text-slate-900">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>تحریریه حقوقی و اقامتی اسپانیا‌نشین</span>
          </div>
          <div className="text-[11px] text-slate-600 font-bold">
            آخرین بررسی حقوقی و محتوایی: <span className="text-indigo-700">نوامبر ۲۰۲۶</span>
          </div>
          <div className="text-[10px] text-slate-500 font-semibold">
            منابع پایه: BOE، Ministerio de Inclusión، Agencia Tributaria
          </div>
        </div>
      </div>

      {/* فهرست مطالب پرشی (Table of Contents) */}
      <nav
        aria-label="فهرست مطالب مرجع اسپانیا"
        className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-2"
      >
        <span className="text-xs font-black text-slate-800 ml-2 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-red-600" />
          <span>فهرست مطالب:</span>
        </span>
        {[
          { href: "#geo-bluf", label: "۱. پاسخ‌های سریع و دقیق (Q&A)" },
          { href: "#geo-compare", label: "۲. مقایسه مسیرهای اقامتی" },
          { href: "#geo-entities", label: "۳. واژه‌نامه اصطلاحات اسپانیایی" },
          { href: "#geo-sources", label: "۴. مراجع رسمی دولت اسپانیا" },
          { href: "#geo-faq", label: "۵. پرسش‌های متداول" },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-[11px] font-bold bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-200 hover:border-red-200 px-3 py-1.5 rounded-xl transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* بخش ۱: بلوک‌های BLUF پرسش و پاسخ */}
      <div id="geo-bluf" className="space-y-4 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-600" />
          <span>پاسخ‌های دقیق و قابل استناد به پرسش‌های کلیدی مهاجرت به اسپانیا</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BLUF_ANSWERS.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <h4 className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                  {item.question}
                </h4>
                <p className="text-xs text-slate-700 font-semibold leading-relaxed">
                  {item.bluf}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200/70 text-[10px] font-mono font-bold text-indigo-700">
                {item.lawRef}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* بخش ۲: جدول مقایسه‌ای مسیرهای اقامت */}
      <div id="geo-compare" className="space-y-4 scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-red-600" />
            <span>مقایسه ساختاریافته مسیرهای اصلی اقامت اسپانیا</span>
          </h3>
          <span className="text-[11px] font-bold text-slate-500">
            منطبق بر قوانین جاری (مبالغ دقیق هر سال از BOE و وزارت مهاجرت استعلام شود)
          </span>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-right border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-3.5 font-black">مسیر اقامتی</th>
                <th className="p-3.5 font-black">مبنای قانونی</th>
                <th className="p-3.5 font-black">هدف و کاربری</th>
                <th className="p-3.5 font-black">مجوز کار</th>
                <th className="p-3.5 font-black">اثبات منابع مالی</th>
                <th className="p-3.5 font-black">اقامت خانواده</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {COMPARISON_ROWS.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-black text-slate-900 whitespace-nowrap">
                    {row.route}
                  </td>
                  <td className="p-3.5 font-mono text-[11px] font-bold text-indigo-700 whitespace-nowrap" dir="ltr">
                    {row.legalBasis}
                  </td>
                  <td className="p-3.5 text-slate-700 font-semibold leading-relaxed">
                    {row.purpose}
                  </td>
                  <td className="p-3.5 text-slate-700 font-semibold leading-relaxed">
                    {row.workRight}
                  </td>
                  <td className="p-3.5 text-slate-700 font-semibold leading-relaxed">
                    {row.financialProof}
                  </td>
                  <td className="p-3.5 text-slate-700 font-semibold leading-relaxed">
                    {row.family}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* بخش ۳: واژه‌نامه اصطلاحات تخصصی اسپانیا */}
      <div id="geo-entities" className="space-y-4 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>اصطلاحات کلیدی اداری، حقوقی و مالیاتی اسپانیا (Spanish Semantic Entities)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {SPANISH_ENTITIES.map((ent, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-1"
            >
              <span className="font-mono font-black text-xs text-indigo-700" dir="ltr">
                {ent.term}
              </span>
              <span className="text-[11.5px] font-semibold text-slate-700 leading-relaxed">
                {ent.meaning}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* بخش ۴: مراجع رسمی دولت اسپانیا */}
      <div id="geo-sources" className="space-y-4 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <Landmark className="w-5 h-5 text-amber-600" />
          <span>سلسله‌مراتب منابع رسمی و دولتی اسپانیا (مراجع استناد)</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {OFFICIAL_SPAIN_SOURCES.map((src, idx) => (
            <a
              key={idx}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all flex flex-col justify-between gap-2 group"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-black text-slate-900 group-hover:text-indigo-700">
                  {src.title}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 shrink-0 mt-0.5" />
              </div>
              <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                {src.scope}
              </p>
              <span className="text-[10px] font-mono font-bold text-indigo-600" dir="ltr">
                {src.domain}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* بخش ۵: پرسش‌های متداول (FAQ) */}
      <div id="geo-faq" className="space-y-4 scroll-mt-24">
        <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-red-600" />
          <span>پرسش‌های متداول اقامت، مالیات و اداری اسپانیا (FAQ)</span>
        </h3>
        <div className="space-y-2.5">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-4 text-right flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-black text-slate-900">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${
                      isOpen ? "rotate-180 text-red-600" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-1 text-xs text-slate-700 font-semibold leading-relaxed border-t border-slate-200/60 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* سلب مسئولیت YMYL و CTA داخلی مرتبط */}
      <div className="p-5 rounded-2xl bg-gradient-to-l from-slate-900 via-slate-950 to-indigo-950 text-white space-y-4">
        <div className="flex items-start gap-2.5 text-xs text-amber-200 font-semibold leading-relaxed">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p>
            <strong>تذکر حقوقی (YMYL):</strong> مطالب اسپانیا‌نشین (Spain-iran.ir) جنبه اطلاع‌رسانی تخصصی دارد و جایگزین مشاوره حقوقی رسمی برای پرونده شخصی نیست. مبلغ تمکن مالی، نرخ عوارض سفارت و شرایط دقیق هر مسیر باید در زمان اقدام از مراجع رسمی اسپانیا استعلام شود.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
          <div className="text-xs text-slate-300 font-bold">
            برای اقدام عملی از ابزارهای تخصصی اسپانیا‌نشین استفاده کنید:
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate?.("admin_cita")}
              className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>فرم‌ها و Cita Previa</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.("nomad")}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Laptop className="w-3.5 h-3.5" />
              <span>مسیر دیجیتال نومد</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.("finance_tax")}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>محاسبه مالیات و Beckham</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.("immigration")}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-black text-xs flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <span>انواع اقامت اسپانیا</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
