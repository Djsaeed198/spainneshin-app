import React, { useState } from "react";
import {
  HeartPulse,
  Stethoscope,
  Brain,
  ShieldCheck,
  Phone,
  Calendar,
  MapPin,
  CheckCircle2,
  FileText,
  UserCheck,
  Languages,
  Activity,
  AlertCircle
} from "lucide-react";

interface HealthcareHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

export default function HealthcareHub({ onPointsAdded }: HealthcareHubProps) {
  const [activeTab, setActiveTab] = useState<"doctors" | "psychology" | "medical_translator" | "tsi_card">("doctors");

  const doctorsList = [
    {
      id: 1,
      name: "دکتر ساسان فقیهی (Dr. Sasan Faghihi)",
      specialty: "پزشک عمومی و متخصص داخلی (Medicina Interna)",
      city: "مادرید (Madrid Centro - بیمارستان Sanitas La Moraleja)",
      phone: "+34 91 752 28 50",
      languages: "فارسی، اسپانیایی، انگلیسی",
      telemedicine: true,
      insuranceAccepted: ["Sanitas", "Asisa", "DKV", "Adeslas", "ویزیت آزاد"],
      notes: "ارائه گواهی‌های سلامت پزشکی رسمی برای اداره مهاجرت و تمدید گواهینامه رانندگی."
    },
    {
      id: 2,
      name: "دکتر مریم امینی‌فر (Dra. Maryam Aminifar)",
      specialty: "دندانپزشک جراح و ارتودنسی (Odontología y Cirugía Oral)",
      city: "بارسلونا (Barcelona - کلینیک Eixample Dental)",
      phone: "+34 93 458 19 20",
      languages: "فارسی، اسپانیایی، کاتالان",
      telemedicine: false,
      insuranceAccepted: ["Sanitas Dental", "Adeslas Dental", "آزاد"],
      notes: "ایمپلنت، بلیچینگ و درمان ریشه با پیشرفته‌ترین تجهیزات سه‌بعدی و تخفیف ویژه ایرانیان."
    },
    {
      id: 3,
      name: "دکتر آرش نوبهار (Dr. Arash Nobahar)",
      specialty: "متخصص اطفال و نوزادان (Pediatría)",
      city: "والنسیا (Valencia - کلینیک Quirónsalud)",
      phone: "+34 96 369 06 00",
      languages: "فارسی، اسپانیایی",
      telemedicine: true,
      insuranceAccepted: ["کلیه بیمه‌های معتبر اسپانیایی"],
      notes: "چکاپ رشد کودکان، واکسیناسیون طبق تقویم رسمی وزارت بهداشت اسپانیا."
    }
  ];

  const psychologistsList = [
    {
      id: 1,
      name: "دکتر فرناز رادمهر (دکترای روانشناسی بالینی)",
      focus: "اضطراب مهاجرت، غربت، افسردگی و سازگاری فرهنگی در اسپانیا",
      method: "روان‌درمانی فردی آنلاین و حضوری مادرید",
      phone: "+34 655 443 210",
      sessionPrice: "۵۵ یورو / جلسه ۵۰ دقیقه‌ای",
      license: "عضو رسمی کانون روانشناسان اسپانیا (Colegio Oficial de Psicólogos nº M-31849)"
    },
    {
      id: 2,
      name: "کامران دادخواه (کارشناس ارشد روان‌شناسی خانواده و ازدواج)",
      focus: "مشاوره روابط بین‌فرهنگی، چالش‌های زناشویی مهاجران و تربیت فرزندان",
      method: "جلسات آنلاین سراسر اسپانیا و اروپا",
      phone: "+34 688 912 345",
      sessionPrice: "۵۰ یورو / جلسه",
      license: "عضو کانون روانشناسان کاتالونیا (COPC nº 28914)"
    }
  ];

  return (
    <div className="space-y-8 text-right" dir="rtl">
      {/* Module Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-rose-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-400/15 border border-rose-400/30 text-rose-300 text-xs font-black">
              <HeartPulse className="w-4 h-4 text-rose-400" />
              <span>ماژول هفتم: بهداشت، درمان و سلامت روان در اسپانیا</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              دایرکتوری پزشکان و روانشناسان فارسی‌زبان، مترجم بیمارستان و کارت TSI
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              دسترسی آسان و بدون دغدغه زبانی به شبکه درمان کشور اسپانیا؛ از معرفی پزشکان و متخصصان ایرانی در شهرهای اصلی، رزرو مترجم همراه در بیمارستان‌های دولتی، تا دریافت کارت سلامت همگانی (Tarjeta Sanitaria Individual).
            </p>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[170px]">
            <span className="text-[10px] text-rose-300 block font-black">اورژانس پزشکی سراسر اسپانیا</span>
            <span className="text-2xl font-black font-mono text-white mt-1 block">112</span>
            <span className="text-[9.5px] text-slate-300 block mt-1">پاسخگویی رایگان چندزبانه</span>
          </div>
        </div>

        {/* Sub-Tabs Nav */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10">
          {[
            { id: "doctors", label: "پزشکان و دندانپزشکان فارسی‌زبان", icon: Stethoscope },
            { id: "psychology", label: "روانشناسان و سلامت روان", icon: Brain },
            { id: "medical_translator", label: "درخواست مترجم پزشکی بیمارستان", icon: Languages },
            { id: "tsi_card", label: "راهنمای کارت سلامت دولتی (TSI)", icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-rose-400 text-slate-950 shadow-md scale-102"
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

      {/* TAB 1: DOCTORS DIRECTORY */}
      {activeTab === "doctors" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-rose-600" />
              <span>پزشکان، دندانپزشکان و جراحان فارسی‌زبان در بیمارستان‌ها و کلینیک‌های معتبر اسپانیا</span>
            </h3>

            <div className="space-y-4">
              {doctorsList.map((doc) => (
                <div
                  key={doc.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-rose-300 hover:shadow-xs transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="font-black text-sm text-slate-900">{doc.name}</h4>
                      <div className="text-xs font-bold text-rose-700 mt-0.5">{doc.specialty}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {doc.telemedicine && (
                        <span className="text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-xl font-bold">
                          ویزیت آنلاین تصویری ✓
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 font-semibold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>مطب / بیمارستان: {doc.city}</span>
                  </div>

                  <p className="text-xs text-slate-600 font-semibold leading-relaxed">{doc.notes}</p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
                    <div className="text-slate-500 font-bold">
                      بیمه‌های پذیرفته‌شده: {doc.insuranceAccepted.join("، ")}
                    </div>
                    <a
                      href={`tel:${doc.phone}`}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-black px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>هماهنگی نوبت و مشاوره</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PSYCHOLOGY & MENTAL HEALTH */}
      {activeTab === "psychology" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Brain className="w-5 h-5 text-rose-600" />
              <span>روانشناسان و مشاوران سلامت روان فارسی‌زبان مورد تایید نظام روانشناسی اسپانیا</span>
            </h3>

            <div className="space-y-4">
              {psychologistsList.map((psy) => (
                <div key={psy.id} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="font-black text-sm text-slate-900">{psy.name}</h4>
                      <div className="text-xs text-slate-500 font-mono font-bold">{psy.license}</div>
                    </div>
                    <span className="text-xs font-mono font-black text-rose-700 bg-rose-50 px-3 py-1 rounded-xl">
                      {psy.sessionPrice}
                    </span>
                  </div>

                  <div className="text-xs text-slate-700 font-bold">
                    حوزه‌های تخصصی: {psy.focus}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-500 font-semibold">{psy.method}</span>
                    <a
                      href={`tel:${psy.phone}`}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-black px-4 py-2 rounded-xl transition-all"
                    >
                      رزرو جلسه مشاوره
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MEDICAL TRANSLATOR */}
      {activeTab === "medical_translator" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Languages className="w-5 h-5 text-rose-600" />
            <span>رزرو همراه و مترجم پزشکی در بیمارستان‌های دولتی و مراکز بهداشت (Centros de Salud)</span>
          </h3>

          <p className="text-xs text-slate-600 font-semibold leading-relaxed">
            در صورت عدم تسلط بر زبان اسپانیایی در هنگام ویزیت پزشک، جراحی، اورژانس یا سونوگرافی و زایمان، می‌توانید مترجم همراه پزشکی فارسی-اسپانیایی رزرو نمایید تا شرح‌حال بالینی و دستورات دارویی بدون کوچک‌ترین خطایی منتقل شوند.
          </p>

          <button
            onClick={() => alert("درخواست هماهنگی مترجم پزشکی ثبت شد. کارشناس مربوطه ظرف ۲ ساعت با شما تماس می‌گیرد.")}
            className="bg-rose-600 hover:bg-rose-700 text-white font-black text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
          >
            ثبت درخواست فوری مترجم پزشکی بیمارستان
          </button>
        </div>
      )}

      {/* TAB 4: TSI HEALTH CARD */}
      {activeTab === "tsi_card" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-rose-600" />
            <span>راهنمای دریافت کارت بهداشت همگانی اسپانیا (Tarjeta Sanitaria Individual - TSI)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-rose-700">شرایط دریافت رایگان</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                افرادی که شاغل هستند، حق بیمه تامین اجتماعی (Seguridad Social) پرداخت می‌کنند، یا فرزندان زیر ۱۸ سال و همسر تحت تکفل دارند، مستحق دریافت کارت TSI رایگان هستند.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-rose-700">مدارک برای مرکز بهداشت محله (Centro de Salud)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                ۱) برگه پادرون جدید کمتر از ۹۰ روز، ۲) شماره تامین اجتماعی (NAF)، ۳) اصل کارت اقامت TIE یا پاسپورت، ۴) نامه شمولیت درمانی از اداره INSS.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
