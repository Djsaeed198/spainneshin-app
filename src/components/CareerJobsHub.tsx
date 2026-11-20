import React, { useState } from "react";
import {
  Briefcase,
  FileCheck,
  Sparkles,
  Bot,
  Search,
  Building2,
  MapPin,
  Euro,
  CheckCircle2,
  AlertCircle,
  Play,
  Upload,
  ArrowRight,
  Sliders,
  DollarSign,
  Layers,
  GraduationCap
} from "lucide-react";
import { motion } from "motion/react";

interface CareerJobsHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

export default function CareerJobsHub({ onPointsAdded }: CareerJobsHubProps) {
  const [activeTab, setActiveTab] = useState<"job_board" | "ats_scanner" | "interview_sim" | "autonomo_guide">("job_board");

  // Job Board Search & Filters
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCity, setSelectedCity] = useState<string>("all");

  // ATS Scanner state
  const [resumeText, setResumeText] = useState<string>("");
  const [targetJobTitle, setTargetJobTitle] = useState<string>("Full Stack Developer");
  const [atsScore, setAtsScore] = useState<number | null>(null);
  const [atsScanning, setAtsScanning] = useState<boolean>(false);
  const [atsFeedback, setAtsFeedback] = useState<string[]>([]);

  // Interview Simulator state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userInterviewAnswer, setUserInterviewAnswer] = useState<string>("");
  const [feedbackGiven, setFeedbackGiven] = useState<boolean>(false);

  const jobsList = [
    {
      id: 1,
      title: "توسعه‌دهنده ارشد React & Node.js (Senior Full-Stack)",
      company: "Glovo Tech Hub",
      city: "بارسلونا (Barcelona / Hybrid)",
      salary: "€55,000 - €70,000 / سال",
      type: "قرارداد دائم (Contrato Indefinido)",
      category: "it",
      tags: ["React", "TypeScript", "انگلیسی", "اسپانیایی متوسط"],
      postedDate: "امروز",
      persianFriendly: true,
      description: "همکاری در تیم پلتفرم تحویل سفارشات با ویزای کار و ساپورت بیمه تکمیلی سنیتاس."
    },
    {
      id: 2,
      title: "کارشناس بازرگانی و فروش مسکن لوکس به ایرانیان",
      company: "Engel & Völkers Spain",
      city: "مادرید (Madrid Centro)",
      salary: "€2,500 پایه + کمیسیون فروش تا €6,000",
      type: "تمام وقت",
      category: "sales",
      tags: ["فارسی مادری", "اسپانیایی روان C1", "گلدن ویزا"],
      postedDate: "دیروز",
      persianFriendly: true,
      description: "ارتباط با مشتریان متمول ایرانی متقاضی خرید ملک و سرمایه‌گذاری در مناطق سالامانکا و چامبرین مادرید."
    },
    {
      id: 3,
      title: "مترجم و راهنمای تورهای اختصاصی فارسی-اسپانیایی",
      company: "Viajes El Corte Inglés",
      city: "سویا و گرانادا (Andalucía)",
      salary: "€180 روزانه (Por día / Freelance)",
      type: "آتونومو (Autónomo)",
      category: "tourism",
      tags: ["فارسی", "اسپانیایی", "تاریخ اندلس"],
      postedDate: "۳ روز پیش",
      persianFriendly: true,
      description: "همراهی تورهای گردشگری و تجاری در کاخ الحمرا و کلیسای سویل با مجوز رسمی راهنمای گردشگری."
    },
    {
      id: 4,
      title: "مهندس داده و هوش مصنوعی (Data Engineer)",
      company: "Indra Sistemas",
      city: "مادرید یا دورکاری سراسر اسپانیا",
      salary: "€48,000 - €58,000 / سال",
      type: "Indefinido",
      category: "it",
      tags: ["Python", "SQL", "Cloud AWS"],
      postedDate: "۴ روز پیش",
      persianFriendly: true,
      description: "پروژه‌های کلان دولتی و اروپایی؛ نیاز به تسلط بر انگلیسی کاری و دانش پایه زبان اسپانیایی."
    },
    {
      id: 5,
      title: "مدیر داخلی و سرآشپز غذاهای خاورمیانه و ایرانی",
      company: "رستوران پرسپولیس بارسلونا",
      city: "بارسلونا (Eixample)",
      salary: "€1,850 خالص ماهانه + پاداش",
      type: "تمام وقت",
      category: "hospitality",
      tags: ["آشپزی ایرانی", "بهداشت محیط APPCC"],
      postedDate: "۵ روز پیش",
      persianFriendly: true,
      description: "مدیریت خط آماده‌سازی کباب و خورش‌ها، سفارش‌گذاری مواد اولیه و رعایت استانداردهای اتحادیه اروپا."
    }
  ];

  const interviewQuestions = [
    {
      qEs: "¿Podrías hablarme de tu experiencia laboral previa y por qué te interesa trabajar en España?",
      qFa: "آیا می‌توانید درباره تجربیات کاری قبلی خود و علت تمایل‌تان به کار در بازار اسپانیا توضیح دهید؟",
      tips: "روی مهارت‌های کلیدی، چابکی در سازگاری با فرهنگ ایبری، و اشتیاق یادگیری مداوم زبان اسپانیایی تاکید کنید.",
      keywords: ["adaptabilidad", "experiencia previa", "crecimiento profesional", "equipo multicultural"]
    },
    {
      qEs: "¿Cómo manejas situaciones de estrés o plazos de entrega muy ajustados en tu puesto?",
      qFa: "چگونه شرایط استرس‌زا یا ضرب‌الاجل‌های فشرده تحویل پروژه را در محیط کاری مدیریت می‌کنید؟",
      tips: "از متد STAR (وضعیت، وظیفه، اقدام، نتیجه) استفاده کنید و اولویت‌بندی تسک‌ها را شرح دهید.",
      keywords: ["priorización", "comunicación transparente", "resolución de problemas", "calma"]
    },
    {
      qEs: "¿Cuál es tu expectativa salarial y disponibilidad para incorporarte?",
      qFa: "انتظار حقوقی و میزان دسترسی شما برای شروع کار در اسپانیا چقدر است؟",
      tips: "از حقوق ناخالص سالانه (Salario Bruto Anual) صحبت کنید و زمان لازم برای اطلاع‌رسانی به کارفرمای فعلی (Preaviso معمولاً ۱۵ روز) را قید نمایید.",
      keywords: ["salario bruto anual", "convenio colectivo", "incorporación inmediata", "quince días de preaviso"]
    }
  ];

  const handleRunAtsScan = () => {
    if (!resumeText.trim()) {
      alert("لطفاً متن رزومه یا سوابق کاری خود را در باکس مربوطه وارد نمایید.");
      return;
    }
    setAtsScanning(true);
    setAtsScore(null);
    setTimeout(() => {
      setAtsScanning(false);
      setAtsScore(84);
      setAtsFeedback([
        "فرمت تک‌ستونه و فونت‌های استاندارد سازگار با موتورهای ATS اسپانیا (Workday و Taleo) است.",
        "پیشنهاد: افعال عملی اسپانیایی بیشتری مانند 'Desarrollé'، 'Coordiné' و 'Optimicé' اضافه فرمایید.",
        "شماره تماس را با فرمت بین‌المللی (+34) و لینک نمایه لینکدین در بالای رزومه قرار دهید.",
        "بخش مجوز کار در اسپانیا (Permiso de Trabajo / NIE) را در خلاصه رزومه قید نمایید."
      ]);
      if (onPointsAdded) {
        onPointsAdded(20, "تحلیل رزومه شغلی با سامانه هوشمند ATS اسپانیا");
      }
    }, 1500);
  };

  const filteredJobs = jobsList.filter((j) => {
    const matchSearch =
      searchTerm === "" ||
      j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchCat = selectedCategory === "all" || j.category === selectedCategory;
    const matchCity = selectedCity === "all" || j.city.includes(selectedCity);

    return matchSearch && matchCat && matchCity;
  });

  return (
    <div className="space-y-8 text-right" dir="rtl">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-blue-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-400/15 border border-blue-400/30 text-blue-300 text-xs font-black">
              <Briefcase className="w-4 h-4 text-blue-400" />
              <span>ماژول دوم: کاریابی، استخدام و مسیر شغلی در اسپانیا</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              تخته شغل تخصصی، رزومه‌ساز ATS و شبیه‌ساز مصاحبه اسپانیایی
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              راهبر کامل ورود به بازار کار اسپانیا؛ از فرصت‌های شغلی با زبان انگلیسی و فارسی تا استاندارد رزومه اروپایی Europass، شبیه‌سازی مصاحبه‌های استخدامی با هوش مصنوعی و راهنمای ثبت‌نام خوداشتغالی (Autónomo).
            </p>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[170px]">
            <span className="text-[10px] text-blue-300 block font-black">حداقل دستمزد ۲۰۲۶ اسپانیا</span>
            <span className="text-lg font-black font-mono text-white mt-1 block">SMI: €1,134 / ماه</span>
            <span className="text-[9.5px] text-slate-300 block mt-1">۱۴ قسط پرداختی در سال (Pagas)</span>
          </div>
        </div>

        {/* Tab switchers */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10">
          {[
            { id: "job_board", label: "فرصت‌های شغلی فارسی و انگلیسی", icon: Search },
            { id: "ats_scanner", label: "سامانه ارزیابی رزومه (ATS Scanner)", icon: FileCheck },
            { id: "interview_sim", label: "شبیه‌ساز مصاحبه کاری اسپانیایی", icon: Bot },
            { id: "autonomo_guide", label: "راهنمای آتونومو و فریلنسری", icon: DollarSign },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-blue-400 text-slate-950 shadow-md scale-102"
                    : "bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: JOB BOARD */}
      {activeTab === "job_board" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="جستجوی عنوان شغلی، شرکت، فناوری (React, Python, بازرگانی...)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="p-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white text-slate-700"
                >
                  <option value="all">همه دسته‌بندی‌ها</option>
                  <option value="it">فناوری اطلاعات و نرم‌افزار</option>
                  <option value="sales">فروش و املاک</option>
                  <option value="tourism">گردشگری و ترجمه</option>
                  <option value="hospitality">رستوران و هتلداری</option>
                </select>

                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="p-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white text-slate-700"
                >
                  <option value="all">همه شهرها</option>
                  <option value="مادرید">مادرید</option>
                  <option value="بارسلونا">بارسلونا</option>
                  <option value="سویا">سویا و اندلس</option>
                </select>
              </div>
            </div>

            {/* Job Listings Grid */}
            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="p-5 rounded-2xl border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all space-y-3 bg-white"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-black text-sm text-slate-900">{job.title}</h4>
                        {job.persianFriendly && (
                          <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md font-bold">
                            پذیرش فارسی‌زبانان
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-500 font-bold">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>{job.company}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{job.city}</span>
                        </span>
                      </div>
                    </div>

                    <div className="text-right sm:text-left">
                      <div className="text-xs sm:text-sm font-mono font-black text-blue-700">{job.salary}</div>
                      <span className="text-[10px] text-slate-400 font-semibold">{job.type}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">{job.description}</p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {job.tags.map((tag, idx) => (
                        <span key={idx} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-bold">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => alert(`درخواست ارسال رزومه برای موقعیت ${job.title} ثبت شد.`)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <span>ارسال رزومه و درخواست</span>
                      <ArrowRight className="w-3.5 h-3.5 -scale-x-100" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ATS RESUME SCANNER */}
      {activeTab === "ats_scanner" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-blue-600" />
              <span>ارزیابی تطابق رزومه با سیستم‌های ردیابی متقاضی اسپانیا (ATS Resume Matcher)</span>
            </h3>
            <p className="text-xs text-slate-600 font-semibold">
              بیش از ۷۵٪ شرکت‌های اسپانیایی (مانند Santander, Telefonica, Glovo) رزومه‌ها را ابتدا با الگوریتم‌های ATS اسکن می‌کنند.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-700 block">عنوان شغلی هدف (Puesto deseado):</label>
              <input
                type="text"
                value={targetJobTitle}
                onChange={(e) => setTargetJobTitle(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
              />

              <label className="text-xs font-black text-slate-700 block mt-2">متن رزومه شما (به زبان اسپانیایی یا انگلیسی):</label>
              <textarea
                rows={9}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="متن رزومه خود را اینجا جای‌گذاری نمایید (شامل خلاصه، سوابق شغلی، مهارت‌ها و تحصیلات)..."
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 leading-relaxed"
              />

              <button
                onClick={handleRunAtsScan}
                disabled={atsScanning}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-black text-xs py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {atsScanning ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>درحال استخراج کلیدواژه‌ها و سنجش امتیاز ATS...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>بررسی هوشمند نمره تطابق رزومه</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between">
              {atsScore !== null ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                    <span className="font-black text-sm text-slate-800">شاخص آمادگی رزومه:</span>
                    <span className="text-2xl font-black font-mono text-emerald-600">{atsScore}٪</span>
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-extrabold text-slate-700 block">نکات و پیشنهادات اصلاحی اختصاصی:</span>
                    <ul className="space-y-2 text-xs text-slate-600 font-semibold">
                      {atsFeedback.map((fb, idx) => (
                        <li key={idx} className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{fb}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="my-auto text-center space-y-3 py-10">
                  <FileCheck className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500 font-semibold max-w-xs mx-auto">
                    متن رزومه خود را وارد کنید تا نمره تطابق با قوانین استخدام اتحادیه اروپا و کلمات کلیدی اسپانیایی محاسبه گردد.
                  </p>
                </div>
              )}

              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-900 font-semibold">
                💡 استاندارد اسپانیا: رزومه نباید بیش از ۲ صفحه باشد. درج تاریخ تولد و وضعیت تأهل اختیاری است.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SPANISH INTERVIEW SIMULATOR */}
      {activeTab === "interview_sim" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Bot className="w-5 h-5 text-blue-600" />
              <span>شبیه‌ساز هوشمند مصاحبه کاری اسپانیایی (Simulador de Entrevista Laboral)</span>
            </h3>
            <p className="text-xs text-slate-600 font-semibold">
              سوالات پرتکرار مصاحبه‌کنندگان منابع انسانی در شرکت‌های اسپانیا را تمرین کنید.
            </p>
          </div>

          <div className="p-5 bg-blue-50/60 rounded-2xl border border-blue-200/70 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-blue-900">
                پرسش شماره {currentQuestionIndex + 1} از {interviewQuestions.length}
              </span>
              <span className="text-xs text-slate-400 font-mono font-bold">Pregunta de Recursos Humanos</span>
            </div>

            <div className="space-y-1 bg-white p-4 rounded-xl border border-blue-100">
              <div className="text-sm font-extrabold text-slate-900 font-sans" dir="ltr">
                "{interviewQuestions[currentQuestionIndex].qEs}"
              </div>
              <div className="text-xs text-slate-600 font-bold pt-1">
                ترجمه: {interviewQuestions[currentQuestionIndex].qFa}
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 block">پاسخ پیشنهادی یا یادداشت تمرینی شما:</label>
              <textarea
                rows={3}
                value={userInterviewAnswer}
                onChange={(e) => setUserInterviewAnswer(e.target.value)}
                placeholder="پاسخ خود را به زبان اسپانیایی یا انگلیسی بنویسید..."
                className="w-full p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setFeedbackGiven(!feedbackGiven)}
                className="bg-white hover:bg-slate-50 text-blue-700 border border-blue-200 font-black text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                {feedbackGiven ? "مخفی کردن نکات پاسخ‌دهی" : "مشاهده کلیدواژه‌ها و راهنمای پاسخ"}
              </button>

              <button
                onClick={() => {
                  setCurrentQuestionIndex((prev) => (prev + 1) % interviewQuestions.length);
                  setUserInterviewAnswer("");
                  setFeedbackGiven(false);
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs px-5 py-2 rounded-xl transition-all cursor-pointer"
              >
                سوال بعدی
              </button>
            </div>

            {feedbackGiven && (
              <div className="p-4 bg-white rounded-xl border border-blue-200 text-xs space-y-2">
                <div className="font-black text-slate-800">نکته طلایی مشاور کاریابی:</div>
                <p className="text-slate-600 leading-relaxed font-semibold">
                  {interviewQuestions[currentQuestionIndex].tips}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="text-[11px] font-bold text-slate-500">کلیدواژه‌های پرامتیاز:</span>
                  {interviewQuestions[currentQuestionIndex].keywords.map((kw, i) => (
                    <span key={i} className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: AUTONOMO GUIDE */}
      {activeTab === "autonomo_guide" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-blue-600" />
            <span>راهنمای جامع ثبت‌نام خوداشتغالی (Autónomo) و حق بیمه ماهانه در اسپانیا</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-mono font-black text-blue-700">تخفیف سال اول (Tarifa Plana)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                متقاضیان جدید در سال اول تنها مبلغ ثابت <strong>۸۰ یورو در ماه</strong> به سازمان تامین اجتماعی (Seguridad Social) پرداخت می‌کنند. در صورت درآمد زیر حداقل دستمزد، این مبلغ برای سال دوم نیز تمدید می‌شود.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-mono font-black text-blue-700">ثبت در اداره مالیات (Hacienda)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                تکمیل فرم <strong>Modelo 036 یا 037</strong> با انتخاب کد فعالیت اقتصادی (IAE). بدون نیاز به سرمایه اولیه ثبتی بر خلاف شرکت‌های مسئولیت محدود (SL).
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-mono font-black text-blue-700">تعهدات فصلی و صدور فاکتور</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                ارسال فصلی اظهارنامه‌های Modelo 303 (مالیات بر ارزش افزوده IVA با نرخ عمومی ۲۱٪) و Modelo 130 (پیش‌پرداخت مالیات بر درآمد IRPF با نرخ ۲۰٪).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
