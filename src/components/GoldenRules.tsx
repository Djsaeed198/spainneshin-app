import React, { useState } from "react";
import { Scale, Coffee, UserMinus, ShieldAlert, Home, Hourglass, ThumbsUp, AlertCircle, ChevronDown, CheckCircle2 } from "lucide-react";

interface GoldenRule {
  id: string;
  category: "work" | "apartment" | "security";
  title: string;
  doText: string;
  dontText: string;
  explanationFarsi: string;
  icon: any;
}

const GOLDEN_RULES_DATA: GoldenRule[] = [
  {
    id: "r1",
    category: "work",
    title: "زمان استراحت ظهرگاهی (Siesta) و فرهنگ پاسخگویی ایمیل",
    doText: "ایمیل‌های اداری و بیزینسی را ترجیحاً بین ساعت ۹ صبح الی ۱ ظهر ارسال کنید.",
    dontText: "به هیچ وجه بعد از ساعت ۲ ظهر منتظر پاسخ فوری، تماس تلفنی یا پیگیری کارهای بانکی نباشید.",
    explanationFarsi: "در اسپانیا بازه‌ زمانی ساعت ۱۴:۰۰ الی ۱۷:۰۰ زمان ناهار رسمی و سیستا (استراحت عصرگاهی) است. اکثر مراجع اداری دولتی ساعت ۱۴ تعطیل می‌شوند و پاسخگویی به ایمیل‌های ارسالی بعد از این ساعت به صبح فردا موکول می‌گردد.",
    icon: Coffee
  },
  {
    id: "r2",
    category: "apartment",
    title: "قوانین ساعات سکوت آپارتمان‌نشینی و همسایه‌ها",
    doText: "ساعات سکوت شبانه (ساعت ۲۲ الی ۸ صبح) و ظهرگاهی (۱۴:۳۰ الی ۱۶:۳۰) را با دقت رصد کنید.",
    dontText: "از همسایه بالا یا مجاور در زمان سیستا یا پاسی از شب تقاضای روشن کردن ماشین لباسشویی یا صحبت با صدای بلند در تراس نکنید.",
    explanationFarsi: "قوانین ساختمانی در شهرداری‌های اسپانیا در ساعات استراحت بسیار سخت‌گیرانه است. در صورت به هم زدن پی‌درپی آرامش ساختمان در ساعات سکوت رسمی، همسایه‌ها بلافاصله با پلیس محلی (Policía Local) تماس می‌گیرند که جریمه نقدی در بر خواهد داشت.",
    icon: Home
  },
  {
    id: "r3",
    category: "security",
    title: "شگردهای رایج کیف‌قاپی در مناطق توریستی بزرگ‌شهرها",
    doText: "در مترو بارسلون یا پلازا مایور مادرید، کوله‌پشتی خود را مستقیماً از جلو ببندید و دست روی زیپ نگه دارید.",
    dontText: "تلفن همراه یا کیف پول خود را هرگز روی میزهای کافه‌های خیابانی فضای باز (Terrazas) رها نکنید.",
    explanationFarsi: "بزرگ‌شهرها به ویژه بارسلون (خیابان لارامبلا) و مادرید (منطقه سول) دارای شگردهای حرفه‌ای جیب‌بری هستند. ترفندهای متداول شامل ریختن لکه کچاپ فرفره‌ای جلو شما، نظرسنجی کاغذی خیابانی فریبنده، و لمس ناگهانی کتف جهت حواس‌پرتی است.",
    icon: ShieldAlert
  }
];

export default function GoldenRules() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>("r1");

  const filtered = GOLDEN_RULES_DATA.filter((r) => {
    if (activeCategory !== "all" && r.category !== activeCategory) return false;
    return true;
  });

  return (
    <div id="golden-rules-module" className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-600 via-yellow-400 to-red-600"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 border-b border-slate-100 pb-5 text-right w-full">
        <div>
          <div className="flex items-center gap-2 mb-1 justify-end sm:justify-start">
            <span className="text-xs font-black bg-rose-50 text-rose-700 px-2 py-0.5 rounded-md border border-rose-100">فرهنگ و قوانین نانوشته</span>
            <Scale className="w-5 h-5 text-red-600" />
          </div>
          <h3 className="font-extrabold text-slate-800 text-lg">قوانین طلایی زندگی در اسپانیا (Dos & Don'ts)</h3>
          <p className="text-xs text-slate-500 font-medium mt-1">پیشگیری از شوک فرهنگی، جریمه‌های اداری و حفظ امنیت جانی و مالی در کلان‌شهرها</p>
        </div>

        {/* Categories filters */}
        <div className="flex gap-1.5 bg-slate-100 border border-slate-200 rounded-xl p-0.5 self-start">
          <button
            onClick={() => setActiveCategory("all")}
            className={`text-xs px-3 py-1.5 rounded-lg font-black transition-all cursor-pointer ${
              activeCategory === "all" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-805"
            }`}
          >
            همه موارد
          </button>
          <button
            onClick={() => setActiveCategory("work")}
            className={`text-xs px-3 py-1.5 rounded-lg font-black transition-all cursor-pointer ${
              activeCategory === "work" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-805"
            }`}
          >
            ☕️ فرهنگ کار
          </button>
          <button
            onClick={() => setActiveCategory("apartment")}
            className={`text-xs px-3 py-1.5 rounded-lg font-black transition-all cursor-pointer ${
              activeCategory === "apartment" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-805"
            }`}
          >
            🏡 همسایگی
          </button>
          <button
            onClick={() => setActiveCategory("security")}
            className={`text-xs px-3 py-1.5 rounded-lg font-black transition-all cursor-pointer ${
              activeCategory === "security" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-805"
            }`}
          >
            🛡️ امنیت شهروندی
          </button>
        </div>
      </div>

      {/* Rules list */}
      <div className="space-y-4 text-right">
        {filtered.map((rule) => {
          const isExpanded = expandedId === rule.id;
          const IconComponent = rule.icon;
          return (
            <div
              key={rule.id}
              className={`border rounded-2xl overflow-hidden transition-all ${
                isExpanded ? "bg-slate-50/50 border-red-350 shadow-xs" : "bg-white border-slate-200"
              }`}
            >
              {/* Rule Summary Bar */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : rule.id)}
                className="p-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/20"
              >
                <div className="p-2.5 rounded-xl bg-red-50 text-red-650 shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>

                <div className="flex-1">
                  <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                    rule.category === "work" ? "bg-amber-100 text-amber-800" :
                    rule.category === "apartment" ? "bg-blue-105 bg-blue-50 text-blue-800" : "bg-red-50 text-red-700"
                  }`}>
                    {rule.category === "work" ? "فرهنگ اداری" :
                     rule.category === "apartment" ? "قوانین ساختمانی" : "هشدارهای امنیتی"}
                  </span>
                  <h4 className="font-extrabold text-xs sm:text-sm text-slate-850 mt-1">{rule.title}</h4>
                </div>

                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
              </div>

              {/* Expansion block */}
              {isExpanded && (
                <div className="p-5 border-t border-slate-150 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* DO - سبز رنگ */}
                    <div className="bg-emerald-50/50 border border-emerald-150 p-4 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5 justify-end text-emerald-800 font-extrabold text-xs">
                        <span>چه کاری انجام دهیم؟ (Dos)</span>
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <p className="text-[11px] text-slate-650 leading-relaxed font-bold">
                        {rule.doText}
                      </p>
                    </div>

                    {/* DONT - سرخ رنگ */}
                    <div className="bg-rose-50/50 border border-rose-150/70 p-4 rounded-xl space-y-2">
                      <div className="flex items-center gap-1.5 justify-end text-rose-800 font-extrabold text-xs">
                        <span>چه کاری انجام ندهیم؟ (Don'ts)</span>
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <p className="text-[11px] text-slate-650 leading-relaxed font-bold">
                        {rule.dontText}
                      </p>
                    </div>
                  </div>

                  {/* Detailed explanation */}
                  <div className="p-4 bg-white border border-slate-150 rounded-xl space-y-1">
                    <span className="text-[10px] bg-slate-900 text-white font-extrabold px-2 py-0.5 rounded inline-block">حکمت و جزئیات تاییدشده:</span>
                    <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                      {rule.explanationFarsi}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
