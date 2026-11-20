import React, { useState } from "react";
import {
  Users,
  Baby,
  Heart,
  School,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Sparkles,
  BookOpen,
  Scale,
  Award
} from "lucide-react";

interface FamilySeniorsHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

export default function FamilySeniorsHub({ onPointsAdded }: FamilySeniorsHubProps) {
  const [activeTab, setActiveTab] = useState<"schools" | "benefits" | "parenting" | "retirement" | "inheritance">("schools");

  return (
    <div className="space-y-8 text-right" dir="rtl">
      {/* Module Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-pink-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-pink-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-400/15 border border-pink-400/30 text-pink-300 text-xs font-black">
              <Baby className="w-4 h-4 text-pink-400" />
              <span>ماژول‌های ششم و هشتم: خانواده، کودکان، سالمندان و امور حقوقی</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              مدارس و مهدکودک‌ها، فرزندپروری دوگانه، بازنشستگی و وصیت‌نامه در اسپانیا
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              پوشش کامل نیازهای اعضای خانواده در تمام دوره‌های زندگی؛ از فرایند ثبت‌نام در مدارس دولتی و کنستارتادو، کمک‌هزینه‌های مهدکودک، تا ضوابط بازنشستگی تامین اجتماعی و حقوق ارث و وصیت‌نامه طبق قانون مدنی اسپانیا.
            </p>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[170px]">
            <span className="text-[10px] text-pink-300 block font-black">سن آموزش اجباری در اسپانیا</span>
            <span className="text-lg font-black font-mono text-white mt-1 block">۶ تا ۱۶ سال</span>
            <span className="text-[9.5px] text-slate-300 block mt-1">آموزش دولتی کاملاً رایگان (Gratuito)</span>
          </div>
        </div>

        {/* Sub-Tabs Nav */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10">
          {[
            { id: "schools", label: "سیستم مدارس و ثبت‌نام (Colegios)", icon: School },
            { id: "benefits", label: "کمک‌هزینه‌ها و خدمات اجتماعی (Servicios Sociales)", icon: ShieldCheck },
            { id: "parenting", label: "فرزندپروری در فرهنگ دوگانه", icon: Users },
            { id: "retirement", label: "حقوق بازنشستگی و سنوات کار (Jubilación)", icon: Award },
            { id: "inheritance", label: "ارث، وصیت‌نامه و امور حقوقی (Testamento)", icon: Scale },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-pink-400 text-slate-950 shadow-md scale-102"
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

      {/* TAB 1: SCHOOLS */}
      {activeTab === "schools" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <School className="w-5 h-5 text-pink-600" />
              <span>انواع مدارس در اسپانیا و سیستم امتیازبندی پذیرش (Baremo de Puntos)</span>
            </h3>
            <p className="text-xs text-slate-600 font-semibold">
              زمان ثبت‌نام مدارس معمولاً در ماه‌های فروردین و اردیبهشت (Marzo-Abril) برای سال تحصیلی جدید است.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
              <span className="text-xs font-black px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                مدارس دولتی (Colegio Público)
              </span>
              <h4 className="font-black text-sm text-slate-900">رایگان با بودجه کامل دولت</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                شهریه رایگان، تمرکز بر اختلاط فرهنگی و همبستگی محلی، دارای امکانات تغذیه نیمه‌رایگان (Comedor Escolar) و فعالیت‌های فوق‌برنامه.
              </p>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
              <span className="text-xs font-black px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                مدارس نیمه‌دولتی (Colegio Concertado)
              </span>
              <h4 className="font-black text-sm text-slate-900">یارانه‌ای با مشارکت دولت</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                مدارسی با مدیریت خصوصی اما با برنامه درسی و یارانه دولتی. شهریه ماهیانه داوطلبانه بین ۳۰ تا ۱۵۰ یورو با آموزش‌های زبان انگلیسی و هنر قوی.
              </p>
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2.5">
              <span className="text-xs font-black px-2 py-0.5 rounded bg-purple-100 text-purple-800">
                مدارس بین‌المللی و خصوصی (Colegio Privado)
              </span>
              <h4 className="font-black text-sm text-slate-900">آموزش دوزبانه بریتانیایی یا آمریکایی</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                سیستم آموزشی International Baccalaureate (IB) به زبان انگلیسی، شهریه ماهانه بین ۵۰۰ تا ۱,۴۰۰ یورو، ایده‌آل برای دیپلمات‌ها و خانواده‌های مهاجر.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BENEFITS & SOCIAL SERVICES */}
      {activeTab === "benefits" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-pink-600" />
            <span>کمک‌هزینه‌های دولتی خانواده، مادران شاغل و مهدکودک (Ayudas Familiares)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-pink-700">کمک‌هزینه مادران شاغل (Deducción por Maternidad)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                مبلغ <strong>۱۰۰ یورو در ماه</strong> (یا ۱,۲۰۰ یورو در سال) برای مادران دارای فرزند زیر ۳ سال که شاغل یا خوداشتغال (Autónoma) هستند.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-pink-700">کوپن کمک‌هزینه مهدکودک (Cheque Guardería)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                تا سقف ۱,۰۰۰ یورو در سال کسر مالیاتی برای پرداخت شهریه مهدکودک‌های تاییدشده جهت تسهیل بازگشت والدین به بازار کار.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DUAL CULTURE PARENTING */}
      {activeTab === "parenting" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-pink-600" />
            <span>راهنمای فرزندپروری در تعامل فرهنگی ایران و اسپانیا</span>
          </h3>
          <p className="text-xs text-slate-600 font-semibold leading-relaxed">
            روش‌های حفظ زبان مادری، تعادل میان آزادی‌های اجتماعی نوجوانان در جامعه اسپانیا و اصول خانوادگی ایرانی، پیشگیری از انزوای اجتماعی و بحران هویت فرزندان مهاجر با جلسات هفتگی گروه مادران.
          </p>
        </div>
      )}

      {/* TAB 4: RETIREMENT & PENSION */}
      {activeTab === "retirement" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-pink-600" />
            <span>قوانین بازنشستگی و سنوات خدمت در اسپانیا (Pensión de Jubilación)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-pink-700">سن بازنشستگی در سال ۲۰۲۶</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                سن بازنشستگی قانونی در اسپانیا <strong>۶۶ سال و ۸ ماه</strong> است (یا ۶۵ سال در صورت داشتن حداقل ۳۸ سال و ۳ ماه سابقه پرداخت بیمه).
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-pink-700">حداقل سابقه بیمه (Periodo de Carencia)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                حداقل <strong>۱۵ سال سابقه پرداخت حق بیمه</strong> الزامی است که حداقل ۲ سال از آن باید در فاصله ۱۵ سال قبل از زمان بازنشستگی باشد.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: INHERITANCE & TESTAMENTO */}
      {activeTab === "inheritance" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-pink-600" />
            <span>حقوق ارث، مالیات بر ماترک و تنظیم وصیت‌نامه در اسپانیا (Testamento y Sucesiones)</span>
          </h3>

          <p className="text-xs text-slate-600 font-semibold leading-relaxed">
            تنظیم وصیت‌نامه رسمی نزد نوتر (Testamento Notarial) با هزینه اندک (حدود ۵۰ الی ۸۰ یورو) از پیچیدگی‌های آینده برای ورثه جلوگیری می‌کند. طبق قانون مدنی اسپانیا، یک‌سوم ارث سهم مشروع اجباری فرزندان (La Legítima) است.
          </p>
        </div>
      )}
    </div>
  );
}
