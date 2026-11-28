import React from "react";
import {
  ShieldCheck,
  Scale,
  BookOpen,
  Users,
  CheckCircle2,
  ArrowRight,
  Globe,
  FileCheck,
  Landmark,
} from "lucide-react";
import { SECTION_TO_PERSIAN_PATH } from "../data/persianRoutes";

interface AboutPageProps {
  onNavigate: (sectionId: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <div className="space-y-8 animate-fade-in text-right">
      {/* Main Mission Card */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-red-700 bg-red-50 border border-red-200 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>پورتال مستقل و مستند به قوانین رسمی اسپانیا</span>
            </span>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">
              رسالت، ساختار تحریریه و استانداردهای اسپانیا‌نشین (Spain-Neshin)
            </h2>
          </div>
          <span className="text-xs font-mono font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 self-start md:self-auto">
            Spain-iran.ir · E-E-A-T
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-slate-600 font-semibold leading-loose">
            <p>
              <strong>اسپانیا‌نشین</strong> با هدف رفع سردرگمی فارسی‌زبانان در
              فرایندهای پیچیده اداری، اقامتی، مالیاتی و استقرار شهری در اسپانیا
              راه‌اندازی شده است. برخلاف منابع پراکنده یا ترجمه‌های غیررسمی،
              تمامی راهنماها، چک‌لیست‌ها و ماشین‌حساب‌های این پرتال با تطبیق
              مستقیم بر متون حقوقی منتشرشده در روزنامه رسمی دولت اسپانیا (BOE)،
              آیین‌نامه جدید مهاجرت (Real Decreto 1155/2024)، قانون استارتاپ‌ها
              (Ley 14/2013) و دستورالعمل‌های Agencia Tributaria تدوین می‌شوند.
            </p>
            <p>
              ساختار ماژولار این وب‌سایت به‌گونه‌ای طراحی شده که از پیش از
              درخواست ویزا و آماده‌سازی مدارک ترجمه قسم‌خورده (Traductor
              Jurado)، تا دریافت شماره شناسایی NIE، ثبت پادرون شهرداری
              (Empadronamiento)، انگشت‌نگاری کارت TIE و تنظیم اظهارنامه‌های
              مالیاتی سال اول، مسیر شفافی پیش روی شما قرار دهد.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {[
              {
                icon: Landmark,
                title: "استناد مستقیم به مراجع دولتی",
                desc: "ارجاع شفاف به Policía Nacional، UGE-CE، Sede Electrónica و Agencia Tributaria.",
                color: "text-indigo-600 bg-indigo-50 border-indigo-200",
              },
              {
                icon: Scale,
                title: "شفافیت حقوقی و عدم جایگزینی وکیل",
                desc: "محتوای پرتال صرفاً جنبه اطلاع‌رسانی و راهنمایی دارد و جایگزین مشاوره حقوقی موردی نیست.",
                color: "text-amber-700 bg-amber-50 border-amber-200",
              },
              {
                icon: Users,
                title: "تجربه زیسته جامعه فارسی‌زبان",
                desc: "به‌روزرسانی مستمر بر اساس تجربه واقعی متقاضیان در مادرید، بارسلونا، والنسیا و مالاگا.",
                color: "text-emerald-700 bg-emerald-50 border-emerald-200",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-start gap-3"
                >
                  <div className={`p-2 rounded-xl border shrink-0 ${pillar.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-black text-slate-900">
                      {pillar.title}
                    </h3>
                    <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial Verification Standards */}
      <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-5">
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-red-600" />
            <span>چرخه ۴ مرحله‌ای راستی‌آزمایی محتوای حقوقی و مالی (۲۰۲۶)</span>
          </h2>
          <p className="text-xs text-slate-500 font-semibold">
            هر راهنما پیش از انتشار یا بازنگری سالانه از فیلترهای زیر عبور می‌کند:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: "۰۱",
              title: "تطبیق با بخشنامه BOE",
              text: "بررسی شاخص‌های سالانه مانند IPREM و SMI و تغییرات آیین‌نامه اقامت ۲۰۲۶.",
            },
            {
              step: "۰۲",
              title: "تفکیک استانی و شهری",
              text: "لحاظ کردن تفاوت نرخ IRPF یا قوانین اجاره و پادرون بین مادرید، کاتالونیا و والنسیا.",
            },
            {
              step: "۰۳",
              title: "راستی‌آزمایی فرم و هزینه",
              text: "کنترل شماره فرم‌های رسمی (EX-15، EX-17، Modelo 790) و تعرفه به‌روز Tasa.",
            },
            {
              step: "۰۴",
              title: "بازخورد پرونده‌های واقعی",
              text: "اصلاح گام‌های اجرایی بر اساس رویه‌های جاری دفاتر Extranjería و کنسولگری‌ها.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2"
            >
              <span className="inline-block font-mono text-xs font-black text-red-600 bg-red-50 px-2.5 py-0.5 rounded-lg border border-red-100">
                مرحله {item.step}
              </span>
              <h3 className="text-xs sm:text-sm font-black text-slate-900">
                {item.title}
              </h3>
              <p className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Next Actions */}
      <section className="bg-slate-950 text-white rounded-3xl p-6 md:p-8 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-black text-amber-400">
            <Globe className="w-4 h-4" />
            <span>آماده بررسی مسیر اقامت یا طرح پرسش تخصصی هستید؟</span>
          </div>
          <h2 className="text-base sm:text-lg font-black text-white">
            مسیر مهاجرتی خود را انتخاب کنید یا مستقیماً با پشتیبانی رسمی در ارتباط باشید
          </h2>
          <p className="text-xs text-slate-300 font-medium leading-relaxed">
            صفحات تخصصی خدمات مهاجرتی، امور اداری و تماس با ما همگی با اطلاعات
            به‌روز در دسترس شما هستند.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={SECTION_TO_PERSIAN_PATH.immigration}
            onClick={(e) => handleLinkClick(e, "immigration")}
            className="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-colors flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>مشاهده خدمات مهاجرتی</span>
          </a>
          <a
            href={SECTION_TO_PERSIAN_PATH.admin_cita}
            onClick={(e) => handleLinkClick(e, "admin_cita")}
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-bold transition-colors flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>خدمات اداری و نوبت‌دهی</span>
          </a>
          <a
            href={SECTION_TO_PERSIAN_PATH.contact}
            onClick={(e) => handleLinkClick(e, "contact")}
            className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black transition-colors flex items-center gap-2"
          >
            <span>تماس با ما</span>
            <ArrowRight className="w-4 h-4 -scale-x-100" />
          </a>
        </div>
      </section>
    </div>
  );
}
