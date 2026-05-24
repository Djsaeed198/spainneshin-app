import React, { useState } from "react";
import { motion } from "motion/react";
import { Play, Pause, RefreshCw, Volume2, BookOpen, Clock, CheckCircle, Eye } from "lucide-react";

interface Phrase {
  spanish: string;
  phonetic: string;
  farsi: string;
  context: string;
}

interface Podcast {
  id: string;
  title: string;
  scenarioFarsi: string;
  duration: string;
  phrases: Phrase[];
}

interface Flashcard {
  id: string;
  spanish: string;
  phonetic: string;
  category: string;
  farsiTranslation: string;
  exampleSpanish: string;
  exampleFarsi: string;
  description: string;
}

const PODCAST_TRACKS: Podcast[] = [
  {
    id: "pod1",
    title: "خرید از سوپرمارکت و نانوایی",
    scenarioFarsi: "مکالمات متداول در سوپرمارکتهای بزرگ مانند مرکادونا برای یافتن کالا یا کیسه خرید.",
    duration: "۳:۱۵",
    phrases: [
      { spanish: "¿Dónde mogę encontrar el aceite de oliva?", phonetic: "دُن دِ پوئِ دُ اِن کُن ترار اِل اَسِی تِ دِ اولی وا؟", farsi: "روغن زیتون را کجا می‌توانم پیدا کنم؟", context: "پرسیدن آدرس کالا" },
      { spanish: "¿Tiene bolsa, por favor?", phonetic: "تی یِ نِ بُل سا  پُر فاوُر؟", farsi: "آیا کیسه خرید دارید لطفاً؟", context: "خدمات صندوق" },
      { spanish: "Quiero cobrar con tarjeta.", phonetic: "کی یِ رُ کُبرار کُن تارخِ تا.", farsi: "می‌خواهم با کارت اعتباری پرداخت کنم.", context: "تسویه حساب" }
    ]
  },
  {
    id: "pod2",
    title: "در مطب پزشک عمومی (Médico)",
    scenarioFarsi: "توصیف دردهای شایع، سرماخوردگی یا درخواست نسخه برای داروخانه.",
    duration: "۲:۵۰",
    phrases: [
      { spanish: "Me dueله la garganta y tengo fiebre.", phonetic: "مِ دوئِ لِ لا قارقانتا ای تِن قو فی یِ برِ.", farsi: "گلویم درد می‌کند و تب دارم.", context: "شرح حال" },
      { spanish: "¿Necesito receta para este medicamento?", phonetic: "نِسِ سی تُ رِ سِ تا پارا اِس تِ مِدیکامِن تُ؟", farsi: "آیا برای این دارو نیاز به نسخه پزشک دارم؟", context: "داروخانه" },
      { spanish: "Tengo cita con el doctor a las diez.", phonetic: "تِن قو سی تا کُن اِل دُکتُر آ لاس دی یِث.", farsi: "ساعت ۱۰ وقت ملاقات با دکتر دارم.", context: "پذیرش بیمارستان" }
    ]
  },
  {
    id: "pod3",
    title: "هنگام بازدید و اجاره آپارتمان",
    scenarioFarsi: "مکالمات اساسی با مشاورین املاک بر سر قیمت، مبلغ ودیعه (Fianza) و قرارداد.",
    duration: "۳:۴۰",
    phrases: [
      { spanish: "¿Cuánto cuesta el alquiler mensual con gastos incluidos?", phonetic: "کوان تُ کوئِس تا اِل آلکی لِر مِنسوآل کُن قاستس اینکلوئیدس؟", farsi: "هزینه اجاره ماهانه همراه با قبوض چقدر است؟", context: "سوالات مالی" },
      { spanish: "¿Cuántos meses de fianza piden?", phonetic: "کوان تُس مِسِس دِ فیان ثا پی دِن؟", farsi: "چند ماه ودیعه (پول پیش) تقاضا می‌کنید؟", context: "ودیعه مسکن" },
      { spanish: "El apartamento está muy amueblado.", phonetic: "اِل آپارتامِن تُ اِس تا موی آموئِبلا دُ.", farsi: "آپارتمان کاملاً مبله است.", context: "بررسی وسایل" }
    ]
  },
  {
    id: "pod4",
    title: "تمدید کارت اقامت (Oficina de TIE)",
    scenarioFarsi: "جملات حیاتی برای صحبت با مامور پلیس جهت انگشت‌نگاری و بررسی مدارک هویتی.",
    duration: "۳:۰۵",
    phrases: [
      { spanish: "Vengo a realizar el trámite de huellas.", phonetic: "بِن قو آ رئالی ثار اِل ترامی تِ دِ اوئِ یاس.", farsi: "برای انجام مراحل انگشت‌نگاری آمده‌ام.", context: "مرحله اول" },
      { spanish: "Aquí tiene mi pasaporte y la resolución favorable.", phonetic: "آکی تی یِ نِ می پاساپُر تِ ای لا رِثولوسی واُن فاوُرابلِ.", farsi: "بفرمایید این پاسپورت من و نامه تاییدیه اقامتم است.", context: "ارائه مدارک" },
      { spanish: "¿Cuándo puedo recoger mi tarjeta TIE?", phonetic: "کوان دُ پوئِ دُ رِکُ خِر می تارخِ تا تِ ای اِ؟", farsi: "چه زمانی می‌توانم کارت فیزیکی TIE خود را تحویل بگیرم؟", context: "پیگیری نهایی" }
    ]
  }
];

const SURVIVAL_FLASHCARDS: Flashcard[] = [
  {
    id: "fc1",
    spanish: "Cita Previa",
    phonetic: "سیتا پرِویا",
    category: "امور اداری و مهاجرتی",
    farsiTranslation: "وقت قبلی رزرو شده",
    exampleSpanish: "Es obligatorio pedir cita previa para renovar el TIE.",
    exampleFarsi: "گرفتن وقت قبلی برای تمدید کارت اقامت فیزیکی اجباری است.",
    description: "سیستم نوبت‌دهی آنلاین دولت اسپانیا برای تمامی مراجع از قبیل شهرداری، پزشک خانواده و اداره پلیس."
  },
  {
    id: "fc2",
    spanish: "Empadronamiento",
    phonetic: "اِمپادرُنامی یِنتُ",
    category: "مسکن و شهروندی",
    farsiTranslation: "ثبت شهرداری (نفوس و مسکن)",
    exampleSpanish: "Necesito el volante de empadronamiento actualizado.",
    exampleFarsi: "من به برگه ثبت شهرداری بروزرسانی شده نیاز دارم.",
    description: "ثبت رسمی آدرس سکونت شما در شهرداری منطقه که مبنای بسیاری از کارهای اداری، پزشکی و تحصیلی قرار می‌گیرد."
  },
  {
    id: "fc3",
    spanish: "Autónomo",
    phonetic: "آئوتُ نُمُ",
    category: "کار و بیزینس",
    farsiTranslation: "خویش‌فرما / فریلنسر",
    exampleSpanish: "Trabajo como autónomo desde mi casa en Valencia.",
    exampleFarsi: "من به عنوان خویش‌فرما از خانه‌ام در والنسیا کار می‌کنم.",
    description: "شخصی که به صورت آزاد و به عنوان فریلنسر فعالیت اقتصادی رسمی دارد و مالیات‌های تامین اجتماعی را شخصاً پرداخت می‌کند."
  },
  {
    id: "fc4",
    spanish: "Fianza",
    phonetic: "فیان ثا",
    category: "مسکن و اجاره",
    farsiTranslation: "ودیعه مسکن (پول پیش)",
    exampleSpanish: "El propietario debe devolver la fianza al final del contrato.",
    exampleFarsi: "مالک باید در انتهای قرارداد اجاره، ودیعه را بازگرداند.",
    description: "مبلغی معادل یک الی دو ماه اجاره که جهت تضمین سلامت خانه در دست آژانس یا نهاد دولتی امانت می‌ماند."
  },
  {
    id: "fc5",
    spanish: "Homologación",
    phonetic: "اُمُلُقاسی اٌن",
    category: "آموزش و تخصص",
    farsiTranslation: "معادل‌سازی مدرک تحصیلی",
    exampleSpanish: "La homologación de mi título universitario tardó un año.",
    exampleFarsi: "همسانی و معادل‌سازی مدرک دانشگاهی من یک سال به طول انجامید.",
    description: "شبه‌انطباق مدارک تحصیلی خارج از اتحادیه اروپا با استانداردهای وزارت آموزش و پرورش اسپانیا."
  }
];

export default function SurvivalSpanish() {
  const [activePodcast, setActivePodcast] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playProgress, setPlayProgress] = useState<number>(0);
  const [progressInterval, setProgressInterval] = useState<any>(null);

  // Flashcards carousel
  const [currentCardIdx, setCurrentCardIdx] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  const handlePlayPodcast = (id: string) => {
    if (activePodcast === id) {
      if (isPlaying) {
        clearInterval(progressInterval);
        setIsPlaying(false);
      } else {
        setIsPlaying(true);
        startSimulation();
      }
    } else {
      clearInterval(progressInterval);
      setActivePodcast(id);
      setIsPlaying(true);
      setPlayProgress(0);
      startSimulation();
    }
  };

  const startSimulation = () => {
    const interval = setInterval(() => {
      setPlayProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsPlaying(false);
          return 0;
        }
        return prev + 2;
      });
    }, 1000);
    setProgressInterval(interval);
  };

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIdx((prev) => (prev + 1) % SURVIVAL_FLASHCARDS.length);
    }, 200);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIdx((prev) => (prev - 1 + SURVIVAL_FLASHCARDS.length) % SURVIVAL_FLASHCARDS.length);
    }, 200);
  };

  const currentCard = SURVIVAL_FLASHCARDS[currentCardIdx];

  return (
    <div id="survival-spanish-module" className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-600 via-yellow-400 to-red-600"></div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-right">
        {/* Left Side: Daily Admin Flashcards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] text-red-600 font-extrabold bg-red-50 px-2 py-0.5 rounded">یادگیری کلمات کلیدی</span>
            <h4 className="font-extrabold text-slate-800 text-sm">فلش‌کارت‌های روزانه؛ تعابیر اداری اسپانیا</h4>
            <p className="text-xs text-slate-400 font-semibold leading-relaxed">یادگیری ۵ واژه و اصطلاحی که روزانه در مواجهه با ادارات دولتی و کتب اداری با آن‌ها سروکار دارید.</p>
          </div>

          {/* Core Interactive Card element with flip animation */}
          <div className="perspective-1000 w-full aspect-[4/3] focus:outline-none">
            <motion.div
              onClick={() => setIsFlipped(!isFlipped)}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="relative w-full h-full transform-style-3d cursor-pointer"
            >
              {/* Card Front Side */}
              <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-slate-900 via-stone-900 to-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between text-white text-right shadow-md">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] bg-red-600 text-white font-extrabold px-2 py-0.5 rounded shadow-xs">{currentCard.category}</span>
                  <BookOpen className="w-5 h-5 text-red-400" />
                </div>

                <div className="space-y-2 text-center">
                  <h2 className="text-2xl font-black tracking-wide text-amber-300 font-mono">{currentCard.spanish}</h2>
                  <p className="text-xs text-slate-300 font-bold font-mono">تلفظ فارسی: {currentCard.phonetic}</p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold mt-3">
                  <span>کلیک برای برگرداندن کارت 🔄</span>
                  <span>کارت {currentCardIdx + 1} از {SURVIVAL_FLASHCARDS.length}</span>
                </div>
              </div>

              {/* Card Back Side */}
              <div className="absolute inset-0 backface-hidden bg-white border-2 border-slate-900 rounded-2xl p-6 flex flex-col justify-between text-slate-800 text-right shadow-md [transform:rotateY(180deg)]">
                <div>
                  <div className="flex justify-between items-center mb-2 border-b border-slate-100 pb-2">
                    <span className="text-[10px] bg-slate-100 text-slate-600 font-extrabold px-2 py-0.5 rounded">معنا و کاربرد معتبر</span>
                    <Volume2 className="w-4 h-4 text-slate-400" />
                  </div>
                  <h3 className="font-extrabold text-base text-red-600">{currentCard.farsiTranslation}</h3>
                  <p className="text-[11px] text-slate-500 mt-2 leading-relaxed font-semibold">{currentCard.description}</p>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 space-y-1">
                  <p className="text-[11px] font-black font-mono text-slate-700 text-left cursor-text select-text" dir="ltr"><strong>Ej:</strong> {currentCard.exampleSpanish}</p>
                  <p className="text-[10px] font-extrabold text-slate-500"><strong>ترجمه اصیل:</strong> {currentCard.exampleFarsi}</p>
                </div>

                <span className="text-[10px] text-slate-400 text-center font-bold">برای دیدن مجدد کلمه کلیک کنید 🔄</span>
              </div>
            </motion.div>
          </div>

          {/* Carousel controls */}
          <div className="flex justify-between items-center">
            <button
              type="button"
              onClick={prevCard}
              className="bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all text-xs font-bold text-slate-700 px-4 py-2 rounded-xl cursor-pointer"
            >
              کارت قبلی ←
            </button>
            <button
              type="button"
              onClick={nextCard}
              className="bg-slate-900 hover:bg-slate-800 active:scale-95 transition-all text-xs font-bold text-white px-4 py-2 rounded-xl cursor-pointer"
            >
              کارت بعدی →
            </button>
          </div>
        </div>

        {/* Right Side: 3-Minute survival podcasts */}
        <div className="lg:col-span-7 space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] text-red-600 font-extrabold bg-red-50 px-2 py-0.5 rounded">کلاس صوتی آنلاین</span>
            <h4 className="font-extrabold text-slate-800 text-lg">پادکست‌های ۳ دقیقه‌ای صوتی 🎧</h4>
            <p className="text-xs text-slate-500 font-medium">عبارات صوتی پرکاربرد برای سوپرمارکت، مطب پزشک، اجاره خانه و تمدید کارت اقامت فیزیکی.</p>
          </div>

          <div className="space-y-3.5">
            {PODCAST_TRACKS.map((track) => {
              const isSelected = activePodcast === track.id;
              const isCurrentPlaying = isSelected && isPlaying;
              return (
                <div
                  key={track.id}
                  className={`border rounded-2xl p-4 transition-all ${
                    isSelected ? "bg-red-50/50 border-red-350" : "bg-white border-slate-200 hover:border-slate-300 shadow-xs"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    {/* Play action */}
                    <button
                      onClick={() => handlePlayPodcast(track.id)}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                        isCurrentPlaying ? "bg-red-600 text-white animate-pulse" : "bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-600"
                      }`}
                    >
                      {isCurrentPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                    </button>

                    {/* Metadata */}
                    <div className="flex-1 text-right">
                      <div className="flex items-center gap-1.5 justify-end">
                        <span className="text-[10px] text-slate-400 font-semibold font-mono flex items-center gap-1">
                          {track.duration} دقیقه <Clock className="w-3.5 h-3.5" />
                        </span>
                        <h5 className="font-extrabold text-xs text-slate-800">{track.title}</h5>
                      </div>
                      <p className="text-[11px] text-slate-400 font-semibold mt-1">
                        {track.scenarioFarsi}
                      </p>
                    </div>
                  </div>

                  {/* Audio visualization bar when selected */}
                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      className="mt-4 pt-3 border-t border-slate-100 space-y-3"
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-red-650 h-full transition-all duration-300" style={{ width: `${playProgress}%` }}></div>
                        </div>
                        <span className="text-[9px] font-bold text-slate-400 font-mono mt-0.5">{playProgress ? `${Math.round(playProgress)}%` : "۰:۰۰"}</span>
                      </div>

                      {/* Display Key Phrases & Phonetic & Translated */}
                      <div className="space-y-3 pt-1">
                        <h6 className="text-[10px] font-extrabold text-red-700 bg-red-100/60 p-1.5 rounded inline-block">مهم‌ترین عبارات صوتی این پادکست:</h6>
                        <div className="grid grid-cols-1 gap-2">
                          {track.phrases.map((ph, idx) => (
                            <div key={idx} className="bg-white border border-slate-150 p-2.5 rounded-xl space-y-1 text-right">
                              <span className="text-[9px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.5 rounded-md inline-block">{ph.context}</span>
                              <p className="text-xs font-black font-mono text-slate-800 text-left select-all" dir="ltr">{ph.spanish}</p>
                              <p className="text-[10px] font-bold text-red-500">تلفظ فارسی: {ph.phonetic}</p>
                              <p className="text-[10px] font-extrabold text-slate-500">ترجمه به فاسی: {ph.farsi}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
