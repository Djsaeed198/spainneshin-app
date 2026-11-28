import React, { useState } from "react";
import { MapPin, ArrowRight, Globe, BookOpen, Scale, Languages } from "lucide-react";
import { SPAIN_CITIES } from "../data/spainCities";
import { CITY_ID_TO_ARTICLE_SLUG } from "../data/spainCityArticles";
import { RECYCLING_GUIDES } from "../data";
import SpainGeoKnowledgeHub from "./SpainGeoKnowledgeHub";
import IntegrationAcademy from "./IntegrationAcademy";
import SurvivalSpanish from "./SurvivalSpanish";
import GoldenRules from "./GoldenRules";

interface SpainCountryPageProps {
  onOpenArticle: (slug: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export default function SpainCountryPage({
  onOpenArticle,
  onNavigateSection,
}: SpainCountryPageProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "cities" | "laws" | "language"
  >("overview");

  return (
    <div className="space-y-8 animate-fade-in text-right">
      {/* Sub-navigation inside Spain page */}
      <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "overview", label: "نمای کلی اسپانیا", icon: Globe },
            { id: "cities", label: "۶ شهر کلیدی مهاجران", icon: MapPin },
            { id: "laws", label: "مقررات رسمی و مقایسه مسیرها", icon: Scale },
            { id: "language", label: "زبان، فرهنگ و پسماند", icon: Languages },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3.5 py-2 rounded-xl text-xs font-black transition-colors cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? "bg-slate-950 text-white"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-mono font-bold text-slate-400 px-2">
          España · Guía 2026
        </span>
      </div>

      {/* Key Spanish Cities */}
      {(activeTab === "overview" || activeTab === "cities") && (
        <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-600" />
                <span>مقایسه و راهنمای اختصاصی شهرهای کلیدی اسپانیا</span>
              </h2>
              <p className="text-xs text-slate-500 font-semibold mt-1">
                برای مشاهده جزئیات اجاره مسکن، مالیات منطقه‌ای و شرایط بازار کار
                هر شهر وارد صفحه اختصاصی آن شوید.
              </p>
            </div>
            <span className="text-xs font-mono font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
              ۶ شهر اصلی
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SPAIN_CITIES.map((city) => {
              const citySlug = CITY_ID_TO_ARTICLE_SLUG[city.id];
              const cityHref = citySlug ? `/${citySlug}` : "/اسپانیا";
              return (
                <a
                  key={city.id}
                  href={cityHref}
                  onClick={(e) => {
                    if (citySlug) {
                      e.preventDefault();
                      onOpenArticle(citySlug);
                    }
                  }}
                  className="group rounded-2xl overflow-hidden border border-slate-200 hover:border-red-300 hover:shadow-lg transition-all flex flex-col justify-between bg-white"
                >
                  <div>
                    <div className="relative h-40 overflow-hidden bg-slate-100">
                      <img
                        src={city.image}
                        alt={`نمای شهر ${city.name} در ${city.province} اسپانیا`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.src = "/assets/hero-madrid-spain-2026.webp";
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-3 right-3 text-white">
                        <h3 className="font-black text-base">{city.name}</h3>
                        <span className="text-[10px] text-amber-300 font-mono">
                          {city.province}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-bold">اجاره ماهانه:</span>
                        <span className="font-mono font-black text-red-600">
                          {city.averageRent}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500 font-bold">جمعیت:</span>
                        <span className="font-mono font-black text-slate-800">
                          {city.population}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100">
                        {city.highlights.map((h) => (
                          <span
                            key={h}
                            className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-bold"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-4 py-3 bg-slate-50 group-hover:bg-red-50/40 border-t border-slate-100 flex items-center justify-between text-[11px] font-black text-red-600 transition-colors">
                    <span className="flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>مطالعه صفحه اختصاصی شهر</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 -scale-x-100 group-hover:-translate-x-0.5 transition-transform" />
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Official Spain Knowledge & Legal Matrix */}
      {(activeTab === "overview" || activeTab === "laws") && (
        <SpainGeoKnowledgeHub onNavigate={onNavigateSection} />
      )}

      {/* Culture, Survival Spanish, Golden Rules & Recycling */}
      {(activeTab === "overview" || activeTab === "language") && (
        <div className="space-y-8">
          <IntegrationAcademy />
          <SurvivalSpanish />
          <GoldenRules />

          <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500" />
            <div className="flex items-center gap-3 mb-5 pt-1">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-lg">
                ♻️
              </div>
              <div className="text-right">
                <h2 className="font-bold text-slate-800 text-lg">
                  راهنمای هوشمند تفکیک پسماند در شهرهای اسپانیا (Reciclaje)
                </h2>
                <p className="text-xs text-slate-500 font-medium">
                  آموزش تفکیک پسماند شهری برای رعایت مقررات شهرداری و پیشگیری
                  از جریمه‌های اداری
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {RECYCLING_GUIDES.map((guide, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${guide.borderColor} text-right space-y-2 bg-slate-50/50 hover:bg-white transition-colors`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-3.5 h-3.5 rounded-full ${guide.color}`} />
                    <h3 className="font-extrabold text-xs text-slate-800">
                      {guide.containerName}
                    </h3>
                  </div>
                  <div className="text-xs text-slate-700 leading-relaxed font-semibold">
                    <strong>موارد مجاز:</strong> {guide.items}
                  </div>
                  <p className="text-[11px] text-slate-500 bg-slate-100/70 p-2.5 rounded-lg border border-slate-200">
                    نکته: {guide.notes}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
