import React, { useState, useMemo } from "react";
import { 
  Sparkles, 
  HelpCircle, 
  DollarSign, 
  Map, 
  Heart, 
  Briefcase, 
  GraduationCap, 
  Calculator, 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Info,
  Layers,
  Award,
  BookOpen
} from "lucide-react";

interface ImmigrationAdvisorSystemProps {
  onPointsAdded: (pts: number, reason: string) => void;
}

// Pathway definition structure
interface MigrationPathway {
  id: string;
  name: string;
  category: string;
  matchScore: number;
  monthlyRequiredEuro: number;
  timeframeMonths: number;
  description: string;
  pros: string[];
  cons: string[];
  iranianEmbassyTip: string;
  requiredDocuments: string[];
}

export default function ImmigrationAdvisorSystem({ onPointsAdded }: ImmigrationAdvisorSystemProps) {
  // Question step tracking
  const [step, setStep] = useState<number>(1);
  const totalSteps = 4;

  // Questionnaire responses state
  const [monthlyIncome, setMonthlyIncome] = useState<number>(1500); // in Euros equivalent
  const [hasPassiveIncome, setHasPassiveIncome] = useState<string>("no"); // rent, dividends, etc.
  const [primarySource, setPrimarySource] = useState<"contract" | "freelance" | "saving" | "none">("freelance");
  const [hasForeignEmployer, setHasForeignEmployer] = useState<boolean>(true); // For Digital Nomad
  const [educationLevel, setEducationLevel] = useState<"bachelor_plus" | "associate_or_less">("bachelor_plus");
  const [maritalStatus, setMaritalStatus] = useState<"single" | "married_children" | "married_no_children">("single");
  const [spanishSkill, setSpanishSkill] = useState<"not_at_all" | "basic_a2" | "fluent_b2">("basic_a2");
  const [purpose, setPurpose] = useState<"work" | "study" | "investment" | "easy_living">("work");
  const [currentVibeInsideSpain, setCurrentVibeInsideSpain] = useState<boolean>(false); // Is inside Spain illegally/legally?

  // Calculate scores for paths dynamically based on answers
  const migrationPathways: MigrationPathway[] = useMemo(() => {
    const list: MigrationPathway[] = [
      {
        id: "path_digital_nomad",
        name: "ویزای فریلنسری و دورکاری (Digital Nomad)",
        category: "اقامت کاری با حق اشتغال ملّی",
        matchScore: 0,
        monthlyRequiredEuro: maritalStatus === "single" ? 2640 : maritalStatus === "married_no_children" ? 3640 : 4000,
        timeframeMonths: 3,
        description: "محبوب‌ترین مسیر سال ۲۰۲۶ برای متخصصان آی‌تی، فریلنسرها و پرسنل کار از راه دور که حقوق بالایی از شرکت‌های غیر اسپانیایی می‌گیرند.",
        pros: [
          "امکان صدور مستقیم ۳ ساله از داخل خاک اسپانیا با ویزای شینگن",
          "برخورداری همراهان از حق کار کامل بدون بروکراسی",
          "مزایای مالیاتی ممتاز قانون بکام (تخفیف نرخ مالیات کلی به ۱۵٪ تا ۲۴٪)",
          "قابلیت تبدیل آسان ارادی به اقامت دائم طولانی‌مدت"
        ],
        cons: [
          "نیاز به اثبات کارفرمای با قدمت ثبتی بالای ۱ سال در خارج از اسپانیا",
          "شرط ارائه سابقهٔ تأمین اجتماعی یا بیمهٔ مستمر ۳ ماهه در مبدا استخدامی",
          "مبلغ تمکن ماهانه نسبتاً بالا با در نظر گرفتن SMI سال ۲۰۲۶"
        ],
        iranianEmbassyTip: "افسران پرونده در سفارت تهران نسبت به اصالت فاکتورها و قراردادها به شدت حساس هستند. حتماً نامه تاییدیه صریح دورکاری کارفرما را ممهور به آپوستیل و ترجمه قسم‌خورده رسمی اسپانیانی تهیه فرمایید.",
        requiredDocuments: [
          "قرارداد همکاری مستحکم با شرکت غیر اسپانیایی (حداقل یکساله)",
          "رزومه کاری مجهز به مدرک دانشگاهی مرتبط با مهارت شغلی",
          "پرینت ۳ ماهه حساب متناظر با ثبت تراکنش واریزی حقوق کارفرما",
          "گواهی عدم سوءپیشینه از ایران به همراه تست سلامت پزشکی معتبر"
        ]
      },
      {
        id: "path_non_lucrative",
        name: "اقامت تمکن مالی / خودحمایتی (No Lucrativa)",
        category: "اقامت بدون اجازه کار استخدامی مستقیم",
        matchScore: 0,
        monthlyRequiredEuro: maritalStatus === "single" ? 2500 : maritalStatus === "married_no_children" ? 3130 : 3760,
        timeframeMonths: 4,
        description: "مناسب برای قشر مرفه و بازنشستگانی که درآمد غیرفعال پایداری در ایران (مانند سود سهام، اجاره املاک یا مستمری رسمی) دارند.",
        pros: [
          "ساده‌ترین مسیر برای اثبات، بدون نیاز به داشتن کارفرما یا ارائه پروژه کاری",
          "پوشش آسان تر برای تمدید اقامت فرزندان دانش‌آموز",
          "عدم اجبار به آزمون‌های زبانی سخت‌گیرانه برای دریافت کارت اولیه"
        ],
        cons: [
          "عدم اجازه کار حقوق‌بگیری در داخل اسپانیا در سال‌های ابتدایی",
          "اجبار به حضور در خاک اسپانیا به مدت حداقل ۱۸۳ روز که ریسک مالیاتی دارد",
          "حساسیت بسیار زیاد روی فرارهای مالیاتی و منشأ واقعی ثروت در ایران"
        ],
        iranianEmbassyTip: "سود بانکی انباشته شده ساده کارساز نیست. آفیسر مایل است اجاره‌نامه‌های رسمی ثبتی به همراه گواهی مالیاتی یا اسناد مالکیتی را به عنوان منبع پایدار ماهانه ببیند.",
        requiredDocuments: [
          "اسناد مالکیت شش‌دانگ ملک با سند ثبتی معتبر رسمی در تایید درآمد اجاره",
          "گواهی اثبات دریافت سود سهام رسمی یا مستمری بازنشستگی کشوری",
          "تاییدیه تمکن مالی به یورو با نرخ یورو آزاد (نه دولتی) در حساب ایران",
          "بیمه درمانی خصوصی و طلایی درمان در اسپانیا (سقف کامل بدون فرانشیز)"
        ]
      },
      {
        id: "path_skilled_job",
        name: "ویزای جستجوی کار متخصصان نخبه و کادر درمان",
        category: "اقامت کاری ۱۲ ماهه مشروط",
        matchScore: 0,
        monthlyRequiredEuro: 1200,
        timeframeMonths: 3,
        description: "ویزای جدید مصوب ۲۰۲۶ که بر پایه سیستم امتیازدهی ویژه، به نیروهای مستعد حوزه مهندسی، برنامه‌نویسی و کادر درمان فرصت مهاجرت برای اشتراک کار می‌دهد.",
        pros: [
          "اجازه اقامت موقت یکساله جهت پرزنت حضوری و بستن قرارداد با کارفرماها",
          "معافیت از بررسی بازار کار کارفرما (برخلاف مسیرهای عمومی خسته کننده گذشته)",
          "امکان الحاق خانواده به محض بستن قرارداد و معادل‌سازی مدرک"
        ],
        cons: [
          "رقابت شدید در بازار کار محلی و تسلط مطلق به زبان اسپانیایی (حداقل B2 مقتضی است)",
          "محدود به رشته‌های تحصیلی دارای کمبود اعلام شده در وزارت مهاجرت اسپانیا"
        ],
        iranianEmbassyTip: "بدون تاییدیه اولیه مدارک هومولوگاسیون توسط وزارت علوم مادرید، آفیسر از صدور ویزا در تهران خودداری خواهد کرد. سیستم الکترونیک ۲۰۲۶ را فوراً برای ارسال اصالت استارت بزنید.",
        requiredDocuments: [
          "مدرک لیسانس یا فوق لیسانس تایید شده ممهور به مهر آپوستیل",
          "گواهی معادل‌سازی موقت یا گشودن رسمی پرونده در پلتفرم جدید وزارت علوم",
          "رزومه کاری حرفه‌ای منطبق بر قالب رسمی رزومه‌نویسی اروپایی",
          "اثبات تمکن مالی معیشتی اولیه برای تامین مخارج خود در بازه کاریابی"
        ]
      },
      {
        id: "path_student_advanced",
        name: "اقامت تحصیلی پیشرفته (با حق کار تمام‌وقت خودکار)",
        category: "اقامت دانشجویی دوره‌های معتبر دانشگاهی",
        matchScore: 0,
        monthlyRequiredEuro: maritalStatus === "single" ? 900 : 1500,
        timeframeMonths: 2,
        description: "مسیر میانبر کم‌هزینه برای اخذ پذیرش دانشگاهی در رنج سنی متوسط تا جوان، که در قوانین ۲۰۲۶ بدون بروکراسی اجازه کار تمام‌وقت ۳۰ ساعته اعطا می‌کند.",
        pros: [
          "صدور سریع ویزا نسبت به سایر روش‌ها و امکان تغییر کارفرما به اقامت دائم",
          "بدون نیاز به خارج شدن از خاک اسپانیا جهت تبدیل سریع به کارت کارگری",
          "برخورداری از تخفیف‌های عمیق درون پورتالی تمدید کارت دانشجویی"
        ],
        cons: [
          "زمان طولانی تحصیل و عدم محاسبهٔ صد در صدی مدت دانشجویی در اخذ پاسپورت نهایی",
          "شهریه سالانه دانشگاه‌ها و کالج‌ها و سختی تطبیق همزمان کار با درس"
        ],
        iranianEmbassyTip: "پذیرش از آموزشگاه‌های زبان متفرقه سطح پایین ریسک ریجکتی به شدت بالایی در تهران دارد. اخذ پذیرش رسمی ارشد یا دکتری از دانشگاه‌های معتبر ایالتی را اکیداً توصیه می‌کنیم.",
        requiredDocuments: [
          "نامه پذیرش قطعی و تمام‌وقت دارای کد رجیستری رسمی دانشگاه اسپانیایی",
          "گواهی بانکی تمکن مالی ارزی در ایران با مانده متناظر کل سال تحصیلی",
          "برنامه تحصیلی منسجم و اهداف شغلی توجیه‌کننده بازگشت یا ادغام معقول",
          "بیمه دانشجویی مسافرتی یا بومی با پوشش ۱۰۰ درصدی هزینه‌های بستری"
        ]
      },
      {
        id: "path_arraigo_regularization",
        name: "طرح ویژه عادی‌سازی و قانونی‌سازی مهاجران (Arraigo / Regularización)",
        category: "عادی‌سازی وضعیت حضور درون‌خاکی",
        matchScore: 0,
        monthlyRequiredEuro: 650,
        timeframeMonths: 6,
        description: "مسیر تایید شده قضایی دیوان عالی در سال ۲۰۲۶ برای کسانی که هم‌اکنون به طرق گوناگون در داخل کشور حضور دارند و به طور قانونی ساماندهی می‌شوند.",
        pros: [
          "چراغ سبز دادگاه عالی برای حل معضل عدم مدرک (فاقد اوراق)",
          "تبدیل مستقیم سوابق کاری نامنظم به قرارداد کار رسمی و تایید شده",
          "حمایت حقوقی کامل صنف اسپانیانشین در پروسه الحاق اداری"
        ],
        cons: [
          "نیازمند اثبات حداقل ۱ تا ۳ سال حضور فیزیکی مستمر در اسپانیا (برگه پادون)",
          "عدم شمولیت برای کسانی که در خارج از کشور اسپانیا حضور دارند"
        ],
        iranianEmbassyTip: "ارائهٔ پیوست کارت‌های خرید روزانه، پادون مکرر و عکس‌های معتبرِ تاریخ‌دار به کلینیک‌ها و دفاتر گرانمایه شهرداری جهت تایید حضور فیزیکی بسیار موثر است.",
        requiredDocuments: [
          "گواهی ثبت‌نام تاریخی در شهرداری (Padrón Histórico)",
          "رسیدهای رسمی معتمد، ویزیت‌های پزشکی، ثبت‌نام کلاس‌های فوق برنامه",
          "قرارداد کار توافقی با یک کارفرمای اسپانیایی واجد شرایط مفصل مالیاتی",
          "عدم سوءپیشینه از ایران تفویض شده و ترجمه رسمی خوورادو"
        ]
      }
    ];

    // --- ALGORITHM TO ASSIGN MATCHING SCORES ---
    return list.map(path => {
      let score = 50; // default base score

      // Purpose weighting
      if (purpose === "work") {
        if (path.id === "path_digital_nomad") score += 20;
        if (path.id === "path_skilled_job") score += 25;
        if (path.id === "path_student_advanced") score += 10;
      } else if (purpose === "easy_living") {
        if (path.id === "path_non_lucrative") score += 30;
      } else if (purpose === "study") {
        if (path.id === "path_student_advanced") score += 35;
        if (path.id === "path_skilled_job") score += 5;
      }

      // Inside/Outside Spain factor
      if (currentVibeInsideSpain) {
        if (path.id === "path_arraigo_regularization") score += 45;
        else score -= 30; // standard out-of-country visas are harder if illegally inside
      } else {
        if (path.id === "path_arraigo_regularization") score -= 45; // Cannot do Arraigo from Tehran
      }

      // Income weightings
      if (monthlyIncome >= path.monthlyRequiredEuro) {
        score += 20;
      } else {
        const diff = path.monthlyRequiredEuro - monthlyIncome;
        score -= Math.min(35, Math.floor(diff / 100) * 4); // Penalty for lower income
      }

      // Passive income weightings
      if (hasPassiveIncome === "yes") {
        if (path.id === "path_non_lucrative") score += 25;
      } else {
        if (path.id === "path_non_lucrative") score -= 20;
      }

      // Employment Source matching
      if (primarySource === "freelance" && hasForeignEmployer) {
        if (path.id === "path_digital_nomad") score += 20;
      }
      if (primarySource === "saving" && path.id === "path_non_lucrative") {
        score += 15;
      }

      // Education Weightings
      if (educationLevel === "bachelor_plus") {
        if (path.id === "path_skilled_job") score += 15;
        if (path.id === "path_digital_nomad") score += 10;
      } else {
        if (path.id === "path_skilled_job") score -= 25;
      }

      // Language Skill
      if (spanishSkill === "fluent_b2") {
        if (path.id === "path_skilled_job") score += 15;
        if (path.id === "path_arraigo_regularization") score += 10;
      } else if (spanishSkill === "not_at_all") {
        if (path.id === "path_skilled_job") score -= 25;
      }

      // Cap scores between 5% and 98%
      path.matchScore = Math.max(5, Math.min(98, score));
      return path;
    }).sort((a, b) => b.matchScore - a.matchScore);
  }, [monthlyIncome, hasPassiveIncome, primarySource, hasForeignEmployer, educationLevel, maritalStatus, spanishSkill, purpose, currentVibeInsideSpain]);

  // Selected paths info viewing
  const [selectedPathId, setSelectedPathId] = useState<string>("path_digital_nomad");

  const activePathwayDetail = useMemo(() => {
    return migrationPathways.find(p => p.id === selectedPathId) || migrationPathways[0];
  }, [migrationPathways, selectedPathId]);

  const handleReset = () => {
    setStep(1);
    onPointsAdded(10, "بازنشانی و اجرای مجدد تست سناریوی هوشمند مهاجرتی");
  };

  const handleNextStep = () => {
    if (step < totalSteps) {
      setStep(prev => prev + 1);
    } else {
      // Complete diagnostic
      onPointsAdded(35, "تکمیل نقشه راه مهاجرتی هوشمند اسپانیا");
      // Set the default path to the absolute best matching path
      if (migrationPathways.length > 0) {
        setSelectedPathId(migrationPathways[0].id);
      }
      setStep(totalSteps + 1); // Finished state
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(prev => prev - 1);
  };

  return (
    <div id="immigration-advisor-system" className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xs text-right relative overflow-hidden transition-all">
      {/* Dynamic top badge & sparkles */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500" />
      
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-100 pb-5">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[9px] bg-red-50 text-red-650 border border-red-200/40 px-2.5 py-0.5 rounded font-black">
              <Sparkles className="w-3.5 h-3.5 text-red-600 animate-pulse" />
              <span>پیکربندی هوشمند دیاکو مهاجر (Diako Mohajer)</span>
            </span>
            <h3 className="text-lg md:text-xl font-black text-slate-900 tracking-tight">
              سامانه هوشمند ارزیابی و پیشنهاد فرآیند مهاجرت به اسپانیا
            </h3>
            <p className="text-xs text-slate-400 font-semibold leading-relaxed">
              با پاسخ به چند سؤال تخصصی، درصد مطابقت پرونده خود را با تک‌تک مسیرهای قانونی و جدید سال ۲۰۲۶ به‌ همراه مدارک و نکات کلیدی ارزیابی کنید.
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-150 rounded-2xl p-2.5 shrink-0 self-start md:self-center">
            <Calculator className="w-5 h-5 text-red-600" />
            <div className="text-right">
              <span className="text-[10px] text-slate-400 block font-bold leading-none">کسب امتیاز اسپانیا</span>
              <span className="text-xs font-black text-slate-700 mt-1 block">۳۵+ امتیاز مشارکت</span>
            </div>
          </div>
        </div>

        {/* -------------------- STEPPER DIAGNOSIS UI -------------------- */}
        {step <= totalSteps && (
          <div className="bg-slate-50/50 border border-slate-150 rounded-2.5xl p-5 md:p-6 space-y-6">
            
            {/* Step Progress indicators */}
            <div className="flex justify-between items-center text-xs">
              <span className="font-extrabold text-slate-550">
                گام {step} از {totalSteps}: <span className="text-red-650">
                  {step === 1 && "موقعیت جغرافیایی و هدف نهایی"}
                  {step === 2 && "توانمندی مالی و معیشت"}
                  {step === 3 && "شغل، تخصص و قراردادها"}
                  {step === 4 && "خانواده و مهارت زبان بومی"}
                </span>
              </span>
              <span className="text-[10px] text-stone-400 font-mono font-bold">
                {Math.round((step / totalSteps) * 100)}% تکمیل شده
              </span>
            </div>
            
            {/* Linear Progress Bar */}
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-red-550 h-full rounded-full transition-all duration-300"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>

            {/* Step 1: Vibe & Goal */}
            {step === 1 && (
              <div className="space-y-5 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-black text-slate-700">هم‌اکنون در کدام موقعیت قرار دارید؟</label>
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <button
                        type="button"
                        onClick={() => setCurrentVibeInsideSpain(false)}
                        className={`p-4 rounded-xl text-center border font-bold text-xs transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                          !currentVibeInsideSpain 
                            ? "bg-white border-red-500 text-red-650 shadow-xs" 
                            : "bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        <span className="text-xl">✈️</span>
                        <span>مقیم خارج از اسپانیا (ایران)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrentVibeInsideSpain(true)}
                        className={`p-4 rounded-xl text-center border font-bold text-xs transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                          currentVibeInsideSpain 
                            ? "bg-white border-red-500 text-red-650 shadow-xs" 
                            : "bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        <span className="text-xl">🇪🇸</span>
                        <span>حضور و سکونت در داخل اسپانیا</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-black text-slate-700">هدف نهایی و شیوه زندگی ترجیحی شما چیست؟</label>
                    <select
                      value={purpose}
                      onChange={(e: any) => setPurpose(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 font-bold focus:outline-none focus:border-red-500/30"
                    >
                      <option value="work">کسب درآمد ارزی / کار تمام‌وقت یا فریلنسری</option>
                      <option value="study">ادامه تحصیل ارزان‌قیمت، زبان و ورود از این بستر</option>
                      <option value="easy_living">سکونت آرامش‌بخش، تمکن مالی بدون اجازه کار</option>
                      <option value="investment">سرمایه‌گذاری بورسی یا مبالغ عالی</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Finances */}
            {step === 2 && (
              <div className="space-y-5 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-black text-slate-700">
                      کل درآمد یا سود ماهانه شما (تقریبی به یورو آزاد):
                    </label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-extrabold text-stone-500">
                        <span>۵۰۰ یورو</span>
                        <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded font-black text-[11px]">
                          {monthlyIncome.toLocaleString()} یورو در ماه
                        </span>
                        <span>۷,۰۰۰+ یورو</span>
                      </div>
                      <input 
                        type="range"
                        min="500"
                        max="7000"
                        step="100"
                        value={monthlyIncome}
                        onChange={(e) => setMonthlyIncome(parseInt(e.target.value))}
                        className="w-full accent-red-600 cursor-pointer"
                      />
                      <p className="text-[10px] text-slate-400 font-semibold">
                        معادل تقریبی: {(monthlyIncome * 70000).toLocaleString()} تومان با نرخ مصوب شبیه‌سازها.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="block text-xs font-black text-slate-700">آیا درآمد غیرفعال (مانند ملک اجاره‌ای، سود سهام قطعی) دارید؟</label>
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <button
                        type="button"
                        onClick={() => setHasPassiveIncome("yes")}
                        className={`p-3.5 rounded-xl border font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                          hasPassiveIncome === "yes" 
                            ? "bg-white border-red-500 text-red-650" 
                            : "bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        <span>✅ بله، دارم</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasPassiveIncome("no")}
                        className={`p-3.5 rounded-xl border font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer ${
                          hasPassiveIncome === "no" 
                            ? "bg-white border-red-500 text-red-650" 
                            : "bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        <span>❌ خیر، ندارم</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Occupation */}
            {step === 3 && (
              <div className="space-y-5 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-black text-slate-700">منبع اصلی کسب درآمد کنونی شما:</label>
                    <select
                      value={primarySource}
                      onChange={(e: any) => setPrimarySource(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 font-bold focus:outline-none focus:border-red-500/30"
                    >
                      <option value="freelance">قرارداد فریلنسری یا فاکتور دهی مستقیم</option>
                      <option value="contract">استخدام رسمی حقوق‌بگیری شرکتی</option>
                      <option value="saving">پس‌انداز انباشته سنگین یا سود سرمایه</option>
                      <option value="none">در حال حاضر فاقد درآمد فعال خارج از کشور</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-black text-slate-700">مدرک تحصیلی ثبت‌شده دانشگاهی:</label>
                    <div className="grid grid-cols-2 gap-3 text-center">
                      <button
                        type="button"
                        onClick={() => setEducationLevel("bachelor_plus")}
                        className={`p-3 rounded-xl border font-bold text-xs transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                          educationLevel === "bachelor_plus" 
                            ? "bg-white border-red-500 text-red-650 shadow-xs" 
                            : "bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        <GraduationCap className="w-4 h-4 text-slate-500" />
                        <span>لیسانس، فوق لیسانس یا بالاتر</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setEducationLevel("associate_or_less")}
                        className={`p-3 rounded-xl border font-bold text-xs transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                          educationLevel === "associate_or_less" 
                            ? "bg-white border-red-500 text-red-650 shadow-xs" 
                            : "bg-white/40 border-slate-200 text-slate-500 hover:bg-slate-100"
                        }`}
                      >
                        <GraduationCap className="w-4 h-4 text-slate-400" />
                        <span>دیپلم، فوق دیپلم یا تجربی</span>
                      </button>
                    </div>
                  </div>
                </div>

                {primarySource === "freelance" && (
                  <div className="bg-amber-500/5 border border-amber-500/10 p-3.5 rounded-xl space-y-1.5 animate-fade-in text-right">
                    <span className="text-[10px] text-amber-700 font-black flex items-center gap-1">
                      <Info className="w-3.5 h-3.5" /> آیا کارفرمایان یا شرکت شما صد در صد خارج از اسپانیا ثبت شده‌اند؟
                    </span>
                    <div className="flex gap-2.5 mt-1">
                      <button
                        type="button"
                        onClick={() => setHasForeignEmployer(true)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border ${hasForeignEmployer ? "bg-amber-500/10 border-amber-500 text-amber-800" : "bg-white text-slate-400 border-slate-200"}`}
                      >
                        بله، کارفرما خارج از اسپانیا است
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasForeignEmployer(false)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border ${!hasForeignEmployer ? "bg-amber-500/10 border-amber-500 text-amber-800" : "bg-white text-slate-400 border-slate-200"}`}
                      >
                        خیر، با شرکت اسپانیایی کار می‌کنم
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Language & Family */}
            {step === 4 && (
              <div className="space-y-5 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-xs font-black text-slate-700">وضعیت تاهل و فرزندان تحت تکفل:</label>
                    <select
                      value={maritalStatus}
                      onChange={(e: any) => setMaritalStatus(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 font-bold focus:outline-none focus:border-red-500/30"
                    >
                      <option value="single">مجرد (بدون همراه)</option>
                      <option value="married_no_children">متاهل (بدون فرزند)</option>
                      <option value="married_children">متاهل با فرزندان تحت تکفل</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-black text-slate-700">سطح آشنایی شما با زبان شیرین اسپانیایی (Castellano):</label>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <button
                        type="button"
                        onClick={() => setSpanishSkill("not_at_all")}
                        className={`p-2.5 rounded-xl border font-bold text-[10px] transition-all cursor-pointer ${
                          spanishSkill === "not_at_all" ? "bg-white border-red-500 text-red-650" : "bg-white/40 border-slate-200 text-slate-500"
                        }`}
                      >
                        بدون دانستنی زبانی
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpanishSkill("basic_a2")}
                        className={`p-2.5 rounded-xl border font-bold text-[10px] transition-all cursor-pointer ${
                          spanishSkill === "basic_a2" ? "bg-white border-red-500 text-red-650" : "bg-white/40 border-slate-200 text-slate-500"
                        }`}
                      >
                        در حال یادگیری / A2
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpanishSkill("fluent_b2")}
                        className={`p-2.5 rounded-xl border font-bold text-[10px] transition-all cursor-pointer ${
                          spanishSkill === "fluent_b2" ? "bg-white border-red-500 text-red-650" : "bg-white/40 border-slate-200 text-slate-500"
                        }`}
                      >
                        فصیح و عالی / B2
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Stepper Navigation buttons */}
            <div className="flex justify-between items-center border-t border-slate-150 pt-4">
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={step === 1}
                className="inline-flex items-center gap-1 px-4 py-2 font-black text-xs text-slate-500 bg-white border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-100 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />قبلی
              </button>
              
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-1 px-5 py-2.5 font-black text-xs text-white bg-red-600 hover:bg-red-700 rounded-xl transition-all shadow-xs active:scale-95 cursor-pointer"
              >
                <span>{step === totalSteps ? "پردازش نتایج تحلیل" : "بعدی"}</span>
                <ChevronLeft className="w-4 h-4 animate-pulse" />
              </button>
            </div>

          </div>
        )}

        {/* -------------------- ANALYSIS COMPLETED / REPORT VIEW -------------------- */}
        {step > totalSteps && (
          <div className="space-y-6 animate-fade-in font-sans">
            
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-right">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-xs sm:text-sm">نتایج تحلیل موفقیت‌آمیز صادر شد!</h4>
                  <p className="text-[10px] sm:text-xs text-emerald-700/85 font-medium">سایر کاربران با اشتراک‌گذاری این گزارش‌ها امتیازهای ویژه‌ای کسب نموده‌اند.</p>
                </div>
              </div>
              <button
                onClick={handleReset}
                className="bg-white hover:bg-slate-100 text-[10px] text-slate-700 font-extrabold border border-slate-200/60 px-3.5 py-2 rounded-xl flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> ارزیابی سناریوی دیگر
              </button>
            </div>

            {/* Comparison Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Left Column: Ranked Pathways Matching Progress Ring */}
              <div className="lg:col-span-4 space-y-4 flex flex-col">
                <h4 className="font-extrabold text-xs text-stone-500 tracking-tight flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-slate-400" />
                  <span>آرایش درصدی عيار انطباق شما</span>
                </h4>

                <div className="bg-slate-50 border border-slate-200 rounded-2.5xl p-4 flex-1 space-y-3 flex flex-col justify-between">
                  {migrationPathways.map((path) => {
                    const isSelected = path.id === selectedPathId;
                    return (
                      <button
                        key={path.id}
                        onClick={() => setSelectedPathId(path.id)}
                        className={`w-full p-3 rounded-2xl border text-right transition-all flex items-center justify-between gap-3 cursor-pointer ${
                          isSelected 
                            ? "bg-white border-red-500 text-slate-900 shadow-sm" 
                            : "bg-white/40 border-slate-150 hover:bg-white text-slate-600"
                        }`}
                      >
                        <div className="space-y-0.5">
                          <span className="text-[10px] text-stone-400 font-extrabold leading-none">{path.category}</span>
                          <span className="text-xs font-black block mt-0.5">{path.name}</span>
                        </div>
                        
                        <div className="text-left shrink-0">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-black ${
                            path.matchScore > 80 
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                              : path.matchScore > 60 
                              ? "bg-amber-50 text-amber-600 border border-amber-100" 
                              : "bg-rose-50 text-rose-600 border border-rose-100"
                          }`}>
                            %{path.matchScore} انطباق
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Key Detailed Action Plan (Focal Point) */}
              <div className="lg:col-span-8 bg-white border border-slate-200 p-5 md:p-6 rounded-2.5xl space-y-6">
                
                {/* Meta Details header of Chosen Pathway */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-dashed border-stone-100 pb-4">
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-red-50 text-red-650 border border-red-100 text-[9px] font-black uppercase">
                      گزینه ممتاز تحلیلگر دیاکو مهاجر
                    </span>
                    <h4 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
                      {activePathwayDetail.name}
                    </h4>
                  </div>
                  
                  <div className="flex gap-2 shrink-0">
                    <div className="bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl text-center">
                      <span className="text-[9px] text-stone-400 font-bold block">حداقل تمکن ارزی ماهانه</span>
                      <span className="text-xs text-slate-700 font-black mt-0.5 block">{activePathwayDetail.monthlyRequiredEuro.toLocaleString()} یورو</span>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-xl text-center">
                      <span className="text-[9px] text-stone-400 font-bold block">ميانگین فرآیند اداری</span>
                      <span className="text-xs text-slate-700 font-black mt-0.5 block">{activePathwayDetail.timeframeMonths} ماه</span>
                    </div>
                  </div>
                </div>

                <p className="text-stone-600 text-[11px] sm:text-xs leading-relaxed font-semibold">
                  {activePathwayDetail.description}
                </p>

                {/* Pros and Cons split view */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Pros */}
                  <div className="bg-emerald-50/[0.15] border border-emerald-500/10 p-4 rounded-2xl space-y-2.5">
                    <h5 className="font-extrabold text-[11px] text-emerald-800 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>مزایا و ویژگی‌های برتر این سناریو:</span>
                    </h5>
                    <ul className="space-y-1.5 text-[10px] sm:text-[11px] text-stone-600 leading-relaxed font-semibold">
                      {activePathwayDetail.pros.map((pro, index) => (
                        <li key={index} className="flex gap-2 items-start">
                          <span className="text-emerald-500 font-bold shrink-0">✔</span>
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cons */}
                  <div className="bg-red-50/[0.15] border border-red-500/10 p-4 rounded-2xl space-y-2.5">
                    <h5 className="font-extrabold text-[11px] text-red-800 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-red-650 shrink-0" />
                      <span>چالش‌ها و فاکتورهای سخت‌گیرانه:</span>
                    </h5>
                    <ul className="space-y-1.5 text-[10px] sm:text-[11px] text-stone-600 leading-relaxed font-semibold">
                      {activePathwayDetail.cons.map((con, index) => (
                        <li key={index} className="flex gap-2 items-start">
                          <span className="text-red-500 font-bold shrink-0">▪</span>
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Required Documents Checklist checklist */}
                <div className="space-y-3">
                  <h5 className="font-extrabold text-xs text-slate-800 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-red-600" />
                    <span>چک‌لیست مدارک الزامی برای شروع پروسه:</span>
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activePathwayDetail.requiredDocuments.map((doc, index) => (
                      <div key={index} className="flex items-center gap-2.5 bg-slate-50 border border-slate-150 p-2.5 rounded-xl">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400 shrink-0"></span>
                        <span className="text-[10px] sm:text-[11px] font-semibold text-slate-700">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Iranian Embassy advice warning banner */}
                <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-2xl space-y-2">
                  <h5 className="font-extrabold text-[11px] text-amber-800 flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>توصیهٔ استراتژیک دیاکو (مخصوص پرونده‌های ایرانیان در تهران):</span>
                  </h5>
                  <p className="text-[10px] sm:text-[11px] text-stone-700 leading-relaxed font-semibold">
                    {activePathwayDetail.iranianEmbassyTip}
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
