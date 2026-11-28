import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  FileCheck2,
  Fingerprint,
  CreditCard,
  CheckCircle2,
  Clock,
  Calendar,
  Sparkles,
  Edit3,
  Save,
  ArrowLeft,
  ShieldCheck,
  Printer,
} from "lucide-react";

interface ResidenceProgressTrackProps {
  onNavigate?: (sectionId: string) => void;
  onPointsAdded?: (points: number, reason: string) => void;
}

interface ResidenceMilestone {
  id: number;
  key: string;
  title: string;
  shortTitle: string;
  spanishLabel: string;
  percent: number;
  estimatedDays: string;
  nextAction: string;
  checklistTip: string;
  icon: React.ElementType;
}

const MILESTONES: ResidenceMilestone[] = [
  {
    id: 0,
    key: "submitted",
    title: "ثبت پرونده و دریافت کد رهگیری",
    shortTitle: "ثبت درخواست",
    spanishLabel: "Presentación",
    percent: 18,
    estimatedDays: "۱۵ تا ۳۰ روز بررسی",
    nextAction: "پیگیری آنلاین وضعیت پرونده در سامانه Mercurio یا Carpeta Ciudadana",
    checklistTip: "رسید ثبت پرونده (Justificante de Registro) و کد EX پرونده را نزد خود نگه دارید.",
    icon: FileCheck2,
  },
  {
    id: 1,
    key: "favorable",
    title: "موافقت اقامت (Resolución Favorable)",
    shortTitle: "تایید اقامت",
    spanishLabel: "Resolución",
    percent: 38,
    estimatedDays: "آماده اخذ نوبت پلیس",
    nextAction: "رزرو نوبت Cita Previa برای Toma de Huellas و پرداخت فیش Tasa 790-012",
    checklistTip: "حتماً پادرون (Empadronamiento) زیر ۹۰ روز و فرم EX-17 را آماده کنید.",
    icon: ShieldCheck,
  },
  {
    id: 2,
    key: "fingerprint",
    title: "انجام انگشت‌نگاری در پلیس ملی",
    shortTitle: "انگشت‌نگاری",
    spanishLabel: "Toma de Huellas",
    percent: 62,
    estimatedDays: "۱ روز مراجعه حضوری",
    nextAction: "حضور در اداره پلیس با پاسپورت، ۲ نسخه EX-17، عکس بیومتریک و رسید ۷۹۰",
    checklistTip: "در پایان جلسه حتماً برگه سفید Resguardo را با شماره Lote دریافت و نگهداری کنید.",
    icon: Fingerprint,
  },
  {
    id: 3,
    key: "printing",
    title: "صدور و چاپ کارت فیزیکی TIE",
    shortTitle: "صدور TIE",
    spanishLabel: "Fabricación FNMT",
    percent: 82,
    estimatedDays: "۳۰ تا ۴۵ روز کاری",
    nextAction: "بررسی رسیدن شماره Lote خود در سامانه پلیس و آماده شدن کارت در ضرابخانه",
    checklistTip: "تا پیش از دریافت کارت، در صورت سفر ضروری به خارج باید مجوز Regreso بگیرید.",
    icon: Printer,
  },
  {
    id: 4,
    key: "collected",
    title: "دریافت کارت فیزیکی اقامت (TIE)",
    shortTitle: "دریافت کارت",
    spanishLabel: "Recogida TIE",
    percent: 100,
    estimatedDays: "تکمیل‌شده ✅",
    nextAction: "مراجعه با پاسپورت و برگه Resguardo برای تحویل کارت پلاستیکی اقامت",
    checklistTip: "پس از دریافت کارت، تاریخ انقضا را در تقویم ثبت کنید و شماره NIE را برای حساب بانکی استفاده نمایید.",
    icon: CreditCard,
  },
];

const VISA_TYPES = [
  "دیجیتال نومد (Nómada Digital)",
  "تمکن مالی (No Lucrativa)",
  "تحصیلی و دانشگاهی (Estudios)",
  "اقامت کاری / بلوکارت (Cuenta Ajena)",
  "الحاق به خانواده (Reagrupación)",
];

const STORAGE_KEY = "espanya_residence_progress_v1";

export default function ResidenceProgressTrack({
  onNavigate,
  onPointsAdded,
}: ResidenceProgressTrackProps) {
  const [currentStage, setCurrentStage] = useState<number>(2); // Default: Toma de Huellas (انگشت‌نگاری)
  const [visaType, setVisaType] = useState<string>(VISA_TYPES[0]);
  const [nieNumber, setNieNumber] = useState<string>("Y-8492014-K");
  const [loteNumber, setLoteNumber] = useState<string>("Lote #2026/418");
  const [isEditing, setIsEditing] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.currentStage === "number") {
          setCurrentStage(
            Math.max(0, Math.min(MILESTONES.length - 1, parsed.currentStage))
          );
        }
        if (parsed.visaType) setVisaType(parsed.visaType);
        if (parsed.nieNumber) setNieNumber(parsed.nieNumber);
        if (parsed.loteNumber) setLoteNumber(parsed.loteNumber);
      }
    } catch {
      // Ignore invalid localStorage payload
    }
  }, []);

  const persistState = (
    stage: number,
    visa: string,
    nie: string,
    lote: string
  ) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentStage: stage,
          visaType: visa,
          nieNumber: nie,
          loteNumber: lote,
        })
      );
    } catch {
      // Ignore quota errors
    }
  };

  const handleSelectStage = (stageId: number) => {
    setCurrentStage(stageId);
    persistState(stageId, visaType, nieNumber, loteNumber);
    onPointsAdded?.(
      5,
      `به‌روزرسانی وضعیت پرونده اقامت به مرحله «${MILESTONES[stageId].shortTitle}»`
    );
  };

  const handleSaveMeta = () => {
    setIsEditing(false);
    persistState(currentStage, visaType, nieNumber, loteNumber);
    onPointsAdded?.(5, "ذخیره اطلاعات اختصاصی پرونده اقامت در داشبورد");
  };

  const activeMilestone = MILESTONES[currentStage] || MILESTONES[0];
  const ActiveIcon = activeMilestone.icon;

  return (
    <section
      className="relative bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm overflow-hidden text-right"
      dir="rtl"
      aria-label="پیگیری وضعیت فعلی پرونده اقامت اسپانیا"
    >
      {/* نوار تزئینی پرچم اسپانیا */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-l from-red-600 via-amber-400 to-emerald-500" />

      {/* هدر کامپوننت */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-5 pt-1">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-slate-900 text-white flex items-center justify-center shadow-md shrink-0">
            <ActiveIcon className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base sm:text-lg font-black text-slate-900">
                وضعیت فعلی پرونده اقامت شما (TIE / NIE)
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-black">
                <Sparkles className="w-3 h-3" />
                <span>{activeMilestone.percent}٪ تکمیل شده</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 font-semibold mt-1">
              مسیر انتخابی: <strong className="text-slate-800">{visaType}</strong>{" "}
              | برای تغییر مرحله روی هر گام کلیک کنید.
            </p>
          </div>
        </div>

        {/* مشخصات پرونده (NIE و Lote) + دکمه ویرایش */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center gap-2">
            <span className="text-slate-500 font-bold">NIE:</span>
            <span className="font-mono font-black text-slate-900" dir="ltr">
              {nieNumber || "---"}
            </span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs flex items-center gap-2">
            <span className="text-indigo-700 font-bold">شماره Lote:</span>
            <span className="font-mono font-black text-indigo-950" dir="ltr">
              {loteNumber || "---"}
            </span>
          </div>
          <button
            type="button"
            onClick={() => (isEditing ? handleSaveMeta() : setIsEditing(true))}
            className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
              isEditing
                ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
          >
            {isEditing ? (
              <>
                <Save className="w-3.5 h-3.5" />
                <span>ذخیره</span>
              </>
            ) : (
              <>
                <Edit3 className="w-3.5 h-3.5" />
                <span>ویرایش پرونده</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* فرم ویرایش سریع مشخصات پرونده */}
      {isEditing && (
        <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-[11px] font-black text-slate-700 block mb-1">
              نوع اقامت / ویزا:
            </label>
            <select
              value={visaType}
              onChange={(e) => setVisaType(e.target.value)}
              className="w-full bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800"
            >
              {VISA_TYPES.map((vt) => (
                <option key={vt} value={vt}>
                  {vt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[11px] font-black text-slate-700 block mb-1">
              شماره NIE (اختیاری):
            </label>
            <input
              type="text"
              value={nieNumber}
              onChange={(e) => setNieNumber(e.target.value)}
              dir="ltr"
              placeholder="Y-8492014-K"
              className="w-full bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono font-bold text-slate-800"
            />
          </div>
          <div>
            <label className="text-[11px] font-black text-slate-700 block mb-1">
              شماره Lote کارت TIE:
            </label>
            <input
              type="text"
              value={loteNumber}
              onChange={(e) => setLoteNumber(e.target.value)}
              dir="ltr"
              placeholder="Lote #2026/418"
              className="w-full bg-white px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono font-bold text-slate-800"
            />
          </div>
        </div>
      )}

      {/* نوار پیشرفت بصری + گره‌های مراحل */}
      <div className="mt-6 space-y-5">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-slate-600">
              مرحله {currentStage + 1} از {MILESTONES.length}:{" "}
              <strong className="text-indigo-700">{activeMilestone.title}</strong>
            </span>
            <span className="font-mono font-black text-emerald-600">
              {activeMilestone.percent}%
            </span>
          </div>

          <div className="relative h-3.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/80 p-0.5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-l from-emerald-500 via-amber-400 to-red-500 shadow-xs"
              initial={{ width: 0 }}
              animate={{ width: `${activeMilestone.percent}%` }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* ۵ ایستگاه کلیدی پرونده */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {MILESTONES.map((step) => {
            const StepIcon = step.icon;
            const isCompleted = step.id < currentStage;
            const isActive = step.id === currentStage;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStage(step.id)}
                className={`group relative p-3.5 rounded-2xl border text-right transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                  isActive
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-600/20 scale-[1.02]"
                    : isCompleted
                    ? "bg-emerald-50/70 text-emerald-950 border-emerald-200 hover:border-emerald-300"
                    : "bg-slate-50/80 text-slate-600 border-slate-200 hover:bg-white hover:border-indigo-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      isActive
                        ? "bg-white/20 text-amber-300"
                        : isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-white text-slate-500 border border-slate-200"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <StepIcon className="w-4 h-4" />
                    )}
                  </div>
                  <span
                    className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-md ${
                      isActive
                        ? "bg-white/15 text-white"
                        : isCompleted
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200/70 text-slate-600"
                    }`}
                  >
                    {step.percent}٪
                  </span>
                </div>

                <div>
                  <div
                    className={`text-xs font-black leading-snug ${
                      isActive
                        ? "text-white"
                        : isCompleted
                        ? "text-emerald-950"
                        : "text-slate-800"
                    }`}
                  >
                    {step.shortTitle}
                  </div>
                  <div
                    className={`text-[10px] font-mono mt-0.5 ${
                      isActive
                        ? "text-indigo-100"
                        : isCompleted
                        ? "text-emerald-700"
                        : "text-slate-400"
                    }`}
                    dir="ltr"
                  >
                    {step.spanishLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* کارت اقدام بعدی برای مرحله فعال */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-l from-slate-900 via-slate-950 to-indigo-950 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4 border border-slate-800">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300">
                <Clock className="w-3 h-3" />
                <span>زمان تقریبی: {activeMilestone.estimatedDays}</span>
              </span>
              <span className="text-xs font-black text-emerald-400">
                گام فعلی: {activeMilestone.title}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-white leading-relaxed">
              اقدام پیشنهادی: {activeMilestone.nextAction}
            </p>
            <p className="text-[11px] text-slate-300 font-semibold">
              💡 {activeMilestone.checklistTip}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate?.("admin_cita")}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>فرم‌ها و Cita Previa</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.("services")}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/15 font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              چک‌لیست ۱۰۰ روز اول
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
