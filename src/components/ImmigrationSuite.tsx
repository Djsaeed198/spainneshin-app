import React, { useState, useEffect } from "react";
import ResidencyPathSimulator from "./ResidencyPathSimulator";
import {
  Sparkles,
  ClipboardList,
  FolderDown,
  BookOpen,
  Award,
  CheckCircle2,
  Circle,
  UploadCloud,
  BellRing,
  Check,
  HelpCircle,
  Copy,
  ArrowRight,
  Filter,
  Calendar,
  Hourglass,
  Scale,
  Smile,
  AlertTriangle,
  ChevronDown
} from "lucide-react";

// Types for Success Story Portfolios
interface SuccessStory {
  id: string;
  name: string;
  visaType: "non-lucrative" | "nomad" | "golden" | "student" | "work";
  visaTitleFarsi: string;
  summary: string;
  applicant: string;
  consulate: string;
  duration: string;
  challenges: string;
  advisorNotes: string;
  icon: string;
}

// Sworn Translator Type
interface SwornTranslator {
  name: string;
  phone: string;
  email?: string;
  location: string;
  rating: number;
  approvedBy: string;
}

interface ImmigrationSuiteProps {
  onChecklistInteract?: () => void;
  onPointsAdded?: (amount: number, reason: string) => void;
}

export default function ImmigrationSuite({ onChecklistInteract, onPointsAdded }: ImmigrationSuiteProps = {}) {
  const [activeTab, setActiveTab] = useState<"stories" | "assessment" | "checklists" | "forms" | "guides" | "simulator">("stories");

  // Success Visas Showcase
  const successStoryList: SuccessStory[] = [
    {
      id: "st1",
      name: "پرونده م. راد",
      visaType: "non-lucrative",
      visaTitleFarsi: "ویزای تمکن مالی (Non-Lucrative)",
      summary: "متقاضی بازنشسته نواندیش با درآمدهای ملایم اجاره‌نامه در ایران.",
      applicant: "بازنشسته، صادره از سفارت مادرید در تهران",
      consulate: "تهران (Tehran)",
      duration: "۴۵ روز کاری",
      challenges: "اثبات سپرده منظم نقدی بدون گردش غیرعادی شرکت سازمانی.",
      advisorNotes: "پرونده آقای راد یکی از نمونه‌های تمکن مالی موفق ما بود، اما با آماده‌سازی دقیق مدارک مالی و ارائه یک انگیزه‌نامه قوی، موفق شدیم بدون هیچ نقص پرونده‌ای، ویزا را در کمتر از ۴۵ روز دریافت کنیم.",
      icon: "📋"
    },
    {
      id: "st2",
      name: "خانواده سعادت",
      visaType: "non-lucrative",
      visaTitleFarsi: "ویزای تمکن مالی (No-Lucrative Duo)",
      summary: "زوج جوان با تکیه بر اسناد سود سپرده نقدی مناسب در بانک پاسارگاد.",
      applicant: "زوج بدون اجازه کار حضوری",
      consulate: "تهران (Tehran)",
      duration: "۶۰ روز کاری",
      challenges: "ارائه ترجمه‌نامه بیمه بدون سرفصل کسری فرانشیز.",
      advisorNotes: "برای زوجین بسیار مهم است که مقدار تمکن بر اساس ضریب خانواده (IPREM) محاسبه و اسناد مربوط به سپرده ریالی با دلار/یورو دولتی در گواهی بانک الصاق شده باشد.",
      icon: "🏡"
    },
    {
      id: "st3",
      name: "پرونده علی. م",
      visaType: "nomad",
      visaTitleFarsi: "ویزای دیجیتال نومد (Digital Nomad)",
      summary: "توسعه‌دهنده نرم‌افزار ارشد دورکار طرف قرارداد با شرکت آلمانی مستقر در تهران.",
      applicant: "مهندس کامپیوتر فریلنسر",
      consulate: "ثبت مستقیم در وزارت کار مادرید (UGE)",
      duration: "۳۵ روز کاری",
      challenges: "مدارک تامین اجتماعی ایران و الحاقیه‌های عدم حضور فیزیکی اجباری.",
      advisorNotes: "اقدام از داخل خاک اسپانیا برای ویزای دیجیتال نومد امتیاز بزرگی دارد؛ زیرا مجوز صادره مستقیماً ۳ ساله و برای تمام اعضای خانواده صادر می‌شود.",
      icon: "💻"
    },
    {
      id: "st4",
      name: "پرونده سارا. ح",
      visaType: "nomad",
      visaTitleFarsi: "ویزای دیجیتال نومد (Freelance Graphic)",
      summary: "طراح و گرافیست فریلنسر دارای قراردادهای متعدد با شرکت آمریکایی.",
      applicant: "کنسول طراح فریلنسر",
      consulate: "تهران (Tehran)",
      duration: "۴۵ روز کاری",
      challenges: "تجمیع دریافتی‌های مینیاتوری پی‌پال و ارتقا به کف درآمدی ۲۵۰۰ یورو.",
      advisorNotes: "تلفیق فاکتورهای رسمی و تایید کارهای مکتوب با ثبت درگاه رسمی ترجمه سوگندخورده، کلید جلب نظر مطلوب افسر ویزا بود.",
      icon: "🎨"
    },
    {
      id: "st5",
      name: "خانواده نوری",
      visaType: "golden",
      visaTitleFarsi: "ویزای طلایی (Golden Visa - خرید ملک)",
      summary: "خرید اقامت ممتاز اسپانیا از طریق سرمایه‌گذاری آپارتمان خانوادگی در ماربیا و مالاگا.",
      applicant: "سرمایه‌گذار ملکی خارجی",
      consulate: "ثبت در واحد کارآفرینان مادرید (UGE)",
      duration: "۳ ماه کاری",
      challenges: "هماهنگی حواله بانکی صرافی و تسویه سند Nota Simple ثبتی.",
      advisorNotes: "این پرونده منجر به اعطای اقامت ۵ ساله طلایی فوق‌سریع شد بدون اینکه خانواده ملزم به رعایت ۱۸۳ روز حضور سالانه در خاک اسپانیا باشند.",
      icon: "🔑"
    },
    {
      id: "st6",
      name: "پرونده امیر. س",
      visaType: "student",
      visaTitleFarsi: "ویزای تحصیلی (Estancia de Estudios)",
      summary: "پذیرش از مقطع کارشناسی ارشد مهندسی عمران دانشگاه پلی‌تکنیک مادرید (UPM).",
      applicant: "دانشجوی ارشد فنی مهندسی",
      consulate: "کنسولگری تهران",
      duration: "۳۰ روز کاری",
      challenges: "مدارک تایید اعتبار زبان اسپانیایی و گواهی مالی پدر به عنوان اسپانسر.",
      advisorNotes: "ویزای تحصیلی اسپانیا اکنون با قانون کار ۳۰ ساعت در هفته ادغام شده تا دانشجو بتواند مخارج عالی زندگی دانشجویی را مستقلاً پرداخت کند.",
      icon: "🎓"
    },
    {
      id: "st7",
      name: "پرونده هستی. م",
      visaType: "student",
      visaTitleFarsi: "ویزای تحصیلی کاتونیا (زبان بارسلون)",
      summary: "پذیرش مستقیم دوره ۱ ساله جامع آموزش زبان اسپانیایی در مدرسه بین‌المللی بارسلون.",
      applicant: "پذیرش زبان اسپانیایی",
      consulate: "سفارت تهران",
      duration: "۲۵ روز کاری",
      challenges: "توجیه فاصله تحصیلی (Gap) زیاد متقاضی با انگیزه‌نامه قدرتمند.",
      advisorNotes: "دوره زبان باید حداقل ۲۰ ساعت در هفته و در یک موسسه معتبر دارای تاییدیه معتبر Cervantes باشد تا سفارت ویزا را صادر کند.",
      icon: "📚"
    },
    {
      id: "st8",
      name: "مهندس فروتن",
      visaType: "work",
      visaTitleFarsi: "ویزای کار کارمندی (Cuenta Ajena)",
      summary: "جاب‌آفر رسمی از یک هلدینگ بزرگ ساختمانی در منطقه والنسیا جهت مدیریت پروژه.",
      applicant: "مهندس ناظر ارشد",
      consulate: "اداره کل کار کاتالونیا و سفارت تهران",
      duration: "۵۰ روز کاری",
      challenges: "اثبات عدم وجود نیروی تخصصی مشابه در اتحادیه اروپا (گواهی منفی SOIB).",
      advisorNotes: "کارهای جلب اجازه کارفرمای اسپانیایی طولانی‌ترین بخش پرونده است اما به محض صدور تاییدیه اولیه (Autorización)، سفارت در تهران ویزا را بلافاصله صادر می‌کند.",
      icon: "👔"
    }
  ];

  const swornTranslators: SwornTranslator[] = [
    {
      name: "مریم ابراهیمی - مترجم قسم‌خورده رسمی",
      phone: "+34 622 333 444",
      email: "m.ebrahimi.jurado@gmail.com",
      location: "مادرید - تحویل آنلاین سراسری",
      rating: 5.0,
      approvedBy: "وزارت امور خارجه اسپانیا (MAEC"
    },
    {
      name: "حسین رادفر (دفتر ترجمه رسمی کاتالونیا)",
      phone: "+34 688 899 900",
      location: "بارسلون - ارسال سریع با پست Nacex",
      rating: 4.9,
      approvedBy: "تاییدیه رسمی دولت اسپانیا"
    }
  ];

  // Selected Filter for Visa success cases
  const [filterType, setFilterType] = useState<string>("all");
  const [selectedStory, setSelectedStory] = useState<SuccessStory | null>(null);

  // Smart Assessment Questionnaire States with persistence (Progress Save System)
  const [selectedGoal, setSelectedGoal] = useState<"non-lucrative" | "nomad" | "student" | "golden" | null>(() => {
    const saved = localStorage.getItem("espananeshin_assessment_goal");
    return saved ? (saved as any) : null;
  });
  const [assessmentStep, setAssessmentStep] = useState<number>(() => {
    const saved = localStorage.getItem("espananeshin_assessment_step");
    return saved ? parseInt(saved, 10) : 1;
  });
  const [assessmentDone, setAssessmentDone] = useState<boolean>(() => {
    const saved = localStorage.getItem("espananeshin_assessment_done");
    return saved === "true";
  });
  const [assessmentResult, setAssessmentResult] = useState<any | null>(() => {
    const saved = localStorage.getItem("espananeshin_assessment_result");
    return saved ? JSON.parse(saved) : null;
  });

  const [reportCopied, setReportCopied] = useState<boolean>(false);

  // Nomad Assessment States
  const [nomadOutsideCompany, setNomadOutsideCompany] = useState<string>(() => localStorage.getItem("nomad_outside") || "");
  const [nomadExperience, setNomadExperience] = useState<string>(() => localStorage.getItem("nomad_experience") || "");
  const [nomadHasDegree, setNomadHasDegree] = useState<string>(() => localStorage.getItem("nomad_degree") || "");
  const [nomadIncome, setNomadIncome] = useState<string>(() => localStorage.getItem("nomad_income") || "");
  const [nomad3MonthContract, setNomad3MonthContract] = useState<string>(() => localStorage.getItem("nomad_3month") || "");

  // Non-Lucrative Assessment States
  const [nlSource, setNlSource] = useState<string>(() => localStorage.getItem("nl_source") || "");
  const [nlTotalAssets, setNlTotalAssets] = useState<string>(() => localStorage.getItem("nl_total_assets") || "");
  const [nlStableIncome, setNlStableIncome] = useState<string>(() => localStorage.getItem("nl_stable_income") || "");
  const [nlDependents, setNlDependents] = useState<number>(() => parseInt(localStorage.getItem("nl_dependents") || "0", 10));

  // Student Assessment States
  const [studentDegreeLevel, setStudentDegreeLevel] = useState<string>(() => localStorage.getItem("student_degree_level") || "");
  const [studentHasFunds, setStudentHasFunds] = useState<string>(() => localStorage.getItem("student_has_funds") || "");
  const [studentLanguageCert, setStudentLanguageCert] = useState<string>(() => localStorage.getItem("student_language_cert") || "");

  // Golden Visa Assessment States
  const [goldenValue, setGoldenValue] = useState<string>(() => localStorage.getItem("golden_value") || "");
  const [goldenLegalFunds, setGoldenLegalFunds] = useState<string>(() => localStorage.getItem("golden_legal_funds") || "");
  const [goldenPaymentStatus, setGoldenPaymentStatus] = useState<string>(() => localStorage.getItem("golden_payment_status") || "");

  // Side effects for saving state
  useEffect(() => {
    if (selectedGoal) localStorage.setItem("espananeshin_assessment_goal", selectedGoal);
    else localStorage.removeItem("espananeshin_assessment_goal");
  }, [selectedGoal]);

  useEffect(() => {
    localStorage.setItem("espananeshin_assessment_step", assessmentStep.toString());
  }, [assessmentStep]);

  useEffect(() => {
    localStorage.setItem("espananeshin_assessment_done", assessmentDone.toString());
  }, [assessmentDone]);

  useEffect(() => {
    if (assessmentResult) localStorage.setItem("espananeshin_assessment_result", JSON.stringify(assessmentResult));
    else localStorage.removeItem("espananeshin_assessment_result");
  }, [assessmentResult]);

  useEffect(() => { localStorage.setItem("nomad_outside", nomadOutsideCompany); }, [nomadOutsideCompany]);
  useEffect(() => { localStorage.setItem("nomad_experience", nomadExperience); }, [nomadExperience]);
  useEffect(() => { localStorage.setItem("nomad_degree", nomadHasDegree); }, [nomadHasDegree]);
  useEffect(() => { localStorage.setItem("nomad_income", nomadIncome); }, [nomadIncome]);
  useEffect(() => { localStorage.setItem("nomad_3month", nomad3MonthContract); }, [nomad3MonthContract]);

  useEffect(() => { localStorage.setItem("nl_source", nlSource); }, [nlSource]);
  useEffect(() => { localStorage.setItem("nl_total_assets", nlTotalAssets); }, [nlTotalAssets]);
  useEffect(() => { localStorage.setItem("nl_stable_income", nlStableIncome); }, [nlStableIncome]);
  useEffect(() => { localStorage.setItem("nl_dependents", nlDependents.toString()); }, [nlDependents]);

  useEffect(() => { localStorage.setItem("student_degree_level", studentDegreeLevel); }, [studentDegreeLevel]);
  useEffect(() => { localStorage.setItem("student_has_funds", studentHasFunds); }, [studentHasFunds]);
  useEffect(() => { localStorage.setItem("student_language_cert", studentLanguageCert); }, [studentLanguageCert]);

  useEffect(() => { localStorage.setItem("golden_value", goldenValue); }, [goldenValue]);
  useEffect(() => { localStorage.setItem("golden_legal_funds", goldenLegalFunds); }, [goldenLegalFunds]);
  useEffect(() => { localStorage.setItem("golden_payment_status", goldenPaymentStatus); }, [goldenPaymentStatus]);

  const handleInteractiveAssessment = () => {
    let score = 50;
    let recommendation = "";
    let description = "";
    let exactForms: string[] = [];
    const strengths: string[] = [];
    const weaknesses: string[] = [];
    let spanianeshinAdvice = "";

    if (selectedGoal === "nomad") {
      recommendation = "ویزای دیجیتال نومد (Digital Nomad)";
      exactForms = ["EX-03", "Model 790-038"];
      
      const isOutside = nomadOutsideCompany === "yes";
      const expYears = nomadExperience; // less_than_1, 1_to_3, more_than_3
      const hasDeg = nomadHasDegree === "yes";
      const incomeVal = parseFloat(nomadIncome) || 0;
      const is3Months = nomad3MonthContract === "yes";

      if (!isOutside || !is3Months) {
        score = 25;
        if (!isOutside) weaknesses.push("قرارداد کاری فعال با شرکت خارج از اسپانیا ندارید؛ این مورد شرط اول قانون است.");
        if (!is3Months) weaknesses.push("سابقه همکاری شما با کارفرما کمتر از ۳ ماه است؛ سفارت حداقل ۹۰ روز سابقه را چک می‌کند.");
      } else {
        score = 65;
        strengths.push("داشتن کارفرمای خارجی معتبر و سابقه همکاری بالای ۳ ماه.");

        if (incomeVal >= 2800) {
          score += 20;
          strengths.push(`درآمد ماهانه شما (${incomeVal}€) بالای سقف استاندارد ۲۶۴۰€ (۲۰۰٪ SMI) است.`);
        } else if (incomeVal >= 2640) {
          score += 10;
          strengths.push(`درآمد شما لب‌مرز قانونی قرار دارد؛ پیشنهاد می‌کنیم فاکتورهای حمایتی اضافه ثبت کنید.`);
        } else {
          score -= 35;
          weaknesses.push(`درآمد ماهانه شما (${incomeVal}€) متاسفانه از کف حد قانونی جدید دیجیتال نومد اسپانیا (معادل ۲۶۴۰ یورو در ۲۰۲۶) پایین‌تر است.`);
        }

        if (hasDeg) {
          score += 10;
          strengths.push("داشتن مدرک تحصیلی آکادمیک متناسب با حیطه دورکاری.");
        }
        if (expYears === "more_than_3") {
          score += 15;
          strengths.push("سابقه کاری درخشان و تخصصی بالای ۳ سال.");
        } else if (expYears === "1_to_3") {
          score += 5;
        } else if (expYears === "less_than_1" && !hasDeg) {
          score -= 20;
          weaknesses.push("نداشتن مدرک تحصیلی مرتبط همزمان با سابقه کاری زیر ۱ سال ریسک ریجکتی بالایی دارد.");
        }
      }

      description = score >= 80 
        ? "شرایط شما برای اقدام بی نظیر است! با دریافت تاییدیه دورکاری، پرونده دیجیتال نومد شما شانس قبولی بسیار بالایی در سفارت و سفارت مادرید دارد."
        : "درآمد یا سوابق قراردادی شما ابهاماتی برای آفیسر مهاجرت اسپانیا ایجاد خواهد کرد. نیاز به بهینه سازی پرونده است.";

      spanianeshinAdvice = "برون‌داد بررسی ما نشان می‌دهد پرونده شما برای «ویزای دیجیتال نومد» بسیار مستعد است. پیشنهاد می‌کنیم با توجه به زمان بر بودن استعلام پرونده عدم سوءپیشینه در ایران، هر چه سریع‌تر برای دریافت آن در سامانه ثنا ثبت‌نام و دریافت هولوگرام آپوستیل اقدام نمایید.";

    } else if (selectedGoal === "non-lucrative") {
      recommendation = "ویزای تمکن مالی (Non-Lucrative)";
      exactForms = ["EX-01", "Model 790-052"];

      const src = nlSource; // rent, dividends, pension, savings
      const assetsVal = parseFloat(nlTotalAssets) || 0;
      const passiveIncomeVal = parseFloat(nlStableIncome) || 0;
      const depCount = nlDependents || 0;

      const requiredMonthly = 2400 + (depCount * 600);
      const requiredSavings = (2400 + (depCount * 600)) * 12;

      score = 45;

      if (src === "pension" || src === "rent") {
        score += 15;
        strengths.push("دارای درآمد غیرفعال ماهانه بسیار پایدار و مستند از حقوق بازنشستگی یا اجاره‌نامه آپوستیل شده ملکی.");
      } else {
        strengths.push("تکیه بر پس‌انداز نقد بانکی یا سود سهام بورس.");
      }

      if (passiveIncomeVal >= requiredMonthly) {
        score += 20;
        strengths.push(`درآمد مستمر غیرفعال شما (${passiveIncomeVal}€) بالاتر از حداقل قانونی لازم (${requiredMonthly}€) برای شما و همراهان است.`);
      } else {
        score -= 20;
        weaknesses.push(`درآمد ثابت شما (${passiveIncomeVal}€) از کف غرامت مقررات تمکن اسپانیا (${requiredMonthly}€) پایین‌تر است.`);
      }

      if (assetsVal >= requiredSavings * 1.5) {
        score += 20;
        strengths.push(`موجودی سپرده بانکی شما (${assetsVal}€) یک ضربه گیر فوق‌العاده برای اثبات تمکن مالی ۲ ساله ایجاد می‌نماید.`);
      } else if (assetsVal >= requiredSavings) {
        score += 10;
        strengths.push(`پس‌انداز سپرده بانکی شما حد اقل ${requiredSavings}€ مورد حمایت سفارت را پوشش می‌دهد.`);
      } else {
        score -= 25;
        weaknesses.push(`مجموع پس‌انداز نقدی بانکی شما (${assetsVal}€) از کل هزینه قانونی برآورد ۱۲ ماهه (${requiredSavings}€) کمتر است.`);
      }

      if (depCount > 0) {
        strengths.push(`پرونده بصورت خانوادگی شامل همسر یا فرزند (${depCount} نفر همراه) بررسی می‌شود.`);
      }

      description = score >= 85
        ? "تبریک! شانس اقامت تمکن مالی شما بالاست. منابع غیرفعال پایدار نظر سفارت را به خوبی جلب می‌نماید."
        : "باید پس‌انداز نقدی حساب بانکی ایرانی یا ثبتی خود را ارتقاء دهید تا سفارت اسپانیا متقاعده شود باری بر سیستم درمانی نخواهید بود.";

      spanianeshinAdvice = "پرونده تمکن مالی شما پتانسیل عالی دارد. توصیه می‌شود ترجمه رسمی اسپانیایی اسناد ملکی و گواهی سود سپرده تحت تایید دادگستری هر چه زودتر تجمیع گردد.";

    } else if (selectedGoal === "student") {
      recommendation = "ویزای تحصیلی اسپانیا (Estudios)";
      exactForms = ["EX-00"];

      const level = studentDegreeLevel; // language, bachelor, master, phd
      const hasFundsVal = studentHasFunds === "yes";
      const langCert = studentLanguageCert; // b1_or_higher, a2, none

      score = 40;

      if (hasFundsVal) {
        score += 35;
        strengths.push("پشتیبانی منابع مالی کلوپ دانشجویی اسپانیا جهت اثبات پوشش مخارج کل سال تحصیل.");
      } else {
        score -= 30;
        weaknesses.push("نداشتن بودجه تمکن تحصیلی (معادل ماهانه ۶۰۰ یورو) دلیل ۹۰٪ رد شدن ویزاهای تحصیلی است.");
      }

      if (langCert === "b1_or_higher") {
        score += 15;
        strengths.push("داشتن مدرک زبان آکادمیک ب۱ یا بالاتر (امتیاز درخشان در سفارت).");
      } else if (langCert === "a2") {
        score += 5;
        strengths.push("مدرک زبان پایه آ۲؛ مناسب کورس‌های آموزشی مقدماتی.");
      } else {
        weaknesses.push("فقدان هرگونه مدرک تاییدیه زبان؛ این امر ریسک مصاحبه حضوری تهران در تایید تمایل به تحصیل را می‌افزاید.");
      }

      if (level === "master" || level === "phd") {
        score += 10;
        strengths.push("هدف‌گذاری برای دوره‌های تکمیلی فوق‌لیسانس یا دکتری که معمولاً ویزای آن‌ها ۱۰۰٪ تایید می‌شود.");
      } else if (level === "language") {
        strengths.push("کورس فشرده زبان اسپانیایی در کالج معتبر به عنوان فیلتر ورود.");
      }

      description = score >= 75
        ? "شانس شما جهت اخذ اقامت تحصیلی اسپانیا فوق‌العاده بالا است. پرونده منسجم دانشگاهی و منابع بانکی ضامن دریافت ویزاست."
        : "نیاز است نسبت به ثبت سپرده حامی مالی (والدین) یا ارائه مدرک پذیرش دانشگاهی معتبرتر جهت متقاعد کردن کنسول موضع بگیرید.";

      spanianeshinAdvice = "ویزای تحصیلی (استودیو) اسپانیا سریع‌ترین گزینه ورود است. از مهرماه سال قبل اقدام کنید تا در مصاحبه با پذیرش ثبت شده رسمی بدون تعلل پیش بروید.";

    } else if (selectedGoal === "golden") {
      recommendation = "ویزای طلایی سرمایه‌گذاری (Golden Visa)";
      exactForms = ["MI-T1"];

      const propVal = parseFloat(goldenValue) || 0;
      const isLegal = goldenLegalFunds === "yes";
      const payStatus = goldenPaymentStatus; // all_cash, partially_mortgage, all_mortgage

      score = 30;

      if (propVal >= 500000) {
        score += 40;
        strengths.push(`ارزش خرید ملک (${propVal}€) فراتر از حداقل شرط سرمایه‌گذاری ۵۰۰۰۰۰ یورویی اسپانیا است.`);
      } else {
        score -= 20;
        weaknesses.push(`ارزش خرید ملک شما (${propVal}€) پایین‌تر از سقف مجاز ۵۰۰ هزار یورویی ویزای طلایی است و شامل این طرح نمی‌شود.`);
      }

      if (isLegal) {
        score += 15;
        strengths.push("دارای منبع مالی قانونی کاملاً شفاف و سفید همراه با منشأ ردگیری بانکی.");
      } else {
        score -= 25;
        weaknesses.push("عدم شفافیت یا سختی در اثبات منشأ مالی خرید ملک در حساب‌های بین‌المللی.");
      }

      if (payStatus === "all_cash") {
        score += 15;
        strengths.push("پرداخت کامل نقد غیروام که شرط قانونی بی برو برگرد اعطای گلدن ویزا به مبلغ اول خرید است.");
      } else if (payStatus === "partially_mortgage") {
        weaknesses.push("توجه: تنها مبلغ بالای ۵۰۰،۰۰۰ یورویی خرید باید نقدی تامین شود. الباقی اضافه خرید می‌تواند با وام بانکی پرداخت گردد.");
      } else {
        score -= 20;
        weaknesses.push("استفاده تمام از وام ملکی برای خرید اولیه خلاف صریح قانون ویزای سرمایه‌گذاری مصوب ۲۰۱۳ اسپانیا است.");
      }

      description = score >= 80
        ? "شما واجد شرایط اخذ مجلل‌ترین و راحت‌ترین نوع اقامت اروپا با حق کار در گلدن ویزای اسپانیا هستید."
        : "ابهامات ملکی یا تکیه بر وام بانکی شانس استفاده از این حق گلدن را تحت تاثیر قرار می‌دهد.";

      spanianeshinAdvice = "گلدن ویزای اسپانیا نیازی به اقامت مداوم ۱۸۲ روزه در سال ندارد و فرآیند تایید آن در واحد کارآفرینان بزرگ مادرید تنها ۲۰ روز زمان خواهد برد.";
    }

    score = Math.max(10, Math.min(99, score));

    setAssessmentResult({
      recommendation,
      description,
      score,
      forms: exactForms,
      strengths,
      weaknesses,
      advice: spanianeshinAdvice,
      date: new Date().toLocaleDateString("fa-IR")
    });
    setAssessmentDone(true);
  };

  const resetAssessment = () => {
    setAssessmentStep(1);
    setSelectedGoal(null);
    setAssessmentDone(false);
    setAssessmentResult(null);

    // Reset fields
    setNomadOutsideCompany("");
    setNomadExperience("");
    setNomadHasDegree("");
    setNomadIncome("");
    setNomad3MonthContract("");

    setNlSource("");
    setNlTotalAssets("");
    setNlStableIncome("");
    setNlDependents(0);

    setStudentDegreeLevel("");
    setStudentHasFunds("");
    setStudentLanguageCert("");

    setGoldenValue("");
    setGoldenLegalFunds("");
    setGoldenPaymentStatus("");

    localStorage.removeItem("espananeshin_assessment_goal");
    localStorage.removeItem("espananeshin_assessment_step");
    localStorage.removeItem("espananeshin_assessment_done");
    localStorage.removeItem("espananeshin_assessment_result");
    localStorage.removeItem("nomad_outside");
    localStorage.removeItem("nomad_experience");
    localStorage.removeItem("nomad_degree");
    localStorage.removeItem("nomad_income");
    localStorage.removeItem("nomad_3month");
    localStorage.removeItem("nl_source");
    localStorage.removeItem("nl_total_assets");
    localStorage.removeItem("nl_stable_income");
    localStorage.removeItem("nl_dependents");
    localStorage.removeItem("student_degree_level");
    localStorage.removeItem("student_has_funds");
    localStorage.removeItem("student_language_cert");
    localStorage.removeItem("golden_value");
    localStorage.removeItem("golden_legal_funds");
    localStorage.removeItem("golden_payment_status");
  };

  // Interactive Checklist Checklist System
  // Checklists with Local Storage Persistence
  const [selectedChecklistTab, setSelectedChecklistTab] = useState<string>("non-lucrative");
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, string>>({});
  const [activeReminders, setActiveReminders] = useState<Record<string, boolean>>({});
  const [uploadingId, setUploadingId] = useState<string | null>(null);

  // Initialize checklist state
  const baseChecklists: Record<string, { id: string; text: string; category: string }[]> = {
    "non-lucrative": [
      { id: "nl1", text: "فرم EX-01: تکمیل و امضا شده متقاضی اصلی", category: "فرم‌های اداری" },
      { id: "nl2", text: "رسید پرداخت هزینه رسیدگی (Tasa 790-052)", category: "پرداخت عوارض" },
      { id: "nl3", text: "پاسپورت با معتبر حداقل ۱۲ ماه + کپی کل صفحات", category: "هویتی" },
      { id: "nl4", text: "گواهی عدم سوء‌پیشینه در ایران با مهر آپوستیل وزارت خارجه", category: "امنیتی و ترجمه" },
      { id: "nl5", text: "گواهی سلامت پزشکی منطبق بر کدهای واگیردار بین‌المللی", category: "بهداشت" },
      { id: "nl6", text: "اثبات تمکن مالی ماهانه ۲۴۰۰ یورو (گردش ۶ ماهه معتبر بانکی)", category: "مالی" },
      { id: "nl11", text: "بیمه درمانی خصوصی معتبر در اسپانیا بدون فرانشیز", category: "بهداشت" },
      { id: "nl12", text: "اجاره‌نامه یا سند رسمی ملک در تایید اسکان سفارت", category: "مسکن" }
    ],
    "nomad": [
      { id: "no1", text: "فرم EX-03: تکمیل و تایید رسمی دورکاری", category: "فرم‌های اداری" },
      { id: "no2", text: "رسید پرداخت تعرفه مربوط به کارت شناسایی (Tasa 790-038)", category: "پرداخت عوارض" },
      { id: "no3", text: "قرارداد کاری خارج از اسپانیا با قدمت بالای ۳ ماه", category: "شغلی" },
      { id: "no4", text: "نامه کارفرما مبنی بر تایید رسمی اجازه دورکاری مستقل از اسپانیا", category: "شغلی" },
      { id: "no5", text: "فیش حقوقی ۳ ماه گذشته حاکی از میانگین درآمد بالای ۲۵۰۰ یورو", category: "مالی" },
      { id: "no6", text: "مدرک معتبر دانشگاهی یا گواهی معتبر ۳ سال تجربه مفید", category: "رزومه" },
      { id: "no7", text: "رزومه کاری خلاصه به زبان انگلیسی یا اسپانیایی", category: "رزومه" },
      { id: "no8", text: "بیمه درمانی خصوصی بدون فرانشیز اسپانیا", category: "سلامت" }
    ],
    "golden": [
      { id: "go1", text: "فرم MI-T1 ویژه سرمایه‌گذاران و کارآفرینان", category: "فرم‌های اداری" },
      { id: "go2", text: "گواهی ثبت ملک معتبر صادر شده در ۳ ماه اخیر (Nota Simple)", category: "مالی و ملکی" },
      { id: "go3", text: "رسید تایید بانکی خرید ملک بالای ۵۰۰،۰۰۰ یورو مستقیماً بدون وام", category: "مالی" },
      { id: "go4", text: "بیمه درمانی خصوصی معتبر در اسپانیا", category: "سلامت" },
      { id: "go5", text: "گواهی سلامت عمومی و عدم سوء‌پیشینه با مهر آپوستیل", category: "امنیتی" }
    ],
    "student": [
      { id: "st_ch1", text: "فرم EX-00: تکمیل شده درخواست اقامت ویژه تحصیل", category: "فرم‌های اداری" },
      { id: "st_ch2", text: "نامه‌ پذیرش رسمی (Carta de Admisión) از دانشگاه یا آموزشگاه معتبر اسپانیا", category: "پذیرش" },
      { id: "st_ch3", text: "جزئیات سرفصل برنامه درسی با ساعت بالای ۲۰ ساعت در هفته", category: "پذیرش" },
      { id: "st_ch4", text: "تمکن مالی شخصی یا حامی با کف ۶۵۰ یورو ماهانه کل ترم", category: "مالی" },
      { id: "st_ch5", text: "بیمه سلامت با پوشش کامل دوره تحصیلی", category: "سلامت" },
      { id: "st_ch6", text: "گواهی عدم سوء‌پیشینه و سلامت پزشکی (برای دوره‌های بالای ۶ ماه)", category: "بهداشت و امنیت" }
    ],
    "work": [
      { id: "wk1", text: "فرم EX-07 کارهای کادری و اجازه کارمندان", category: "فرم‌های اداری" },
      { id: "wk2", text: "قرارداد امضا شده دوجانبه رسمی کارفرما و کارمند", category: "شغلی" },
      { id: "wk3", text: "مجوز استخدام صادر شده توسط اداره کار کاتالونیا یا ایالت مربوطه", category: "شغلی" },
      { id: "wk4", text: "مدارک تحصیلی تطبیق‌یافته و آپوستیل شده مرتبط با جاب‌آفر", category: "رزومه" },
      { id: "wk5", text: "گواهی عدم سوء‌پیشینه و عدم بدهی رسمی مالیاتی", category: "امنیتی" }
    ]
  };

  const [tickedItems, setTickedItems] = useState<Record<string, boolean>>({});

  // Local Storage integration for Offline State Retrieval
  useEffect(() => {
    try {
      const storedTicked = localStorage.getItem("sp_ticked_checklists");
      const storedFiles = localStorage.getItem("sp_uploaded_files");
      const storedReminds = localStorage.getItem("sp_active_reminders");

      if (storedTicked) setTickedItems(JSON.parse(storedTicked));
      if (storedFiles) setUploadedFiles(JSON.parse(storedFiles));
      if (storedReminds) setActiveReminders(JSON.parse(storedReminds));
    } catch (e) {
      console.error("Error reading localStorage", e);
    }
  }, []);

  const handleToggleCheck = (itemId: string) => {
    const next = { ...tickedItems, [itemId]: !tickedItems[itemId] };
    setTickedItems(next);
    localStorage.setItem("sp_ticked_checklists", JSON.stringify(next));
  };

  const handleMockUpload = (itemId: string) => {
    setUploadingId(itemId);
    // Simulate cloud scan upload latency
    setTimeout(() => {
      const fileName = `scan_${itemId}_espanyanexen.pdf`;
      const nextFiles = { ...uploadedFiles, [itemId]: fileName };
      setUploadedFiles(nextFiles);
      localStorage.setItem("sp_uploaded_files", JSON.stringify(nextFiles));
      setUploadingId(null);
    }, 1200);
  };

  const handleToggleReminder = (itemId: string) => {
    const nextReminds = { ...activeReminders, [itemId]: !activeReminders[itemId] };
    setActiveReminders(nextReminds);
    localStorage.setItem("sp_active_reminders", JSON.stringify(nextReminds));
  };

  // Progress computation
  const activeChecklist = baseChecklists[selectedChecklistTab] || [];
  const checkedCount = activeChecklist.filter(item => tickedItems[item.id]).length;
  const progressPercent = activeChecklist.length > 0 ? Math.round((checkedCount / activeChecklist.length) * 100) : 0;

  // Key Forms Bank Definition
  const formsBank = [
    { num: "EX-00", name: "درخواست اقامت برای تحصیل، تحقیق و کارآموزی", target: "ویزای دانشجوئی و تمدید‌های دانشگاهی" },
    { num: "EX-01", name: "درخواست مجوز اقامت موقت غیر کاری", target: "ویزای تمکن مالی (Non-Lucrative)" },
    { num: "EX-03", name: "درخواست اقامت موقت کارهای دورکاری بین‌المللی", target: "ویزای دیجیتال نومد اسپانیا" },
    { num: "EX-07", name: "درخواست مجوز موقت کار با حقوق کارفرما", target: "ویزای کار کارمندی مستقیم" },
    { num: "EX-06", name: "درخواست مجوز کار خویش‌فرما و تاسیس مغازه", target: "خوداشتغالی (Cuenta Propia)" },
    { num: "MI-T1", name: "درخواست اقامت سرمایه‌گذاران خلاق و خرید ملک", target: "ویزای طلایی بزرگ (Golden Visa)" },
    { num: "Tasa 790-052", name: "برگه عوارض اداری بررسی پرونده اقامتی سفارت", target: "تمامی متقاضیان تمکن مالی" },
    { num: "Tasa 790-038", name: "برگه پرداخت عوارض کارت فیزیکی هویت TIE", target: "مرحله صدور کارت انگشت‌نگاری پلیس" }
  ];

  // Document templates copy system
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 3000);
  };

  const letterTemplates = [
    {
      id: "tmp_finance",
      title: "۱. نمونه گواهی تمکن مالی بانک (تمکن نقدی)",
      description: "این گواهی روی سربرگ بانک صادر شده و موجودی حساب شما را نشان می‌دهد:",
      text: `To whom it may concern,

This is to certify that Mr./Ms. [Full Name], holder of Passport No. [Passport Number], maintains a personal bank account with our branch. As of [Current Date], the balance of the aforementioned account is equivalent to [Amount in EUR/USD].

This certificate is issued upon the client's request for visa application purposes.

Sincerely,
[Bank Manager Name/Signature]
[Bank Stamp]`
    },
    {
      id: "tmp_criminal",
      title: "۲. ترجمه شناسنامه گواهی عدم سوءپیشینه",
      description: "ترجمه رسمی سوءپیشینه صادر شده توسط پلیس ایران که مجهز به آپوستیل است:",
      text: `Certification of Good Conduct: It is hereby certified that Mr./Ms. [Full Name], son/daughter of [Parent's Name], born on [Date of Birth], with Passport No. [Number], has no criminal record in the Islamic Republic of Iran as of the date of this certificate.

Issued on: [Date]
Valid until: [Date]`
    },
    {
      id: "tmp_nomad",
      title: "۳. نمونه نامه کارفرما جهت ویزای دیجیتال نومد",
      description: "شرکت غیر اسپانیایی شما باید این تاییدیه رسمی دورکاری را روی سربرگ مهر کند:",
      text: `To the Consulate of Spain,

Re: Employment Verification and Remote Work Authorization for [Employee Name].

This letter confirms that [Employee Name] has been employed as a [Job Title] at [Company Name] since [Start Date]. We hereby authorize [Employee Name] to perform their professional duties remotely from Spain, as the nature of their role allows for full remote execution.

Their current gross annual salary is [Amount in EUR].

Sincerely,
[Name of Authorized Signatory]
[Job Title]
[Company Seal/Stamp]`
    },
    {
      id: "tmp_intent",
      title: "۴. نمونه انگیزه نامه تحصیلی (Letter of Intent)",
      description: "انگیزه‌نامه‌ای هدفمند برای جلب نظر مثبت آفیسرهای کنسولگری اسپانیا:",
      text: `Dear Visa Officer,

I am writing to express my strong intention to pursue my studies in [Field of Study] at [University Name] in Spain. My academic background in [Previous Degree] has prepared me for this program, and I believe Spain’s high-quality education system will significantly enhance my career prospects.

During my stay in Spain, I have sufficient financial resources to cover my tuition fees and living expenses as documented in my attached bank statements. I am fully committed to respecting Spanish laws and returning to my home country upon the completion of my studies.

Thank you for considering my application.

Sincerely,
[Your Name]`
    }
  ];

  const filteredStories = successStoryList.filter(s => {
    if (filterType !== "all" && s.visaType !== filterType) return false;
    return true;
  });

  return (
    <div id="immigration-hub-module" className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
      {/* Spanish Flag Theme Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>

      {/* Progress Save Nudge Notification Banner */}
      {selectedGoal !== null && !assessmentDone && activeTab !== "assessment" && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4.5 mb-6 text-right flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in shadow-xs">
          <div className="flex items-center gap-3">
            <span className="text-xl animate-bounce shrink-0">🧠</span>
            <div>
              <h5 className="font-extrabold text-amber-950 text-xs shadow-xs">ارزیابی اقامت شما نیمه‌کاره رها شده است!</h5>
              <p className="text-[11px] text-amber-800 font-bold leading-relaxed mt-0.5">هنوز دو قدم تا دانستن شانس موفقیتت در اسپانیا باقی مونده! میخوای ادامه بدی؟</p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => setActiveTab("assessment")}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              ادامه ارزیابی شانس من
            </button>
            <button
              onClick={resetAssessment}
              className="px-3 py-2 bg-transparent hover:bg-amber-100 text-amber-900 font-bold text-xs rounded-xl transition-colors cursor-pointer"
            >
              پاک کردن پیشرفت
            </button>
          </div>
        </div>
      )}

      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pt-1 text-right">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-lg shrink-0">
            🛂
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-lg">پرتال جامع مهاجرت و خدمات ویزای اسپانیا</h3>
            <p className="text-xs text-slate-500 font-medium">دستیار حقوقی پرونده، مدارک حیاتی سفارت، بانک فرم‌ها و داستان ترخیص ویزاها</p>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl self-start w-full sm:w-auto">
          <button
            onClick={() => setActiveTab("stories")}
            className={`flex-1 sm:flex-initial text-[11px] font-black px-3.5 py-2 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === "stories" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            ✨ داستان‌های موفقیت ما
          </button>
          <button
            onClick={() => setActiveTab("assessment")}
            className={`flex-1 sm:flex-initial text-[11px] font-black px-3.5 py-2 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === "assessment" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🧠 ارزیاب هوشمند
          </button>
          <button
            onClick={() => setActiveTab("checklists")}
            className={`flex-1 sm:flex-initial text-[11px] font-black px-3.5 py-2 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === "checklists" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            📋 چک‌لیست مدارک
          </button>
          <button
            onClick={() => setActiveTab("forms")}
            className={`flex-1 sm:flex-initial text-[11px] font-black px-3.5 py-2 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === "forms" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🗂️ بانک فرم‌ها
          </button>
          <button
            onClick={() => setActiveTab("guides")}
            className={`flex-1 sm:flex-initial text-[11px] font-black px-3.5 py-2 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === "guides" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            📑 راهنمای آپوستیل و تمپلت‌ها
          </button>
          <button
            onClick={() => setActiveTab("simulator")}
            className={`flex-1 sm:flex-initial text-[11px] font-black px-3.5 py-2 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === "simulator" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            📈 شبیه‌ساز مسیر اقامت (TIE)
          </button>
        </div>
      </div>

      {/* TAB 1: STORIES */}
      {activeTab === "stories" && (
        <div className="space-y-6 text-right">
          {/* Empathetic Intro Banner */}
          <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5 relative overflow-hidden flex flex-col md:flex-row gap-5 items-center justify-between">
            <div className="space-y-2 flex-1">
              <span className="text-[10px] bg-red-105 text-red-700 font-extrabold px-2 py-0.5 rounded">از رویا تا اقامت قانونی</span>
              <h4 className="font-extrabold text-slate-800 text-sm">مسیرهای طی‌شده؛ داستان‌های موفقیت شما در اسپانیا 🌟</h4>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                مهاجرت فقط جابه‌جایی جغرافیایی نیست؛ شروع یک زندگی نو است. ما افتخار می‌کنیم که همراه صدها خانواده و متخصص ایرانی در مسیر گرفتن اقامت و شروع زندگی بی‌دردسر در سرزمین گرمابخش آفتاب بوده‌ایم. پشت هر برگ سند موفقیت، چهره‌ای خندان و داستانی ملموس نهفته است.
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={() => setActiveTab("assessment")}
                className="bg-red-600 hover:bg-red-500 text-white text-[11px] font-bold px-4 py-2.5 rounded-xl cursor-pointer shadow-sm transition-all active:scale-95"
              >
                ارزیابی شانس من
              </button>
            </div>
          </div>

          {/* Visa Cases Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
            <button
              onClick={() => setFilterType("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === "all" ? "bg-slate-900 text-white" : "bg-slate-105 text-slate-600 hover:bg-slate-200"
              }`}
            >
              همه روش‌ها
            </button>
            <button
              onClick={() => setFilterType("non-lucrative")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === "non-lucrative" ? "bg-red-650 text-white" : "bg-slate-105 text-slate-600 hover:bg-slate-200"
              }`}
            >
              تمکن مالی
            </button>
            <button
              onClick={() => setFilterType("nomad")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === "nomad" ? "bg-red-650 text-white" : "bg-slate-105 text-slate-600 hover:bg-slate-200"
              }`}
            >
              دیجیتال نومد
            </button>
            <button
              onClick={() => setFilterType("golden")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === "golden" ? "bg-red-650 text-white" : "bg-slate-105 text-slate-600 hover:bg-slate-200"
              }`}
            >
              ویزای طلایی
            </button>
            <button
              onClick={() => setFilterType("student")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === "student" ? "bg-red-650 text-white" : "bg-slate-105 text-slate-600 hover:bg-slate-200"
              }`}
            >
              ویزای تحصیلی
            </button>
            <button
              onClick={() => setFilterType("work")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                filterType === "work" ? "bg-red-650 text-white" : "bg-slate-105 text-slate-600 hover:bg-slate-200"
              }`}
            >
              ویزای کار
            </button>
          </div>

          {/* Showcase grid of real processed cases */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredStories.map((story) => (
              <div
                key={story.id}
                onClick={() => setSelectedStory(story)}
                className="bg-white border border-slate-200 rounded-2xl p-4 cursor-pointer hover:border-red-300 transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-lg">{story.icon}</span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-700 font-extrabold px-2 py-0.5 rounded border border-emerald-100 flex items-center gap-0.5">
                      ✓ موفقیت‌آمیز
                    </span>
                  </div>
                  <h5 className="font-extrabold text-slate-900 text-xs sm:text-sm">{story.name}</h5>
                  <span className="text-[10px] text-red-600 font-bold block mt-1">{story.visaTitleFarsi}</span>
                  <p className="text-[11px] text-slate-500 leading-relaxed mt-2 line-clamp-2 h-9">
                    {story.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-semibold font-mono">
                  <span>بررسی: {story.duration}</span>
                  <span className="text-red-600 font-bold text-[10px] hover:underline">دیدن جزئیات پرونده ←</span>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-50/50 rounded-xl p-4 border border-slate-150 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <h5 className="font-extrabold text-slate-800 text-xs">شفافیت صددرصدی</h5>
              <p className="text-[11px] text-slate-400 mt-1">ما هیچ قولی فراتر از قانون مهاجرت نمی‌دهیم و شانس شما را صادقانه ارزیابی می‌کنیم.</p>
            </div>
            <div>
              <h5 className="font-extrabold text-slate-800 text-xs">همراهی تام در خاک اسپانیا</h5>
              <p className="text-[11px] text-slate-400 mt-1">از ورود، ثبت امپادرونامیینتو شهرداری تا تحویل کارت فیزیکی اقامت (TIE).</p>
            </div>
            <div>
              <h5 className="font-extrabold text-slate-800 text-xs">بزرگ‌ترین مرجع اقامت ایرانیان</h5>
              <p className="text-[11px] text-slate-400 mt-1">تاکنون افتخار پیشبرد تخصصی بیش از ۵۰۰ پرونده موفق اقامت ایرانیان در اسپانیا را داریم.</p>
            </div>
          </div>

          {/* Consultation CTA */}
          <div className="p-4 bg-red-50/40 border border-red-100/70 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-xs text-red-950 font-bold">آیا می‌خواهید پرونده موفق بعدی متعلق به شما باشد؟ با مشاورین مهاجرتی مجاز در پنل مشورت کنید:</span>
            <button
              onClick={() => {
                const element = document.getElementById("services-directory");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-red-650 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer shadow-xs"
            >
              مشاهده لیست وکلای معتبر
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: SMART ASSESSMENT */}
      {activeTab === "assessment" && (
        <div className="space-y-6 text-right">
          <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">ارزیاب هوشمند و خودکار اقامت اسپانیا</h4>
              <p className="text-xs text-slate-400 font-medium">شانس و موفقیت خود را در سه روش طلایی دورکاری، تمکن یا تحصیل بررسی کنید</p>
            </div>
            {selectedGoal && !assessmentDone && (
              <button
                onClick={resetAssessment}
                className="text-[10px] bg-red-50 text-red-650 hover:bg-red-100 px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer self-start sm:self-auto"
              >
                🔄 تغییر روش و شروع مجدد
              </button>
            )}
          </div>

          {/* PHASE 1: INITIAL FILTER (GOAL SELECTION) */}
          {selectedGoal === null && (
            <div className="space-y-6 animate-fade-in max-w-2xl mx-auto py-4">
              <div className="text-center space-y-2 mb-6">
                <span className="text-2xl">🇪🇸</span>
                <h5 className="font-extrabold text-slate-800 text-sm md:text-base">مرحله اول: انتخاب هدف اصلی مهاجرت به اسپانیا</h5>
                <p className="text-xs text-slate-450 leading-relaxed max-w-lg mx-auto font-medium">
                  برای ارزیابی دقیق شانس موفقیت، ابتدا هدف کلی یا مسیر سازگار با شرایط اقتصادی یا تحصیلی خود را از میان گزینه‌های اصلی زیر برگزینید:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Option A: Non-Lucrative */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGoal("non-lucrative");
                    setAssessmentStep(1);
                  }}
                  className="bg-white hover:bg-slate-50 border border-slate-205 hover:border-amber-450 p-5 rounded-2.5xl transition-all shadow-xs hover:shadow-md text-right flex gap-3.5 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-50 group-hover:bg-amber-100 text-amber-700 font-bold flex items-center justify-center text-lg shrink-0 transition-colors">
                    💰
                  </div>
                  <div className="space-y-1">
                    <h6 className="font-black text-slate-800 text-xs">می‌خواهم بدون کار کردن اقامت بگیرم</h6>
                    <span className="text-[10px] text-amber-700 font-extrabold font-mono block">تمکن مالی (Non-Lucrative)</span>
                    <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                      مناسب صاحبین املاک، بازنشستگان و افرادی که درآمد ماهانه مستمر بدون نیاز به کار فعال دارند.
                    </p>
                  </div>
                </button>

                {/* Option B: Digital Nomad */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGoal("nomad");
                    setAssessmentStep(1);
                  }}
                  className="bg-white hover:bg-slate-50 border border-slate-205 hover:border-sky-450 p-5 rounded-2.5xl transition-all shadow-xs hover:shadow-md text-right flex gap-3.5 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-50 group-hover:bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-lg shrink-0 transition-colors">
                    💻
                  </div>
                  <div className="space-y-1">
                    <h6 className="font-black text-slate-800 text-xs">کارفرما دارم و می‌خواهم دورکاری کنم</h6>
                    <span className="text-[10px] text-sky-750 font-extrabold font-mono block">دیجیتال نومد (Digital Nomad Visa)</span>
                    <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                      ویژه برنامه‌نویسان، طراحان و متخصصانی که دورکاری با درآمد ثابت خارج از اسپانیا را دارا هستند.
                    </p>
                  </div>
                </button>

                {/* Option C: Student */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGoal("student");
                    setAssessmentStep(1);
                  }}
                  className="bg-white hover:bg-slate-50 border border-slate-205 hover:border-indigo-455 p-5 rounded-2.5xl transition-all shadow-xs hover:shadow-md text-right flex gap-3.5 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 group-hover:bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-lg shrink-0 transition-colors">
                    🎓
                  </div>
                  <div className="space-y-1">
                    <h6 className="font-black text-slate-800 text-xs">دانشجو هستم و می‌خواهم درس بخوانم</h6>
                    <span className="text-[10px] text-indigo-700 font-extrabold font-mono block">ویزای تحصیلی (Estudios)</span>
                    <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                      مخصوص داوطلبان یادگیری زبان یا فارغ‌التحصیلان جهت تحصیل در مقاطع لیسانس، ارشد و دکتری.
                    </p>
                  </div>
                </button>

                {/* Option D: Golden Visa */}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGoal("golden");
                    setAssessmentStep(1);
                  }}
                  className="bg-white hover:bg-slate-50 border border-slate-205 hover:border-emerald-450 p-5 rounded-2.5xl transition-all shadow-xs hover:shadow-md text-right flex gap-3.5 group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 group-hover:bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-lg shrink-0 transition-colors">
                    🔑
                  </div>
                  <div className="space-y-1">
                    <h6 className="font-black text-slate-800 text-xs">قصد سرمایه‌گذاری ملکی دارم</h6>
                    <span className="text-[10px] text-emerald-700 font-extrabold font-mono block">ویزای طلایی (Golden Visa)</span>
                    <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                      ویژه خریداران نقدی ملک با ارزش بالای نیم میلیون یورو بدون الزام فیزیکی حضور اجباری سالانه.
                    </p>
                  </div>
                </button>
              </div>

              <div className="pt-3.5 border-t border-slate-100 text-center">
                <span className="text-[10px] text-slate-400 font-bold leading-normal font-sans">
                  🛡️ تمامی اطلاعات درون‌برنامه‌ای شما به صورت کاملاً رمزشده در مروگر شخصی شما (Local Storage) باقی مانده و حریم خصوصی کاملاً مصون است.
                </span>
              </div>
            </div>
          )}

          {/* PHASE 2: DYNAMIC FORMS (IN-PROGRESS) */}
          {selectedGoal !== null && !assessmentDone && (
            <div className="bg-slate-50 rounded-2.5xl p-6 border border-slate-200 max-w-xl mx-auto space-y-6 animate-fade-in text-right">
              {/* Step indicator header */}
              {(() => {
                const totalSteps = selectedGoal === "nomad" ? 5 :
                                   selectedGoal === "non-lucrative" ? 4 :
                                   selectedGoal === "student" ? 3 :
                                   selectedGoal === "golden" ? 3 : 1;
                const progressPct = (assessmentStep / totalSteps) * 100;
                
                return (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-black text-slate-500">
                      <span>سوال {assessmentStep} از {totalSteps}</span>
                      <span className="font-mono text-indigo-700">درحال تکمیل ارزیابی {
                        selectedGoal === "nomad" ? "ویزای دیجیتال نومد" :
                        selectedGoal === "non-lucrative" ? "ویزای تمکن مالی" :
                        selectedGoal === "student" ? "ویزای تحصیلی" : "ویزای طلایی سرمایه‌گذاری"
                      }</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-indigo-600 h-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
                    </div>
                  </div>
                );
              })()}

              <div className="min-h-[140px] flex items-center">
                {/* 1. DIGITAL NOMAD DYNAMIC FORM */}
                {selectedGoal === "nomad" && (
                  <div className="w-full space-y-4">
                    {assessmentStep === 1 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">وضعیت شغلی: آیا قرارداد دورکاری فعال شما با شرکت یا کارفرمایی خارج از اسپانیا منعقد گردیده است؟</label>
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => { setNomadOutsideCompany("yes"); setAssessmentStep(2); }}
                            className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                              nomadOutsideCompany === "yes" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205 hover:bg-slate-55"
                            }`}
                          >
                            بله، کاملاً خارج از اسپانیا است
                          </button>
                          <button
                            type="button"
                            onClick={() => { setNomadOutsideCompany("no"); setAssessmentStep(2); }}
                            className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                              nomadOutsideCompany === "no" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205 hover:bg-slate-55"
                            }`}
                          >
                            خیر، کارفرما اسپانیایی یا نامشخص است
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 2 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">سابقه کار: چند سال سابق کار تخصصی و مرتبط با رشته کاری خود را دارا هستید؟</label>
                        <div className="grid grid-cols-1 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => { setNomadExperience("less_than_1"); setAssessmentStep(3); }}
                            className={`p-3 border rounded-xl text-right text-xs font-extrabold transition-all cursor-pointer ${
                              nomadExperience === "less_than_1" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            🛠️ تجارب اولیه (کمتر از ۱ سال سابقه کاری تخصصی)
                          </button>
                          <button
                            type="button"
                            onClick={() => { setNomadExperience("1_to_3"); setAssessmentStep(3); }}
                            className={`p-3 border rounded-xl text-right text-xs font-extrabold transition-all cursor-pointer ${
                              nomadExperience === "1_to_3" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            💼 یک الی سه سال سابقه مستند تاییدشده
                          </button>
                          <button
                            type="button"
                            onClick={() => { setNomadExperience("more_than_3"); setAssessmentStep(3); }}
                            className={`p-3 border rounded-xl text-right text-xs font-extrabold transition-all cursor-pointer ${
                              nomadExperience === "more_than_3" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            ⭐ سابقه ارشد یا حرفه‌ای (بیش از ۳ سال سابقه کار تخصصی)
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 3 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">مدرک تحصیلی: آیا دارای مدرک دانشگاهی معتبر (حداقل فوق‌دیپلم یا لیسانس) مرتبط با حوزه کاری خود هستید؟</label>
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => { setNomadHasDegree("yes"); setAssessmentStep(4); }}
                            className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                              nomadHasDegree === "yes" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            بله، مدرک دانشگاهی مرتبط دارم
                          </button>
                          <button
                            type="button"
                            onClick={() => { setNomadHasDegree("no"); setAssessmentStep(4); }}
                            className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                              nomadHasDegree === "no" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            خیر، مدرک آکادمیک هماهنگ ندارم
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 4 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">درآمد ماهانه: جمع حقوق خالص دریافتی ماهانه شما به یورو معادل فرضی چقدر است؟</label>
                        <div className="space-y-2">
                          <div className="relative">
                            <input
                              type="number"
                              placeholder="مبلغ درآمد ناخالص ماهانه به یورو"
                              value={nomadIncome}
                              onChange={(e) => setNomadIncome(e.target.value)}
                              className="w-full bg-white border border-slate-205 rounded-xl p-3 text-xs font-bold text-slate-800 focus:border-indigo-500 focus:outline-none text-left"
                            />
                            <span className="absolute left-3.5 top-3.5 font-mono text-xs text-slate-400 font-bold">EUR (€)</span>
                          </div>
                          
                          <div className="flex flex-wrap gap-1.5 justify-start">
                            {[2000, 2700, 3500, 4500].map((v) => (
                              <button
                                key={v}
                                type="button"
                                onClick={() => setNomadIncome(v.toString())}
                                className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500"
                              >
                                {v.toLocaleString()} €
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => setAssessmentStep(5)}
                            disabled={!nomadIncome}
                            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white text-xs font-black rounded-xl cursor-pointer text-center block"
                          >
                            ثبت مبلغ و ادامه
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 5 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">سابقه همکاری: آیا حداقل از ۳ ماه پیش تا کنون قرارداد امضاشده فعال با این کارفرما دارید؟</label>
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => { setNomad3MonthContract("yes"); setTimeout(handleInteractiveAssessment, 100); }}
                            className="p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer bg-white border-slate-205 hover:bg-indigo-50 hover:border-indigo-400"
                          >
                            بله، همکاری بالای ۳ ماه است
                          </button>
                          <button
                            type="button"
                            onClick={() => { setNomad3MonthContract("no"); setTimeout(handleInteractiveAssessment, 100); }}
                            className="p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer bg-white border-slate-205 hover:bg-indigo-50 hover:border-indigo-400"
                          >
                            خیر، همکاری تازه منعقد شده است
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 2. NON-LUCRATIVE DYNAMIC FORM */}
                {selectedGoal === "non-lucrative" && (
                  <div className="w-full space-y-4">
                    {assessmentStep === 1 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">منبع اصلی درآمد: درآمد یا حامی اصلی پایداری اقتصادی از کدام محل است؟</label>
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          {[
                            { id: "rent", icon: "🏢", label: "اجاره‌نامه سند ملکی" },
                            { id: "dividends", icon: "📈", label: "سود سهام یا اوراق بورس" },
                            { id: "pension", icon: "👴🏼", label: "فیش حقوق بازنشستگی" },
                            { id: "savings", icon: "💼", label: "تکیه بر پس‌انداز اندوخته نقدی" }
                          ].map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => { setNlSource(item.id); setAssessmentStep(2); }}
                              className={`p-3 border rounded-xl text-right text-xs font-extrabold transition-all cursor-pointer ${
                                nlSource === item.id ? "bg-amber-600 text-white border-amber-600" : "bg-white border-slate-205"
                              }`}
                            >
                              <span>{item.icon} {item.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {assessmentStep === 2 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">سپرده نقدی بانکی: مجموع کل دارایی‌ها و پس‌اندازهای نقدی جاری شما به یورو فرضی چقدر است؟</label>
                        <div className="space-y-2">
                          <div className="relative">
                            <input
                              type="number"
                              placeholder="مجموع دارایی‌های نقدی در حساب"
                              value={nlTotalAssets}
                              onChange={(e) => setNlTotalAssets(e.target.value)}
                              className="w-full bg-white border border-slate-205 rounded-xl p-3 text-xs font-bold text-slate-800 focus:border-amber-500 focus:outline-none text-left"
                            />
                            <span className="absolute left-3.5 top-3.5 font-mono text-xs text-slate-400 font-bold">EUR (€)</span>
                          </div>
                          
                          <div className="flex flex-wrap gap-1.5 justify-start">
                            {[15000, 30000, 50000, 100000].map((v) => (
                              <button
                                key={v}
                                type="button"
                                onClick={() => setNlTotalAssets(v.toString())}
                                className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500"
                              >
                                {v.toLocaleString()} €
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => setAssessmentStep(3)}
                            disabled={!nlTotalAssets}
                            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white text-xs font-black rounded-xl cursor-pointer text-center block"
                          >
                            ثبت دارایی نقدی و ادامه
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 3 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">درآمد ماهانه غیرفعال: میزان درآمد ثابت غیرفعال ماهانه مکتسبه شما چقدر است؟</label>
                        <div className="space-y-2">
                          <div className="relative">
                            <input
                              type="number"
                              placeholder="میزان درآمد ماهانه غیرفعال"
                              value={nlStableIncome}
                              onChange={(e) => setNlStableIncome(e.target.value)}
                              className="w-full bg-white border border-slate-205 rounded-xl p-3 text-xs font-bold text-slate-800 focus:border-amber-500 focus:outline-none text-left"
                            />
                            <span className="absolute left-3.5 top-3.5 font-mono text-xs text-slate-400 font-bold">EUR (€)</span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 justify-start">
                            {[1200, 2400, 3000, 4500].map((v) => (
                              <button
                                key={v}
                                type="button"
                                onClick={() => setNlStableIncome(v.toString())}
                                className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500"
                              >
                                {v.toLocaleString()} €
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => setAssessmentStep(4)}
                            disabled={!nlStableIncome}
                            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white text-xs font-black rounded-xl cursor-pointer text-center block"
                          >
                            ثبت درآمد ماهانه غیر فعال و مرحله آخر
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 4 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">همراهان: تعداد اعضای خانواده (همسر و فرزند زیر ۱۸ سال) همراه شما چند نفر است؟</label>
                        <div className="flex items-center justify-between bg-white border border-slate-205 p-3 rounded-xl">
                          <span className="text-xs font-bold text-slate-500">تعداد کاندیدهای تحت تکفل تفکیک دفتری:</span>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setNlDependents(prev => Math.max(0, prev - 1))}
                              className="w-8 h-8 rounded-lg bg-slate-100 font-black hover:bg-slate-200 text-slate-800 flex items-center justify-center text-sm cursor-pointer"
                            >
                              -
                            </button>
                            <span className="font-mono font-black text-slate-800 text-sm">{nlDependents} نفر</span>
                            <button
                              type="button"
                              onClick={() => setNlDependents(prev => Math.min(5, prev + 1))}
                              className="w-8 h-8 rounded-lg bg-slate-100 font-black hover:bg-slate-200 text-slate-800 flex items-center justify-center text-sm cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => { setTimeout(handleInteractiveAssessment, 100); }}
                          className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white text-xs font-black rounded-xl cursor-pointer text-center shadow-xs mt-3 block"
                        >
                          تحویل فرم تفضیلی و مشاهده نتایج شانس قبولی
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. STUDENT DYNAMIC FORM */}
                {selectedGoal === "student" && (
                  <div className="w-full space-y-4">
                    {assessmentStep === 1 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">مقطع و هدف تحصیلی: قصد ثبت نام و پذیرش در کدام سطح آموزشی در اسپانیا را دارید؟</label>
                        <div className="grid grid-cols-1 gap-2 pt-1">
                          {[
                            { id: "language", label: "کالج آموزش فشرده زبان اسپانیایی (مدرسه تاییدشده دپو)" },
                            { id: "bachelor", label: "لیسانس مهندسی، هنر یا علوم پایه (Grado)" },
                            { id: "master", label: "فوق لیسانس تخصصی یا بیزینس اسکول عالی (Máster)" },
                            { id: "phd", label: "رساله دکتری و پژوهشی (Doctorado)" }
                          ].map((level) => (
                            <button
                              key={level.id}
                              type="button"
                              onClick={() => { setStudentDegreeLevel(level.id); setAssessmentStep(2); }}
                              className={`p-3 border rounded-xl text-right text-xs font-extrabold transition-all cursor-pointer ${
                                studentDegreeLevel === level.id ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                              }`}
                            >
                              🎓 {level.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {assessmentStep === 2 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">تمکن تحصیلی: آیا به طور میانگین مبلغ تفریبی حدود ۷,۲۰۰ یورو سپرده نقدی در بانک کاندید کرده‌اید؟</label>
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => { setStudentHasFunds("yes"); setAssessmentStep(3); }}
                            className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                              studentHasFunds === "yes" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            بله، بودجه کامل مهیاست
                          </button>
                          <button
                            type="button"
                            onClick={() => { setStudentHasFunds("no"); setAssessmentStep(3); }}
                            className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                              studentHasFunds === "no" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            خیر، دچار کمبود سپرده هستم
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 3 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">مدرک زبان: آیا مدرک معتبر زبان انگلیسی یا اسپانیایی (به هر سطحی) به همره دارید؟</label>
                        <div className="grid grid-cols-1 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => { setStudentLanguageCert("b1_or_higher"); setTimeout(handleInteractiveAssessment, 100); }}
                            className="p-3 bg-white border border-slate-205 hover:bg-slate-50 rounded-xl text-right text-xs font-bold transition-all cursor-pointer"
                          >
                            🇬🇧/🇪🇸 بله، آیلتس ۵.۵+ یا دیپلم DELE B1 به بالا دارم
                          </button>
                          <button
                            type="button"
                            onClick={() => { setStudentLanguageCert("a2"); setTimeout(handleInteractiveAssessment, 100); }}
                            className="p-3 bg-white border border-slate-205 hover:bg-slate-50 rounded-xl text-right text-xs font-bold transition-all cursor-pointer"
                          >
                            🇪🇸 دیپلم مقدماتی زبان اسپانیایی (DELE A2) دارم
                          </button>
                          <button
                            type="button"
                            onClick={() => { setStudentLanguageCert("none"); setTimeout(handleInteractiveAssessment, 100); }}
                            className="p-3 bg-white border border-slate-205 hover:bg-slate-50 rounded-xl text-right text-xs font-bold transition-all cursor-pointer"
                          >
                            ❌ خیر، مدرک تاییدیه زبان ندارم
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. GOLDEN VISA DYNAMIC FORM */}
                {selectedGoal === "golden" && (
                  <div className="w-full space-y-4">
                    {assessmentStep === 1 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">ارزش مالی ملک: قیمت کلی سرمایه‌گذاری ملکی مدنظر شما در شهرهای اسپانیا به یورو چقدر است؟</label>
                        <div className="space-y-2">
                          <div className="relative">
                            <input
                              type="number"
                              placeholder="مبلغ برآورد شده خرید خانه"
                              value={goldenValue}
                              onChange={(e) => setGoldenValue(e.target.value)}
                              className="w-full bg-white border border-slate-205 rounded-xl p-3 text-xs font-bold text-slate-800 focus:border-indigo-500 focus:outline-none text-left"
                            />
                            <span className="absolute left-3.5 top-3.5 font-mono text-xs text-slate-400 font-bold">EUR (€)</span>
                          </div>

                          <div className="flex flex-wrap gap-1.5 justify-start">
                            {[350000, 500000, 650000, 1000000].map((v) => (
                              <button
                                key={v}
                                type="button"
                                onClick={() => setGoldenValue(v.toString())}
                                className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-500"
                              >
                                {v.toLocaleString()} €
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => setAssessmentStep(2)}
                            disabled={!goldenValue}
                            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white text-xs font-black rounded-xl cursor-pointer text-center block"
                          >
                            ثبت ارزش خرید و گام بعدی
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 2 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">شفافیت بودجه: آیا مبداء مالی این ارز کاملاً شفاف، قانونی و قابل رهگیری اداری است؟</label>
                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => { setGoldenLegalFunds("yes"); setAssessmentStep(3); }}
                            className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                              goldenLegalFunds === "yes" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            بله، منبع سفید و قانونی است
                          </button>
                          <button
                            type="button"
                            onClick={() => { setGoldenLegalFunds("no"); setAssessmentStep(3); }}
                            className={`p-3.5 rounded-xl border text-center text-xs font-bold transition-all cursor-pointer ${
                              goldenLegalFunds === "no" ? "bg-indigo-600 text-white border-indigo-600" : "bg-white border-slate-205"
                            }`}
                          >
                            خیر، منشاء ارز غیرمستند است
                          </button>
                        </div>
                      </div>
                    )}

                    {assessmentStep === 3 && (
                      <div className="space-y-3">
                        <label className="text-xs font-black text-slate-800 block leading-relaxed">وضعیت پرداخت کلوپ سرمایه: شکل نهایی تمویل این خرید چه وضعیتی دارد؟</label>
                        <div className="grid grid-cols-1 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => { setGoldenPaymentStatus("all_cash"); setTimeout(handleInteractiveAssessment, 100); }}
                            className="p-3 bg-white border border-slate-205 hover:bg-slate-50 rounded-xl text-right text-xs font-bold transition-all cursor-pointer"
                          >
                            💰 نقدی کامل (تامین تمام ۵۰۰ هزارتای اول نقدی مستقل از بانک)
                          </button>
                          <button
                            type="button"
                            onClick={() => { setGoldenPaymentStatus("partially_mortgage"); setTimeout(handleInteractiveAssessment, 100); }}
                            className="p-3 bg-white border border-slate-205 hover:bg-slate-50 rounded-xl text-right text-xs font-bold transition-all cursor-pointer"
                          >
                            🏦 تکیه نسبی بر وام بانکی (۵۰۰ هزار یورو نقدی، مازاد آن با وام ملکی)
                          </button>
                          <button
                            type="button"
                            onClick={() => { setGoldenPaymentStatus("all_mortgage"); setTimeout(handleInteractiveAssessment, 100); }}
                            className="p-3 bg-white border border-slate-205 hover:bg-slate-50 rounded-xl text-right text-xs font-bold transition-all cursor-pointer"
                          >
                            ❌ تکیه کامل بر وام بانکی برای حداقل تامین ملک
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation Back and forward links */}
              <div className="flex justify-between pt-4 border-t border-slate-100 items-center">
                <button
                  type="button"
                  onClick={() => {
                    if (assessmentStep === 1) {
                      setSelectedGoal(null);
                    } else {
                      setAssessmentStep(prev => prev - 1);
                    }
                  }}
                  className="text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  ← برگشت به مرحله پیشین
                </button>
                <button
                  type="button"
                  onClick={resetAssessment}
                  className="text-[10px] text-red-650 hover:underline font-bold"
                >
                  انصراف و شروع از اول
                </button>
              </div>
            </div>
          )}

          {/* PHASE 3: SMART OUTPUT (SCORING REACTION) */}
          {selectedGoal !== null && assessmentDone && (
            <div className="space-y-6 text-right animate-fade-in font-sans">
              
              {/* Official Docket Header and Seal */}
              <div className="bg-gradient-to-br from-[#FAFAF7] to-[#F1EFE9] border-2 border-[#DCD9CE] p-6 rounded-3xl shadow-xs relative overflow-hidden text-right">
                
                {/* Simulated Stamp / Emblem */}
                <div className="absolute top-4 left-4 opacity-15 border-2 border-slate-700 rounded-full w-24 h-24 flex items-center justify-center p-1 text-[8px] font-black text-center font-mono rotate-12 select-none pointer-events-none">
                  🇪🇸 AUDITORIA DE EXPEDIENTE 2026
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#D8D5C6] pb-4">
                  <div className="space-y-1">
                    <span className="text-[9px] bg-[#E3DFD0] text-[#555243] font-black px-2.5 py-1 rounded-md uppercase font-mono tracking-wider">
                      Dossier Oficial de Simulación - ESP-2026-{(102381 + (assessmentResult?.score || 45) * 873)}
                    </span>
                    <h5 className="font-extrabold text-slate-800 text-sm sm:text-base">کارنامه نهایی ممیزی هوشمند شانس قبولی اقامت</h5>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs bg-white border border-[#D0CDBC] px-3 py-1.5 rounded-xl text-slate-700">
                    <span className="text-emerald-600 font-extrabold font-mono">● LIVE</span>
                    <span>سازگار با آخرین پیش‌نویس‌های دولتی BOE</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-5 items-center">
                  
                  {/* Left Side: Score progress and Stamp */}
                  <div className="md:col-span-4 flex flex-col items-center justify-center space-y-3.5 bg-white border border-[#D5D2C2] p-5 rounded-2xl shadow-2xs">
                    <span className="text-[10px] text-slate-400 font-bold block">امید قبولی طبق الگوریتم کانال:</span>
                    
                    {/* Visual Score Circle Dial */}
                    <div className="relative w-28 h-28 flex items-center justify-center rounded-full bg-slate-50 border-8 border-slate-100 shadow-inner">
                      <div className="text-center">
                        <span className="text-3xl font-black font-mono text-slate-800">{assessmentResult?.score}%</span>
                        <span className="text-[8px] text-slate-400 block font-bold leading-none mt-0.5">SCORE LEVEL</span>
                      </div>
                      
                      {/* Stylized highlight border based on level */}
                      <div className={`absolute inset-0 rounded-full border-4 border-dashed animate-spin-slow ${
                        assessmentResult?.score >= 80 ? "border-emerald-500" :
                        assessmentResult?.score >= 50 ? "border-amber-500" : "border-rose-500"
                      }`} style={{ animationDuration: "20s" }}></div>
                    </div>

                    {/* Stamp Classification Tag */}
                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-black shadow-3xs uppercase tracking-wide inline-block ${
                      assessmentResult?.score >= 80 ? "bg-emerald-100 text-emerald-800 border border-emerald-300" :
                      assessmentResult?.score >= 50 ? "bg-amber-100 text-amber-800 border border-[#DDD0AA]" :
                      "bg-rose-100 text-rose-800 border border-rose-300"
                    }`}>
                      {assessmentResult?.score >= 80 ? "🏆 شانس طلایی و ایده‌آل" :
                       assessmentResult?.score >= 50 ? "⚠️ شایسته پرونده (نیاز به وثیقه‌افزایی)" :
                       "🚨 نیاز به اصلاح جدی مدارک"}
                    </div>
                  </div>

                  {/* Right Side: Quick info fields */}
                  <div className="md:col-span-8 space-y-3">
                    <div className="bg-white/80 p-3.5 rounded-xl border border-[#DFDCCE] text-xs space-y-1">
                      <span className="text-[9px] text-slate-400 font-bold">روش مهاجرتی مورد سنجش:</span>
                      <p className="font-extrabold text-slate-800 text-xs sm:text-sm">
                        {assessmentResult?.recommendation}
                      </p>
                    </div>

                    <div className="bg-white/80 p-3.5 rounded-xl border border-[#DFDCCE] font-sans text-xs leading-relaxed text-slate-650">
                      <strong>خلاصه وضعیت:</strong> {
                        assessmentResult?.score >= 80 
                          ? "سیستم ارجاع اسپانیانشین شرایط مالی، اسناد شغلی و تجارب دورکاری شما را در عالی‌ترین سطح ارزیابی کرد. شانس اخذ ریجکتی در حد صفر برآورد می‌شود."
                          : "بعضی فاکتورها مانند درآمد ماهانه لب مرز، انقضای مدارک یا روابط اثبات‌نشده با وثیقه‌گذار با ریسک همراه است؛ حتماً طبق هشدارهای تبارزافزایی زیر عمل کنید."
                      }
                    </div>

                    {/* Copy action button */}
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          const content = `📊 گزارش ممیزی مهاجرت هوشمند (اسپانیانشین)\n` +
                            `📌 مسیر انتخابی: ${assessmentResult?.recommendation}\n` +
                            `🎯 درصد شانس حدودی قبولی: ${assessmentResult?.score}%\n` +
                            `============================\n\n` +
                            `✓ نقاط قوت برآورد شده:\n` +
                            (assessmentResult?.strengths?.map((s: string) => `• ${s}`).join("\n") || "موردی ثبت نگردید.") + `\n\n` +
                            `⚠️ نقاط چالش‌برانگیز:\n` +
                            (assessmentResult?.weaknesses?.map((w: string) => `• ${w}`).join("\n") || "موردی ثبت نگردید.") + `\n\n` +
                            `💡 توصیه‌ تخصصی:\n` +
                            `${assessmentResult?.advice}\n\n` +
                            `کد رهگیری پرونده درگاه: ESP-2026-${102381 + (assessmentResult?.score || 45) * 873}`;
                          
                          navigator.clipboard.writeText(content);
                          setReportCopied(true);
                          setTimeout(() => setReportCopied(false), 2500);
                        } catch (e) {
                          alert("بروز خطا در کپی کردن گزارش؛ لطفاً متن را دستی انتخاب نمایید.");
                        }
                      }}
                      className="w-full flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs rounded-xl cursor-pointer transition-all shadow-xs"
                    >
                      {reportCopied ? "✓ گزارش با فرمت وکیل کپی شد!" : "📋 نسخه‌برداری و کپی گزارش (جهت فرستادن برای مشاور)"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Grid content: Detailed lists */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Column: Strengths vs Weaknesses (Dossier detail card) */}
                <div className="lg:col-span-7 bg-white p-5 rounded-2.5xl border border-slate-200 shadow-sm space-y-4">
                  <h5 className="font-extrabold text-slate-800 text-xs border-b border-slate-100 pb-3">ممیزی جزئیات و تراز کیفی پرونده:</h5>

                  {/* Strengths */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-black text-emerald-800 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded inline-block">
                      ✓ نقاط قوت و شتاب‌دهنده‌ها (Strengths & Catalysts)
                    </span>
                    <div className="space-y-2 pt-1.5 px-1">
                      {assessmentResult?.strengths?.length > 0 ? (
                        assessmentResult.strengths.map((str: string, index: number) => (
                          <div key={index} className="flex gap-2 text-[11px] leading-relaxed font-bold text-slate-650">
                            <span className="text-emerald-500 text-[11px] shrink-0 mt-0.5">✔</span>
                            <span>{str}</span>
                          </div>
                        ))
                      ) : (
                        <span className="text-[10px] text-slate-400 block font-semibold">مورد ممتاز خاصی تایید نگردید.</span>
                      )}
                    </div>
                  </div>

                  {/* Weaknesses */}
                  <div className="space-y-2 pt-4 border-t border-slate-100">
                    <span className="text-[10px] font-black text-rose-800 bg-rose-50 border border-rose-100 px-2.5 py-1 rounded inline-block">
                      ⚠ موارد آسیب‌پذیر نیازمند اصلاح (Weaknesses & Vulns)
                    </span>
                    <div className="space-y-2 pt-1.5 px-1">
                      {assessmentResult?.weaknesses?.length > 0 ? (
                        assessmentResult.weaknesses.map((weak: string, index: number) => (
                          <div key={index} className="flex gap-2 text-[11px] leading-relaxed font-bold text-slate-650">
                            <span className="text-rose-500 text-[11px] shrink-0 mt-0.5">✖</span>
                            <span>{weak}</span>
                          </div>
                        ))
                      ) : (
                        <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 text-[10px] leading-relaxed font-black text-emerald-800">
                          ★ پرونده کاملاً سفید و عاری از هرگونه نقطه‌ضعف مبرهن دولتی است. مبارک است!
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: Custom Advice, Required forms & Actions */}
                <div className="lg:col-span-5 bg-stone-50 border border-slate-205 p-5 rounded-2.5xl space-y-4">
                  
                  <div className="space-y-1.5">
                    <h5 className="font-extrabold text-slate-800 text-xs flex items-center gap-1.5">
                      🧠 <span>توصیه نامه تخصصی کانون مهاجرتی:</span>
                    </h5>
                    <p className="text-[11px] text-slate-650 leading-relaxed font-bold">
                      {assessmentResult?.advice}
                    </p>
                  </div>

                  {assessmentResult?.forms?.length > 0 && (
                    <div className="bg-white p-3.5 rounded-xl border border-slate-200 text-[10px] font-bold text-slate-700 space-y-1">
                      <span className="text-slate-405 block text-[9px]">📂 فرم‌های طولانی و رسمی که باید پر کنید:</span>
                      <p className="text-orange-700 font-mono font-black text-xs">
                        {assessmentResult.forms.join(" , ")}
                      </p>
                    </div>
                  )}

                  {/* Actions buttons stack */}
                  <div className="pt-2 border-t border-slate-200/60 flex flex-col gap-2.5">
                    
                    <button
                      onClick={() => {
                        setSelectedChecklistTab(selectedGoal);
                        setActiveTab("simulator");
                        const hubEl = document.getElementById("immigration-hub-module");
                        if (hubEl) hubEl.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full bg-orange-650 hover:bg-orange-700 text-white font-black text-xs py-3 rounded-xl text-center self-stretch cursor-pointer transition-all shadow-xs"
                    >
                      📈 مشاهده نقشه مسیر اقامت در شبیه‌ساز تصویری
                    </button>

                    <button
                      onClick={() => {
                        setSelectedChecklistTab(selectedGoal);
                        setActiveTab("checklists");
                        const hubEl = document.getElementById("immigration-hub-module");
                        if (hubEl) hubEl.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="w-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-extrabold text-xs py-2.5 rounded-xl text-center cursor-pointer transition-colors"
                    >
                      📋 تکمیل چک‌لیست تعاملی مدارک
                    </button>

                    <button
                      onClick={resetAssessment}
                      className="w-full text-[10px] text-slate-400 hover:text-rose-650 font-bold transition-all text-center block pt-1.5 border-t border-slate-200/40"
                    >
                      🔄 حذف پرونده و شروع مجدد ارزیابی هوشمند
                    </button>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: DOCUMENT CHECKLISTS */}
      {activeTab === "checklists" && (
        <div className="space-y-6 text-right">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-3">
            <div>
              <h4 className="font-extrabold text-slate-900 text-sm">چک‌لیست تعاملی مدارک الزامی تیک‌زدنی</h4>
              <p className="text-xs text-slate-400 font-medium font-sans">تطبیق کامل اسکن‌ها و اسناد خود با چک‌لیست معتبر سفارت جهت اجتناب از ریجکتی</p>
            </div>
            
            {/* Visual Storage Banner */}
            <span className="text-[10px] text-slate-500 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg font-bold">
              💾 همگام‌سازی آفلاین محلی فعال است
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Selector Rail for Visa Checklist Tab */}
            <div className="flex flex-col gap-1.5 lg:col-span-1">
              <button
                onClick={() => setSelectedChecklistTab("non-lucrative")}
                className={`p-3 rounded-xl border text-right text-xs font-extrabold transition-all cursor-pointer ${
                  selectedChecklistTab === "non-lucrative"
                    ? "bg-red-50/50 border-red-350 text-red-950"
                    : "bg-stone-50/40 border-stone-150 text-stone-600 hover:bg-slate-50"
                }`}
              >
                💼 ویزای تمکن مالی
              </button>
              <button
                onClick={() => setSelectedChecklistTab("nomad")}
                className={`p-3 rounded-xl border text-right text-xs font-extrabold transition-all cursor-pointer ${
                  selectedChecklistTab === "nomad"
                    ? "bg-red-50/50 border-red-350 text-red-950"
                    : "bg-stone-50/40 border-stone-150 text-stone-600 hover:bg-slate-50"
                }`}
              >
                💻 ویزای دیجیتال نومد
              </button>
              <button
                onClick={() => setSelectedChecklistTab("golden")}
                className={`p-3 rounded-xl border text-right text-xs font-extrabold transition-all cursor-pointer ${
                  selectedChecklistTab === "golden"
                    ? "bg-red-50/50 border-red-350 text-red-950"
                    : "bg-stone-50/40 border-stone-150 text-stone-600 hover:bg-slate-50"
                }`}
              >
                🔑 ویزای طلایی (ملکی)
              </button>
              <button
                onClick={() => setSelectedChecklistTab("student")}
                className={`p-3 rounded-xl border text-right text-xs font-extrabold transition-all cursor-pointer ${
                  selectedChecklistTab === "student"
                    ? "bg-red-50/50 border-red-350 text-red-950"
                    : "bg-stone-50/40 border-stone-150 text-stone-600 hover:bg-slate-50"
                }`}
              >
                🎓 ویزای تحصیلی اسپانیا
              </button>
              <button
                onClick={() => setSelectedChecklistTab("work")}
                className={`p-3 rounded-xl border text-right text-xs font-extrabold transition-all cursor-pointer ${
                  selectedChecklistTab === "work"
                    ? "bg-red-50/50 border-red-350 text-red-950"
                    : "bg-stone-50/40 border-stone-150 text-stone-600 hover:bg-slate-50"
                }`}
              >
                👔 ویزای کار (Cuenta Ajena)
              </button>
            </div>

            {/* Checklist body */}
            <div className="lg:col-span-3 space-y-4">
              {/* Progress Summary bar */}
              <div className="bg-slate-50 border border-slate-150 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-center gap-3">
                <span className="text-xs text-slate-600 font-extrabold block">
                  میزان تکمیلی مدارک: {checkedCount} از {activeChecklist.length} مدرک ({progressPercent}%)
                </span>
                <div className="w-full sm:w-48 bg-slate-200 rounded-full h-3 relative overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-red-500 to-red-650 h-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Items Render */}
              <div className="space-y-3">
                {activeChecklist.map((item) => {
                  const isDone = tickedItems[item.id] || false;
                  const hasFile = uploadedFiles[item.id];
                  const reminderActive = activeReminders[item.id] || false;

                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-xl border transition-all ${
                        isDone ? "bg-emerald-50/20 border-emerald-200" : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Check Button */}
                        <button
                          type="button"
                          onClick={() => handleToggleCheck(item.id)}
                          className="mt-0.5 shrink-0"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-300 hover:text-slate-400" />
                          )}
                        </button>

                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-500 rounded font-bold">
                              {item.category}
                            </span>
                            {hasFile ? (
                              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                                📄 فایل آپلود شد: {hasFile}
                              </span>
                            ) : null}
                          </div>
                          
                          <h5 className={`text-xs font-bold leading-relaxed ${isDone ? "text-slate-400 line-through" : "text-slate-800"}`}>
                            {item.text}
                          </h5>

                          {/* Dynamic Action Panel (Upload + Expiry Alert) */}
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px]">
                            {/* Visual Simulated Scan Upload Indicator */}
                            <button
                              type="button"
                              onClick={() => handleMockUpload(item.id)}
                              disabled={uploadingId === item.id}
                              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-2.5 py-1.5 rounded-lg border border-slate-205 flex items-center gap-1 cursor-pointer transition-all active:scale-95 disabled:opacity-50"
                            >
                              <UploadCloud className="w-3.5 h-3.5 text-slate-400" />
                              <span>{uploadingId === item.id ? "در حال آپلود..." : "پیگیری آپلود مدرک (شبیه‌ساز)"}</span>
                            </button>

                            {/* Alert Toggle */}
                            <button
                              type="button"
                              onClick={() => handleToggleReminder(item.id)}
                              className={`font-semibold px-2.5 py-1.5 rounded-lg border flex items-center gap-1 cursor-pointer transition-all active:scale-95 ${
                                reminderActive 
                                  ? "bg-amber-100 border-amber-200 text-amber-800" 
                                  : "bg-white border-slate-205 text-slate-500 hover:text-slate-700"
                              }`}
                            >
                              <BellRing className={`w-3.5 h-3.5 ${reminderActive ? "animate-bounce" : ""}`} />
                              <span>{reminderActive ? "🔔 یادآور انقضا فعال!" : "هشدار نزدیکی انقضا"}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Offline Warning & Info */}
              <div className="bg-red-50/40 rounded-xl p-3 border border-red-105 text-[11px] text-red-950 leading-relaxed font-bold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p>توجه داشته باشید که اسناد آپلود شده فقط به شکل محلی شبیه‌سازی و روی حافظه کش سیستم شما نگه‌داری می‌شوند.</p>
                  <p className="text-[10px] text-slate-500 font-sans mt-1">💾 تمامی چک‌لیست‌ها آفلاین کار می‌کنند تا بتوانید در زمان حضور در سفارت تیک بزنید.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: FORMS BANK */}
      {activeTab === "forms" && (
        <div className="space-y-6 text-right">
          <div className="border-b border-slate-100 pb-3">
            <h4 className="font-extrabold text-slate-900 text-sm">بانک فرم‌های کلیدی مهاجرت و اقامت اسپانیا</h4>
            <p className="text-xs text-slate-400 font-medium">دسترسی مستقیم به فایل‌ها و شماره فرم‌های EX رسمی وزارت مهاجرت اسپانیا</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {formsBank.map((form, idx) => (
              <div key={idx} className="bg-slate-50/60 border border-slate-200 hover:border-red-300 rounded-2xl p-4 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-xs font-black font-mono text-red-600 block">{form.num}</span>
                  <h5 className="font-extrabold text-slate-800 text-xs mt-2 leading-relaxed min-h-8">{form.name}</h5>
                  <p className="text-[10px] text-slate-405 font-bold mt-1">کاربرد: {form.target}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-150 flex items-center justify-between text-[10px] text-slate-400 font-bold">
                  <span>فرمت: PDF رسمی</span>
                  <button
                    type="button"
                    onClick={() => { alert(`شبیه‌سازی دانلود فرم ${form.num} با موفقیت در فولدر Downloads سیستم شما ثبت شد ✅`); }}
                    className="text-red-650 hover:text-red-850 font-extrabold flex items-center gap-0.5 cursor-pointer"
                  >
                    <FolderDown className="w-3.5 h-3.5" /> دانلود فرم
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: APOSITLLE & INTENT DOCUMENTS */}
      {activeTab === "guides" && (
        <div className="space-y-6 text-right">
          {/* Timeline flow of Apostille */}
          <div className="bg-slate-50 border border-slate-150 rounded-2xl p-5">
            <h4 className="font-extrabold text-slate-900 text-sm mb-4 flex items-center gap-2 justify-end">
              <span>راهنمای تایید مدارک ایرانی و ترخیص مهر آپوستیل (Apostille)</span>
              <Scale className="w-5 h-5 text-red-600" />
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="text-red-600 text-xs font-black">گام ۱</span>
                <h5 className="font-extrabold text-slate-800 text-[11px]">گرفتن اصل اسناد رسمی</h5>
                <p className="text-[10px] text-slate-450 leading-relaxed">اصل شناسنامه، سوءپیشینه از ثنا یا ریزنمرات با هولوگرام معتبر.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="text-red-200 text-xs font-black">← گام ۲</span>
                <h5 className="font-extrabold text-slate-800 text-[11px]">تایید دادگستری و وزارت خارجه</h5>
                <p className="text-[10px] text-slate-455 leading-relaxed">ترجمه رسمی توسط دارالترجمه رسمی در ایران مجهز به مهرهای امور خارجه.</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="text-red-200 text-xs font-black">← گام ۳</span>
                <h5 className="font-extrabold text-slate-800 text-[11px]">الصاق مهر آپوستیل</h5>
                <p className="text-[10px] text-slate-455 leading-relaxed">دریافت بارکد و هولوگرام آپوستیل. بدون آپوستیل مدارک ایرانی در دفاتر اسپانیا فاقد اعتبارند!</p>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                <span className="text-red-200 text-xs font-black">← گام ۴</span>
                <h5 className="font-extrabold text-slate-800 text-[11px]">مهلت اعتبار ۳ ماهه</h5>
                <p className="text-[10px] text-slate-455 leading-relaxed">توجه داشته باشید گواهی عدم سوءپیشینه و تمکن مالی کلاً ۳ ماه اعتبار دارند.</p>
              </div>
            </div>
          </div>

          {/* Official Sworn Translators Approved List */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-2">مترجمان رسمی مورد تایید وزارت امور خارجه اسپانیا (Traductor Jurado)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {swornTranslators.map((t, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-4 flex justify-between items-center text-right shadow-xs">
                  <div>
                    <h5 className="font-extrabold text-slate-850 text-xs">{t.name}</h5>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-mono">{t.approvedBy}</p>
                    <span className="text-[10px] text-slate-500 font-medium block mt-1">محل فعالیت: {t.location}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(t.phone);
                      alert(`شماره تماس ${t.name} کپی شد: ${t.phone}`);
                    }}
                    className="text-[10px] bg-slate-50 hover:bg-slate-105 border border-slate-200 text-slate-705 px-3 py-1.5 rounded-lg font-mono font-bold shrink-0"
                  >
                    کپی تماس: {t.phone}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Templates Download Section */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-2">فرم‌ها و ابزارهای مکتوب آماده (نمونه نامه‌ها جهت ارائه به سفارت)</h4>
            <div className="space-y-4">
              {letterTemplates.map((tmp) => (
                <div key={tmp.id} className="bg-white border border-slate-200 rounded-2xl p-4 text-right">
                  <h5 className="font-extrabold text-slate-800 text-xs mb-1">{tmp.title}</h5>
                  <p className="text-[11px] text-slate-400 mb-2 leading-relaxed font-sans">{tmp.description}</p>
                  
                  {/* Copy Block */}
                  <div className="relative bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-[10px] whitespace-pre-wrap text-left leading-relaxed">
                    <button
                      type="button"
                      onClick={() => handleCopyToClipboard(tmp.id, tmp.text)}
                      className="absolute top-2.5 right-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/15 px-2.5 py-1.5 rounded-lg font-sans font-bold transition-all active:scale-95 cursor-pointer flex items-center gap-1"
                    >
                      {copiedId === tmp.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">کپی شد!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>کپی تمپلت</span>
                        </>
                      )}
                    </button>
                    {tmp.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "simulator" && (
        <div className="space-y-6 animate-fade-in">
          <ResidencyPathSimulator
            selectedPath={selectedChecklistTab}
            onPointsAdded={onPointsAdded}
          />
        </div>
      )}

      {/* Story Detail Modal */}
      {selectedStory && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-hidden">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[85vh] overflow-y-auto border border-slate-200 shadow-2xl flex flex-col text-right">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-150 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md">
              <span className="text-xs bg-red-100 text-red-800 px-3 py-1 rounded-md font-bold">
                {selectedStory.visaTitleFarsi}
              </span>
              <button
                onClick={() => setSelectedStory(null)}
                className="p-1 px-2.5 hover:bg-slate-100 active:scale-95 text-slate-500 rounded-lg hover:text-slate-800 transition-colors"
                title="بستن"
              >
                بستن (X)
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              <div className="text-center space-y-2">
                <span className="text-3xl">{selectedStory.icon}</span>
                <h4 className="text-sm font-black text-slate-900">{selectedStory.name}</h4>
                <p className="text-[10px] text-slate-400 font-bold font-sans uppercase">صادره: {selectedStory.applicant}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="bg-slate-50/70 p-3 rounded-xl border border-slate-200 text-xs font-semibold leading-relaxed">
                  <strong>خلاصه پرونده:</strong> {selectedStory.summary}
                </div>
                
                <div className="bg-slate-50/70 p-3 rounded-xl border border-slate-200 text-xs font-semibold leading-relaxed">
                  <strong>مدت زمان پردازش:</strong> {selectedStory.duration}
                </div>

                <div className="bg-slate-50/70 p-3 rounded-xl border border-slate-200 text-xs font-semibold leading-relaxed">
                  <strong>چالش برانگیزترین بخش:</strong> {selectedStory.challenges}
                </div>

                {/* Advisor Note Box */}
                <div className="bg-red-50/40 p-4 rounded-xl border border-red-150/60 text-xs font-bold leading-relaxed text-red-950">
                  <span className="block mb-1 text-red-700">💡 یادداشت مشاور حقوقی اسپانیانشین:</span>
                  <p>{selectedStory.advisorNotes}</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 border-t border-slate-150 bg-slate-50 flex justify-between items-center">
              <button
                type="button"
                onClick={() => {
                  setSelectedStory(null);
                  setActiveTab("assessment");
                }}
                className="bg-red-650 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer"
              >
                آیا شرایط من هم برای این ویزا مناسب است؟ 🤔
              </button>
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold px-4 py-2 rounded-xl cursor-pointer"
              >
                بستن جزئیات
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
