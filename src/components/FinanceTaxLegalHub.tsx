import React, { useState } from "react";
import {
  Coins,
  Calculator,
  ShieldCheck,
  Building,
  CreditCard,
  FileSpreadsheet,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ArrowRight,
  TrendingDown,
  Percent,
  Landmark,
  Scale
} from "lucide-react";

interface FinanceTaxLegalHubProps {
  onPointsAdded?: (points: number, reason: string) => void;
}

export default function FinanceTaxLegalHub({ onPointsAdded }: FinanceTaxLegalHubProps) {
  const [activeSubTab, setActiveSubTab] = useState<"beckham" | "tax_models" | "banking" | "insurance" | "legal">("beckham");

  // Beckham Law Calculator State
  const [annualGrossIncome, setAnnualGrossIncome] = useState<number>(65000);
  const [hasLivedInSpainLast5Years, setHasLivedInSpainLast5Years] = useState<boolean>(false);
  const [hasEmploymentContract, setHasEmploymentContract] = useState<boolean>(true);

  // Calculation for Beckham law vs Normal IRPF
  const beckhamTaxRate = 0.24;
  const beckhamTax = annualGrossIncome * beckhamTaxRate;

  // Approximate progressive IRPF tax in Spain
  const calculateStandardIrpf = (income: number) => {
    let tax = 0;
    if (income <= 12450) {
      tax = income * 0.19;
    } else if (income <= 20200) {
      tax = 12450 * 0.19 + (income - 12450) * 0.24;
    } else if (income <= 35200) {
      tax = 12450 * 0.19 + (20200 - 12450) * 0.24 + (income - 20200) * 0.30;
    } else if (income <= 60000) {
      tax = 12450 * 0.19 + (20200 - 12450) * 0.24 + (35200 - 20200) * 0.30 + (income - 35200) * 0.37;
    } else if (income <= 300000) {
      tax = 12450 * 0.19 + (20200 - 12450) * 0.24 + (35200 - 20200) * 0.30 + (60000 - 35200) * 0.37 + (income - 60000) * 0.45;
    } else {
      tax = 12450 * 0.19 + (20200 - 12450) * 0.24 + (35200 - 20200) * 0.30 + (60000 - 35200) * 0.37 + (300000 - 60000) * 0.45 + (income - 300000) * 0.47;
    }
    return Math.round(tax);
  };

  const standardTax = calculateStandardIrpf(annualGrossIncome);
  const taxSavings = Math.max(0, standardTax - Math.round(beckhamTax));
  const isBeckhamEligible = !hasLivedInSpainLast5Years && hasEmploymentContract;

  const banksList = [
    {
      name: "بانک سانتاندر (Banco Santander)",
      accountType: "Santander One / Cuenta Online",
      monthlyFee: "۰ یورو (در صورت واریز حقوق Nómina)",
      persianFriendlyNotes: "نیاز به ارائه ترجمه رسمی آخرین مالیات و قرارداد کار دارد. شعبه‌های مرکزی مادرید و بارسلونا با مدارک کامل حساب باز می‌کنند.",
      hasEnglishApp: true,
      bizFriendly: true
    },
    {
      name: "بانک بی‌بی‌وی‌ای (BBVA)",
      accountType: "Cuenta Online Sin Comisiones",
      monthlyFee: "کاملاً رایگان بدون کارمزد ماهانه",
      persianFriendlyNotes: "امکان افتتاح حساب از طریق اپلیکیشن با کارت TIE فعال و شماره NIE. یکی از پیشرفته‌ترین سامانه‌های بانکداری آنلاین اسپانیا.",
      hasEnglishApp: true,
      bizFriendly: true
    },
    {
      name: "اوپن‌بانک (Openbank - شعبه دیجیتال Santander)",
      accountType: "Cuenta Corriente Open",
      monthlyFee: "رایگان با کارت اعتباری Ya Card",
      persianFriendlyNotes: "فرایند احراز هویت کاملاً آنلاین است. نرخ بهره پس‌انداز و قابلیت واریز وجه در تمام خودپردازهای سانتاندر سراسر کشور.",
      hasEnglishApp: true,
      bizFriendly: false
    },
    {
      name: "نئوبانک‌های اروپایی (N26 و Revolut España)",
      accountType: "شماره شبا اسپانیایی با پیشوند ES",
      monthlyFee: "رایگان",
      persianFriendlyNotes: "به سرعت با پاسپورت و پادرون یا ویزای نومد افتتاح می‌شود. گزینه‌ای سریع برای پرداخت‌های اولیه و حقوق شرکت‌های خارجی.",
      hasEnglishApp: true,
      bizFriendly: true
    }
  ];

  return (
    <div className="space-y-8 text-right" dir="rtl">
      {/* Module Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-emerald-500/20 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-xs font-black">
              <Coins className="w-4 h-4 text-emerald-400" />
              <span>ماژول سوم: مالیات، قانون بکر، بانکداری و بیمه در اسپانیا</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white">
              محاسبه‌گر مالیاتی قانون بکر (Beckham Law)، مدل‌های مالیاتی و افتتاح حساب بانکی
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold max-w-3xl leading-relaxed">
              راهبر جامع و دقیق امور مالی و اقتصادی؛ از فرمول تخفیف مالیات ثابت ۲۴٪ تازه‌واردان طبق قانون استارتاپ‌ها، مدل‌های اداره مالیات اسپانیا (Hacienda) تا افتتاح حساب بدون مسدودی و بیمه‌های درمانی Sin Copago معتبر.
            </p>
          </div>

          <div className="shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 text-center min-w-[170px]">
            <span className="text-[10px] text-emerald-300 block font-black">قانون استارتاپ‌ها ۲۰۲۶</span>
            <span className="text-lg font-black font-mono text-white mt-1 block">نرخ ثابت ۲۴٪</span>
            <span className="text-[9.5px] text-slate-300 block mt-1">تا سقف ۶۰۰,۰۰۰ یورو در سال</span>
          </div>
        </div>

        {/* Sub-Tabs Nav */}
        <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-white/10">
          {[
            { id: "beckham", label: "محاسبه‌گر قانون بکر (Beckham Law)", icon: Calculator },
            { id: "tax_models", label: "مدل‌های مالیاتی اسپانیا (Modelos)", icon: FileSpreadsheet },
            { id: "banking", label: "بانکداری و افتتاح حساب", icon: Landmark },
            { id: "insurance", label: "بیمه‌های سلامت و مسئولیت", icon: ShieldCheck },
            { id: "legal", label: "مشاوره حقوقی و وکالت", icon: Scale },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
                  active
                    ? "bg-emerald-400 text-slate-950 shadow-md scale-102"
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

      {/* SUB-TAB 1: BECKHAM LAW */}
      {activeSubTab === "beckham" && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-emerald-600" />
                <span>محاسبه‌گر صرفه‌جویی مالیاتی قانون دیوید بکهام (Régimen Especial de Trabajadores Desplazados)</span>
              </h3>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                این قانون به مهاجران متخصص، مدیران و دیجیتال نومدها اجازه می‌دهد به جای پرداخت مالیات بر درآمد پلکانی تصاعدی (تا ۴۷٪)، برای ۶ سال مالیات ثابت ۲۴٪ بپردازند و از پرداخت مالیات بر دارایی‌های خارج از اسپانیا معاف باشند.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Inputs */}
              <div className="lg:col-span-5 space-y-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 block">
                    درآمد ناخالص سالانه (Salario Bruto Anual):
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step={1000}
                      value={annualGrossIncome}
                      onChange={(e) => setAnnualGrossIncome(Math.max(10000, Number(e.target.value)))}
                      className="w-full p-2.5 pl-8 rounded-xl border border-slate-200 bg-white text-xs font-mono font-bold text-slate-900"
                    />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-400">€</span>
                  </div>
                  <input
                    type="range"
                    min={20000}
                    max={250000}
                    step={2500}
                    value={annualGrossIncome}
                    onChange={(e) => setAnnualGrossIncome(Number(e.target.value))}
                    className="w-full accent-emerald-600 mt-2"
                  />
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-200/80">
                  <span className="text-xs font-black text-slate-800 block">بررسی شرایط اولیه واجد شرایط بودن:</span>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasEmploymentContract}
                      onChange={(e) => setHasEmploymentContract(e.target.checked)}
                      className="rounded text-emerald-600"
                    />
                    <span>دارای قرارداد کار در اسپانیا، انتقال شرکتی یا ویزای استارتاپ/نومد هستم</span>
                  </label>

                  <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasLivedInSpainLast5Years}
                      onChange={(e) => setHasLivedInSpainLast5Years(e.target.checked)}
                      className="rounded text-red-500"
                    />
                    <span>در ۵ سال گذشته مقیم مالیاتی اسپانیا بوده‌ام (عدم شرط)</span>
                  </label>
                </div>
              </div>

              {/* Outputs */}
              <div className="lg:col-span-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 space-y-2">
                    <span className="text-xs font-bold text-slate-500 block">مالیات عادی پلکانی اسپانیا (IRPF):</span>
                    <div className="text-xl font-black font-mono text-slate-900">€{standardTax.toLocaleString()}</div>
                    <span className="text-[11px] text-slate-500 font-semibold block">
                      نرخ موثر تقریبی: {Math.round((standardTax / annualGrossIncome) * 100)}٪
                    </span>
                  </div>

                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 space-y-2">
                    <span className="text-xs font-bold text-emerald-700 block">مالیات تحت قانون بکهام (۲۴٪ ثابت):</span>
                    <div className="text-xl font-black font-mono text-emerald-700">€{Math.round(beckhamTax).toLocaleString()}</div>
                    <span className="text-[11px] text-emerald-800 font-semibold block">
                      نرخ ثابت مقطوع برای تا سقف ۶ سال
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black">صرفه‌جویی خالص سالانه در مالیات شما:</span>
                    <span className="text-2xl font-black font-mono text-amber-300">
                      €{taxSavings.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-100 font-medium leading-relaxed">
                    با ارائه فرم <strong>Modelo 149</strong> ظرف ۶ ماه پس از شروع کار و ثبت تامین اجتماعی، سالانه بیش از {taxSavings.toLocaleString()} یورو در پرداختی مالیات خود صرفه‌جویی خواهید کرد.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: TAX MODELS */}
      {activeSubTab === "tax_models" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
            <span>راهنمای مدل‌های مهم اداره مالیات اسپانیا (Agencia Tributaria - AEAT)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                model: "Modelo 100",
                title: "اظهارنامه سالانه مالیات بر درآمد (Declaración de la Renta)",
                desc: "از فروردین تا اوایل تیرماه هر سال تسلیم می‌شود. در این اظهارنامه کسورات اجاره مسکن، بیمه، فرزندان و مابه‌التفاوت بازپرداخت دولتی مشخص می‌گردد."
              },
              {
                model: "Modelo 130",
                title: "پیش‌پرداخت فصلی مالیات فریلنسرها (IRPF Autónomo)",
                desc: "هر ۳ ماه یک‌بار برای خوداشتغال‌ها با کسر ۲۰٪ از سود خالص حاصل از درآمد منهای هزینه‌های قابل استهلاک پرداخت می‌شود."
              },
              {
                model: "Modelo 303",
                title: "اظهارنامه فصلی مالیات بر ارزش افزوده (IVA)",
                desc: "ارزش افزوده دریافتی از مشتریان ۲۱٪ منهای ارزش افزوده فاکتورهای خریداری‌شده در کسب‌وکار تسویه می‌شود."
              },
              {
                model: "Modelo 720",
                title: "گزارش دارایی‌های خارج از اسپانیا (Bienes en el extranjero)",
                desc: "فقط برای مقیمان عادی که دارایی بیش از ۵۰,۰۰۰ یورو در بانک‌ها یا املاک خارج از اسپانیا دارند (مشمولین قانون بکهام معاف هستند)."
              }
            ].map((m, idx) => (
              <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 font-black font-mono text-xs">
                  {m.model}
                </span>
                <h4 className="font-black text-sm text-slate-900">{m.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: BANKING */}
      {activeSubTab === "banking" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-emerald-600" />
              <span>راهنمای افتتاح حساب بانکی بدون ریسک مسدودی برای ایرانیان</span>
            </h3>
            <p className="text-xs text-slate-600 font-semibold">
              مقایسه ۴ بانک پیشرو اسپانیا و الزامات انطباق مالی (Compliance) جهت جلوگیری از بسته شدن حساب.
            </p>
          </div>

          <div className="space-y-4">
            {banksList.map((b, idx) => (
              <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-white space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="font-black text-sm text-slate-900">{b.name}</h4>
                  <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-3 py-1 rounded-xl">
                    {b.monthlyFee}
                  </span>
                </div>
                <div className="text-xs text-slate-500 font-bold font-mono">طرح: {b.accountType}</div>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">{b.persianFriendlyNotes}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: INSURANCE */}
      {activeSubTab === "insurance" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>بیمه‌های درمانی خصوصی مورد تایید اداره مهاجرت اسپانیا (Sin Copago)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-emerald-700">بیمه سنیتاس (Sanitas)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                دارای شبکه بیمارستان‌های اختصاصی، صدور بیمه‌نامه اختصاصی ویزا همراه با پوشش کامل بازگرداندن پیک (Repatriación).
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-emerald-700">بیمه آسیسا (Asisa)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                قیمت‌های بهینه و امکان پرداخت به صورت کارت اعتباری بین‌المللی یا نقدی قبل از افتتاح حساب بانکی اسپانیایی.
              </p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
              <span className="text-xs font-black text-emerald-700">بیمه دی‌کی‌وی (DKV Seguros)</span>
              <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                پوشش بین‌المللی عالی در سفرهای حوزه شنگن و خدمات ترجمه و پشتیبانی چندزبانه ۲۴ ساعته.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: LEGAL */}
      {activeSubTab === "legal" && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <h3 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-600" />
            <span>مشاوره حقوقی تخصصی، وکالت‌نامه‌ها (Poder Notarial) و دعاوی تجاری</span>
          </h3>

          <p className="text-xs text-slate-600 font-semibold leading-relaxed">
            تنظیم وکالت‌نامه رسمی نزد نوترهای معتبر اسپانیا (Notaría Pública) برای اداره پرونده‌های مهاجرتی، خرید ملک و انتقال اموال با تاییدیه دادگستری و کانون وکلای اسپانیا (Colegio de Abogados).
          </p>
        </div>
      )}
    </div>
  );
}
