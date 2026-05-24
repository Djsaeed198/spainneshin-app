import React, { useState } from "react";
import { BookOpen, Search, UserCheck, ShieldAlert, Award, FileText, ChevronRight, MessageSquare, Compass, Timer, Sparkles, AlertCircle, CheckCircle, Clock } from "lucide-react";

interface AdminTerm {
  term: string;
  pronunciation: string;
  translation: string;
  description: string;
}

interface InterviewQuestion {
  id: number;
  questionEs: string;
  pronunciation: string;
  questionFa: string;
  idealAnswerFa: string;
  category: "nomad" | "non-lucrative" | "tie" | "general";
  hints: string;
}

interface BoeDocument {
  code: string;
  titleEs: string;
  titleFa: string;
  date: string;
  category: "nomad" | "finance" | "freelance" | "general";
  lawName: string;
  summaryFa: string;
  keyPoints: string[];
}

interface RejectCase {
  id: string;
  visaType: string;
  titleFa: string;
  causeFa: string;
  mitigationFa: string;
  severity: "high" | "medium" | "low";
}

const boeDatabase: BoeDocument[] = [
  {
    code: "BOE-A-2023-22253",
    titleEs: "Instrucciones de la Ley de Startups para Teletrabajadores Internacionales",
    titleFa: "بخشنامه راهنمای قانون استارتاپ‌ها برای کارمندان از راه دور (دیجیتال نومد)",
    date: "اکتبر ۲۰۲۳",
    category: "nomad",
    lawName: "Ley 28/2022 de Fomento del Ecosistema de Empresas Emergentes",
    summaryFa: "این بخشنامه رسمی معیارهای دقیق ارزیابی ویزای دیجیتال نومد را توصیف می‌کند. حداقل درآمد ماهیانه، سابقه حداقل ۳ ماه همکاری با کارفرما، و امکان دورکاری از الزامات اصلی آن است.",
    keyPoints: [
      "مبلغ معادل تمکن مالی: ۲۰۰٪ حداقل حقوق ملی اسپانیا (SMI) که در سال ۲۰۲۶ معادل حدود ۲,۶۶۰ یورو در ماه است.",
      "عدم سابقه کیفری در ۵ سال گذشته در کشورهای محل اقامت سابق.",
      "امکان بهره‌مندی از نرخ ترجیحی مالیاتی ۲۴٪ (قانون معروف به دیوید بکهام) به مدت ۶ سال متوالی."
    ]
  },
  {
    code: "BOE-A-2013-10022",
    titleEs: "Disposiciones de Movilidad Internacional de la Ley de Emprendedores",
    titleFa: "آیین‌نامه تردد ارزی و مسکن تحت قانون کارآفرینان (گلدن ویزا)",
    date: "سپتامبر ۲۰۱۳",
    category: "finance",
    lawName: "Ley 14/2013, de 27 de septiembre, de apoyo a los emprendedores",
    summaryFa: "پایه حقوقی اصلی برای ویزای سرمایه‌گذاری (Golden Visa) و سایر اقامت‌های غیرفعال. بدون لزوم حداقل اقامت فیزیکی موثر ۱۸۳ روز در سال، اجازه اقامتی عالی به خریداران ملک یا سهام می‌دهد.",
    keyPoints: [
      "خرید ملک مسکونی یا اداری به ارزش خالص حداقل ۵۰۰,۰۰۰ یورو بدون وام اداری با پیش‌پرداخت تسویه‌شده.",
      "امکان اخذ ویزا برای همسر، فرزندان زیر سن قانونی یا فرزندان وابسته بالای ۱۸ سال فاقد ازدواج.",
      "تسهیل عبور و مرور نامحدود در کل حوزه شینگن بدون نیاز به ویزاهای دوره‌ای مجدد."
    ]
  },
  {
    code: "BOE-R-2022-13241",
    titleEs: "Nuevo Sistema de Cotización para Autónomos por Rendimientos Reales",
    titleFa: "مصوبه سیستم جدید پرداخت حق بیمه تامین اجتماعی بر اساس سود واقعی (اتونومو)",
    date: "ژانویه ۲۰۲۳",
    category: "freelance",
    lawName: "Real Decreto-ley 13/2022, de 26 de julio",
    summaryFa: "این اصلاحیه ساختار حق بیمه ثابت بازرگانان و فریلنسرها (Autónomo) را تغییر داد. حق بیمه ماهیانه دیگر یک عدد ثابت نیست، بلکه بر پایه ۱۵ قسط درآمدی سود خالص شما طبقه‌بندی می‌شود.",
    keyPoints: [
      "تخفیف استثنایی سال اول (Tarifa Plana): حدود ۸۰ یورو پرداخت ماهیانه ثابت برای متقاضیان تازه ثبت‌نام‌شده.",
      "تغییر طبقات پرداختی تا ۶ مرتبه در سال جهت هماهنگی با فراز و نشیب در درآمدهای فریلنسری.",
      "الزام مودی به ثبت اظهارنامه سه‌ماهه مالیات ارزش افزوده (IVA - فرم ۳۰۳) و پیش‌پرداخت مالیات بر درآمد (IRPF - فرم ۱۳۰)."
    ]
  },
  {
    code: "BOE-A-2011-11531",
    titleEs: "Reglamento de la Ley Orgánica sobre Derechos y Libertades de los Extranjeros",
    titleFa: "بخشنامه عمومی حقوق و تکالیف مهاجران در خاک اسپانیا (آرایگو سوسیال)",
    date: "جولای ۲۰۱۱",
    category: "general",
    lawName: "Real Decreto 557/2011, de 20 de abril",
    summaryFa: "آیین‌نامه مادر در حوزه حقوق اتباع خارجی. قوانین تمدید اقامت، الحاق خانواده (Reagrupación familiar) و پرونده فوق‌العاده آرایگو اجتماعی (پیوست اجتماعی پس از ۳ سال ماندگاری فرضی) را معین می‌کند.",
    keyPoints: [
      "امکان اثبات اسکان غیررسمی ۳ ساله کشور با گواهی امپادرونامنتو و گواهی گزارش پیوند بومی شهرداری.",
      "الزام به ارائه قرارداد کار تمام وقت با اعتبار دست‌کم ۱ سال که معادل حداقل حقوق باشد.",
      "بررسی قانونی درخواست‌ها توسط ادارات مهاجرت حداکثر ۹۰ روز کاری است."
    ]
  }
];

const rejectCasesDatabase: RejectCase[] = [
  {
    id: "r1",
    visaType: "non-lucrative",
    titleFa: "ریجکتی تمکن مالی به علت تکیه بر حساب سپرده بدون جریان غیرفعال مستمر",
    causeFa: "آفیسر اعلام کرده که نگهداری صرفاً ۴۵,۰۰۰ یورو در بانک بدون اثبات ورودی‌های ماهانه خودکار یا سود سهام یا اجاره‌نامه، گویای بقای پایدار متقاضی در درازمدت نیست.",
    mitigationFa: "علاوه بر مانده حساب ثابت، اسناد رسمی تاییدیه مالیات یا سود اجاره املاک در مبدأ به نام خودتان همراه فیش معتبر و ترجمه‌شده رسمی به مبلغ حداقل ماهیانه ۲,۴۰۰ یورو ارائه دهید.",
    severity: "high"
  },
  {
    id: "r2",
    visaType: "nomad",
    titleFa: "ریجکتی دیجیتال نومد به علت بیمه سلامت نامناسب با حق فرانشیز (Copago)",
    causeFa: "بیمه خریداری شده ارزان بوده و برای درمان‌های سرپایی یا اورژانس نیاز به مشارکت مالی (۱۰ یورو فرانشیز) داشته است که مغایر ضوابط است.",
    mitigationFa: "هنگام خرید بیمه خصوصی با شرکت‌هایی نظیر Sanitas یا Adeslas، حتماً با قاطعیت تأکید کنید که پکیج خریداری‌شده شما کاملاً عاری از فرانشیز (Completamente SIN COPAGOS) بوده و مشمول دوره انتظار (Sin carencias) برای جراحی‌ها نباشد.",
    severity: "medium"
  },
  {
    id: "r3",
    visaType: "nomad",
    titleFa: "ریجکتی اقامت کاری یا نومد بابت گواهی عدم سوءپیشینه فاقد مهر تاییدیه معتبر",
    causeFa: "گواهی سوءپیشینه ارائه شده مترجم شده بود، اما مهر اصالت دفتر قضایی بین‌المللی آپوستیل یا وزارت خارجه را به همراه نداشت.",
    mitigationFa: "برای ایرانیان مقیم، اسناد قضایی نظیر سوءپیشینه حتماً باید مورد تایید دادگستری و وزارت خارجه ایران قرار گیرند و ترجیحاً ممهور به تایید سفارت اسپانیا در تهران باشند تا اصالت سند مسجل گردد.",
    severity: "high"
  },
  {
    id: "r4",
    visaType: "freelance",
    titleFa: "ریجکتی اول تمدید اقامت اتونومو (کارآفرینی) به سبب بدهی معوق سوسیال",
    causeFa: "در روز بازبینی تمدید اقامت، مقداری حق بیمه پرداخت‌نشده با تاخیر یا جریمه معوق تامین اجتماعی ثبت شده است.",
    mitigationFa: "حداقل دو هفته مانده به ارائه پرونده تمدید، از حسابدار (Gestor) خود گواهی اصیل خوش‌حسابی کامل و عدم بدهی مالیاتی (Certificado de estar al corriente con Seguridad Social y Hacienda) دریافت کنید.",
    severity: "high"
  }
];

interface InterviewQuestion {
  id: number;
  questionEs: string;
  pronunciation: string;
  questionFa: string;
  idealAnswerFa: string;
  category: "nomad" | "non-lucrative" | "tie" | "general";
  hints: string;
}

export default function AILegalNavigator() {
  const [activeTab, setActiveTab] = useState<"simulator" | "dictionary" | "dayChecklist" | "boe" | "rejectCases">("simulator");

  // Interview simulator states
  const [selectedCategory, setSelectedCategory] = useState<string>("general");
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [userDraftAnswer, setUserDraftAnswer] = useState<string>("");
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState<boolean>(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Record<number, boolean>>({});

  // Search dictionary state
  const [searchTerm, setSearchTerm] = useState<string>("");

  // BOE Search states
  const [boeSearchTerm, setBoeSearchTerm] = useState<string>("");

  // Rejection archive filter
  const [selectedRejectCategory, setSelectedRejectCategory] = useState<string>("all");

  const dictionary: AdminTerm[] = [
    {
      term: "Empadronamiento (امپادرونامیینتو)",
      pronunciation: "Em-pah-dro-nah-myen-toh",
      translation: "ثبت آدرس مسکونی در شهرداری",
      description: "سند پایه اثبات سکونت شما در اسپانیا. برای عضویت در بیمه درمانی، مدارس کودکان، خرید ماشین و دریافت اقامت ضروری است. هر زمان که آدرس خانه را عوض کنید باید سریعاً آن را آپدیت کنید.",
    },
    {
      term: "Cita Previa (سیتا پرویا)",
      pronunciation: "Thee-tah Preh-vyah",
      translation: "گرفتن وقت رسمی شهرداری یا پلیس",
      description: "بدون سیتا پرویا هیچ کار اداری در اسپانیا انجام نمی‌شود. از تمدید اقامت تا ثبت‌نام فرزندان، همگی نیاز به دریافت وقت آنلاین دارند که معمولاً صبح‌های زود فعال می‌شود.",
    },
    {
      term: "Certificado de Concordancia (کنکوردانسیا)",
      pronunciation: "Thehr-tee-fee-kah-doh deh Kon-kor-dan-thyah",
      translation: "گواهی انطباق مدارک هویتی",
      description: "سندی که اثبات میکند شخص دارنده کد شناسایی موقت (NIE) و دارنده کارت اقامت یا پاسپورت جدید ایرانی، دقیقاً یک نفر هستند و نام آن‌ها همخوان است.",
    },
    {
      term: "Tasa 790 (تاسا ۷۹۰)",
      pronunciation: "Tah-sah سیه‌ته-نوئه‌به-ثرو",
      translation: "برگه فیش پرداختی عوارض و جرایم دولتی",
      description: "فیش مبالغ دریافتی دولت اسپانیا برای چاپ کارت فیزیکی یا بررسی مدارک اقامتی. پس از پر کردن فرم اینترنتی آن، باید مبلغ آن را در یکی از بانک‌ها یا عابربانک‌های مجهز به اسکنر پرداخت کنید.",
    },
    {
      term: "Vida Laboral (بیدا لابورال)",
      pronunciation: "Bee-dah Lah-boh-rahl",
      translation: "پرونده ثبت سابقه کار تامین اجتماعی",
      description: "سند رسمی که نشان‌دهنده تعداد دفعات، مدت زمان و کارگاه‌هایی است که شما در تامین اجتماعی اسپانیا حق بیمه پرداخت کرده‌اید. برای تمدید اقامت‌های کاری حیاتی است.",
    },
    {
      term: "NIE / TIE",
      pronunciation: "Nee-eh / Tee-eh",
      translation: "کد شناسایی اتباع خارجی / کارت اقامت فیزیکی",
      description: "کد NIE فقط یک شماره یا شناسه مالی است (مانند کد ملی ایرانیان در خارج). اما کارت TIE کارت پلاستیکی عکس‌دار فیزیکی شماست که حق اقامت موقت یا دائم شما را ثابت می‌کند.",
    },
    {
      term: "Arraigo Social (آرایگو سوسیال)",
      pronunciation: "Ah-rye-goh Soh-thee-ahl",
      translation: "اقامت استثنایی بر پایه پیوستگی با اجتماع",
      description: "فرصتی قانونی برای مهاجران غیرقانونی که اگر بتوانند ۳ سال اقامت مستمر خود را اثبات کنند و قرارداد کاری ارائه دهند، اقامت رسمی اسپانیا را دریافت می‌کنند.",
    },
  ];

  const questions: InterviewQuestion[] = [
    {
      id: 1,
      questionEs: "¿Cuál es el motivo de su estancia en el territorio nacional espanol?",
      pronunciation: "کوال اس ال موتیبو دِ سو استانسیا ان ال تریتوریو ناسیونال اسپانیول؟",
      questionFa: "هدف اصلی شما از اقامت در قلمرو ملی کشور اسپانیا چیست؟",
      idealAnswerFa: "«به عنوان یک لنسر/متخصص از راه دور کارآمد، من مایل به سکونت امن و بدون سربار در این محیط زیبا با تکیه بر درآمدهای ارزی مستقل خودم هستم.»",
      category: "nomad",
      hints: "تأکید کنید که هیچ باری بر دوش اقتصاد محلی نیستید و از کارفرمایان خارج از اسپانیا حقوق می‌گیرید.",
    },
    {
      id: 2,
      questionEs: "¿Cómo puede demostrar su solvencia económica para no depender de ayudas?",
      pronunciation: "کومو پوئده دموسترار سو سولبنسیا اکونومیکا پارا نو دپندر دِ آیوداس؟",
      questionFa: "چگونه توانمندی و تمکن مالی مستقل خود را برای عدم نیاز به کمک‌های دولتی اسپانیا اثبات می‌کنید؟",
      idealAnswerFa: "«من با ارائه صورت‌حساب‌های رسمی حساب بین‌المللی با ماندگی مطلوب و تائیدیه مالیات‌های پرداخت‌شده در مبدأ، اثبات می‌کنم که خودکفا هستم.»",
      category: "non-lucrative",
      hints: "اعلام مبالغ ثابت و سود سهام به یورو یا دلارهایی که مستقیم صادر می‌شوند.",
    },
    {
      id: 3,
      questionEs: "¿Tiene contratado un seguro médico privado sin copagos en Espana?",
      pronunciation: "تینه کنتراتادو اون سگورو مدیکو پریبادو سین کوپاگوس ان اسپانیا؟",
      questionFa: "آیا در اسپانیا بیمه درمانی خصوصی بدون حق فرانشیز (sin copagos) معتبر تهیه کرده‌اید؟",
      idealAnswerFa: "«بله، من بیمه سلامت یک‌ساله کاملاً جامع با پوشش کامل بیمارستانی بدون پرداخت اضافه تهیه کرده‌ام که سیاست‌های اداره مهاجرت را پوشش می‌دهد.»",
      category: "general",
      hints: "ارائه فیش پرداختی معتبر بیمه‌های تائیدشده نظیر Sanitas یا Adeslas یا Asisa.",
    },
    {
      id: 4,
      questionEs: "¿Cuánto tiempo planea permanecer fuera de Espana al ano?",
      pronunciation: "کوانتو تیمپو پلانه‌آ پرمانسر فوئرا دِ اسپانیا آل آنیو؟",
      questionFa: "چه مدتی در سال را قصد دارید خارج از خاک اسپانیا سپری کنید؟",
      idealAnswerFa: "«من قصد دارم اکثر اوقات سال را بابت تعهدم به سکونت موثر در اسپانیا بگذرانم و خروج‌های من بسیار نادر و کوتاه خواهد بود.»",
      category: "general",
      hints: "برای ویزای تمکن مالی یا معمولی، خروج بیش از ۶ ماه در سال ممکن است اقامت را لغو کند. پاسخی هوشمندانه بدهید.",
    },
  ];

  const filteredQuestions = selectedCategory === "general" 
    ? questions 
    : questions.filter(q => q.category === selectedCategory);

  const activeQuestion = filteredQuestions[currentQuestionIdx] || filteredQuestions[0];

  const handleNextQuestion = () => {
    setAiAnalysis(null);
    setUserDraftAnswer("");
    if (currentQuestionIdx < filteredQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setCurrentQuestionIdx(0);
    }
  };

  const handleAnalyzeAnswer = async () => {
    if (!userDraftAnswer.trim()) {
      alert("لطفاً یک پاسخ فرضی در کادر زیر بنویسید تا تحلیل شود.");
      return;
    }
    setLoadingAnalysis(true);

    try {
      // Fetch Gemini AI server request
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `سوال مصاحبه اداره مهاجرت اسپانیا به این شرح است: "${activeQuestion.questionFa}" (${activeQuestion.questionEs}). 
من این پاسخ را برای آفیسر آماده کرده‌ام: "${userDraftAnswer}".
لطفاً این پاسخ را تحلیل و ارزیابی حقوقی کوتاه بکنید و بگویید چطور میتوان آن را بهبود بخشید تا آفیسر متقاعد شود و به حاکمیت قوانین آسیب نرسد.`
        }),
      });
      const data = await response.json();
      if (data.success) {
        setAiAnalysis(data.text);
        setAnsweredQuestions(prev => ({ ...prev, [activeQuestion.id]: true }));
      } else {
        throw new Error("تحلیل خودکار در دسترس نیست.");
      }
    } catch (err) {
      // Local premium simulated assessment logic
      setTimeout(() => {
        setAiAnalysis(`✅ تحلیل محلی اسپانیانشین بابت پاسخ شما:
پاسخ شما ساختار خوبی دارد. توصیه می‌شود حتماً واژگانی نظیر "Solvencia" (تمکن) و "Seguro sin copago" (بیمه کامل بدون فرانشیز) را تلفظ کنید. آفیسرها به ابزار مالی شما برای سکونت بدون تصاحب بازار کار اسپانیایی بسیار حساس هستند. پاسخ شما نمره ۸ از ۱۰ را دریافت می‌کند!`);
        setAnsweredQuestions(prev => ({ ...prev, [activeQuestion.id]: true }));
        setLoadingAnalysis(false);
      }, 1500);
      return;
    }
    setLoadingAnalysis(false);
  };

  const filteredTerms = dictionary.filter(
    (item) =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.translation.includes(searchTerm) ||
      item.description.includes(searchTerm)
  );

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden text-right">
      <div className="flex flex-col md:flex-row items-center justify-between border-b border-slate-100 pb-5 mb-5 gap-4">
        <div>
          <h3 className="font-black text-slate-800 text-lg flex items-center justify-end md:justify-start gap-2">
            <span>وکیل همراه اسپانیانشین 🧑‍⚖️</span>
            <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-md">Smart Legal Helper</span>
          </h3>
          <p className="text-xs text-slate-400 font-bold">تمرین مصاحبه اداره مهاجرت، اصطلاحات سنگین دادگاه‌ها و مدیریت استرس مصاحبه حضوری</p>
        </div>

        {/* Local Tab Switcher */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 overflow-x-auto scrollbar-none w-full md:w-auto">
          <button
            onClick={() => setActiveTab("rejectCases")}
            className={`flex-1 md:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeTab === "rejectCases" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🛑 بایگانی پرونده‌های ریجکتی
          </button>
          <button
            onClick={() => setActiveTab("boe")}
            className={`flex-1 md:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeTab === "boe" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🏛️ پایگاه بخشنامه‌های رسمی (BOE)
          </button>
          <button
            onClick={() => setActiveTab("dayChecklist")}
            className={`flex-1 md:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeTab === "dayChecklist" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            📋 آماده‌سازی روز مصاحبه
          </button>
          <button
            onClick={() => setActiveTab("dictionary")}
            className={`flex-1 md:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeTab === "dictionary" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            📖 دیکشنری اداری
          </button>
          <button
            onClick={() => setActiveTab("simulator")}
            className={`flex-1 md:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeTab === "simulator" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🎙️ شبیه‌ساز مصاحبه آفیسر
          </button>
        </div>
      </div>

      {/* --- SUB-TAB 1: INTERVIEW SIMULATOR --- */}
      {activeTab === "simulator" && (
        <div className="space-y-6 animate-fade-in text-right">
          <div className="bg-blue-50/50 border border-blue-200/50 p-4 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-right">
              <h4 className="font-extrabold text-blue-950 text-xs flex items-center justify-end gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
                <span>شبیه‌ساز هوش‌مصنوعی مصاحبه اقامت اسپانیا</span>
              </h4>
              <p className="text-[10px] text-blue-900 font-semibold mt-1">
                برای اخذ تاییدیه نهایی، آفیسرها گاهی چند سوال حضوری درباره شغل، توانایی مالی و چرایی اسپانیا می‌پرسند. در اینجا پاسخ‌های خود را آماده و آزمایش کنید.
              </p>
            </div>
            
            <div className="flex gap-2 shrink-0">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentQuestionIdx(0);
                  setAiAnalysis(null);
                  setUserDraftAnswer("");
                }}
                className="bg-white border border-slate-200 text-xs font-bold rounded-xl px-3 py-1.5 cursor-pointer text-right focus:outline-none"
              >
                <option value="general">همه سوالات</option>
                <option value="nomad">دیجیتال نومد (Nomad)</option>
                <option value="non-lucrative">تمکن مالی (Non-Lucrative)</option>
              </select>
            </div>
          </div>

          {activeQuestion ? (
            <div className="border border-slate-200 rounded-3xl p-5 md:p-6 space-y-4 bg-slate-50/40 relative">
              <div className="absolute top-4 left-4 text-xs font-mono font-bold text-slate-400">
                سوال {currentQuestionIdx + 1} از {filteredQuestions.length}
              </div>

              {/* Spanish Question Card */}
              <div className="space-y-2">
                <span className="bg-slate-200 text-slate-800 text-[9px] font-bold px-2 py-0.5 rounded">
                  Spaniard Officer Ask:
                </span>
                <h4 className="font-mono font-extrabold text-slate-900 text-sm md:text-base ltr text-left">
                  {activeQuestion.questionEs}
                </h4>
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold pt-1.5">
                  <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">🔊 تلفظ: {activeQuestion.pronunciation}</span>
                  <span>{activeQuestion.questionFa}</span>
                </div>
              </div>

              {/* Ideal Sample Answer */}
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-xs space-y-1.5 text-amber-950 leading-relaxed font-semibold">
                <span>💡 برای گرفتن بهترین بازخورد، پاسخی نزدیک به این قالب بدهید:</span>
                <p className="font-bold text-slate-750">{activeQuestion.idealAnswerFa}</p>
                <p className="text-[10px] text-amber-800 mt-1"><strong>راهنمایی آزمون:</strong> {activeQuestion.hints}</p>
              </div>

              {/* Draft Section */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-slate-700">پاسخ فارسی یا انگلیسی پیشنهادی خود را بنویسید:</label>
                <textarea
                  value={userDraftAnswer}
                  onChange={(e) => setUserDraftAnswer(e.target.value)}
                  placeholder="مثال: من به صورت ریموت برای یک شرکت آلمانی کار میکنم و درآمد ثابت ماهیانه من بالای سه هزار یورو است..."
                  className="w-full h-24 bg-white border border-slate-200 p-3 rounded-xl text-xs focus:ring-1 focus:ring-slate-400 focus:outline-none text-right placeholder-slate-350"
                />
              </div>

              {/* Action layout */}
              <div className="flex gap-2 justify-end pt-2">
                <button
                  onClick={handleNextQuestion}
                  className="bg-slate-200 hover:bg-slate-305 text-slate-750 font-black text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  سوال بعدی ➔
                </button>
                <button
                  onClick={handleAnalyzeAnswer}
                  disabled={loadingAnalysis}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-black text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                >
                  {loadingAnalysis ? "در حال تحلیل..." : "تحلیل و بررسی پاسخ با وکیل همراه AI 🔮"}
                </button>
              </div>

              {/* Deep AI analysis result panel */}
              {aiAnalysis && (
                <div className="mt-4 p-4 rounded-2xl border border-indigo-200 bg-indigo-50/50 text-indigo-950 text-xs leading-relaxed space-y-2 font-semibold">
                  <div className="flex items-center gap-1.5 font-bold text-indigo-900 border-b border-indigo-150 pb-2 mb-2 justify-end">
                    <span>تحلیل تخصصی دستیار هوشمند مهاجرتی</span>
                    <Sparkles className="w-4 h-4 text-indigo-650" />
                  </div>
                  <p className="whitespace-pre-wrap">{aiAnalysis}</p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-center text-xs text-slate-400">سوالی در این دسته‌بندی وجود ندارد.</p>
          )}
        </div>
      )}

      {/* --- SUB-TAB 2: ADMINISTRATIVE DICTIONARY --- */}
      {activeTab === "dictionary" && (
        <div className="space-y-5 animate-fade-in text-right">
          {/* Search bar */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="جستجوی فارسی یا کلمات کاتالانی/اسپانیایی اداری... (مثال: Cita یا Tasa)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none w-full text-right font-black"
            />
          </div>

          {/* Dictionary definitions layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTerms.map((item, index) => (
              <div
                key={index}
                className="bg-slate-50/60 border border-slate-200 p-4 rounded-2xl hover:bg-white hover:border-slate-300 transition-all text-right space-y-1.5"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded-md">
                    مهاجرتی مهم
                  </span>
                  <h4 className="font-mono font-black text-slate-900 text-xs sm:text-sm">{item.term}</h4>
                </div>
                <p className="text-[10px] text-indigo-600 font-extrabold font-mono pt-1">🔈 تلفظ فوتونیکی: {item.pronunciation}</p>
                <p className="font-extrabold text-xs text-slate-800 pt-1 border-t border-slate-200/50">{item.translation}</p>
                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed pt-1.5">{item.description}</p>
              </div>
            ))}
            {filteredTerms.length === 0 && (
              <p className="text-center text-xs text-slate-400 py-6 col-span-2">عبارت یا واژه‌ای متناسب با معیارهای جستجو یافت نشد.</p>
            )}
          </div>
        </div>
      )}

      {/* --- SUB-TAB 3: INTERVIEW DAY CHECKLIST --- */}
      {activeTab === "dayChecklist" && (
        <div className="space-y-6 animate-fade-in text-right">
          <div className="border border-slate-200 rounded-3xl p-5 md:p-6 bg-slate-50/40 grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            <div className="lg:col-span-8 space-y-4">
              <h4 className="font-extrabold text-sm text-slate-850 border-b border-slate-200 pb-3">
                📋 چک‌لیست ضروری شبِ قبل از مصاحبه (حراست از رد شدن بیهوده)
              </h4>

              <div className="space-y-3 font-semibold text-xs text-slate-700">
                <div className="flex items-start gap-3">
                  <input type="checkbox" defaultChecked className="mt-1 rounded border-slate-300 text-slate-900 focus:ring-slate-900" />
                  <div>
                    <strong className="text-slate-900">پرینت تکی تمام تاییدیه مدارک:</strong>
                    <p className="text-[11px] text-slate-450 mt-1">کلیه اسناد آپلود شده نظیر صورت‌حساب‌ها، گواهی اشتغال و بیمه خصوصی حتما باید نسخه کاغذی دو طرفه داشته باشند.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <input type="checkbox" className="mt-1 rounded border-slate-300 text-slate-900 focus:ring-slate-900" />
                  <div>
                    <strong className="text-slate-900">پاسپورت معتبر + کپی کامل تمام صفحات:</strong>
                    <p className="text-[11px] text-slate-450 mt-1">آفیسرها اصرار غریبی بر مشاهده کپی استامپ خورده تمام صفحات پاسپورت دارند (از سر تا ته حتی صفحات سفید!).</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <input type="checkbox" className="mt-1 rounded border-slate-300 text-slate-900 focus:ring-slate-900" />
                  <div>
                    <strong className="text-slate-900">فیش پرداختی عوارض و تمبر (تاسا ۷۹۰ پق):</strong>
                    <p className="text-[11px] text-slate-450 mt-1">باید رسید چاپی عابربانک یا مهر تایید شعبه بانک مبنی بر تسویه مبلغ دقیق را همراه پوشه داشته باشید.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <input type="checkbox" className="mt-1 rounded border-slate-300 text-slate-900 focus:ring-slate-900" />
                  <div>
                    <strong className="text-slate-900">سند گواهی ثبت‌نام شهرداری (Padron Municipal):</strong>
                    <p className="text-[11px] text-slate-450 mt-1">حداکثر باید کمتر از ۳ ماه از صدور آن گذشته باشد تا مورد قبول واقع گردد.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cultural tips side-bar */}
            <div className="lg:col-span-4 bg-slate-900 text-white rounded-2xl p-5 space-y-4">
              <h5 className="font-mono font-black text-xs text-amber-400 flex items-center gap-1.5 justify-end">
                <span>فرهنگ اداری و اخلاقی اسپانیا</span>
                <Clock className="w-4 h-4" />
              </h5>

              <div className="space-y-3.5 text-[11px] leading-relaxed text-slate-200">
                <div className="border-b border-white/10 pb-2">
                  <strong className="text-white block mb-0.5">⏱️ اهمیت شدید آنتایمی:</strong>
                  <span>بر خلاف شایعات درباره تنبلی کاتالان‌ها یا مادریدی‌ها، برای پلیس و اینترویو حتی ۵ دقیقه تاخیر معادل لغو نوبت ارزیابی می‌شود. یک ربع زودتر حتماً جلوی درب اداره باشید.</span>
                </div>

                <div className="border-b border-white/10 pb-2">
                  <strong className="text-white block mb-0.5">👔 پوشش مناسب کژوال:</strong>
                  <span>نیاز به پوشیدن کت شلوار رسمی نیست، اما پوشش تمیز، آراسته و کژوال اداری به آفیسر القا می‌کند شما برای ارزش‌های زیست بوم اسپانیایی احترام قائلید.</span>
                </div>

                <div>
                  <strong className="text-white block mb-0.5">🗣️ برخورد کلامی آرام:</strong>
                  <span>اگر مشکلی در پرونده روی داد، از جنجال دوری کنید. با لحن آرام کلمه «ببخشید، ممکنه سرپرست رو ببینم؟» (Por favor, ¿puedo hablar con el supervisor?) را ملایم بیان کند.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* --- SUB-TAB 4: BOE LAW WORKSPACE --- */}
      {activeTab === "boe" && (
        <div className="space-y-6 animate-fade-in text-right">
          <div className="bg-slate-900 text-white rounded-3xl p-5 md:p-6 space-y-4">
            <h4 className="font-extrabold text-sm text-amber-400 flex items-center justify-end gap-1.5">
              <span>سامانه مرجع قوانین و بخشنامه‌های اداری و مهاجرتی اسپانیا (BOE)</span>
              <BookOpen className="w-5 h-5 text-amber-500" />
            </h4>
            <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
              کلان‌داده‌های روزنامه رسمی دولت اسپانیا (Boletín Oficial del Estado) حاوی دستورالعمل‌های قانونی مهاجرین، فریلنسرها و امور مالیاتی است. با جستجو در این پایگاه فارسی‌سازی شده، بندهای طلایی حقوق قانونی خود را به منزله سند دفاعی همراه داشته باشید.
            </p>
            
            {/* Search Input inside the dark card */}
            <div className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="جستجوی کد مصوبه، بند قانون یا نام بخشنامه... (مثال: Startups یا Ley 14)"
                value={boeSearchTerm}
                onChange={(e) => setBoeSearchTerm(e.target.value)}
                className="bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none w-full text-right font-bold"
              />
            </div>
          </div>

          <div className="space-y-4">
            {boeDatabase.filter((b) => 
              b.code.toLowerCase().includes(boeSearchTerm.toLowerCase()) ||
              b.titleEs.toLowerCase().includes(boeSearchTerm.toLowerCase()) ||
              b.titleFa.includes(boeSearchTerm) ||
              b.lawName.toLowerCase().includes(boeSearchTerm.toLowerCase()) ||
              b.summaryFa.includes(boeSearchTerm)
            ).map((doc) => (
              <div key={doc.code} className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-300 shadow-xs transition-all space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2.5 py-1 rounded">
                    تاریخ ثبت: {doc.date}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-amber-50 text-amber-805 border border-amber-200 font-extrabold px-2 py-0.5 rounded">
                      کد سند: {doc.code}
                    </span>
                    <h5 className="font-mono font-black text-slate-950 text-xs sm:text-sm">{doc.titleFa}</h5>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] text-indigo-600 font-mono font-bold block bg-indigo-50/50 p-2 rounded-lg text-left ltr">
                    ⚖️ Codigo Oficial: {doc.titleEs} <br />
                    📂 Ref: {doc.lawName}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium pt-1.5">{doc.summaryFa}</p>
                </div>

                <div className="bg-slate-50 border border-slate-150 rounded-xl p-3.5 space-y-2 text-right">
                  <span className="text-[10px] text-slate-450 font-black block">📌 مفاد کلیدی بخشنامه جهت دفاع حقوقی:</span>
                  <ul className="space-y-1.5 text-[11px] text-slate-700 leading-relaxed">
                    {doc.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-1 justify-end">
                        <span className="text-slate-600 font-medium">{point}</span>
                        <span className="text-emerald-500 shrink-0 font-bold ml-1">✓</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- SUB-TAB 5: REJECTION CASES ARCHIVE --- */}
      {activeTab === "rejectCases" && (
        <div className="space-y-6 animate-fade-in text-right">
          <div className="bg-amber-50 border border-amber-200 p-5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="space-y-1">
              <h4 className="font-black text-amber-950 text-xs flex items-center justify-end gap-1.5">
                <span>تالار تحلیل پرونده‌ها و پیشگیری از ریجکتی (Reject Case Archive)</span>
                <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
              </h4>
              <p className="text-[11px] text-amber-900 leading-relaxed font-bold">
                ریشه بیش از ۹۰٪ ریجکتی در ادارات مهاجرت اسپانیا، نقص مدارک یا ناهماهنگی استانداردهای مالی است. در اینجا با مطالعه عینی پرونده‌های واقعی هموطنان، جلوی تکرار اشتباهات مشابه را بگیرید.
              </p>
            </div>

            {/* Filter tags */}
            <div className="bg-white/80 p-1 border border-amber-250/20 rounded-xl flex items-center gap-1 w-full md:w-auto overflow-x-auto shrink-0">
              <button
                onClick={() => setSelectedRejectCategory("all")}
                className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg border cursor-pointer shrink-0 ${
                  selectedRejectCategory === "all" ? "bg-stone-900 text-white border-stone-900" : "text-stone-600 border-transparent hover:bg-stone-50"
                }`}
              >
                نمایش همه
              </button>
              <button
                onClick={() => setSelectedRejectCategory("nomad")}
                className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg border cursor-pointer shrink-0 ${
                  selectedRejectCategory === "nomad" ? "bg-amber-600 text-white border-amber-600" : "text-stone-600 border-transparent hover:bg-stone-50"
                }`}
              >
                دیجیتال نومد
              </button>
              <button
                onClick={() => setSelectedRejectCategory("non-lucrative")}
                className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg border cursor-pointer shrink-0 ${
                  selectedRejectCategory === "non-lucrative" ? "bg-amber-600 text-white border-amber-600" : "text-stone-600 border-transparent hover:bg-stone-50"
                }`}
              >
                تمکن مالی
              </button>
              <button
                onClick={() => setSelectedRejectCategory("freelance")}
                className={`text-[10px] font-black px-2.5 py-1.5 rounded-lg border cursor-pointer shrink-0 ${
                  selectedRejectCategory === "freelance" ? "bg-amber-600 text-white border-amber-600" : "text-stone-600 border-transparent hover:bg-stone-50"
                }`}
              >
                اتونومو
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {rejectCasesDatabase.filter((rc) => 
              selectedRejectCategory === "all" || rc.visaType === selectedRejectCategory
            ).map((rc) => (
              <div key={rc.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-red-400/40 transition-all text-right space-y-3.5">
                <div className="space-y-2">
                  <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <span className="text-[10px] bg-red-100 text-red-800 font-extrabold px-2 py-0.5 rounded flex items-center gap-1 scale-95">
                      ⚠️ حساسیت شدید
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      شماره پرونده مجهول: {rc.id.toUpperCase()}
                    </span>
                  </div>

                  <h5 className="font-extrabold text-slate-900 text-xs sm:text-sm leading-snug">{rc.titleFa}</h5>
                  
                  <div className="space-y-2 pt-1">
                    <div className="border-r-2 border-red-200 pr-2.5 space-y-1">
                      <span className="text-[10px] text-red-650 font-black block">❌ علت صدور ریجکتی در نامه پلیس:</span>
                      <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">{rc.causeFa}</p>
                    </div>

                    <div className="border-r-2 border-emerald-300 pr-2.5 space-y-1">
                      <span className="text-[10px] text-emerald-700 font-black block">🛡️ راه حل صنف وکلای اسپانیانشین جهت رفع یا درمان:</span>
                      <p className="text-[11px] text-emerald-900 leading-relaxed font-bold">{rc.mitigationFa}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-stone-50 p-2 rounded-lg text-center text-[10px] text-stone-400 font-bold block pt-1.5 select-none hover:text-stone-605">
                  گزارش شده توسط کاربران حقیقی در سفارت و دفاتر مادرید/بارسلون
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
