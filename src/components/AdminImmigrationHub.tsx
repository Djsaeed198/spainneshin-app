import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  ShieldCheck,
  FileText,
  Search,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Building,
  UserCheck,
  Languages,
  Stamp,
  Phone,
  Mail,
  HelpCircle,
  ChevronDown,
  ChevronLeft,
  Sparkles,
  Award,
  Globe,
  Printer,
  Image as ImageIcon,
  MapPin,
  Euro,
  Users,
  Scale,
  BookOpen,
  Landmark,
  HeartHandshake,
  Briefcase,
  Home,
  GraduationCap,
  Fingerprint,
  CreditCard,
  FileCheck,
  RefreshCw,
  Download,
  QrCode,
  X,
  FileDown,
  Info,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

/* ------------------------------------------------------------------ */
/*  انواع داده‌ها و اینترفیس‌ها                                       */
/* ------------------------------------------------------------------ */

interface AdminImmigrationHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

type SubTab =
  | "cita"
  | "nie_tie"
  | "padron"
  | "jurado"
  | "nationality"
  | "asylum";

/* ------------------------------------------------------------------ */
/*  تصاویر مرتبط با هر بخش (Unsplash – استفاده از URL مستقیم)         */
/* ------------------------------------------------------------------ */

const IMAGES = {
  heroSpain:
    "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=1200&q=80&auto=format&fit=crop",
  citaPolice:
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80&auto=format&fit=crop",
  nieTie:
    "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80&auto=format&fit=crop",
  padron:
    "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80&auto=format&fit=crop",
  jurado:
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80&auto=format&fit=crop",
  nationality:
    "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&q=80&auto=format&fit=crop",
  asylum:
    "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80&auto=format&fit=crop",
};

/* ------------------------------------------------------------------ */
/*  کامپوننت اصلی                                                     */
/* ------------------------------------------------------------------ */

export default function AdminImmigrationHub({
  onPointsAdded,
}: AdminImmigrationHubProps) {
  /* ------------------------- State ------------------------- */
  const [activeSubTab, setActiveSubTab] = useState<SubTab>("cita");
  const [animateKey, setAnimateKey] = useState(0);

  // Cita Previa
  const [selectedProvince, setSelectedProvince] = useState("Madrid");
  const [selectedOfficeType, setSelectedOfficeType] = useState("police");
  const [selectedCitaProcedure, setSelectedCitaProcedure] = useState(
    "POLICIA-TOMA DE HUELLA (EXPEDICIÓN DE TARJETA)"
  );
  const [simulatedCitaFound, setSimulatedCitaFound] = useState(false);
  const [isSearchingCita, setIsSearchingCita] = useState(false);

  // NIE / TIE
  const [completedNieSteps, setCompletedNieSteps] = useState<number[]>([0]);

  // Jurado
  const [juradoSearch, setJuradoSearch] = useState("");
  const [selectedLanguagePair, setSelectedLanguagePair] = useState("fa_es");

  // Modal فرم‌های PDF
  const [isFormsModalOpen, setIsFormsModalOpen] = useState(false);
  const [activeFormId, setActiveFormId] = useState<
    "ex15" | "ex17" | "m790" | "ex00"
  >("ex15");

  const openFormsModal = (formId: "ex15" | "ex17" | "m790" | "ex00" = "ex15") => {
    setActiveFormId(formId);
    setIsFormsModalOpen(true);
    onPointsAdded?.(10, `بررسی راهنمای فارسی و دانلود نمونه فرم ${formId.toUpperCase()}`);
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFormsModalOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    setAnimateKey((k) => k + 1);
  }, [activeSubTab]);

  /* ------------------------- داده‌های استان‌ها ------------------------- */
  const provinces = [
    { id: "Madrid", name: "مادرید (Madrid)", slots: 14, popular: true },
    { id: "Barcelona", name: "بارسلونا (Barcelona)", slots: 9, popular: true },
    { id: "Valencia", name: "والنسیا (Valencia)", slots: 22, popular: false },
    { id: "Malaga", name: "مالاگا و کوستا دل سول (Málaga)", slots: 18, popular: false },
    { id: "Sevilla", name: "سویا (Sevilla)", slots: 27, popular: false },
    { id: "Alicante", name: "آلیکانته (Alicante)", slots: 31, popular: false },
    { id: "Bilbao", name: "بیلبائو (Bilbao)", slots: 11, popular: false },
    { id: "Zaragoza", name: "ساراگوسا (Zaragoza)", slots: 16, popular: false },
  ];

  /* ------------------------- رویه‌های پلیس و مهاجرت ------------------------- */
  const proceduresPolice = [
    { code: "POLICIA-TOMA DE HUELLA (EXPEDICIÓN DE TARJETA)", name: "انگشت‌نگاری و صدور کارت فیزیکی اقامت (Toma de Huellas / TIE)" },
    { code: "POLICIA-RECOGIDA DE TARJETA DE IDENTIDAD DE EXTRANJERO", name: "تحویل کارت اقامت چاپ‌شده (Recogida de TIE - Lote)" },
    { code: "POLICIA-ASIGNACIÓN DE NIE", name: "صدور و اختصاص شماره شناسایی اتباع خارجی (Asignación de NIE)" },
    { code: "POLICIA-CERTIFICADOS (DE RESIDENCIA, DE NO RESIDENCIA)", name: "گواهی اقامت و عدم اقامت (Certificado de Residencia)" },
    { code: "POLICIA-AUTORIZACIÓN DE REGRESO", name: "مجوز خروج و بازگشت اضطراری به اسپانیا (Autorización de Regreso)" },
  ];

  const proceduresExtranjeria = [
    { code: "EXTRANJERIA-AUTORIZACIÓN DE RESIDENCIA TEMPORAL", name: "درخواست اقامت موقت / استارتاپ و نومد (UGE-CE / Extranjería)" },
    { code: "EXTRANJERIA-REAGRUPACIÓN FAMILIAR", name: "درخواست الحاق به خانواده (Reagrupación Familiar)" },
    { code: "EXTRANJERIA-MODIFICACIÓN DE SITUACIÓN DE RESIDENCIA", name: "تغییر و تبدیل اقامت دانشجویی به کاری (Modificación de Estancia a Trabajo)" },
    { code: "EXTRANJERIA-RESIDENCIA DE LARGA DURACIÓN", name: "اقامت دائم ۵ ساله (Larga Duración / UE)" },
  ];

  /* ------------------------- شبیه‌ساز جستجوی نوبت ------------------------- */
  const handleSearchCita = () => {
    setIsSearchingCita(true);
    setSimulatedCitaFound(false);
    setTimeout(() => {
      setIsSearchingCita(false);
      setSimulatedCitaFound(true);
      onPointsAdded?.(15, `جستجوی هوشمند و رزرو وقت Cita Previa در استان ${selectedProvince}`);
    }, 1200);
  };

  /* ------------------------- لیست مترجمان ------------------------- */
  const translatorsList = [
    {
      id: 1,
      name: "دکتر حمیدرضا صباغی (Hamidreza Sabbaghi)",
      regNumber: "MAEC nº 9412",
      languages: "فارسی ⇄ اسپانیایی (Persa ⇄ Español)",
      city: "مادرید و آنلاین سراسر اسپانیا",
      phone: "+34 91 542 88 12",
      email: "traductor.jurado.fa@maec.es",
      verified: true,
      pricePerPage: "از ۲۸ یورو به همراه مهر رسمی و امضای دیجیتال FNMT",
      services: ["ترجمه سوءپیشینه", "ترجمه شناسنامه و سند ازدواج", "ترجمه دانشنامه و ریزنمرات"],
      rating: 4.9,
      delivery: "۲۴ الی ۴۸ ساعت",
    },
    {
      id: 2,
      name: "ماریا النا گونزالس (María Elena González)",
      regNumber: "MAEC nº 11840",
      languages: "انگلیسی ⇄ اسپانیایی / فارسی به اسپانیایی",
      city: "بارسلونا و ارسال پستی رایگان",
      phone: "+34 93 218 44 90",
      email: "jurado.bcn.legal@gmail.com",
      verified: true,
      pricePerPage: "از ۲۵ یورو با مهر و بارکد رسمی",
      services: ["قراردادهای کاری و شرکتی", "اسناد بانکی و صورتحساب‌ها", "وکالت‌نامه‌های سفارتی"],
      rating: 4.8,
      delivery: "۴۸ الی ۷۲ ساعت",
    },
    {
      id: 3,
      name: "دفتر اسناد و ترجمه رسمی ایبریا (Iberia Legal Translations)",
      regNumber: "Colegio de Traductores nº 704",
      languages: "فارسی ⇄ اسپانیایی ⇄ انگلیسی",
      city: "والنسیا، مالاگا و مادرید",
      phone: "+34 96 380 15 22",
      email: "info@iberiatraducciones.es",
      verified: true,
      pricePerPage: "از ۳۰ یورو با تاییدیه آپوستیل لاهه و اسکن فوری ۲۴ ساعته",
      services: ["مدارک پزشکی و سلامت", "اسناد مالیاتی و بیمه", "مدارک سوابق کاری"],
      rating: 5.0,
      delivery: "۱۲ الی ۲۴ ساعت (فوری)",
    },
  ];

  /* ------------------------- راهنمای NIE / TIE ------------------------- */
  const nieTieGuide = [
    {
      title: "تفاوت NIE و TIE",
      desc: "شماره NIE یک شناسه مالیاتی ۹ رقمی (مانند Y1234567-X) است که تغییر نمی‌کند. TIE کارت فیزیکی پلاستیکی دارای چیپ، عکس و اثر انگشت با اعتبار ۱ تا ۵ سال است.",
      icon: "🆔",
    },
    {
      title: "مدارک روز انگشت‌نگاری (Huella)",
      desc: "۱) فرم EX-17 دو نسخه، ۲) فیش Tasa 790-012 (۱۶.۰۸ یورو برای صدور اولیه)، ۳) اصل پاسپورت، ۴) برگه Resolución، ۵) پادرون زیر ۳ ماه، ۶) عکس بیومتریک ۳.۵×۴.۵.",
      icon: "📋",
    },
    {
      title: "رهگیری کارت و شماره لوته (Lote)",
      desc: "کارت ظرف ۳۰ الی ۴۵ روز در ضرابخانه سلطنتی (FNMT) چاپ می‌شود. شماره Lote روی برگه Resguardo ثبت شده و با رسیدن نوبت باید Recogida بگیرید.",
      icon: "📦",
    },
  ];

  /* ------------------------- هزینه‌های Tasa 790-012 (۲۰۲۶) ------------------------- */
  const tasaCosts = [
    { label: "صدور اولیه TIE (اقامت موقت، تحصیلی)", price: "۱۶.۰۸ €" },
    { label: "تمدید TIE (اقامت موقت)", price: "۱۹.۳۰ €" },
    { label: "TIE اقامت دائم", price: "۲۱.۸۷ €" },
    { label: "شماره NIE / گواهی ثبت اتباع اتحادیه اروپا", price: "۹.۸۴ €" },
    { label: "گواهی اقامت / عدم اقامت", price: "۷.۳۱ €" },
    { label: "مجوز بازگشت (Autorización de Regreso)", price: "۱۰.۷۲ €" },
  ];

  /* ------------------------- تب‌های فرعی ------------------------- */
  const subTabs: { id: SubTab; label: string; icon: React.ElementType }[] = [
    { id: "cita", label: "رزرو وقت Cita Previa", icon: Calendar },
    { id: "nie_tie", label: "راهنمای NIE و TIE", icon: FileText },
    { id: "padron", label: "پادرون شهرداری (Padrón)", icon: Building },
    { id: "jurado", label: "مترجمان قسم‌خورده (Jurado)", icon: Languages },
    { id: "nationality", label: "تابعیت و پاسپورت اسپانیا", icon: Award },
    { id: "asylum", label: "پناهندگی و حقوقی (Asilo)", icon: ShieldCheck },
  ];

  /* ------------------------- بانک فرم‌های PDF و راهنمای فارسی ------------------------- */
  const officialForms: Record<
    "ex15" | "ex17" | "m790" | "ex00",
    {
      id: "ex15" | "ex17" | "m790" | "ex00";
      code: string;
      badge: string;
      titleFa: string;
      titleEs: string;
      fee: string;
      pdfUrl: string;
      downloadName: string;
      officialUrl: string;
      whenToUse: string;
      goldenTip: string;
      sections: { section: string; fields: { es: string; fa: string }[] }[];
      attachments: string[];
    }
  > = {
    ex15: {
      id: "ex15",
      code: "EX-15",
      badge: "شماره NIE و گواهی اقامت",
      titleFa: "فرم درخواست اختصاص شماره NIE و گواهی‌های اقامت",
      titleEs: "Solicitud de Número de Identidad de Extranjero (NIE) y Certificados",
      fee: "۹.۸۴ یورو (کد ۷۹۰-۰۱۲)",
      pdfUrl: "/forms/EX-15-Sample.pdf",
      downloadName: "EX-15-Sample-Espanyaneshin.pdf",
      officialUrl: "https://www.inclusion.gob.es/web/migraciones/modelos-generales",
      whenToUse:
        "برای دریافت اولین شماره مالیاتی/شناسایی NIE جهت افتتاح حساب بانکی، خرید ملک، ثبت شرکت یا امضای اسناد محضری پیش از اخذ اقامت دائم.",
      goldenTip:
        "در بخش ۴ حتماً یکی از گزینه‌های دلیل اقتصادی (Económicos)، حرفه‌ای (Profesionales) یا اجتماعی (Sociales) را تیک بزنید و توضیح کوتاهی به اسپانیایی بنویسید.",
      sections: [
        {
          section: "بخش ۱: اطلاعات هویتی متقاضی (Datos del extranjero/a)",
          fields: [
            { es: "PASAPORTE / N.I.E.", fa: "شماره پاسپورت معتبر خود را دقیق با حروف بزرگ بنویسید (بخش NIE را خالی بگذارید)." },
            { es: "1er Apellido / Nombre", fa: "نام خانوادگی و نام کوچک دقیقاً مطابق صفحه اول پاسپورت و بدون خط تیره اضافه." },
            { es: "Domicilio en España", fa: "نشانی محل سکونت موقت یا هتل/آپارتمان در اسپانیا به‌همراه کد پستی ۵ رقمی (C.P.)." },
          ],
        },
        {
          section: "بخش ۳ و ۴: اعلان و موضوع درخواست (Notificaciones y Tipo)",
          fields: [
            { es: "CONSIENTO comunicaciones electrónicas", fa: "تیک بزنید تا ابلاغیه‌ها سریع‌تر از طریق ایمیل یا پنل Sede ارسال شوند." },
            { es: "Número de Identidad de Extranjero (NIE)", fa: "مربع مربوط به NIE را علامت بزنید و در کادر Motivo دلیل را 'Apertura de cuenta bancaria' یا 'Compra de inmueble' قید کنید." },
            { es: "Situación en España", fa: "اگر با ویزای توریستی شینگن در اسپانیا هستید گزینه Estancia را انتخاب کنید." },
          ],
        },
      ],
      attachments: [
        "۲ نسخه چاپ‌شده و امضاشده از فرم EX-15",
        "اصل پاسپورت + کپی تمام صفحات دارای مهر ورود یا ویزا",
        "فیش پرداختی Tasa 790-012 به مبلغ ۹.۸۴ یورو",
        "مدرک اثبات نیاز به NIE (مثلاً پیش‌قرارداد خرید، نامه بانک یا نوتاریو)",
      ],
    },
    ex17: {
      id: "ex17",
      code: "EX-17",
      badge: "کارت فیزیکی TIE و انگشت‌نگاری",
      titleFa: "فرم درخواست صدور یا تمدید کارت اقامت فیزیکی (TIE)",
      titleEs: "Solicitud de Tarjeta de Identidad de Extranjero (TIE)",
      fee: "۱۶.۰۸ € اولیه / ۱۹.۳۰ € تمدید",
      pdfUrl: "/forms/EX-17-Sample.pdf",
      downloadName: "EX-17-Sample-Espanyaneshin.pdf",
      officialUrl: "https://www.inclusion.gob.es/web/migraciones/modelos-generales",
      whenToUse:
        "برای نوبت انگشت‌نگاری (Toma de Huellas) در ایستگاه پلیس ملی پس از دریافت ویزای تایپ D یا تائیدیه اقامت (Resolución Favorable) و همچنین هنگام تمدید کارت.",
      goldenTip:
        "نام پدر و مادر (Nombre del Padre / Madre) را در بخش ۱ حتماً با حروف انگلیسی پاسپورت تکمیل کنید؛ در روز انگشت‌نگاری نباید فرم را پیش از حضور مامور امضا کرده باشید یا ۱ نسخه بدون امضا همراه ببرید.",
      sections: [
        {
          section: "بخش ۱: مشخصات فردی و نشانی (Datos del extranjero/a)",
          fields: [
            { es: "N.I.E.", fa: "شماره NIE مندرج روی ویزای پاسپورت یا نامه Resolución خود را وارد کنید." },
            { es: "Nombre del Padre / Madre", fa: "نام کوچک پدر و مادر را به انگلیسی بنویسید (برای تطبیق سیستم پلیس الزامی است)." },
            { es: "Domicilio en España", fa: "آدرس باید کاملاً منطبق با برگه Empadronamiento (پادرون) جدید شما باشد." },
          ],
        },
        {
          section: "بخش ۲ و ۴: نوع کارت و امضا (Tipo de Tarjeta y Firma)",
          fields: [
            { es: "TARJETA INICIAL / RENOVACIÓN", fa: "برای کارت اول گزینه Tarjeta Inicial و برای تمدید گزینه Renovación را تیک بزنید." },
            { es: "Residencia Temporal / Larga Duración", fa: "مطابق نوع مجوز اقامت خود (مثلاً دیجیتال نومد، تمکن مالی یا دانشجویی) علامت بزنید." },
            { es: "Firma del solicitante", fa: "در محل تاریخ شهر و روز مراجعه را درج و زیر کادر را امضا کنید." },
          ],
        },
      ],
      attachments: [
        "۲ نسخه فرم EX-17 تکمیل‌شده + برگه تاییدیه نوبت (Cita Previa)",
        "پاسپورت اصلی + کپی صفحه اول و صفحه ویزا",
        "نامه موافقت اقامت (Resolución Favorable)",
        "برگه پادرون شهرداری (صادر شده در کمتر از ۹۰ روز گذشته)",
        "۱ قطعه عکس بیومتریک زمینه سفید (سایز Carnet: 32x26mm)",
        "رسید پرداخت شده بانک برای Tasa 790-012",
      ],
    },
    m790: {
      id: "m790",
      code: "Modelo 790-012",
      badge: "فیش پرداخت عوارض پلیس",
      titleFa: "فرم پرداخت بانکی عوارض دولتی پلیس ملی (Tasa 790 Código 012)",
      titleEs: "Liquidación de Tasa - Dirección General de la Policía (Código 012)",
      fee: "۹.۸۴ تا ۲۱.۸۷ یورو (بر اساس خدمت)",
      pdfUrl: "/forms/Modelo-790-012-Sample.pdf",
      downloadName: "Modelo-790-012-Sample-Espanyaneshin.pdf",
      officialUrl: "https://sede.policia.gob.es/portalCiudadano/_es/tramites_extranjeria_tasa790_012.php",
      whenToUse:
        "پیش از مراجعه به پلیس ملی برای NIE، انگشت‌نگاری کارت TIE، تمدید یا مجوز بازگشت (Autorización de Regreso) باید از سامانه آنلاین تولید، چاپ و در بانک/خودپرداز پرداخت شود.",
      goldenTip:
        "هر فرم ۷۹۰ روی سایت پلیس دارای یک شماره بارکد یکتا (Número de Justificante) است. هرگز از کپی فرم دیگری استفاده نکنید؛ فایل شخصی خود را آنلاین بسازید و در عابربانک (BBVA، Santander، CaixaBank) یا باجه پرداخت کنید.",
      sections: [
        {
          section: "قسمت Identificación (مشخصات پرداخت‌کننده)",
          fields: [
            { es: "N.I.F. / N.I.E.", fa: "اگر NIE دارید آن را بنویسید؛ در غیر این صورت شماره پاسپورت را درج کنید." },
            { es: "Apellidos y Nombre / Domicilio", fa: "نام کامل و آدرس دقیق خود در اسپانیا (حتی اگر هنوز پادرون ندارید)." },
          ],
        },
        {
          section: "قسمت Autoliquidación (انتخاب ردیف تعرفه ۲۰۲۵-۲۰۲۶)",
          fields: [
            { es: "TIE primera concesión (16,08 €)", fa: "برای اولین بار دریافت کارت TIE پس از ویزا یا اقامت جدید این گزینه را انتخاب کنید." },
            { es: "TIE renovación (19,30 €)", fa: "برای تمدید کارت اقامت موقت (تمکن، کاری، نومد) این گزینه را بزنید." },
            { es: "Asignación de NIE (9,84 €)", fa: "فقط برای درخواست شماره NIE خالی (فرم EX-15)." },
            { es: "Forma de pago", fa: "گزینه En efectivo (پرداخت نقدی/کارت در خودپرداز یا باجه) یا Adeudo en cuenta (با کد IBAN حساب اسپانیایی)." },
          ],
        },
      ],
      attachments: [
        "هر سه صفحه چاپ‌شده (Ejemplar para la Administración و برای خودتان)",
        "رسید چاپی خودپرداز یا مهر پرداخت بانک (Sello / NRC)",
      ],
    },
    ex00: {
      id: "ex00",
      code: "EX-00",
      badge: "اقامت و تمدید تحصیلی",
      titleFa: "فرم درخواست مجوز اقامت کوتاه‌مدت و تمدید ویزای تحصیلی",
      titleEs: "Solicitud de Autorización de Estancia y Prórrogas (Estudios)",
      fee: "۱۷.۴۹ یورو (کد ۷۹۰-۰۵۲)",
      pdfUrl: "/forms/EX-00-Sample.pdf",
      downloadName: "EX-00-Sample-Espanyaneshin.pdf",
      officialUrl: "https://www.inclusion.gob.es/web/migraciones/modelos-generales",
      whenToUse:
        "برای تمدید اقامت دانشجویی (Prórroga de Estancia por Estudios)، کارآموزی یا اخذ مجوز کار دانشجویی تا ۳۰ ساعت در هفته.",
      goldenTip:
        "درخواست تمدید دانشجویی را از ۶۰ روز قبل تا حداکثر ۹۰ روز بعد از انقضای کارت TIE فعلی (بهتر است آنلاین با امضای دیجیتال Cl@ve یا از طریق دفتر Registro) ثبت کنید.",
      sections: [
        {
          section: "بخش ۱ و ۲: اطلاعات دانشجو و نوع درخواست",
          fields: [
            { es: "Prórroga de estancia por estudios", fa: "برای تمدید سالانه کارت دانشجویی این گزینه را علامت بزنید." },
            { es: "Centro de estudios", fa: "نام دقیق دانشگاه یا موسسه آموزشی رسمی مورد تایید وزارت علوم اسپانیا." },
          ],
        },
        {
          section: "الزامات مالی و بیمه‌ای (Medios Económicos y Seguro)",
          fields: [
            { es: "100% IPREM mensual", fa: "اثبات موجودی بانکی معادل حداقل ۶۰۰ یورو در ماه (۷,۲۰۰ یورو برای یک سال) در حساب اسپانیایی." },
            { es: "Seguro médico sin copagos", fa: "بیمه‌نامه درمانی خصوصی کامل بدون فرانشیز (Sin copagos و Sin carencias)." },
          ],
        },
      ],
      attachments: [
        "ثبت‌نام جدید دانشگاه (Matrícula) + کارنامه قبولی سال قبل",
        "گواهی موجودی بانکی اسپانیایی (Certificado de Saldo)",
        "بیمه‌نامه کامل درمانی معتبر در اسپانیا",
        "فیش پرداخت Tasa 790 Código 052 (ردیف 1.3 معادل ۱۷.۴۹ یورو)",
      ],
    },
  };

  /* ================================================================ */
  /*  رندر                                                            */
  /* ================================================================ */

  return (
    <article
      className="space-y-8 text-right"
      dir="rtl"
      aria-label="پرتال جامع خدمات اداری، حقوقی و مهاجرتی اسپانیا"
    >
      {/* ============ بنر اصلی (Hero) ============ */}
      <header className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-indigo-500/20 shadow-2xl overflow-hidden">
        {/* تصویر پس‌زمینه */}
        <div
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${IMAGES.heroSpain})` }}
          aria-hidden="true"
        />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-amber-400/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-black">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>ماژول اول: خدمات اداری، حقوقی و مهاجرتی اسپانیا — به‌روزرسانی ۲۰۲۶</span>
            </div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-white leading-tight">
              پرتال جامع Cita Previa، کارت‌های NIE/TIE، پادرون و ترجمه رسمی
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              راهنمای عملی و سامانه‌های شبیه‌سازی برای حل بزرگ‌ترین چالش اداری مهاجران در اسپانیا؛
              از دریافت نوبت پلیس و اداره مهاجرت تا ثبت‌نام شهرداری (Empadronamiento)،
              پناهندگی، تابعیت اسپانیا و مترجمان قسم‌خورده رسمی وزارت خارجه
              (Traductor Jurado).
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {["Tasa 790-012", "Tasa 790-052", "RD 1155/2024", "Orden PJC/617/2025"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="text-[10px] bg-white/10 border border-white/10 text-slate-300 px-2.5 py-1 rounded-lg font-mono font-bold"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/15 text-center min-w-[180px] shadow-lg">
            <span className="text-[10px] text-amber-300 block font-black">
              مرجع رسمی اداری
            </span>
            <span className="text-lg font-black font-mono text-white mt-1 block">
              Gobierno de España
            </span>
            <span className="text-[9.5px] text-slate-300 block mt-1">
              تطبیق با بخشنامه‌های ۲۰۲۶
            </span>
            <div className="mt-2 flex items-center justify-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="text-[10px] font-bold">معتبر و به‌روز</span>
            </div>
          </div>
        </div>

        {/* ============ نوار تب‌های فرعی ============ */}
        <nav
          className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10"
          aria-label="تب‌های ماژول مهاجرت"
        >
          {subTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                aria-current={active ? "page" : undefined}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-md scale-105"
                    : "bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => openFormsModal("ex15")}
            className="mr-auto px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md"
          >
            <FileDown className="w-4 h-4" />
            <span>نمونه فرم‌های PDF و راهنمای فارسی</span>
          </button>
        </nav>
      </header>

      {/* ============ محتوای تب‌ها ============ */}
      <AnimatePresence mode="wait">
        <motion.div
          key={animateKey}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {/* ---------- تب ۱: CITA PREVIA ---------- */}
          {activeSubTab === "cita" && (
            <section className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
                {/* هدر بخش */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-indigo-600" />
                      <span>
                        دستیار هوشمند جستجو و رزرواسیون Cita Previa
                      </span>
                    </h2>
                    <p className="text-xs text-slate-500 font-semibold mt-1">
                      سامانه ملی sede.administracionespublicas.gob.es را با
                      شبیه‌ساز هوشمند بررسی کنید و نوبت‌های خالی را کشف نمایید.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => openFormsModal("ex17")}
                      className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-black text-xs px-3.5 py-2.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileDown className="w-4 h-4 text-emerald-600" />
                      <span>بانک فرم‌های PDF (EX-15, EX-17, 790)</span>
                    </button>
                    <a
                      href="https://icp.administracionelectronica.gob.es/icpplus/index.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-xs shrink-0 cursor-pointer"
                    >
                      <span>ورود به سامانه دولتی اصلی</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* تصویر مرتبط */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                  <img
                    src={IMAGES.citaPolice}
                    alt="دفتر پلیس ملی اسپانیا برای انگشت‌نگاری و دریافت کارت اقامت TIE"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* فیلترها */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-700 block">
                      استان هدف (Provincia):
                    </label>
                    <select
                      value={selectedProvince}
                      onChange={(e) => setSelectedProvince(e.target.value)}
                      className="w-full bg-white p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500"
                      aria-label="انتخاب استان"
                    >
                      {provinces.map((prov) => (
                        <option key={prov.id} value={prov.id}>
                          {prov.name} — {prov.slots} اسلات
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-700 block">
                      نوع اداره (Organismo):
                    </label>
                    <select
                      value={selectedOfficeType}
                      onChange={(e) => {
                        setSelectedOfficeType(e.target.value);
                        setSelectedCitaProcedure(
                          e.target.value === "police"
                            ? proceduresPolice[0].code
                            : proceduresExtranjeria[0].code
                        );
                      }}
                      className="w-full bg-white p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500"
                      aria-label="انتخاب نوع اداره"
                    >
                      <option value="police">
                        پلیس ملی اسپانیا (Comisaría - TIE & Huella)
                      </option>
                      <option value="extranjeria">
                        اداره کل اتباع خارجی (Extranjería / UGE)
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-slate-700 block">
                      نوع اقدام (Trámite):
                    </label>
                    <select
                      value={selectedCitaProcedure}
                      onChange={(e) => setSelectedCitaProcedure(e.target.value)}
                      className="w-full bg-white p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500"
                      aria-label="انتخاب نوع اقدام"
                    >
                      {(selectedOfficeType === "police"
                        ? proceduresPolice
                        : proceduresExtranjeria
                      ).map((pr) => (
                        <option key={pr.code} value={pr.code}>
                          {pr.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* دکمه جستجو */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="text-xs text-slate-500 font-bold flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>
                      بهترین زمان باز شدن نوبت‌ها: دوشنبه و چهارشنبه‌ها ساعت
                      ۹:۳۰ صبح و ۱۴:۰۰ بعدازظهر
                    </span>
                  </div>
                  <button
                    onClick={handleSearchCita}
                    disabled={isSearchingCita}
                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white font-black text-xs px-6 py-3 rounded-xl transition-all cursor-pointer shadow-md flex items-center gap-2 shrink-0"
                  >
                    {isSearchingCita ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>
                          درحال بررسی اسلات‌های خالی {selectedProvince}...
                        </span>
                      </>
                    ) : (
                      <>
                        <Search className="w-4 h-4" />
                        <span>بررسی نوبت‌های فعال و شبیه‌سازی رزرو</span>
                      </>
                    )}
                  </button>
                </div>

                {/* نتایج شبیه‌سازی */}
                {simulatedCitaFound && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        <span className="font-black text-sm">
                          ۳ اسلات نوبت فعال برای استان {selectedProvince} شناسایی شد!
                        </span>
                      </div>
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                        وضعیت: اسلات در دسترس
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        {
                          date: "فردا (سه‌شنبه)",
                          time: "۱۰:۲۰ صبح",
                          loc: `اداره مرکزی پلیس ${selectedProvince}`,
                        },
                        {
                          date: "پنجشنبه آینده",
                          time: "۱۱:۴۰ ظهر",
                          loc: `شعبه شماره ۲ Extranjería ${selectedProvince}`,
                        },
                        {
                          date: "دوشنبه دو هفته بعد",
                          time: "۰۹:۱۵ صبح",
                          loc: `ایستگاه بیومتریک Aluche / مرکزی`,
                        },
                      ].map((slot, idx) => (
                        <div
                          key={idx}
                          className="p-3.5 bg-white rounded-xl border border-emerald-200/80 shadow-2xs space-y-2"
                        >
                          <div className="text-xs font-black text-slate-900">
                            {slot.date}
                          </div>
                          <div className="text-xs font-mono font-extrabold text-emerald-700">
                            {slot.time}
                          </div>
                          <div className="text-[11px] text-slate-500 font-semibold">
                            {slot.loc}
                          </div>
                          <button
                            onClick={() =>
                              alert(
                                `نوبت تستی برای ${slot.date} ساعت ${slot.time} ثبت شد. لطفاً فرم Tasa 790 را آماده کنید.`
                              )
                            }
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[11px] py-1.5 rounded-lg transition-all cursor-pointer mt-1"
                          >
                            انتخاب و پر کردن فرم مشخصات
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* نکات مهم */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-2">
                    <h3 className="font-black text-xs text-amber-900 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600" />
                      نکات طلایی برای گرفتن نوبت
                    </h3>
                    <ul className="text-[11px] text-amber-800 space-y-1.5 font-semibold list-disc list-inside">
                      <li>
                        نوبت‌ها معمولاً صبح‌های دوشنبه و چهارشنبه ساعت ۹:۳۰
                        آزاد می‌شوند.
                      </li>
                      <li>
                        اگر نوبتی پیدا نکردید، گزینه "Cita Previa" را در مرورگر
                        رفرش کنید (F5).
                      </li>
                      <li>
                        هرگز از سرویس‌های واسطه غیررسمی برای رزرو نوبت استفاده
                        نکنید.
                      </li>
                      <li>
                        فرم Tasa 790-012 را از قبل از سامانه پلیس پر و پرداخت
                        کنید.
                      </li>
                    </ul>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200 space-y-2">
                    <h3 className="font-black text-xs text-indigo-900 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-indigo-600" />
                      آدرس دفاتر اصلی پلیس
                    </h3>
                    <ul className="text-[11px] text-indigo-800 space-y-1.5 font-semibold">
                      <li>
                        <strong>مادرید:</strong> Brigada Provincial de
                        Extranjería — Avenida Padre Piquer, 18
                      </li>
                      <li>
                        <strong>بارسلونا:</strong> Comisaría Rambla Guipúscoa,
                        74
                      </li>
                      <li>
                        <strong>والنسیا:</strong> Carrer de Bailén, 13
                      </li>
                    </ul>
                    <p className="text-[10px] text-indigo-600 font-bold mt-1">
                      * همیشه با نوبت Cita Previa مراجعه کنید.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ---------- تب ۲: NIE & TIE ---------- */}
          {activeSubTab === "nie_tie" && (
            <section className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-indigo-600" />
                    <span>
                      راهنمای جامع، فرم‌ها و مدارک انگشت‌نگاری و دریافت TIE / NIE
                    </span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => openFormsModal("ex17")}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-xs shrink-0 cursor-pointer"
                  >
                    <FileDown className="w-4 h-4" />
                    <span>دانلود فرم‌های PDF و راهنمای فارسی</span>
                  </button>
                </div>

                {/* تصویر بخش */}
                <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                  <img
                    src={IMAGES.nieTie}
                    alt="مدارک و فرم‌های مورد نیاز برای دریافت کارت اقامت اسپانیا TIE"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>

                {/* کارت‌های راهنما */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {nieTieGuide.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="p-5 bg-slate-50 rounded-2xl border border-slate-200/70 space-y-2.5"
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <h3 className="font-black text-xs sm:text-sm text-slate-900">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                        {item.desc}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* جدول هزینه‌های Tasa 790-012 */}
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <h3 className="font-black text-xs text-slate-900 flex items-center gap-2">
                    <Euro className="w-4 h-4 text-emerald-600" />
                    <span>
                      هزینه‌های رسمی Tasa 790-012 در سال ۲۰۲۶ (طبق دستور
                      PJC/617/2025)
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {tasaCosts.map((cost, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-200 text-xs"
                      >
                        <span className="font-bold text-slate-700">
                          {cost.label}
                        </span>
                        <span className="font-mono font-black text-emerald-700 shrink-0">
                          {cost.price}
                        </span>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://sede.policia.gob.es/portalCiudadano/_es/tramites_extranjeria_tasa790_012.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] text-indigo-600 font-bold hover:underline mt-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>پرداخت آنلاین Tasa 790-012 در سامانه پلیس</span>
                  </a>
                </div>

                {/* چک‌لیست مدارک */}
                <div className="p-5 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-4">
                  <h3 className="font-black text-xs text-indigo-950 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                    <span>
                      چک‌لیست مدارک روز مصاحبه انگشت‌نگاری (Toma de Huella):
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-bold text-slate-800">
                    {[
                      "برگه تاییدیه وقت رزرو شده (Justificante de Cita)",
                      "فرم EX-17 پرشده و امضا شده در ۲ نسخه",
                      "اصل پاسپورت معتبر + کپی صفحه اول و ویزا / مهر ورود",
                      "فیش پرداخت Tasa 790-012 (۱۶.۰۸ یورو برای صدور اولیه)",
                      "برگه پادرون جدید با تاریخ صدور کمتر از ۹۰ روز",
                      "یک قطعه عکس رنگی پرسنلی زمینه سفید",
                      "نامه موافقت اقامت (Resolución Favorable)",
                      "در صورت تمدید: کارت TIE قبلی و فیش Tasa تمدید",
                    ].map((task, idx) => {
                      const done = completedNieSteps.includes(idx);
                      return (
                        <label
                          key={idx}
                          className={`flex items-center gap-2.5 p-3 rounded-xl border transition-all cursor-pointer ${
                            done
                              ? "bg-emerald-50/70 border-emerald-200 text-emerald-900"
                              : "bg-white border-slate-200 text-slate-700 hover:border-indigo-300"
                          }`}
                          onClick={() => {
                            if (done) {
                              setCompletedNieSteps(
                                completedNieSteps.filter((i) => i !== idx)
                              );
                            } else {
                              setCompletedNieSteps([...completedNieSteps, idx]);
                              onPointsAdded?.(5, "تکمیل یکی از الزامات TIE");
                            }
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={done}
                            readOnly
                            className="rounded text-indigo-600"
                          />
                          <span>{task}</span>
                        </label>
                      );
                    })}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-indigo-200">
                    <span className="text-[11px] font-bold text-indigo-700">
                      پیشرفت: {completedNieSteps.length} از ۸ مورد
                    </span>
                    <div className="w-32 h-2 bg-indigo-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                        style={{
                          width: `${(completedNieSteps.length / 8) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ---------- تب ۳: PADRÓN ---------- */}
          {activeSubTab === "padron" && (
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <div className="space-y-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                  <Building className="w-5 h-5 text-indigo-600" />
                  <span>
                    پادرون شهرداری (Empadronamiento)؛ کلید همه امور حقوقی و
                    درمانی در اسپانیا
                  </span>
                </h2>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                  پادرون، گواهی ثبت آدرس محل سکونت شما در شهرداری منطقه
                  (Ayuntamiento) است. بدون پادرون، دریافت کارت سلامت، افتتاح
                  حساب بانکی، انگشت‌نگاری و تمدید اقامت امکان‌پذیر نیست.
                </p>
              </div>

              {/* تصویر بخش */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                <img
                  src={IMAGES.padron}
                  alt="ثبت‌نام پادرون در شهرداری اسپانیا برای دریافت گواهی سکونت"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* اجاره‌نشین‌ها */}
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <h3 className="font-black text-xs text-slate-900 flex items-center gap-2">
                    <Home className="w-4 h-4 text-indigo-600" />
                    مدارک برای اجاره‌نشین‌ها (Contrato de Alquiler)
                  </h3>
                  <ul className="text-xs text-slate-600 space-y-2 font-semibold list-disc list-inside">
                    <li>
                      اصل قرارداد اجاره معتبر با مدت حداقل ۶ ماه
                    </li>
                    <li>
                      آخرین فیش پرداخت اجاره یا قبض برق/آب/گاز به نام متقاضی یا
                      صاحب‌خانه
                    </li>
                    <li>اصل پاسپورت یا کارت اقامت تمام افراد ساکن</li>
                    <li>
                      فرم Hoja Padronal با امضای مستأجر و صاحب‌خانه
                    </li>
                  </ul>
                </div>

                {/* اتاق / مهمان */}
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <h3 className="font-black text-xs text-slate-900 flex items-center gap-2">
                    <Users className="w-4 h-4 text-indigo-600" />
                    مدارک برای اتاق (Habitación) یا پیش دوستان
                  </h3>
                  <ul className="text-xs text-slate-600 space-y-2 font-semibold list-disc list-inside">
                    <li>
                      فرم رضایت‌نامه کتبی صاحب‌خانه (Autorización de
                      Empadronamiento)
                    </li>
                    <li>کپی کارت DNI یا TIE شخص اجازه‌دهنده</li>
                    <li>
                      قرارداد اجاره اصلی یا سند ملکی (Escritura) میزبان
                    </li>
                    <li>
                      حضور میزبان در شهرداری در برخی استان‌ها یا امضای دیجیتال
                      Cl@ve
                    </li>
                  </ul>
                </div>
              </div>

              {/* نکات مهم */}
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 font-semibold space-y-2">
                <div className="font-black text-sm flex items-center gap-2 text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>نکات کلیدی پادرون</span>
                </div>
                <ul className="leading-relaxed space-y-1 list-disc list-inside">
                  <li>
                    پادرون اجباری نیست اما بدون آن تقریباً هیچ خدمتی در اسپانیا
                    دریافت نمی‌کنید.
                  </li>
                  <li>
                    حتی بدون NIE یا اقامت هم می‌توانید با پاسپورت معتبر پادرون
                    بگیرید.
                  </li>
                  <li>
                    گواهی پادرون (Volante/Certificado) باید تاریخ صدور کمتر از
                    ۹۰ روز داشته باشد.
                  </li>
                  <li>
                    در صورت تغییر آدرس، حتماً پادرون جدید بگیرید و کپی آن را به
                    اداره مهاجرت تحویل دهید.
                  </li>
                </ul>
              </div>
            </section>
          )}

          {/* ---------- تب ۴: JURADO ---------- */}
          {activeSubTab === "jurado" && (
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                    <Languages className="w-5 h-5 text-indigo-600" />
                    <span>
                      دایرکتوری مترجمان قسم‌خورده رسمی وزارت امور خارجه اسپانیا
                      (Traductores Jurados)
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500 font-semibold mt-1">
                    اسناد رسمی برای ادارات اسپانیا باید توسط مترجم مورد تایید
                    MAEC ترجمه، ممهور و با فرمت قانونی صادر شوند.
                  </p>
                </div>
                <div className="text-xs bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-xl font-bold shrink-0">
                  تایید صلاحیت شده توسط MAEC سال ۲۰۲۶
                </div>
              </div>

              {/* تصویر بخش */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                <img
                  src={IMAGES.jurado}
                  alt="ترجمه رسمی اسناد توسط مترجم قسم‌خورده وزارت خارجه اسپانیا"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* فیلتر جستجو */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={juradoSearch}
                    onChange={(e) => setJuradoSearch(e.target.value)}
                    placeholder="جستجوی نام مترجم یا شهر..."
                    className="w-full bg-slate-50 p-2.5 pr-9 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500"
                    aria-label="جستجوی مترجم"
                  />
                </div>
                <select
                  value={selectedLanguagePair}
                  onChange={(e) => setSelectedLanguagePair(e.target.value)}
                  className="w-full bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-indigo-500"
                  aria-label="انتخاب جفت زبان"
                >
                  <option value="fa_es">فارسی ⇄ اسپانیایی</option>
                  <option value="en_es">انگلیسی ⇄ اسپانیایی</option>
                  <option value="fa_en_es">فارسی ⇄ اسپانیایی ⇄ انگلیسی</option>
                </select>
              </div>

              {/* لیست مترجمان */}
              <div className="space-y-4">
                {translatorsList
                  .filter(
                    (tr) =>
                      tr.name.includes(juradoSearch) ||
                      tr.city.includes(juradoSearch)
                  )
                  .map((tr) => (
                    <motion.div
                      key={tr.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all space-y-3 bg-white"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                            {tr.name}
                            {tr.verified && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            )}
                          </h3>
                          <span className="text-[11px] font-mono text-indigo-600 font-extrabold">
                            {tr.regNumber}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-amber-600 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                            ★ {tr.rating}
                          </span>
                          <span className="text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl">
                            {tr.pricePerPage}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600 font-semibold pt-1">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                          <span>{tr.city}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                          <a
                            href={`tel:${tr.phone}`}
                            className="text-indigo-600 font-mono font-bold"
                            dir="ltr"
                          >
                            {tr.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                          <span className="text-slate-800 font-mono text-[11px]">
                            {tr.email}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
                        {tr.services.map((s, i) => (
                          <span
                            key={i}
                            className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg font-bold"
                          >
                            {s}
                          </span>
                        ))}
                        <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-lg font-bold mr-auto">
                          تحویل: {tr.delivery}
                        </span>
                      </div>
                    </motion.div>
                  ))}
              </div>

              {/* راهنمای انتخاب مترجم */}
              <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 space-y-2">
                <h3 className="font-black text-xs text-indigo-950 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  راهنمای انتخاب مترجم قسم‌خورده رسمی
                </h3>
                <ul className="text-[11px] text-indigo-800 space-y-1.5 font-semibold list-disc list-inside">
                  <li>
                    حتماً شماره ثبت MAEC مترجم را در سایت رسمی وزارت خارجه
                    بررسی کنید.
                  </li>
                  <li>
                    ترجمه باید دارای مهر، امضا و فرمت استاندارد Traductor
                    Jurado باشد.
                  </li>
                  <li>
                    برای اسناد ایران، معمولاً نیاز به تاییدیه آپوستیل لاهه نیز
                    دارید.
                  </li>
                  <li>
                    اسکن اولیه را دریافت و از اصالت ترجمه قبل از ارسال به اداره
                    مطمئن شوید.
                  </li>
                </ul>
              </div>
            </section>
          )}

          {/* ---------- تب ۵: NATIONALITY ---------- */}
          {activeSubTab === "nationality" && (
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-indigo-600" />
                <span>
                  راهنمای تابعیت و پاسپورت اسپانیا (Nacionalidad por Residencia)
                </span>
              </h2>

              {/* تصویر بخش */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                <img
                  src={IMAGES.nationality}
                  alt="پاسپورت اسپانیا و مراحل دریافت تابعیت از طریق اقامت"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <span className="text-xs font-mono font-black text-indigo-600">
                    شرط زمانی عمومی (۱۰ سال)
                  </span>
                  <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                    برای متقاضیان ایرانی، شرط اصلی اقامت قانونی پیوسته ۱۰ سال
                    است. مدت اقامت دانشجویی جزو این دوره محاسبه نمی‌شود مگر
                    نصف آن برای اقامت دائم.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <span className="text-xs font-mono font-black text-indigo-600">
                    آزمون‌های موسسه سروانتس
                  </span>
                  <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                    قبولی در دو آزمون: ۱) زبان اسپانیایی DELE سطح A2 یا بالاتر،
                    ۲) آزمون قانون اساسی و جامعه اسپانیا (CCSE) با ۲۵ سؤال و
                    ۴۵ دقیقه زمان.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <span className="text-xs font-mono font-black text-indigo-600">
                    عدم سوءپیشینه و سوگند وفاداری
                  </span>
                  <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                    ارائه گواهی عدم سوءپیشینه از ایران و اسپانیا و در نهایت
                    انجام مراسم سوگند وفاداری در اداره ثبت احوال (Registro
                    Civil).
                  </p>
                </div>
              </div>

              {/* جدول زمان‌های اقامت */}
              <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <h3 className="font-black text-xs text-slate-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  مدت اقامت مورد نیاز بر اساس ملیت (۲۰۲۶)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {[
                    { nat: "اتباع کشورهای ایبرو-آمریکایی، فیلیپین، پرتغال، آندورا", yrs: "۲ سال" },
                    { nat: "پناهندگان به رسمیت شناخته‌شده", yrs: "۵ سال" },
                    { nat: "سایر ملیت‌ها (از جمله ایران)", yrs: "۱۰ سال" },
                    { nat: "متولدین خاک اسپانیا", yrs: "۱ سال" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-200 text-xs"
                    >
                      <span className="font-bold text-slate-700">
                        {item.nat}
                      </span>
                      <span className="font-mono font-black text-indigo-600 shrink-0">
                        {item.yrs}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ---------- تب ۶: ASYLUM ---------- */}
          {activeSubTab === "asylum" && (
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-600" />
                <span>
                  راهنمای حقوقی حمایت بین‌المللی و پناهندگی در اسپانیا
                  (Protección Internacional)
                </span>
              </h2>

              {/* تصویر بخش */}
              <div className="rounded-2xl overflow-hidden border border-slate-200 h-40 sm:h-48">
                <img
                  src={IMAGES.asylum}
                  alt="راهنمای پناهندگی و حمایت بین‌المللی در اسپانیا و کارت قرمز"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* هشدار مهم */}
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-amber-950 font-semibold space-y-2">
                <div className="font-black text-sm flex items-center gap-2 text-amber-900">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>
                    نکات مهم طبق کنوانسیون ژنو و قوانین اداره پناهندگی اسپانیا
                    (OAR):
                  </span>
                </div>
                <p className="leading-relaxed">
                  درخواست پناهندگی ظرف یک ماه پس از ورود به خاک اسپانیا یا در
                  فرودگاه ثبت می‌شود. کارت سفید (Hoja Blanca) برای مدت ۶ ماه
                  اولیه صادر می‌شود که پس از آن کارت قرمز (Tarjeta Roja) با
                  حق کار قانونی برای متقاضی صادر می‌گردد.
                </p>
              </div>

              {/* جدول حقوق متقاضیان */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
                  <h3 className="font-black text-xs text-emerald-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    حقوق متقاضیان پناهندگی
                  </h3>
                  <ul className="text-[11px] text-emerald-800 space-y-1.5 font-semibold list-disc list-inside">
                    <li>حق کار از ۶ ماه پس از ثبت درخواست</li>
                    <li>دسترسی به خدمات درمانی و آموزشی رایگان</li>
                    <li>وکیل و مترجم رایگان</li>
                    <li>امکان دریافت کمک‌هزینه مسکن و غذا</li>
                  </ul>
                </div>
                <div className="p-5 bg-indigo-50 rounded-2xl border border-indigo-200 space-y-2">
                  <h3 className="font-black text-xs text-indigo-900 flex items-center gap-2">
                    <Scale className="w-4 h-4 text-indigo-600" />
                    مراحل دریافت پناهندگی
                  </h3>
                  <ol className="text-[11px] text-indigo-800 space-y-1.5 font-semibold list-decimal list-inside">
                    <li>ثبت درخواست در OAR یا پلیس فرودگاه</li>
                    <li>دریافت کارت سفید (Hoja Blanca)</li>
                    <li>مصاحبه با کارشناس پناهندگی</li>
                    <li>دریافت کارت قرمز پس از ۶ ماه</li>
                    <li>حق کار و اقامت موقت</li>
                    <li>صدور حکم نهایی (پذیرش یا رد)</li>
                  </ol>
                </div>
              </div>

              {/* لینک‌های مفید */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <h3 className="font-black text-xs text-slate-900">
                  لینک‌های رسمی و مفید
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "ACNUR España", url: "https://help.unhcr.org/spain/" },
                    { label: "OAR – Oficina de Asilo", url: "https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/asilo/" },
                    { label: "CEAR (کمک به پناهندگان)", url: "https://www.cear.es/" },
                  ].map((link, i) => (
                    <a
                      key={i}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] bg-white border border-slate-200 text-indigo-600 font-bold px-3 py-1.5 rounded-xl hover:bg-indigo-50 transition-all"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ============ مودال بانک فرم‌های PDF و راهنمای تکمیل فارسی ============ */}
      <AnimatePresence>
        {isFormsModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
            onClick={() => setIsFormsModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="forms-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-4xl rounded-3xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-right"
              dir="rtl"
            >
              {/* هدر مودال */}
              <div className="bg-gradient-to-l from-slate-900 via-indigo-950 to-slate-900 text-white p-5 sm:p-6 flex items-start justify-between gap-4 border-b border-indigo-500/20 shrink-0">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-black">
                    <FileText className="w-3.5 h-3.5" />
                    <span>PDF آماده دانلود + راهنمای تکمیل فارسی ۲۰۲۶</span>
                  </div>
                  <h3
                    id="forms-modal-title"
                    className="text-base sm:text-xl font-black text-white"
                  >
                    بانک نمونه فرم‌های اصلی اداری اسپانیا
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-300 font-semibold">
                    نمونه پرشده فرم‌های EX-15، EX-17، Modelo 790-012 و EX-00 را دانلود کنید و بخش به بخش به فارسی بیاموزید.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFormsModalOpen(false)}
                  aria-label="بستن پنجره فرم‌ها"
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* تب انتخاب فرم */}
              <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap gap-2 shrink-0">
                {(Object.keys(officialForms) as ("ex15" | "ex17" | "m790" | "ex00")[]).map(
                  (key) => {
                    const f = officialForms[key];
                    const active = activeFormId === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveFormId(key)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                          active
                            ? "bg-indigo-600 text-white shadow-sm"
                            : "bg-white text-slate-700 border border-slate-200 hover:border-indigo-300"
                        }`}
                      >
                        <span className="font-mono">{f.code}</span>
                        <span className="text-[10px] opacity-85 hidden sm:inline">
                          ({f.badge})
                        </span>
                      </button>
                    );
                  }
                )}
              </div>

              {/* محتوای فرم انتخاب‌شده */}
              {(() => {
                const form = officialForms[activeFormId];
                return (
                  <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
                    {/* کارت معرفی و دکمه‌های دانلود */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white text-xs font-mono font-black">
                            {form.code}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-black">
                            عوارض دولتی: {form.fee}
                          </span>
                        </div>
                        <h4 className="text-sm sm:text-base font-black text-slate-900">
                          {form.titleFa}
                        </h4>
                        <p className="text-[11px] font-mono font-bold text-indigo-700" dir="ltr">
                          {form.titleEs}
                        </p>
                        <p className="text-xs text-slate-700 font-semibold leading-relaxed pt-1">
                          {form.whenToUse}
                        </p>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0">
                        <a
                          href={form.pdfUrl}
                          download={form.downloadName}
                          onClick={() =>
                            onPointsAdded?.(10, `دانلود نمونه فایل PDF فرم ${form.code}`)
                          }
                          className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-4 py-3 rounded-xl shadow-md transition-all cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          <span>دانلود PDF نمونه تکمیل‌شده</span>
                        </a>
                        <div className="flex gap-2">
                          <a
                            href={form.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold text-[11px] px-3 py-2 rounded-xl transition-all"
                          >
                            <FileText className="w-3.5 h-3.5 text-indigo-600" />
                            <span>پیش‌نمایش PDF</span>
                          </a>
                          <a
                            href={form.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 text-indigo-700 border border-indigo-200 font-bold text-[11px] px-3 py-2 rounded-xl transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>نسخه خام دولتی</span>
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* نکته طلایی */}
                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5 text-xs text-amber-900 font-semibold leading-relaxed">
                      <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="font-black">نکته کلیدی تکمیل فرم: </strong>
                        {form.goldenTip}
                      </div>
                    </div>

                    {/* راهنمای بخش به بخش فارسی */}
                    <div className="space-y-3">
                      <h5 className="text-xs sm:text-sm font-black text-slate-900 flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-indigo-600" />
                        <span>راهنمای گام‌به‌گام تکمیل فیلدهای اسپانیایی به فارسی</span>
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {form.sections.map((sec, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
                          >
                            <h6 className="text-xs font-black text-indigo-950 border-b border-slate-200 pb-2">
                              {sec.section}
                            </h6>
                            <ul className="space-y-2">
                              {sec.fields.map((fld, fIdx) => (
                                <li
                                  key={fIdx}
                                  className="text-[11.5px] leading-relaxed bg-white p-2.5 rounded-xl border border-slate-200/70"
                                >
                                  <span
                                    className="font-mono font-black text-indigo-700 block mb-0.5"
                                    dir="ltr"
                                  >
                                    {fld.es}
                                  </span>
                                  <span className="text-slate-700 font-semibold">
                                    {fld.fa}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* پیوست‌های الزامی */}
                    <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
                      <h5 className="text-xs font-black text-emerald-950 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>مدارک پیوست الزامی همراه با این فرم:</span>
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {form.attachments.map((att, aIdx) => (
                          <div
                            key={aIdx}
                            className="flex items-center gap-2 text-[11px] font-bold text-emerald-900 bg-white/80 px-3 py-2 rounded-xl border border-emerald-200/60"
                          >
                            <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[10px] font-mono flex items-center justify-center shrink-0">
                              {aIdx + 1}
                            </span>
                            <span>{att}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}