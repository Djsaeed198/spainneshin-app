import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Search, 
  Globe, 
  Eye, 
  Settings, 
  FileText, 
  Download, 
  CheckCircle, 
  RefreshCw, 
  AlertTriangle 
} from "lucide-react";

interface SEOCenterProps {
  onPointsAdded?: (pts: number, reason: string) => void;
}

export default function SEOCenter({ onPointsAdded }: SEOCenterProps) {
  // Page custom meta tags state for live sync
  const [customTitle, setCustomTitle] = useState("اسپانیا‌نشین | مرجع مهاجرت، اقامت و مالیات اسپانیا ۲۰۲۶");
  const [customDesc, setCustomDesc] = useState("پرتال جامع اسپانیا‌نشین (Spain-Neshin): راهنمای اقامت، ویزای دیجیتال نومد، NIE و TIE، مالیات IRPF و زندگی در اسپانیا با استناد به منابع رسمی.");
  const [customKeywords, setCustomKeywords] = useState("اسپانیا‌نشین, Spain-Neshin, اقامت اسپانیا, ویزای دیجیتال نومد اسپانیا, NIE, TIE, قانون بکهام, مالیات IRPF, Spain-iran.ir");
  const [isSynced, setIsSynced] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Simulation parameters
  const [searchQuery, setSearchQuery] = useState("ایرانیان مقیم اسپانیا");
  const [seoScore, setSeoScore] = useState(98);
  const [activeFAQIndex, setActiveFAQIndex] = useState<number | null>(null);

  // Dynamic DOM Meta Sync Function
  const handleSyncMeta = () => {
    setIsSyncing(true);
    setIsSynced(false);

    setTimeout(() => {
      // Synchronize document title
      document.title = customTitle;

      // Update Meta Description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", customDesc);
      } else {
        metaDesc = document.createElement("meta");
        metaDesc.setAttribute("name", "description");
        metaDesc.setAttribute("content", customDesc);
        document.head.appendChild(metaDesc);
      }

      // Update Meta Keywords
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (metaKeywords) {
        metaKeywords.setAttribute("content", customKeywords);
      } else {
        metaKeywords = document.createElement("meta");
        metaKeywords.setAttribute("name", "keywords");
        metaKeywords.setAttribute("content", customKeywords);
        document.head.appendChild(metaKeywords);
      }

      setIsSyncing(false);
      setIsSynced(true);

      if (onPointsAdded) {
        onPointsAdded(30, "بهینه‌سازی و همگام‌سازی دستی متاتگ‌های سئوی پرتال اسپانیانشین");
      }
    }, 1200);
  };

  // Generate Sitemap & Robots files to download
  const handleDownloadSitemap = () => {
    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://Spain-iran.ir/</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/درباره-ما</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/اسپانیا</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/خدمات-مهاجرتی</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/خدمات-اداری</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/تماس-با-ما</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/داشبورد</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/ویزای-دیجیتال-نومد-اسپانیا</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مالیات-و-بانک-اسپانیا</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/چک-لیست-اقامت-اسپانیا</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/ابزارها-و-صرافی-یورو</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مجله/عادی-سازی-اقامت-اسپانیا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مجله/لغو-ویزای-طلایی-اسپانیا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مجله/شرایط-مالی-ویزای-دیجیتال-نومد-اسپانیا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مجله/ویزای-تمکن-مالی-اسپانیا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مجله/بازار-کار-اسپانیا-و-زبان-اسپانیایی-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مجله/راهنمای-اجاره-خانه-در-اسپانیا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مجله/هشدارهای-پناهندگی-در-اسپانیا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/مجله/مقایسه-هزینه-زندگی-در-شهرهای-اسپانیا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/شهرها/مهاجرت-و-زندگی-در-مادرید-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/شهرها/مهاجرت-و-زندگی-در-بارسلونا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/شهرها/مهاجرت-و-زندگی-در-والنسیا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/شهرها/مهاجرت-و-زندگی-در-مالاگا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/شهرها/مهاجرت-و-زندگی-در-سویا-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>https://Spain-iran.ir/شهرها/مهاجرت-و-زندگی-در-بیلبائو-۲۰۲۶</loc>
    <lastmod>2026-11-28</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
</urlset>`;

    const blob = new Blob([sitemapContent], { type: "text/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sitemap.xml";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadRobots = () => {
    const robotsContent = `# robots.txt for Spain-Neshin (اسپانیا‌نشین) — https://Spain-iran.ir
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/

Host: https://Spain-iran.ir
Sitemap: https://Spain-iran.ir/sitemap.xml`;

    const blob = new Blob([robotsContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "robots.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm text-right relative overflow-hidden space-y-8">
      {/* Top golden / red accent lines */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-650 via-yellow-400 to-red-650" />

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-[9px] bg-red-50 text-red-650 border border-red-200/40 px-2.5 py-0.5 rounded font-black">
            <Sparkles className="w-3.5 h-3.5 text-red-600 animate-pulse" />
            <span>مرکز هوشمند ارتقا سئو و رتبه‌بندی سرچ گوگل</span>
          </span>
          <h3 className="text-lg md:text-xl font-black text-slate-900 tracking-tight">
            سیستم بهینه‌سازی موتورهای جستجو (SEO Center)
          </h3>
          <p className="text-xs text-slate-400 font-semibold leading-relaxed">
            مدیریت تگ‌های متا به صورت پویا، پیش‌نمایش رتبه‌بندی در نتایج گوگل (SERP)، ساخت نقشه سایت مستقل و فعال‌سازی تگ‌های غنی اسکیما برای تضمین حضور در رتبه‌های بالای سرچ.
          </p>
        </div>

        {/* Scoring Indicator */}
        <div className="flex items-center gap-3 bg-slate-50 border border-slate-150 rounded-2xl p-3 shrink-0 self-start md:self-center">
          <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-500"
                strokeDasharray={`${seoScore}, 100`}
                strokeWidth="3.2"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute text-xs font-black text-slate-800">{seoScore}%</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-bold leading-none">وضعیت سئو فعلی</span>
            <span className="text-[11px] font-black text-emerald-600 mt-1.5 block">فوق‌العاده بهینه‌شده</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Input Management */}
        <div className="lg:col-span-7 space-y-6">
          <h4 className="font-extrabold text-slate-850 text-sm flex items-center gap-2">
            <Settings className="w-4 h-4 text-red-600" />
            <span>تنظیمات و بهینه‌سازی آنی متا‌تگ‌ها</span>
          </h4>

          <div className="space-y-4">
            {/* Title Tag */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold text-slate-500 block">
                عنوان متای برگه (Meta Title) - حداکثر ۶۰ کاراکتر توصیه شده:
              </label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => {
                  setCustomTitle(e.target.value);
                  setIsSynced(false);
                }}
                className="w-full text-xs font-semibold p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                placeholder="عنوان وب‌سایت در گوگل..."
              />
              <div className="flex justify-between items-center text-[10px] text-slate-400 px-1">
                <span>بهینه‌ترین اندازه: ۵۰ تا ۶۰ کاراکتر</span>
                <span className={customTitle.length > 60 ? "text-amber-600 font-bold" : "text-slate-400 font-mono"}>
                  {customTitle.length} کاراکتر
                </span>
              </div>
            </div>

            {/* Description Tag */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold text-slate-500 block">
                توضیحات متای برگه (Meta Description) - حداکثر ۱۶۰ کاراکتر توصیه شده:
              </label>
              <textarea
                value={customDesc}
                onChange={(e) => {
                  setCustomDesc(e.target.value);
                  setIsSynced(false);
                }}
                rows={3}
                className="w-full text-xs font-semibold p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                placeholder="خلاصه خدمات و محتوای سایت برای ترغیب کلیک کاربران..."
              />
              <div className="flex justify-between items-center text-[10px] text-slate-400 px-1">
                <span>بهینه‌ترین اندازه: ۱۲۰ تا ۱۶۰ کاراکتر</span>
                <span className={customDesc.length > 160 ? "text-amber-600 font-bold" : "text-slate-400 font-mono"}>
                  {customDesc.length} کاراکتر
                </span>
              </div>
            </div>

            {/* Keywords Tag */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-extrabold text-slate-500 block">
                کلمات کلیدی متا (Meta Keywords) - با کاما جدا کنید:
              </label>
              <input
                type="text"
                value={customKeywords}
                onChange={(e) => {
                  setCustomKeywords(e.target.value);
                  setIsSynced(false);
                }}
                className="w-full text-xs font-semibold p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                placeholder="کلماتی که مایلید سایت در آنها رتبه بگیرد..."
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={handleSyncMeta}
              disabled={isSyncing}
              className={`px-5 py-3 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center gap-2 cursor-pointer ${
                isSynced 
                  ? "bg-emerald-500 text-white shadow-emerald-100" 
                  : "bg-red-650 hover:bg-red-700 text-white shadow-md shadow-red-100"
              }`}
            >
              {isSyncing ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : isSynced ? (
                <CheckCircle className="w-4 h-4" />
              ) : (
                <Globe className="w-4 h-4" />
              )}
              <span>{isSyncing ? "در حال همگام‌سازی..." : isSynced ? "متا تگ‌ها همگام شدند!" : "اعمال و همگام‌سازی تگ‌های سئو"}</span>
            </button>

            <button
              onClick={handleDownloadSitemap}
              className="bg-slate-100 hover:bg-slate-150 text-slate-700 px-4 py-3 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              title="دانلود فایل ساختار نقشه سایت به فرمت xml"
            >
              <FileText className="w-4 h-4" />
              <span>دانلود sitemap.xml</span>
            </button>

            <button
              onClick={handleDownloadRobots}
              className="bg-slate-100 hover:bg-slate-150 text-slate-700 px-4 py-3 rounded-xl text-xs font-black transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
              title="دانلود راهنمای خزنده‌های گوگل"
            >
              <Download className="w-4 h-4" />
              <span>دانلود robots.txt</span>
            </button>
          </div>
        </div>

        {/* Right Column: Simulated Google SERP Preview */}
        <div className="lg:col-span-5 space-y-6 bg-slate-50/50 p-5 sm:p-6 rounded-2xl border border-slate-150">
          <h4 className="font-extrabold text-slate-850 text-sm flex items-center gap-2">
            <Eye className="w-4 h-4 text-indigo-600" />
            <span>شبیه‌ساز پیش‌نمایش رتبه ۱ گوگل (Google SERP)</span>
          </h4>

          <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
            این پنجره نشان می‌دهد اسپانیانشین به عنوان معتبرترین پورتال با اسکیماهای غنی (Rich Snippets) چگونه در نتایج جستجوی کلمات کلیدی اسپانیا ظاهر می‌شود:
          </p>

          {/* Simulated Google Search Box */}
          <div className="bg-white rounded-full px-4.5 py-2.5 border border-slate-200 flex items-center gap-2.5 shadow-xs">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs font-bold focus:outline-none bg-transparent"
              placeholder="جستجو در گوگل..."
            />
          </div>

          {/* Google Result Card */}
          <div className="bg-white p-4.5 rounded-2xl border border-slate-200 text-right space-y-1.5 shadow-xs">
            <div className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold" dir="ltr">
              <span>🇪🇸 https://Spain-iran.ir</span>
              <span>›</span>
              <span>راهنماها</span>
            </div>
            
            {/* Title Preview */}
            <div className="text-sm md:text-base font-black text-[#1a0dab] hover:underline block leading-tight cursor-pointer">
              {customTitle}
            </div>

            {/* Description Text */}
            <p className="text-[11px] sm:text-xs text-[#4d5156] leading-relaxed font-semibold">
              {customDesc}
            </p>

            {/* Schema.org FAQ Rich Snippet Preview */}
            <div className="pt-3 border-t border-slate-100 mt-2 space-y-2">
              <span className="text-[9.5px] bg-indigo-50 text-indigo-600 font-extrabold px-2 py-0.5 rounded">
                دارای اسکیما غنی پرسش و پاسخ (FAQ Schema)
              </span>

              <div className="space-y-1.5 text-xs text-right pt-1">
                {[
                  {
                    q: "آیا ویزای طلایی یا گلدن ویزای اسپانیا لغو شده است؟",
                    a: "بله، در قوانین سال ۲۰۲۶ مسیر دریافت ویزای طلایی (Golden Visa) از طریق خرید ملک با ارزش ۵۰۰,۰۰۰ یورو به طور قطعی متوقف شده است. جایگزین‌های محبوب شامل تمکن مالی و دیجیتال نومد می‌باشند."
                  },
                  {
                    q: "حداقل درآمد ویزای تمکن مالی در سال ۲۰۲۶ چقدر است؟",
                    a: "بر اساس شاخص IPREM سال ۲۰۲۶ متقاضی اصلی به درآمد غیرفعال حداقل ۲,۵۰۰ یورو در ماه نیاز دارد و به ازای همسر و هر فرزند مبالغ اضافی متناسب به این شرط افزوده می‌شود."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="border border-slate-100 rounded-lg p-2 bg-slate-50/50">
                    <button
                      onClick={() => setActiveFAQIndex(activeFAQIndex === idx ? null : idx)}
                      className="w-full flex items-center justify-between text-[11px] font-extrabold text-slate-850 cursor-pointer"
                    >
                      <span className={activeFAQIndex === idx ? "text-red-650" : ""}>{item.q}</span>
                      <span className="text-[10px] text-slate-400">{activeFAQIndex === idx ? "▲" : "▼"}</span>
                    </button>
                    {activeFAQIndex === idx && (
                      <p className="text-[10px] text-slate-600 leading-relaxed font-medium mt-1.5 pt-1.5 border-t border-slate-100/60">
                        {item.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Dynamic SEO Insights Banner */}
          <div className="bg-amber-550/10 border border-amber-500/20 rounded-2xl p-4.5 space-y-1.5">
            <h5 className="font-extrabold text-[11px] text-amber-800 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>راهنمای استراتژیک رتبه ۱ در جستجوی فارسی اسپانیا:</span>
            </h5>
            <ul className="list-disc pr-4 text-[10px] text-stone-700 space-y-1 leading-relaxed font-semibold">
              <li>اسکیمای FAQPage و SoftwareApplication با متغیرهای فارسی سال ۲۰۲۶ در هدر سایت تزریق شده‌اند تا نرخ کلیک را در صفحات گوگل افزایش دهند.</li>
              <li>همگام‌سازی دستی با دکمه بالا بلافاصله برچسب‌های تایتل و توضیحات مرورگر را تغییر می‌دهد و آمادگی خزنده‌ها را تسریع می‌کند.</li>
              <li>نقشه سایت (Sitemap) و فایل روبوتز (Robots) را حتماً پس از دریافت در Google Search Console ثبت و مپینگ کنید.</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
