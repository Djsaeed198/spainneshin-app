import React, { useState, useEffect } from 'react';
import { ChecklistItem } from '../types';
import { INITIAL_CHECKLIST } from '../data';
import { CheckCircle2, Circle, ListTodo, Award, HelpCircle, FileText, Landmark } from 'lucide-react';

export default function ResidenceTracker() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [tiePhase, setTiePhase] = useState<number>(0);

  // Load from localStorage if exists
  useEffect(() => {
    const savedCheck = localStorage.getItem('espanya_checklist');
    const savedPhase = localStorage.getItem('espanya_tie_phase');

    if (savedCheck) {
      setChecklist(JSON.parse(savedCheck));
    } else {
      setChecklist(INITIAL_CHECKLIST);
    }

    if (savedPhase) {
      setTiePhase(parseInt(savedPhase));
    } else {
      setTiePhase(1); // Default to Step 1
    }
  }, []);

  const handleToggleCheck = (id: string) => {
    const updated = checklist.map(item => {
      if (item.id === id) return { ...item, completed: !item.completed };
      return item;
    });
    setChecklist(updated);
    localStorage.setItem('espanya_checklist', JSON.stringify(updated));
  };

  const handleSetPhase = (phase: number) => {
    setTiePhase(phase);
    localStorage.setItem('espanya_tie_phase', phase.toString());
  };

  const completedCount = checklist.filter(i => i.completed).length;
  const progressPercent = checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;

  const tieSteps = [
    { num: 1, title: 'Cita Previa (نوبت‌گیری)', desc: 'ثبت درخواست نوبت آنلاین از سامانه رسمی دولتی (Sede Electrónica) در استان محل سکونت.' },
    { num: 2, title: 'آماده‌سازی مدارک و فیش', desc: 'تکمیل فرم درخواست (EX-15 / EX-17)، فتوکپی پاسپورت و پرداخت تعرفه در بانک رسمی (Tasa 790).' },
    { num: 3, title: 'مراجعه و تایید اسناد', desc: 'حضور در مرجع اداره مهاجرت، ارائه فیش پرداخت شده، معرفی اهداف اقامتی و ارائه عکس پرسنلی.' },
    { num: 4, title: 'انگشت‌نگاری (Huellas)', desc: 'دریافت تاییدیه ویزا و ثبت اثر انگشت در پاسگاه پلیس به عنوان آخرین اقدام امنیتی کارت TIE.' },
    { num: 5, title: 'تحویل کارت فیزیکی (Lote)', desc: 'پس از مدت ۳۰ الی ۴۰ روز، مراجعه جهت تحویل گرفتن فیزیکی کارت اقامت اسپانیایی.' }
  ];

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
      {/* Decorative Spanish Flag line on top */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>
      
      <div className="flex items-center gap-3 mb-6 pt-1">
        <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-lg">
          📋
        </div>
        <div className="text-right">
          <h3 className="font-bold text-slate-800 text-lg">سامانه پیگیری و چک‌لیست اقامتی اسپانیا</h3>
          <p className="text-xs text-slate-500 font-medium">پرونده‌ی اختصاصی اقامت (NIE/TIE) و ۱۰۰ روز اول در اسپانیا</p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Step-by-Step TIE Stepper */}
        <div className="space-y-4">
          <div className="border-b border-slate-100 pb-3 mb-2 flex items-center justify-between text-right">
            <span className="text-[10px] font-bold px-2.5 py-1 bg-red-100/70 text-red-800 rounded-lg">
              گام {tiePhase} از ۵
            </span>
            <span className="text-xs font-bold text-slate-700">مراحل اخذ کارت اقامت فیزیکی (TIE)</span>
          </div>

          <div className="space-y-4 relative pr-4">
            <div className="absolute right-7 top-4 bottom-4 w-0.5 bg-slate-100 -z-10" />
            {tieSteps.map((step) => {
              const isCompleted = step.num < tiePhase;
              const isActive = step.num === tiePhase;
              return (
                <div
                  key={step.num}
                  onClick={() => handleSetPhase(step.num)}
                  className={`flex gap-3.5 p-3 rounded-xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-red-50/40 border-red-200 shadow-xs'
                      : isCompleted
                      ? 'bg-slate-50 border-slate-100 opacity-80'
                      : 'bg-white border-transparent hover:bg-slate-50'
                  }`}
                >
                  <div className="text-right flex-1">
                    <h4 className={`text-xs font-bold ${isActive ? 'text-red-950' : 'text-slate-800'}`}>
                      {step.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed mt-0.5">{step.desc}</p>
                  </div>
                  <button
                    type="button"
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                      isCompleted
                        ? 'bg-emerald-550 border-emerald-200 text-emerald-700 font-bold'
                        : isActive
                        ? 'bg-red-650 border-red-650 text-white font-bold'
                        : 'bg-slate-100 border-slate-200 text-slate-600 font-semibold'
                    } text-xs font-mono`}
                  >
                    {isCompleted ? '✓' : step.num}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* 100 Days Checklist */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="border-b border-slate-100 pb-3 mb-4 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-semibold">
                {completedCount} از {checklist.length} مورد انجام‌شده
              </span>
              <span className="text-xs font-bold text-slate-700">چک‌لیست حیاتی ۱۰۰ روز اول زندگی</span>
            </div>

            {/* Circular progress bar summary */}
            <div className="mb-4 bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center justify-between">
              <div className="w-36 bg-slate-200 rounded-full h-3.5 relative overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-650 h-full transition-all duration-500" 
                  style={{ width: `${progressPercent}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-slate-800 font-mono">
                  {progressPercent}%
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-bold text-slate-600">میزان پیشرفت کارهای اداری شما:</span>
                <ListTodo className="w-5 h-5 text-red-650" />
              </div>
            </div>

            {/* List of checklists items */}
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {checklist.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleToggleCheck(item.id)}
                  className={`flex items-start gap-3 p-3 rounded-lg border transition-all cursor-pointer ${
                    item.completed
                      ? 'bg-emerald-50/40 border-emerald-100'
                      : 'bg-white border-slate-150 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="text-right flex-1">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded mr-1">
                      {item.category}
                    </span>
                    <h4 className={`text-xs font-bold leading-relaxed ${item.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <button type="button" className="shrink-0 mt-0.5">
                    {item.completed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-300 hover:text-slate-400" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 p-3 bg-red-50/50 border border-red-100 rounded-xl flex items-center gap-2 text-[11px] text-red-900 leading-relaxed font-semibold text-right">
            <span>با انجام همه‌ی ۵ گام، اقامت رسمی شما از لحاظ پوشش درمانی، مالی و اسکان در اسپانیا پایدار و رسمی می‌گردد.</span>
            <Award className="w-4 h-4 text-red-700 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
