import React, { useState } from "react";
import {
  Compass,
  UtensilsCrossed,
  ShoppingBag,
  Users2,
  HeartHandshake,
  MapPin,
  Phone,
  Calendar,
  Sparkles,
  Award,
  ExternalLink,
  Flame,
  CheckCircle2
} from "lucide-react";

interface TourismLifestyleHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

export default function TourismLifestyleHub({ onPointsAdded }: TourismLifestyleHubProps) {
  const [activeTab, setActiveTab] = useState<"restaurants_bazaar" | "tours_transit" | "mentorship_charity" | "pareja_sports">("restaurants_bazaar");

  const persianRestaurants = [
    {
      name: "رستوران پرسپولیس مادرید (Restaurante Persépolis)",
      address: "Calle de las Huertas, 56, Madrid Centro",
      phone: "+34 91 429 88 65",
      specialties: "کوبیده، شیشلیک، قرمه‌سبزی، زرشک‌پلو با مرغ، باقلوا و چای هل",
      priceRange: "€€ (متوسط)",
      city: "مادرید"
    },
    {
      name: "رستوران اصفهان بارسلونا (Restaurante Isfahan)",
      address: "Carrer de Muntaner, 189, Barcelona Eixample",
      phone: "+34 93 209 11 20",
      specialties: "کباب برگ سلطانی، فسنجان، آش رشته سنتی، دوغ آبعلی و بستنی سنتی زعفرانی",
      priceRange: "€€€ (لوکس)",
      city: "بارسلونا"
    },
    {
      name: "سوپرمارکت و قصابی حلال آریا (Supermercado Arya)",
      address: "Calle de Bravo Murillo, Madrid",
      phone: "+34 91 571 04 22",
      specialties: "گوشت گرم حلال، سبزی قورمه سرخ‌شده، برنج طارم و دم‌سیاه، نبات، ترشیجات، لواشک و نان سنگک",
      priceRange: "فروشگاه مواد غذایی",
      city: "مادرید"
    },
    {
      name: "فروشگاه زعفران و خشکبار ایبریا شیراز",
      address: "Carrer de València, Barcelona",
      phone: "+34 93 318 45 60",
      specialties: "زعفران سرگل صادراتی، پسته رفسنجان، گز اصفهان، سوهان قم و عرقیات کاشان",
      priceRange: "فروشگاه تخصصی سوغات",
      city: "بارسلونا"
    }
  ];

  const sportsAndNiche = [
    {
      title: "ثبت رسمی پارتنری و ازدواج مدنی (Pareja de Hecho)",
      desc: "یکی از سریع‌ترین روش‌های دریافت کارت اقامت ۵ ساله اقامت خانواده شهروند اروپایی (Tarjeta de Familiar Comunitario). نیازمند ثبت در اداره ثبت احوال شهرداری و اثبات حداقل ۱ سال هم‌خانگی با پادرون مشترک."
    },
    {
      title: "باشگاه کوهنوردی و طبیعت‌گردی ایرانیان (Senderismo en España)",
      desc: "برنامه‌های صعود هفتگی به رشته‌کوه‌های سیرا د گواداراما (Sierra de Guadarrama) در مادرید و کوه‌های مونتسرات (Montserrat) در کاتالونیا با حضور همنوردان و راهنمایان باسابقه."
    },
    {
      title: "لیگ فوتسال و فوتبال همبستگی ایرانیان",
      desc: "برگزاری مسابقات دوستانه و جام‌های دوره‌ای نوروز در سالن‌های ورزشی مادرید، بارسلونا و والنسیا با حضور ورزشکاران مقیم."
    }
  ];

  return (
    <div className="space-y-8 text-right" dir="rtl">
      {/* Module Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-orange-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-orange-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-400/15 border border-orange-400/30 text-orange-300 text-xs font-black">
              <Compass className="w-4 h-4 text-orange-400" />
              <span>ماژول‌های ۱۲، ۱۳، ۱۴ و ۱۵: سبک زندگی، اصناف، گردشگری و خدمات ویژه</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              رستوران‌ها و سوپرمارکت‌های ایرانی، تورهای شهری، خیریه و پارتنری (Pareja de Hecho)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              مرکز زیست ایرانی و کشف زیبایی‌های اسپانیا؛ از عطر غذای اصیل و مایحتاج روزمره، تورهای تخصصی با راهنمای فارسی‌زبان، شبکه‌سازی و کمک به تازه‌واردان تا ثبت قانونی پیوند عاطفی و باشگاه‌های تفریحی ورزشی.
            </p>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[170px]">
            <span className="text-[10px] text-orange-300 block font-black">اقامت با پارتنری</span>
            <span className="text-lg font-black font-mono text-white mt-1 block">Pareja de Hecho</span>
            <span className="text-[9.5px] text-slate-300 block mt-1">کارت اقامت ۵ ساله با حق کار کامل</span>
          </div>
        </div>

        {/* Sub-Tabs Nav */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10">
          {[
            { id: "restaurants_bazaar", label: "رستوران‌ها، سوپرمارکت‌ها و اصناف ایرانی", icon: UtensilsCrossed },
            { id: "tours_transit", label: "تورها، گردشگری و بلیت‌های حمل‌ونقل (Renfe)", icon: Compass },
            { id: "mentorship_charity", label: "شبکه‌سازی، منتورشیپ و خیریه تازه‌واردها", icon: HeartHandshake },
            { id: "pareja_sports", label: "پارتنری (Pareja de Hecho) و باشگاه‌های ورزشی", icon: Flame },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-orange-400 text-slate-950 shadow-md scale-102"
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

      {/* TAB 1: RESTAURANTS & BAZAAR */}
      {activeTab === "restaurants_bazaar" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-orange-600" />
              <span>دایرکتوری معتبر رستوران‌ها، کافه‌ها و سوپرمارکت‌های ایرانی در شبه‌جزیره ایبریا</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {persianRestaurants.map((res, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-black text-sm text-slate-900">{res.name}</h4>
                      <div className="text-xs text-slate-500 font-bold flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-red-500" />
                        <span>{res.address}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-md shrink-0">
                      {res.city}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                    <strong>اقلام و غذاهای شاخص:</strong> {res.specialties}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="text-slate-400 font-bold">{res.priceRange}</span>
                    <a
                      href={`tel:${res.phone}`}
                      className="bg-orange-600 hover:bg-orange-700 text-white font-black px-4 py-1.5 rounded-xl transition-all flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>تماس و سفارش</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TOURS & TRANSIT */}
      {activeTab === "tours_transit" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Compass className="w-5 h-5 text-orange-600" />
              <span>راهنمای حمل‌ونقل سراسری (Renfe, Cercanías, Metro) و تورهای فارسی در اسپانیا</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-black text-orange-700">کارت تردد جوانان (Abono Joven)</span>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                  افراد زیر ۲۶ سال در مادرید تنها با <strong>۲۰ یورو در ماه</strong> به صورت نامحدود از تمام خطوط مترو، اتوبوس و قطارهای بین‌شهری استفاده می‌کنند.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-black text-orange-700">قطارهای تندرو ارزان‌قیمت (Ouigo و Iryo)</span>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                  سفر میان مادرید، بارسلونا و والنسیا با بلیت‌های اقتصادی از ۹ الی ۱۹ یورو با سرعت ۳۰۰ کیلومتر در ساعت در کمتر از ۲ ساعت و نیم.
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-black text-orange-700">تورهای اختصاصی کاخ الحمرا و تولدو</span>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                  همراهی تورلیدرهای مجرب فارسی‌زبان برای بازدید از آثار شکوهمند معماری اسلامی-اندلسی در گرانادا، کوردوبا و سویا.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MENTORSHIP & CHARITY */}
      {activeTab === "mentorship_charity" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-orange-600" />
              <span>طرح منتورشیپ همبستگی و همیاری برای دانشجویان و تازه‌واردان</span>
            </h3>

            <p className="text-xs text-slate-600 font-semibold leading-relaxed">
              اتصال ایرانیان باسابقه مقیم اسپانیا به تازه‌واردان جهت همراهی در روزهای نخست، راهنمایی دریافت سیم‌کارت، حمل‌ونقل و عبور از موانع اداری و زبانی بدون هیچ‌گونه چشم‌داشت مالی.
            </p>

            <button
              onClick={() => alert("فرم ثبت‌نام به عنوان منتور یا متقاضی همیاری با موفقیت باز شد.")}
              className="bg-orange-600 hover:bg-orange-700 text-white font-black text-xs px-5 py-2.5 rounded-xl transition-all cursor-pointer"
            >
              پیوستن به شبکه داوطلبان و منتورها
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: PAREJA DE HECHO & SPORTS */}
      {activeTab === "pareja_sports" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-600" />
              <span>پارتنری قانونی (Pareja de Hecho) و باشگاه‌های ورزشی/کوهنوردی ایرانیان</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sportsAndNiche.map((item, idx) => (
                <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                    <h4 className="font-black text-xs sm:text-sm text-slate-900">{item.title}</h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
