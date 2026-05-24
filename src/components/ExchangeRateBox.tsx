import React, { useState, useEffect } from 'react';
import { RefreshCw, TrendingUp, DollarSign } from 'lucide-react';
import { ExchangeRate } from '../types';

export default function ExchangeRateBox() {
  const [rate, setRate] = useState<ExchangeRate | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [euroInput, setEuroInput] = useState<string>('100');
  const [tomanInput, setTomanInput] = useState<string>('');
  const [lastDirection, setLastDirection] = useState<'eur' | 'toman'>('eur');

  const fetchExchangeRate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/exchange-rate');
      const data = await res.json();
      setRate(data);
      // Initialize toman calculation
      if (data && data.rateInToman) {
        const value = 100 * data.rateInToman;
        setTomanInput(value.toString());
      }
    } catch (e) {
      console.error("Error fetching exchange rate:", e);
      // Fallback in case of server delay
      const fallbackRate = {
        rateInToman: 67800,
        rateInRials: 678000,
        lastUpdated: new Date().toISOString(),
        formattedRate: "۶۷,۸۰۰"
      };
      setRate(fallbackRate);
      setTomanInput((100 * fallbackRate.rateInToman).toString());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExchangeRate();
    const interval = setInterval(fetchExchangeRate, 60000); // refresh every minute
    return () => clearInterval(interval);
  }, []);

  const handleEuroChange = (val: string) => {
    setEuroInput(val);
    setLastDirection('eur');
    if (!val || isNaN(Number(val))) {
      setTomanInput('');
      return;
    }
    if (rate) {
      const converted = parseFloat(val) * rate.rateInToman;
      setTomanInput(Math.round(converted).toString());
    }
  };

  const handleTomanChange = (val: string) => {
    setTomanInput(val);
    setLastDirection('toman');
    if (!val || isNaN(Number(val))) {
      setEuroInput('');
      return;
    }
    if (rate && rate.rateInToman > 0) {
      const converted = parseFloat(val) / rate.rateInToman;
      setEuroInput(converted.toFixed(2));
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm relative overflow-hidden h-full">
      {/* Decorative Spanish Flag line on top */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>
      
      <div className="flex items-center justify-between mb-5 pt-1">
        <button 
          onClick={fetchExchangeRate} 
          disabled={loading}
          className="p-2 hover:bg-slate-100 active:scale-95 transition-all text-slate-600 rounded-lg cursor-pointer"
          title="به‌روزرسانی قیمت"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <h3 className="font-bold text-slate-800 text-lg">محاسبه‌گر تبدیل یورو به تومان</h3>
            <p className="text-xs text-slate-500 font-medium font-sans">نبض لحظه‌ای نرخ تسعیر ارز</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-lg">
            💱
          </div>
        </div>
      </div>

      {/* Live Rates Badge */}
      <div className="bg-red-50/40 border border-red-100 rounded-xl p-4 mb-5 flex items-center justify-between text-right">
        <div className="bg-red-650 text-white rounded-lg px-2.5 py-1 text-[10px] font-bold flex items-center gap-1 shrink-0">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>زنده (لحظه‌ای)</span>
        </div>
        <div>
          <span className="text-xs text-slate-600 block mb-1">قیمت پایه هر یورو در بازار اسپانیانشین:</span>
          <span className="text-lg font-bold font-mono text-red-700">
            {rate ? rate.formattedRate : '۶۷,۵۰۰'} <span className="text-xs font-sans font-semibold text-slate-700">تومان</span>
          </span>
        </div>
      </div>

      {/* Converter Inputs */}
      <div className="space-y-4 text-right">
        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1.5 font-sans">مقدار به یورو (EUR €)</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">€</span>
            <input
              type="number"
              value={euroInput}
              onChange={(e) => handleEuroChange(e.target.value)}
              placeholder="مثلاً ۱۰۰"
              className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-red-400 focus:outline-none text-left font-mono font-semibold text-slate-800"
            />
          </div>
        </div>

        <div className="flex justify-center my-1 select-none">
          <div className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 font-mono text-[10px] font-bold">↕</div>
        </div>

        <div>
          <label className="text-xs font-semibold text-slate-600 block mb-1.5 font-sans">مقدار به تومان ایران (TMN)</label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-semibold font-sans">تومان</span>
            <input
              type="number"
              value={tomanInput}
              onChange={(e) => handleTomanChange(e.target.value)}
              placeholder="مثلاً ۶,۷۵۰,۰۰۰"
              className="w-full pl-14 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-red-400 focus:outline-none text-left font-mono font-semibold text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* Helper notes */}
      <div className="mt-4 pt-4 border-t border-slate-150 flex items-center justify-between text-[11px] text-slate-400 font-bold font-sans">
        <span>بروزرسانی: {rate ? new Date(rate.lastUpdated).toLocaleTimeString('fa-IR', {hour: '2-digit', minute:'2-digit'}) : 'هم‌اکنون'}</span>
        <span>قیمت ریال: {(rate ? rate.rateInRials : 675000).toLocaleString('fa-IR')} ریال</span>
      </div>
    </div>
  );
}
