import React from "react";
import {
  Award,
  ArrowRight,
  Calendar,
  Coins,
  FileCheck,
  Laptop,
  Building,
  Briefcase,
} from "lucide-react";
import { SECTION_TO_PERSIAN_PATH } from "../data/persianRoutes";
import ResidenceTracker from "./ResidenceTracker";
import TaxCalculator from "./TaxCalculator";
import ExchangeRateBox from "./ExchangeRateBox";

interface DashboardPageProps {
  espanaPoints: number;
  onNavigate: (sectionId: string) => void;
}

export default function DashboardPage({
  espanaPoints,
  onNavigate,
}: DashboardPageProps) {
  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <div className="space-y-8 animate-fade-in text-right">
      {/* Top Status & Quick Links */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-slate-950 text-white rounded-3xl p-6 border border-slate-800 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-black text-amber-400">
              <Award className="w-4 h-4" />
              <span>وضعیت کاربری اسپانیا‌نشین</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-4xl font-black text-white tabular-nums">
                {espanaPoints}
              </span>
              <span className="text-xs font-bold text-amber-400">
                España Points
              </span>
            </div>
            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              امتیازهای شما با تکمیل چک‌لیست مدارک، ارسال بازخورد و استفاده از
              ابزارهای مالیاتی ذخیره و به‌روزرسانی می‌شود.
            </p>
          </div>
          <a
            href={SECTION_TO_PERSIAN_PATH.services}
            onClick={(e) => handleLinkClick(e, "services")}
            className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black transition-colors flex items-center justify-between"
          >
            <span>مدیریت چک‌لیست ۱۰۰ روز اول</span>
            <ArrowRight className="w-4 h-4 -scale-x-100" />
          </a>
        </div>

        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-sm sm:text-base font-black text-slate-900">
              دسترسی سریع به ماژول‌های تخصصی داشبورد
            </h2>
            <span className="text-[11px] font-mono font-bold text-slate-400">
              Quick Workspace
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              {
                id: "admin_cita",
                label: "خدمات اداری و نوبت‌دهی",
                sub: "فرم EX-15 / EX-17 و پادرون",
                icon: Calendar,
              },
              {
                id: "immigration",
                label: "خدمات مهاجرتی",
                sub: "مقایسه ویزاها و تمکن مالی",
                icon: FileCheck,
              },
              {
                id: "nomad",
                label: "کیس دیجیتال نومد",
                sub: "ماتریس ۲۴ مدرک رسمی",
                icon: Laptop,
              },
              {
                id: "finance_tax",
                label: "مالیات و قانون بکهام",
                sub: "IRPF و حساب بانکی",
                icon: Coins,
              },
              {
                id: "housing",
                label: "مسکن و قانون LAU",
                sub: "قرارداد اجاره و محله‌ها",
                icon: Building,
              },
              {
                id: "careers",
                label: "شغل و خوداشتغالی",
                sub: "رزومه اروپایی و Autónomo",
                icon: Briefcase,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={SECTION_TO_PERSIAN_PATH[item.id] || "/"}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="p-3.5 rounded-2xl border border-slate-200 hover:border-red-300 bg-slate-50/60 hover:bg-white transition-all flex items-start gap-2.5 group"
                >
                  <Icon className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-xs font-black text-slate-900 group-hover:text-red-600 transition-colors truncate">
                      {item.label}
                    </div>
                    <div className="text-[10.5px] text-slate-500 font-semibold truncate">
                      {item.sub}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Residence Tracker */}
      <ResidenceTracker />

      {/* Finance & Exchange */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <TaxCalculator />
        </div>
        <div className="lg:col-span-4">
          <ExchangeRateBox />
        </div>
      </div>
    </div>
  );
}
