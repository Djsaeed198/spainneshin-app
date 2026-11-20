import React, { useState } from "react";
import {
  GraduationCap,
  BookOpen,
  Award,
  CheckCircle2,
  FileText,
  Search,
  ExternalLink,
  HelpCircle,
  Sparkles,
  School,
  Languages,
  BookMarked
} from "lucide-react";

interface EducationLanguageHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

export default function EducationLanguageHub({ onPointsAdded }: EducationLanguageHubProps) {
  const [activeTab, setActiveTab] = useState<"homologacion" | "dele_ccse" | "universities" | "persian_classes">("homologacion");

  // CCSE Practice Quiz State
  const [currentCcseIdx, setCurrentCcseIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [ccseScore, setCcseScore] = useState<number>(0);

  const ccseQuestions = [
    {
      q: "¿Cuál es la forma política del Estado español según la Constitución de 1978?",
      qFa: "طبق قانون اساسی ۱۹۷۸، شکل سیاسی حکومت اسپانیا چیست؟",
      options: [
        "Monarquía parlamentaria (پادشاهی پارلمانی)",
        "República federal (جمهوری فدرال)",
        "Monarquía absoluta (پادشاهی مطلقه)"
      ],
      correct: 0,
      explanation: "اصل ۱.۳ قانون اساسی اسپانیا تصریح دارد که شکل سیاسی کشور، پادشاهی پارلمانی است."
    },
    {
      q: "¿Quién es el actual Jefe del Estado en España?",
      qFa: "رئیس کشور کنونی در پادشاهی اسپانیا کیست؟",
      options: [
        "El Presidente del Gobierno (نخست وزیر)",
        "El Rey Felipe VI (پادشاه فیلیپه ششم)",
        "El Presidente del Congreso (رئیس کنگره نمایندگان)"
      ],
      correct: 1,
      explanation: "پادشاه فیلیپه ششم نماد وحدت کشور و رئیس حکومت پادشاهی اسپانیا است."
    },
    {
      q: "¿Cuántas Comunidades Autónomas forman el territorio de España?",
      qFa: "اسپانیا از چند منطقه خودمختار (Comunidades Autónomas) تشکیل شده است؟",
      options: [
        "15 منطقه",
        "17 منطقه خودمختار + ۲ شهر خودمختار (سئوتا و ملیلا)",
        "21 منطقه"
      ],
      correct: 1,
      explanation: "اسپانیا شامل ۱۷ بخش خودمختار (مانند مادرید، کاتالونیا، اندلس) به همراه دو شهر سئوتا و ملیلا در شمال آفریقا است."
    }
  ];

  const handleSelectOption = (idx: number) => {
    if (showResult) return;
    setSelectedOption(idx);
    setShowResult(true);
    if (idx === ccseQuestions[currentCcseIdx].correct) {
      setCcseScore((prev) => prev + 1);
      if (onPointsAdded) {
        onPointsAdded(10, "پاسخ صحیح به تست آزمون تابعیت CCSE");
      }
    }
  };

  const handleNextCcse = () => {
    setSelectedOption(null);
    setShowResult(false);
    setCurrentCcseIdx((prev) => (prev + 1) % ccseQuestions.length);
  };

  const homologacionSteps = [
    {
      step: 1,
      title: "تایید مدارک تحصیلی در ایران (وزارت علوم و بهداشت)",
      desc: "دریافت دانشنامه رسمی، ریزنمرات کامل و سرفصل دروس (سیلابس درسی) و مهر تایید اداره کل امور فارغ‌التحصیلان وزارت علوم (سامانه سجاد) یا وزارت بهداشت."
    },
    {
      step: 2,
      title: "ترجمه رسمی قسم‌خورده (Traductor Jurado)",
      desc: "ترجمه تمامی مدارک و ریزنمرات به زبان اسپانیایی توسط مترجم رسمی قسم‌خورده تایید شده توسط وزارت امور خارجه اسپانیا همراه با مهر و امضای دیجیتال."
    },
    {
      step: 3,
      title: "پرداخت عوارض دولتی (Tasa 790 Código 107)",
      desc: "پرداخت هزینه بررسی پرونده معادل حدود ۱۶۶.۵۰ یورو به حساب وزارت علوم و دانشگاه‌های اسپانیا (Ministerio de Universidades)."
    },
    {
      step: 4,
      title: "ثبت الکترونیکی در سامانه sede.educacion.gob.es",
      desc: "بارگذاری مستندات در پورتال رسمی با گواهی دیجیتال Cl@ve یا امضای الکترونیک و دریافت کد رهگیری پرونده (Número de Expediente)."
    }
  ];

  const universitiesList = [
    {
      name: "دانشگاه کمپلوتنسه مادرید (Universidad Complutense de Madrid)",
      ranking: "رتبه جهانی #171 QS",
      programs: "پزشکی، حقوق، اقتصاد، علوم سیاسی و زبان‌شناسی",
      tuition: "از ۱,۰۰۰ تا ۳,۵۰۰ یورو در سال برای دانشجویان غیراروپایی",
      city: "مادرید"
    },
    {
      name: "دانشگاه بارسلونا (Universitat de Barcelona)",
      ranking: "رتبه برتر اسپانیا #160 QS",
      programs: "زیست‌شناسی، مهندسی داده، روانشناسی، مدیریت بازرگانی",
      tuition: "از ۱,۵۰۰ تا ۴,۰۰۰ یورو در سال با دسترسی به بورس‌های کاتالونیا",
      city: "بارسلونا"
    },
    {
      name: "دانشگاه پلی‌تکنیک والنسیا (Universitat Politècnica de València)",
      ranking: "برترین دانشگاه مهندسی و فنی",
      programs: "مهندسی نرم‌افزار، هوش مصنوعی، معماری و عمران",
      tuition: "از ۱,۲۰۰ تا ۲,۸۰۰ یورو در سال با آزمایشگاه‌های مدرن",
      city: "والنسیا"
    }
  ];

  return (
    <div className="space-y-8 text-right" dir="rtl">
      {/* Module Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-teal-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-400/15 border border-teal-400/30 text-teal-300 text-xs font-black">
              <GraduationCap className="w-4 h-4 text-teal-400" />
              <span>ماژول پنجم: آموزش، دانشگاه و معادل‌سازی مدارک در اسپانیا</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              همسان‌سازی مدارک (Homologación)، آزمون‌های DELE/CCSE و پذیرش دانشگاهی
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              راهبر تخصصی تحصیل و ارتقای علمی در پادشاهی اسپانیا؛ از روند معادل‌سازی مدرک مهندسی و پزشکی نزد وزارت دانشگاه‌ها، آزمون‌های زبان سروانتس، آزمون تابعیت CCSE تا آموزش زبان فارسی برای نسل دوم فرزندان ایرانی.
            </p>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[170px]">
            <span className="text-[10px] text-teal-300 block font-black">آزمون تابعیت اسپانیا</span>
            <span className="text-lg font-black font-mono text-white mt-1 block">Prueba CCSE</span>
            <span className="text-[9.5px] text-slate-300 block mt-1">حداقل نمره قبولی: ۶۰٪ (۱۵ از ۲۵)</span>
          </div>
        </div>

        {/* Sub-Tabs Nav */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10">
          {[
            { id: "homologacion", label: "معادل‌سازی مدرک (Homologación)", icon: FileText },
            { id: "dele_ccse", label: "تمرین آزمون قانون اساسی (CCSE) و DELE", icon: Award },
            { id: "universities", label: "دانشگاه‌ها و بورسیه‌های تحصیلی", icon: School },
            { id: "persian_classes", label: "آموزش زبان مادری به کودکان", icon: Languages },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-teal-400 text-slate-950 shadow-md scale-102"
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

      {/* TAB 1: HOMOLOGACION */}
      {activeTab === "homologacion" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-600" />
                <span>مراحل گام‌به‌گام همسان‌سازی مدرک تحصیلی نزد وزارت علوم اسپانیا (Ministerio de Universidades)</span>
              </h3>
              <p className="text-xs text-slate-600 font-semibold">
                برای اشتغال در مشاغل نظام‌مند (پزشکی، داروسازی، پرستاری، مهندسی، معماری، وکالت) معادل‌سازی کامل (Homologación) الزامی است.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {homologacionSteps.map((st) => (
                <div key={st.step} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
                  <span className="w-7 h-7 rounded-full bg-teal-100 text-teal-800 font-black text-xs flex items-center justify-center font-mono">
                    {st.step}
                  </span>
                  <h4 className="font-black text-xs sm:text-sm text-slate-900 leading-snug">{st.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">{st.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-teal-50 rounded-2xl border border-teal-200 text-xs text-teal-950 font-semibold flex items-center justify-between">
              <div>
                <strong>نکته مهم:</strong> مدت زمان بررسی پرونده‌های همولوگاسیون طبق آیین‌نامه سلطنتی RD 889/2022 باید حداکثر ۶ ماه باشد.
              </div>
              <a
                href="https://sede.educacion.gob.es"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-teal-600 text-white font-black text-xs px-4 py-2 rounded-xl transition-all shadow-xs flex items-center gap-1.5"
              >
                <span>ورود به سامانه وزارت علوم</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CCSE & DELE PRACTICE QUIZ */}
      {activeTab === "dele_ccse" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <Award className="w-5 h-5 text-teal-600" />
                <span>شبیه‌ساز سوالات آزمون قانون اساسی و فرهنگ اسپانیا (Prueba CCSE - Instituto Cervantes)</span>
              </h3>
              <p className="text-xs text-slate-600 font-semibold">
                این آزمون برای دریافت ملیت و پاسپورت اسپانیایی الزامی است (۲۵ سوال چندگزینه‌ای در ۴۵ دقیقه).
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-black text-teal-700">
                  سوال {currentCcseIdx + 1} از {ccseQuestions.length}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500">
                  امتیاز شما: {ccseScore}
                </span>
              </div>

              <div className="space-y-1 bg-white p-4 rounded-xl border border-slate-200">
                <div className="text-sm font-extrabold text-slate-900" dir="ltr">
                  "{ccseQuestions[currentCcseIdx].q}"
                </div>
                <div className="text-xs text-slate-500 font-bold pt-1">
                  ترجمه: {ccseQuestions[currentCcseIdx].qFa}
                </div>
              </div>

              <div className="space-y-2">
                {ccseQuestions[currentCcseIdx].options.map((opt, idx) => {
                  let btnStyle = "bg-white border-slate-200 text-slate-800 hover:bg-slate-100";
                  if (showResult) {
                    if (idx === ccseQuestions[currentCcseIdx].correct) {
                      btnStyle = "bg-emerald-100 border-emerald-400 text-emerald-950 font-black";
                    } else if (selectedOption === idx) {
                      btnStyle = "bg-red-100 border-red-300 text-red-950";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={showResult}
                      className={`w-full text-right p-3.5 rounded-xl border text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {showResult && idx === ccseQuestions[currentCcseIdx].correct && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {showResult && (
                <div className="p-3.5 bg-teal-50 rounded-xl border border-teal-200 text-xs text-teal-950 space-y-2">
                  <div className="font-black">توضیح قانونی پاسخ:</div>
                  <p className="font-semibold">{ccseQuestions[currentCcseIdx].explanation}</p>
                  <button
                    onClick={handleNextCcse}
                    className="bg-teal-600 hover:bg-teal-700 text-white font-black text-xs px-4 py-2 rounded-xl transition-all cursor-pointer mt-2"
                  >
                    رفتن به سوال بعدی
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: UNIVERSITIES */}
      {activeTab === "universities" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <School className="w-5 h-5 text-teal-600" />
              <span>دانشگاه‌های دولتی معتبر اسپانیا با شهریه مناسب برای مقاطع کارشناسی، ارشد و دکتری</span>
            </h3>

            <div className="space-y-4">
              {universitiesList.map((uni, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h4 className="font-black text-sm text-slate-900">{uni.name}</h4>
                    <span className="text-xs font-mono font-black text-teal-700 bg-teal-50 px-2.5 py-1 rounded-xl">
                      {uni.ranking}
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 font-semibold">رشته‌های برتر: {uni.programs}</div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-500 font-bold">شهر: {uni.city}</span>
                    <span className="font-mono font-bold text-emerald-700">شهریه سالانه: {uni.tuition}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PERSIAN CLASSES */}
      {activeTab === "persian_classes" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Languages className="w-5 h-5 text-teal-600" />
            <span>آموزش زبان و ادبیات فارسی به نسل دوم کودکان و نوجوانان ایرانی مقیم اسپانیا</span>
          </h3>

          <p className="text-xs text-slate-600 font-semibold leading-relaxed">
            کلاس‌های آنلاین و حضوری آموزش خواندن و نوشتن خط فارسی، شعر، داستان‌های شاهنامه و آشنایی با آیین‌های باستانی برای کودکان متولد یا رشدیافته در اسپانیا با معلمان مجرب و متدهای جذاب بازی‌محور.
          </p>
        </div>
      )}
    </div>
  );
}
