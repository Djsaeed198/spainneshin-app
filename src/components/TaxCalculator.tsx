import React, { useState, useEffect } from 'react';
import { Calculator, Euro, CheckCircle, Info, RefreshCw } from 'lucide-react';

interface TaxBreakdown {
  grossAnnual: number;
  annualTax: number;
  annualSocialSecurity: number;
  netAnnual: number;
  netMonthly: number;
  effectiveTaxRate: number;
  baseBrackets: string;
}

export default function TaxCalculator() {
  const [salary, setSalary] = useState<string>('30000');
  const [autonomyType, setAutonomyType] = useState<'employee' | 'autonomo'>('employee');
  const [result, setResult] = useState<TaxBreakdown | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const calculateTaxes = async () => {
    setError(null);
    setLoading(true);
    try {
      const response = await fetch('/api/calculate-tax', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ salary, autonomyType })
      });
      if (!response.ok) throw new Error("مشکلی در محاسبه رخ داد.");
      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError("خطا در برقراری ارتباط با سرور محاسبات.");
      // Fallback calculation client-side for ultra-robust offline/sandbox recovery
      simulateLocalCalculation();
    } finally {
      setLoading(false);
    }
  };

  const simulateLocalCalculation = () => {
    const gross = parseFloat(salary) || 0;
    const tax = gross * (gross > 60000 ? 0.35 : gross > 35000 ? 0.28 : gross > 20000 ? 0.20 : 0.15);
    const socSec = autonomyType === 'autonomo' ? 80 * 12 : gross * 0.0635;
    const net = gross - tax - socSec;
    setResult({
      grossAnnual: gross,
      annualTax: tax,
      annualSocialSecurity: socSec,
      netAnnual: net,
      netMonthly: net / 12,
      effectiveTaxRate: gross > 0 ? (tax / gross) * 100 : 0,
      baseBrackets: "مبنای محاسبات تخمینی کلاینت کارهای اسپانیا"
    });
  };

  useEffect(() => {
    calculateTaxes();
  }, [autonomyType]); // recalculate when autonomy type changes

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
      {/* Decorative Spanish Flag line on top */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>

      <div className="flex items-center gap-3 mb-5 pt-1">
        <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-lg">
          ⚖️
        </div>
        <div className="text-right">
          <h3 className="font-bold text-slate-800 text-lg">محاسبه‌گر مالیات و حقوق اسپانیا</h3>
          <p className="text-xs text-slate-500 font-medium">تبدیل حقوق ناخالص (Brutto) به حقوق خالص دریافتی (Netto)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="space-y-5 bg-slate-50 rounded-xl p-5 border border-slate-100">
          <div className="text-right">
            <label className="text-xs font-bold text-slate-700 block mb-2">نوع قرارداد کاری</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAutonomyType('employee')}
                className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  autonomyType === 'employee'
                    ? 'bg-red-600 border-red-650 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-705 hover:bg-slate-100'
                }`}
              >
                💼 کارمند (Cuenta Ajena)
              </button>
              <button
                type="button"
                onClick={() => setAutonomyType('autonomo')}
                className={`py-3 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                  autonomyType === 'autonomo'
                    ? 'bg-red-600 border-red-650 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-705 hover:bg-slate-100'
                }`}
              >
                🚀 خوداشتغال (Autónomo)
              </button>
            </div>
          </div>

          <div className="text-right">
            <label className="text-xs font-bold text-slate-700 block mb-2">کل حقوق ناخالص سالانه (یورو)</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">€</span>
              <input
                type="number"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="مثلاً ۳۰۰۰۰"
                className="w-full pl-8 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:border-red-400 focus:outline-none font-mono text-left font-semibold text-slate-800"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={calculateTaxes}
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer active:scale-98 transition-all"
          >
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Calculator className="w-4 h-4" />}
            <span>محاسبه مجدد مالیات</span>
          </button>
        </div>

        {/* Output values */}
        <div className="flex flex-col justify-between text-right">
          {result ? (
            <div className="space-y-4">
              <div className="bg-red-50/40 border border-red-100/50 rounded-xl p-4 flex items-center justify-between">
                <div className="bg-white/70 text-red-800 font-mono text-xs font-bold px-3 py-1.5 rounded-lg border border-red-100 shrink-0">
                  نرخ مالیات مؤثر: {result.effectiveTaxRate}%
                </div>
                <div>
                  <span className="text-xs text-slate-600 font-medium block mb-1">حقوق خالص ماهانه شما (۱۲ قسط):</span>
                  <span className="text-2xl font-black font-mono text-red-700">
                    {Math.round(result.netMonthly).toLocaleString('fa-IR')}{' '}
                    <span className="text-xs font-sans font-semibold">یورو / ماه</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[11px] text-slate-500 block mb-1">مالیات سالانه (IRPF)</span>
                  <span className="text-sm font-bold font-mono text-slate-800">
                    €{Math.round(result.annualTax).toLocaleString()}
                  </span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-[11px] text-slate-500 block mb-1">سهم تامین اجتماعی سالانه</span>
                  <span className="text-sm font-bold font-mono text-slate-800">
                    €{Math.round(result.annualSocialSecurity).toLocaleString()}
                  </span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 col-span-2 flex justify-between items-center">
                  <span className="text-sm font-bold font-mono text-emerald-700">
                    €{Math.round(result.netAnnual).toLocaleString()}
                  </span>
                  <span className="text-[11px] text-slate-500">مجموع خالص سالانه دریافتی</span>
                </div>
              </div>

              <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-100 flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed font-semibold">
                <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong>توضیحات مالیاتی اسپانیا:</strong>
                  <p className="mt-0.5 text-[11px]">
                    {autonomyType === 'autonomo' 
                      ? "به عنوان خوداشتغال (Autónomo) حق بیمه ثابت اول سال ۸۰ یورو اعمال شده است. پس از آن متناسب با سود واقعی درآمد بازنویسی می‌گردد."
                      : "برای کارمند با فرض قرارداد عادی و کسر ۶.۳۵٪ عمومی امنیت مدنی اسپانیا از کارمند محاسبه شد."}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8">
              <Calculator className="w-12 h-12 stroke-1 mb-2 text-slate-300" />
              <p className="text-xs font-semibold">در حال پردازش محاسبات با دیتای رسمی...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
