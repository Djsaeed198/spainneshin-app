import React, { useState } from "react";
import { motion } from "motion/react";
import {
  TrendingUp,
  Coins,
  DollarSign,
  Utensils,
  Lightbulb,
  Train,
  Home,
  Briefcase,
  Users,
  GraduationCap,
  Scale
} from "lucide-react";

interface CostBreakdown {
  rent: number;
  utilities: number;
  groceries: number;
  transport: number;
  leisure: number;
}

const COST_DATA: Record<string, Record<string, CostBreakdown>> = {
  madrid: {
    student: { rent: 460, utilities: 65, groceries: 230, transport: 20, leisure: 150 },
    single: { rent: 950, utilities: 130, groceries: 310, transport: 54, leisure: 300 },
    family: { rent: 1650, utilities: 230, groceries: 750, transport: 150, leisure: 500 }
  },
  barcelona: {
    student: { rent: 490, utilities: 65, groceries: 230, transport: 30, leisure: 150 },
    single: { rent: 1000, utilities: 130, groceries: 310, transport: 40, leisure: 300 },
    family: { rent: 1750, utilities: 230, groceries: 750, transport: 120, leisure: 500 }
  },
  valencia: {
    student: { rent: 350, utilities: 55, groceries: 200, transport: 25, leisure: 120 },
    single: { rent: 720, utilities: 110, groceries: 270, transport: 35, leisure: 220 },
    family: { rent: 1250, utilities: 195, groceries: 635, transport: 100, leisure: 400 }
  },
  malaga: {
    student: { rent: 330, utilities: 50, groceries: 190, transport: 20, leisure: 110 },
    single: { rent: 680, utilities: 100, groceries: 250, transport: 30, leisure: 200 },
    family: { rent: 1150, utilities: 180, groceries: 600, transport: 90, leisure: 350 }
  },
  alicante: {
    student: { rent: 290, utilities: 45, groceries: 180, transport: 20, leisure: 100 },
    single: { rent: 560, utilities: 90, groceries: 240, transport: 30, leisure: 180 },
    family: { rent: 920, utilities: 165, groceries: 560, transport: 90, leisure: 320 }
  },
  sevilla: {
    student: { rent: 310, utilities: 50, groceries: 195, transport: 20, leisure: 110 },
    single: { rent: 620, utilities: 100, groceries: 245, transport: 30, leisure: 200 },
    family: { rent: 1050, utilities: 180, groceries: 585, transport: 90, leisure: 350 }
  }
};

const CITY_LABELS: Record<string, { farsi: string; en: string }> = {
  madrid: { farsi: "مادرید (Madrid)", en: "Madrid" },
  barcelona: { farsi: "بارسلون (Barcelona)", en: "Barcelona" },
  valencia: { farsi: "والنسیا (Valencia)", en: "Valencia" },
  malaga: { farsi: "مالاگا (Málaga)", en: "Málaga" },
  alicante: { farsi: "آلیکانته (Alicante)", en: "Alicante" },
  sevilla: { farsi: "سویا (Sevilla)", en: "Sevilla" }
};

const LIFESTYLE_LABELS = [
  { id: "student", label: "دانشجویی (شیرینگ روم)", icon: GraduationCap, color: "bg-teal-50 text-teal-700 border-teal-200" },
  { id: "single", label: "مجرد شاغل (آپارتمان مستقل ۱ خوابه)", icon: Briefcase, color: "bg-sky-50 text-sky-700 border-sky-200" },
  { id: "family", label: "خانواده ۴ نفره (۳ خوابه)", icon: Users, color: "bg-indigo-50 text-indigo-700 border-indigo-200" }
];

const IRAN_COMP_PRODUCTS = [
  { name: "شیر کم چرب (۱ لیتر)", spain: 1.05, iran: 0.65, unit: "لیتر" },
  { name: "نان باگت بزرگ", spain: 0.85, iran: 0.25, unit: "قرص" },
  { name: "تخم‌مرغ (۱۲ عددی)", spain: 2.30, iran: 1.50, unit: "بسته" },
  { name: "فیله مرغ (۱ کیلوگرم)", spain: 7.80, iran: 4.80, unit: "کیلو" },
  { name: "برنج طارم درجه یک (۱ کیلوگرم)", spain: 1.65, iran: 2.70, unit: "کیلو" },
  { name: "فیبر اینترنت (۳۰۰ مگابیت)", spain: 30.00, iran: 12.00, unit: "ماهانه" },
  { name: "بلیط تک‌سفره اتوبوس/مترو", spain: 1.50, iran: 0.18, unit: "سفر" },
  { name: "شام سنتی ۲ نفره در رستوران معمولی", spain: 45.00, iran: 24.00, unit: "وعده" }
];

export default function CostOfLiving() {
  const [activeCity, setActiveCity] = useState<string>("madrid");
  const [activeLifestyle, setActiveLifestyle] = useState<string>("student");

  const cityData = COST_DATA[activeCity] || COST_DATA.madrid;
  const breakdown = cityData[activeLifestyle] || cityData.student;
  const totalCost = breakdown.rent + breakdown.utilities + breakdown.groceries + breakdown.transport + breakdown.leisure;

  return (
    <div id="cost-of-living-simulator" className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-yellow-500 via-amber-400 to-yellow-600"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-5 text-right">
        <div>
          <div className="flex items-center gap-2 mb-1 justify-end sm:justify-start">
            <span className="text-xs font-black bg-amber-100 text-amber-850 px-2 py-0.5 rounded-md">بروزرسانی ۲۰۲۶</span>
            <TrendingUp className="w-5 h-5 text-amber-600" />
          </div>
          <h3 className="font-extrabold text-slate-800 text-lg">دانشنامه هزینه زندگی و شبیه‌ساز بودجه اسپانیا</h3>
          <p className="text-xs text-slate-400 font-semibold mt-1">تخمین واقعی و مبتنی بر آمار مخارج زندگی مهاجران در سرزمین زیتون</p>
        </div>
      </div>

      {/* Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Options Selection */}
        <div className="lg:col-span-4 space-y-5 text-right">
          <div className="space-y-2">
            <label className="text-xs font-extrabold text-slate-700">۱. شهر مورد بررسی را انتخاب کنید:</label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
              {Object.entries(CITY_LABELS).map(([id, val]) => (
                <button
                  key={id}
                  onClick={() => setActiveCity(id)}
                  className={`p-2.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer text-center ${
                    activeCity === id
                      ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                      : "bg-slate-50 text-slate-650 border-slate-150 hover:bg-slate-100"
                  }`}
                >
                  {val.farsi}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-xs font-extrabold text-slate-700">۲. سبک زندگی خود را تعیین کنید:</label>
            <div className="flex flex-col gap-2">
              {LIFESTYLE_LABELS.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveLifestyle(item.id)}
                    className={`p-3 rounded-xl border text-right flex items-center gap-3 transition-all cursor-pointer ${
                      activeLifestyle === item.id
                        ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                        : "bg-slate-50 text-slate-650 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <div>
                      <h5 className="font-extrabold text-xs">{item.label}</h5>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tips block */}
          <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 text-xs text-amber-950 font-medium leading-relaxed">
            💡 <strong>آیا می‌دانستید؟</strong> هزینه‌های اعلام شده میانگین است. با آشپزی در خانه و استفاده از سوپرمارکت‌های اقتصادی مانند <em>Mercadona</em> یا <em>Lidl</em> می‌توانید تا ۳۰٪ در هزینه‌ خورد و خوراک صرفه‌جویی کنید. همچنین کارت‌های تخفیف یکپارچه حمل و نقل، مخارج جابه‌جایی را بسیار ناچیز می‌کنند.
          </div>
        </div>

        {/* Breakdown Panel */}
        <div className="lg:col-span-8 space-y-5 text-right">
          <div className="bg-slate-50 border border-slate-150 p-5 rounded-2xl">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs text-slate-400 font-bold">مجموع برآورد ماهانه پایه</span>
              <div className="flex items-baseline gap-1 bg-amber-500/10 text-amber-900 px-3 py-1 rounded-xl">
                <span className="text-lg md:text-2xl font-black font-mono">€ {totalCost}</span>
                <span className="text-[10px] font-bold">در ماه</span>
              </div>
            </div>

            {/* Visual Progress Meter Stack */}
            <div className="space-y-3 pt-2">
              {/* Rent */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-black">
                  <span className="text-slate-500 font-mono">€ {breakdown.rent} ({Math.round(breakdown.rent / totalCost * 100)}%)</span>
                  <span className="flex items-center gap-1.5 text-slate-800">
                    اجاره مسکن / اتاق <Home className="w-3.5 h-3.5 text-orange-600" />
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: `${breakdown.rent / totalCost * 100}%` }}></div>
                </div>
              </div>

              {/* Groceries */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-black">
                  <span className="text-slate-500 font-mono">€ {breakdown.groceries} ({Math.round(breakdown.groceries / totalCost * 100)}%)</span>
                  <span className="flex items-center gap-1.5 text-slate-800">
                    خواربار و تغذیه <Utensils className="w-3.5 h-3.5 text-green-600" />
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: `${breakdown.groceries / totalCost * 100}%` }}></div>
                </div>
              </div>

              {/* Leisure / Entertainment */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-black">
                  <span className="text-slate-500 font-mono">€ {breakdown.leisure} ({Math.round(breakdown.leisure / totalCost * 100)}%)</span>
                  <span className="flex items-center gap-1.5 text-slate-800">
                    تفریح، رستوران و زندگی اجتماعی <Coins className="w-3.5 h-3.5 text-pink-600" />
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500" style={{ width: `${breakdown.leisure / totalCost * 100}%` }}></div>
                </div>
              </div>

              {/* Utilities */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-black">
                  <span className="text-slate-500 font-mono">€ {breakdown.utilities} ({Math.round(breakdown.utilities / totalCost * 100)}%)</span>
                  <span className="flex items-center gap-1.5 text-slate-800">
                    قبوض (برق، آب، اینترنت، گاز) <Lightbulb className="w-3.5 h-3.5 text-yellow-600" />
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400" style={{ width: `${breakdown.utilities / totalCost * 100}%` }}></div>
                </div>
              </div>

              {/* Transport */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-black">
                  <span className="text-slate-500 font-mono">€ {breakdown.transport} ({Math.round(breakdown.transport / totalCost * 100)}%)</span>
                  <span className="flex items-center gap-1.5 text-slate-800">
                    ایاب و ذهاب و وسایل نقلیه عمومی <Train className="w-3.5 h-3.5 text-sky-600" />
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-sky-500" style={{ width: `${breakdown.transport / totalCost * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparative price index of basic commodities in Spain vs Iran */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-slate-800 text-xs flex items-center justify-end gap-1">
              <span>مقایسه قیمت کالاهای اساسی و اقلام مصرفی (اسپانیا 🇪🇸 vs ایران 🇮🇷)</span>
              <Scale className="w-4 h-4 text-slate-500" />
            </h4>
            <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white shadow-xs">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-550 bg-slate-50 border-b border-slate-150 text-slate-500 font-black">
                  <tr>
                    <th className="p-3">کالا / خدمت</th>
                    <th className="p-3 text-center">متوسط اسپانیا (یورو)</th>
                    <th className="p-3 text-center">متوسط ایران (یورو آزاد)</th>
                    <th className="p-3 text-left">شاخص تفاوت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                  {IRAN_COMP_PRODUCTS.map((item, id) => {
                    const diffTimes = (item.spain / item.iran).toFixed(1);
                    const isSpainCheaper = item.spain < item.iran;
                    return (
                      <tr key={id} className="hover:bg-slate-50/50">
                        <td className="p-3 font-bold">{item.name}</td>
                        <td className="p-3 text-center font-mono">€ {item.spain.toFixed(2)}</td>
                        <td className="p-3 text-center font-mono">€ {item.iran.toFixed(2)}</td>
                        <td className="p-3 text-left font-mono">
                          {isSpainCheaper ? (
                            <span className="text-emerald-600">هم‌قیمت یا ارزان‌تر</span>
                          ) : (
                            <span className="text-red-500 font-bold">{diffTimes} برابر گران‌تر</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
