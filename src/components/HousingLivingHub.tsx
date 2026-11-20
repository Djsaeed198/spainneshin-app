import React, { useState } from "react";
import {
  Home,
  Key,
  ShieldAlert,
  Wrench,
  Truck,
  CheckCircle2,
  MapPin,
  Euro,
  FileText,
  Phone,
  Mail,
  Search,
  Filter,
  Sparkles,
  Info
} from "lucide-react";

interface HousingLivingHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

export default function HousingLivingHub({ onPointsAdded }: HousingLivingHubProps) {
  const [activeTab, setActiveTab] = useState<"listings" | "tenant_rights" | "handyman" | "moving">("listings");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [housingType, setHousingType] = useState<string>("all");

  const listings = [
    {
      id: 1,
      title: "آپارتمان دوخوابه مبله در محله چامبرین (Chamberí)",
      city: "مادرید (Madrid)",
      price: 1350,
      type: "piso",
      rooms: 2,
      bathrooms: 1,
      area: "75 m²",
      deposit: "۱ ماه ودیعه (Fianza Legal)",
      furnished: true,
      hasPadron: true,
      persianFriendly: true,
      contact: "+34 611 234 567",
      description: "نزدیک به ایستگاه مترو Iglesia، نورگیر عالی، دارای سیستم گرمایش مرکزی، امکان ثبت پادرون برای تمام اعضای خانواده."
    },
    {
      id: 2,
      title: "اتاق دونفره مستر در آپارتمان اشتراکی اگزامپله (Eixample)",
      city: "بارسلونا (Barcelona)",
      price: 600,
      type: "habitacion",
      rooms: 1,
      bathrooms: 1,
      area: "22 m²",
      deposit: "۱ ماه",
      furnished: true,
      hasPadron: true,
      persianFriendly: true,
      contact: "+34 622 987 654",
      description: "مناسب برای دانشجویان یا شاغلین دورکار، اینترنت فیبرنوری ۶۰۰ مگابیت، بالکن اختصاصی و آشپزخانه مجهز."
    },
    {
      id: 3,
      title: "پنت‌هاوس مدرن با تراس ۳۰ متری در روسیفا (Ruzafa)",
      city: "والنسیا (Valencia)",
      price: 1100,
      type: "piso",
      rooms: 2,
      bathrooms: 2,
      area: "90 m²",
      deposit: "۲ ماه",
      furnished: true,
      hasPadron: true,
      persianFriendly: false,
      contact: "+34 633 456 789",
      description: "محله پرجنب‌وجوش هنری، دسترسی عالی به ساحل مالواروسا، سیستم تهویه مطبوع هوا و استخر اشتراکی در مجتمع."
    },
    {
      id: 4,
      title: "آپارتمان یک‌خوابه ساحلی در منطقه لا مالاگوئتا (La Malagueta)",
      city: "مالاگا (Málaga)",
      price: 950,
      type: "piso",
      rooms: 1,
      bathrooms: 1,
      area: "58 m²",
      deposit: "۱ ماه",
      furnished: true,
      hasPadron: true,
      persianFriendly: true,
      contact: "+34 644 112 233",
      description: "فاصله ۱۰۰ متری از دریا، دید رو به بندرگاه، ایده‌آل برای اقامت دیجیتال نومد و متقاضیان تمکن مالی."
    }
  ];

  const handymen = [
    {
      name: "مهندس رضا کریمی",
      service: "برق‌کار و تاسیسات هوشمند خانگی",
      city: "مادرید و حومه",
      phone: "+34 602 119 884",
      rating: "۴.۹ از ۵",
      verified: true,
      notes: "نصب تابلو برق، رفع اتصالی، نورپردازی و اتوماسیون با استاندارد وزارت صنایع اسپانیا."
    },
    {
      name: "علی شفیعی",
      service: "لوله‌کشی، پکیج و سیستم گرمایش/سرمایش (Calefacción)",
      city: "بارسلونا، بادالونا و اوسپیتالت",
      phone: "+34 631 884 219",
      rating: "۵.۰ از ۵",
      verified: true,
      notes: "تعمیرات فوری نشتی، نصب رادیاتور و آبگرمکن، سینک و شیرآلات با قطعات استاندارد اروپا."
    },
    {
      name: "دفتر فنی ایبریا پرشین",
      service: "نقاشی ساختمان، پارکت و بازسازی کامل دکوراسیون",
      city: "والنسیا و آلیکانته",
      phone: "+34 624 551 098",
      rating: "۴.۸ از ۵",
      verified: true,
      notes: "رنگ‌آمیزی بدون بو، عایق‌بندی رطوبتی دیوارها و تحویل تمیز آپارتمان به صاحبخانه."
    }
  ];

  const tenantRights = [
    {
      title: "مدت زمان قانونی قرارداد اجاره (LAU)",
      desc: "طبق ماده ۹ قانون اجاره‌های شهری اسپانیا (LAU)، اگر مالک یک شخص حقیقی باشد، مستأجر حق تمدید اجباری سالانه تا ۵ سال را دارد. اگر مالک شخص حقوقی یا شرکت باشد، این مدت حداقل ۷ سال است."
    },
    {
      title: "مبلغ مجاز ودیعه (Fianza)",
      desc: "مالک به لحاظ قانونی تنها حق دریافت ۱ ماه ودیعه نقدی (Fianza) برای املاک مسکونی را دارد که باید در صندوق دولتی منطقه واریز شود (مثلاً IVIMA در مادرید یا Incasòl در کاتالونیا). دریافت ضمانت اضافی حداکثر تا ۲ ماه مجاز است."
    },
    {
      title: "سقف افزایش سالانه اجاره بها",
      desc: "مالک نمی‌تواند بدون ضابطه اجاره را افزایش دهد. افزایش سالانه به تورم یا شاخص‌های اعلامی رسمی دولت محدود شده است و در مناطق پرتقاضا (Zonas Tensionadas) کنترل شدید اعمال می‌شود."
    },
    {
      title: "حق فسخ و استرداد ودیعه",
      desc: "مستأجر پس از ۶ ماه اول با اطلاع‌رسانی ۳۰ روز قبل می‌تواند قرارداد را فسخ کند. مالک موظف است حداکثر ظرف ۳۰ روز پس از تحویل کلید، ودیعه را بدون کسر غیرمجاز مسترد نماید."
    }
  ];

  return (
    <div className="space-y-8 text-right" dir="rtl">
      {/* Module Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-amber-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-black">
              <Home className="w-4 h-4 text-amber-400" />
              <span>ماژول چهارم: مسکن، اجاره خانه و زندگی روزمره در اسپانیا</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              بانک اطلاعات مسکن و اتاق، حقوق مستأجر (LAU) و خدمات فنی فارسی‌زبان
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              پلتفرم جامع اجاره مسکن قانونی و زندگی روزمره؛ از آگهی‌های آپارتمان و اتاق با قابلیت صدور پادرون تا راهنمای حقوقی جلوگیری از کلاهبرداری‌های ملکی، اسباب‌کشی و تعمیرکاران مطمئن در سراسر اسپانیا.
            </p>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[170px]">
            <span className="text-[10px] text-amber-300 block font-black">قانون اجاره اسپانیا</span>
            <span className="text-lg font-black font-mono text-white mt-1 block">Ley LAU 2026</span>
            <span className="text-[9.5px] text-slate-300 block mt-1">تضمین ۵ ساله تمدید اجاره</span>
          </div>
        </div>

        {/* Sub-Tabs Nav */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10">
          {[
            { id: "listings", label: "آگهی‌های مسکن و اتاق (Piso / Habitación)", icon: Home },
            { id: "tenant_rights", label: "حقوق مستأجر و قرارداد قانونی (LAU)", icon: ShieldAlert },
            { id: "handyman", label: "فنی‌کاران و خدمات منزل فارسی‌زبان", icon: Wrench },
            { id: "moving", label: "خدمات اسباب‌کشی و باربری (Mudanzas)", icon: Truck },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-amber-400 text-slate-950 shadow-md scale-102"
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

      {/* TAB 1: LISTINGS */}
      {activeTab === "listings" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="p-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50 text-slate-800"
                >
                  <option value="all">همه شهرها</option>
                  <option value="مادرید">مادرید</option>
                  <option value="بارسلونا">بارسلونا</option>
                  <option value="والنسیا">والنسیا</option>
                  <option value="مالاگا">مالاگا</option>
                </select>

                <select
                  value={housingType}
                  onChange={(e) => setHousingType(e.target.value)}
                  className="p-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-slate-50 text-slate-800"
                >
                  <option value="all">همه انواع ملک</option>
                  <option value="piso">آپارتمان دربست (Piso Completo)</option>
                  <option value="habitacion">اتاق خصوصی (Habitación)</option>
                </select>
              </div>

              <div className="text-xs text-slate-500 font-bold">
                نمایش ۴ آگهی تاییدشده با ثبت رسمی پادرون (Empadronamiento)
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {listings.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl border border-slate-200 hover:border-amber-300 hover:shadow-sm transition-all space-y-3 bg-white"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 inline-block mb-1">
                        {item.type === "piso" ? "آپارتمان کامل" : "اتاق مستر"}
                      </span>
                      <h4 className="font-black text-sm text-slate-900">{item.title}</h4>
                      <div className="flex items-center gap-1 text-xs text-slate-500 font-bold mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-red-500" />
                        <span>{item.city}</span>
                      </div>
                    </div>

                    <div className="text-left shrink-0">
                      <span className="text-lg font-black font-mono text-amber-700">€{item.price}</span>
                      <span className="text-[10px] text-slate-400 block font-semibold">در ماه</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">{item.description}</p>

                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-700 pt-2 border-t border-slate-100">
                    <span className="bg-slate-100 px-2.5 py-1 rounded-lg">متراژ: {item.area}</span>
                    <span className="bg-slate-100 px-2.5 py-1 rounded-lg">تعداد خواب: {item.rooms}</span>
                    <span className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg font-black">
                      امکان پادرون: بله ✓
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] font-semibold text-slate-500">ودیعه: {item.deposit}</span>
                    <a
                      href={`tel:${item.contact}`}
                      className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>تماس و هماهنگی بازدید</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TENANT RIGHTS */}
      {activeTab === "tenant_rights" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
              <span>حقوق قانونی مستأجران طبق قانون اجاره‌های شهری اسپانیا (Ley de Arrendamientos Urbanos)</span>
            </h3>
            <p className="text-xs text-slate-600 font-semibold">
              از پرداخت هزینه‌های غیرقانونی به آژانس‌های املاک (Inmobiliaria) خودداری کنید. طبق قانون جدید، کمیسیون آژانس بر عهده مالک است.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tenantRights.map((r, idx) => (
              <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <h4 className="font-black text-sm text-slate-900">{r.title}</h4>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">{r.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-4 bg-red-50 rounded-2xl border border-red-200 text-xs text-red-950 space-y-1.5">
            <div className="font-black text-red-900 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-red-650" />
              <span>هشدارهای ایمنی در برابر کلاهبرداری اجاره (Estafas de Alquiler):</span>
            </div>
            <p className="font-semibold leading-relaxed">
              هرگز قبل از بازدید حضوری، رویت اصل سند ملکی و دریافت کلید، وجهی به عنوان بیعانه یا رزرو از طریق حواله‌های بین‌المللی ارسال نکنید. همیشه از مالک برگه واریز ودیعه در سازمان دولتی را طلب نمایید.
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: HANDYMAN DIRECTORY */}
      {activeTab === "handyman" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Wrench className="w-5 h-5 text-amber-600" />
            <span>فنی‌کاران، لوله‌کش، برق‌کار و نصابان فارسی‌زبان معتبر در شهرهای مختلف اسپانیا</span>
          </h3>

          <div className="space-y-4">
            {handymen.map((hm, idx) => (
              <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-black text-sm text-slate-900">{hm.name}</h4>
                    <span className="text-xs font-extrabold text-amber-700">{hm.service}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-xl">
                    ⭐ امتیاز: {hm.rating}
                  </span>
                </div>

                <div className="text-xs text-slate-600 font-semibold">{hm.notes}</div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <span className="text-slate-500 font-bold">شهر: {hm.city}</span>
                  <a
                    href={`tel:${hm.phone}`}
                    className="font-mono text-indigo-600 font-black hover:underline"
                    dir="ltr"
                  >
                    {hm.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: MOVING (MUDANZAS) */}
      {activeTab === "moving" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Truck className="w-5 h-5 text-amber-600" />
            <span>خدمات اسباب‌کشی شهری، بین‌شهری و بسته‌بندی وسایل (Mudanzas en España)</span>
          </h3>

          <p className="text-xs text-slate-600 font-semibold leading-relaxed">
            حمل بار با وانت و کامیون‌های مجهز در مادرید، بارسلونا، والنسیا و ارسال خرده‌بار بین شهرهای اسپانیا همراه با بیمه کالا و کارگران بسته‌بندی فارسی‌زبان و اسپانیایی.
          </p>
        </div>
      )}
    </div>
  );
}
