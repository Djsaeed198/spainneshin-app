import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronDown,
  ExternalLink,
  FileText,
  Globe,
  HelpCircle,
  Landmark,
  ListChecks,
  Scale,
  Share2,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import type { SpainPulseArticle } from "../data/spainPulseArticles";

interface ArticleDetailPageProps {
  article: SpainPulseArticle;
  allArticles: SpainPulseArticle[];
  onSelectArticle: (slug: string) => void;
  onBack: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const FALLBACK_ARTICLE_IMAGE = "/assets/hero-madrid-spain-2026.webp";
const SITE_BASE_URL = "https://Spain-iran.ir";

export default function ArticleDetailPage({
  article,
  allArticles,
  onSelectArticle,
  onBack,
  onNavigateSection,
}: ArticleDetailPageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);
  const [heroImgSrc, setHeroImgSrc] = useState<string>(article.imageUrl);

  useEffect(() => {
    setHeroImgSrc(article.imageUrl);
    setOpenFaqIdx(0);
    setCopiedUrl(false);
  }, [article]);

  // Dynamic Head SEO & JSON-LD injection per standalone article
  useEffect(() => {
    const cleanPath = `/${article.slug}`;
    const canonicalUrl = `${SITE_BASE_URL}${cleanPath}`;
    const resolvedOgImage = article.imageUrl.startsWith("http")
      ? article.imageUrl
      : `${SITE_BASE_URL}${article.imageUrl}`;

    document.title = article.seoTitle;

    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", article.metaDescription);
    setMeta(
      "keywords",
      [article.primaryKeyword, ...article.secondaryKeywords].join(", ")
    );
    setMeta("author", `${article.authorName} — اسپانیا‌نشین (Spain-Neshin)`);
    setMeta("og:title", article.seoTitle, "property");
    setMeta("og:description", article.metaDescription, "property");
    setMeta("og:type", "article", "property");
    setMeta("og:url", canonicalUrl, "property");
    setMeta("og:image", resolvedOgImage, "property");
    setMeta("twitter:title", article.seoTitle);
    setMeta("twitter:description", article.metaDescription);
    setMeta("twitter:image", resolvedOgImage);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);

    // Clean existing article JSON-LD before injecting
    document.head
      .querySelectorAll('script[data-article-ld="true"]')
      .forEach((s) => s.remove());

    const articleSchema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": canonicalUrl,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": canonicalUrl,
          },
          headline: article.title,
          description: article.metaDescription,
          image: [resolvedOgImage],
          datePublished: article.datePublished,
          dateModified: article.dateModified,
          inLanguage: "fa-IR",
          keywords: [article.primaryKeyword, ...article.secondaryKeywords],
          author: {
            "@type": "Person",
            name: article.authorName,
            jobTitle: article.authorRole,
          },
          publisher: {
            "@type": "Organization",
            name: "Spain-Neshin (اسپانیا‌نشین)",
            url: `${SITE_BASE_URL}/`,
            logo: {
              "@type": "ImageObject",
              url: `${SITE_BASE_URL}/assets/aistudio/Spain_neshin_25457349.webp`,
            },
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "اسپانیا‌نشین",
              item: `${SITE_BASE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: article.category,
              item: `${SITE_BASE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: article.title,
              item: canonicalUrl,
            },
          ],
        },
        {
          "@type": "FAQPage",
          mainEntity: article.faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        },
      ],
    };

    const ldScript = document.createElement("script");
    ldScript.type = "application/ld+json";
    ldScript.setAttribute("data-article-ld", "true");
    ldScript.textContent = JSON.stringify(articleSchema);
    document.head.appendChild(ldScript);

    return () => {
      document.head
        .querySelectorAll('script[data-article-ld="true"]')
        .forEach((s) => s.remove());
    };
  }, [article]);

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleShareCopy = async () => {
    const url = `${SITE_BASE_URL}/${article.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2500);
    } catch {
      setCopiedUrl(false);
    }
  };

  const relatedArticles = article.relatedSlugs
    .map((slug) => allArticles.find((a) => a.slug === slug))
    .filter((a): a is SpainPulseArticle => Boolean(a));

  const getCostBadgeClass = (
    type:
      | "هزینه قانونی / دولتی"
      | "برآورد بازار (تخمینی)"
      | "تحلیل و پیشنهاد تخصصی"
  ) => {
    switch (type) {
      case "هزینه قانونی / دولتی":
        return "bg-emerald-50 text-emerald-800 border-emerald-200";
      case "برآورد بازار (تخمینی)":
        return "bg-amber-50 text-amber-800 border-amber-200";
      case "تحلیل و پیشنهاد تخصصی":
        return "bg-indigo-50 text-indigo-800 border-indigo-200";
    }
  };

  const tocItems = [
    ...article.sections.map((sec) => ({
      id: sec.id,
      label: sec.heading,
    })),
    { id: "cost-breakdown", label: article.costTableTitle },
    { id: "country-comparison", label: article.comparison.title },
    { id: "legal-analysis", label: "مبنای قانونی و ریسک‌های حقوقی پرونده" },
    { id: "execution-steps", label: "مراحل گام‌به‌گام اجرایی" },
    { id: "article-faq", label: "پرسش‌های متداول تخصصی (FAQ)" },
    { id: "official-sources", label: "منابع رسمی دولتی و مراجع قانونی" },
  ];

  return (
    <article
      className="space-y-8 animate-fade-in text-right max-w-5xl mx-auto"
      itemScope
      itemType="https://schema.org/Article"
    >
      {/* Top Breadcrumb & Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl px-4 sm:px-6 py-3.5 shadow-xs">
        <nav
          aria-label="مسیر راهنما"
          className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500 min-w-0"
        >
          <button
            type="button"
            onClick={onBack}
            className="hover:text-red-600 transition-colors cursor-pointer shrink-0"
          >
            اسپانیا‌نشین
          </button>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <span className="text-slate-600 shrink-0">{article.category}</span>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <span className="text-slate-900 font-black truncate max-w-[240px] sm:max-w-md">
            {article.title}
          </span>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleShareCopy}
            className="px-3 py-2 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedUrl ? "لینک کپی شد" : "کپی نشانی صفحه"}</span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>بازگشت به داشبورد</span>
          </button>
        </div>
      </div>

      {/* Article Hero Header */}
      <header className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-bold text-slate-500">
          <span className="text-red-600 font-black">{article.category}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>به‌روزرسانی: {article.dateJalali}</span>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>{article.readTime}</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span dir="rtl" className="text-[11px] font-bold text-slate-500">
            نشانی: /{article.slug}
          </span>
        </div>

        <h1
          itemProp="headline"
          className="text-2xl sm:text-3xl lg:text-[2rem] font-black text-slate-950 leading-[1.35] [text-wrap:balance]"
        >
          {article.title}
        </h1>

        {/* Author Attribution Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <div
                itemProp="author"
                className="text-xs sm:text-sm font-black text-slate-900"
              >
                {article.authorName}
              </div>
              <div className="text-[11px] font-semibold text-slate-500 mt-0.5">
                {article.authorRole}
              </div>
            </div>
          </div>

          <div className="text-[11px] font-bold text-slate-600 flex items-center gap-2 shrink-0">
            <Globe className="w-3.5 h-3.5 text-red-600" />
            <span>منبع مرجع: Spain-iran.ir · بازبینی {article.dateModified}</span>
          </div>
        </div>

        {/* Featured Image */}
        <figure className="space-y-2">
          <div className="relative aspect-[16/8.5] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            <img
              src={heroImgSrc}
              alt={article.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => {
                if (heroImgSrc !== FALLBACK_ARTICLE_IMAGE) {
                  setHeroImgSrc(FALLBACK_ARTICLE_IMAGE);
                }
              }}
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="text-[11px] font-semibold text-slate-500">
            {article.imageAlt}
          </figcaption>
        </figure>

        {/* Analytical Intro (120-180 words) */}
        <div
          id="intro"
          className="p-5 sm:p-6 rounded-2xl bg-slate-950 text-slate-100 space-y-2"
        >
          <div className="text-[11px] font-black text-amber-400">
            چکیده اقتصادی و تحلیلی مقاله
          </div>
          <p className="text-xs sm:text-sm leading-8 text-slate-200 font-medium">
            {article.intro}
          </p>
        </div>

        {/* Keywords Metadata Bar (subtle semantic reference) */}
        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-bold text-slate-500">
          <span className="text-slate-700 font-black">کلمه کلیدی اصلی:</span>
          <span className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 border border-red-200/70">
            {article.primaryKeyword}
          </span>
          {article.secondaryKeywords.slice(0, 4).map((kw, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 border border-slate-200/70"
            >
              {kw}
            </span>
          ))}
        </div>
      </header>

      {/* Table of Contents */}
      <section
        aria-label="فهرست مطالب مقاله"
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4"
      >
        <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
          <FileText className="w-5 h-5 text-red-600" />
          <span>فهرست مطالب (دسترسی سریع به بخش‌ها)</span>
        </h2>

        <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {tocItems.map((item, idx) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToAnchor(item.id)}
                className="w-full text-right flex items-start gap-2.5 p-3 rounded-xl border border-slate-100 bg-slate-50 hover:bg-red-50/40 hover:border-red-200 text-xs font-extrabold text-slate-700 hover:text-red-700 transition-colors cursor-pointer"
              >
                <span className="font-mono text-red-600 font-black shrink-0 tabular-nums">
                  {String(idx + 1).padStart(2, "0")}.
                </span>
                <span className="leading-relaxed">{item.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* Analytical H2 Sections with BLUF Short Answers */}
      <div className="space-y-6">
        {article.sections.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 scroll-mt-28"
          >
            <h2 className="text-lg sm:text-xl font-black text-slate-950 leading-snug">
              {sec.heading}
            </h2>

            {/* Short Answer / BLUF Block */}
            <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-slate-900 space-y-1.5">
              <div className="text-[11px] font-black text-amber-800 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                <span>جمع‌بندی فوری و قابل استناد (BLUF)</span>
              </div>
              <p className="text-xs sm:text-sm font-bold leading-relaxed text-slate-800">
                {sec.shortAnswer}
              </p>
            </div>

            {/* Body Paragraphs */}
            <div className="space-y-4 text-xs sm:text-sm leading-8 text-slate-700 font-medium">
              {sec.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Bullet Points */}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="space-y-2.5 pt-2">
                {sec.bullets.map((b, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed"
                  >
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.sourceLabel && (
              <div className="pt-3 border-t border-slate-100 text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 text-slate-400" />
                <span>مرجع استناد: {sec.sourceLabel}</span>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Cost & Economic Breakdown Table */}
      <section
        id="cost-breakdown"
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 scroll-mt-28"
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-black text-slate-950">
            {article.costTableTitle}
          </h2>
          <p className="text-xs text-slate-500 font-semibold">
            تفکیک شفاف میان تعرفه‌های قانونی دولت اسپانیا (گروه A)، برآوردهای واقعی بازار (گروه B) و پیشنهاد تحلیلی کارشناسان (گروه C) بر مبنای یورو (€) در سال ۲۰۲۶.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-right border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-900 text-white">
                <th className="p-3.5 font-black">ردیف هزینه / شاخص</th>
                <th className="p-3.5 font-black">مبلغ (یورو €)</th>
                <th className="p-3.5 font-black">دسته‌بندی اعتبار</th>
                <th className="p-3.5 font-black">دوره</th>
                <th className="p-3.5 font-black">توضیحات اجرایی</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {article.costRows.map((row, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                >
                  <td className="p-3.5 font-extrabold text-slate-900">
                    {row.item}
                  </td>
                  <td className="p-3.5 font-mono font-black text-red-700 whitespace-nowrap">
                    {row.amount}
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`inline-block text-[10px] font-black px-2.5 py-1 rounded-lg border whitespace-nowrap ${getCostBadgeClass(
                        row.costType
                      )}`}
                    >
                      {row.costType}
                    </span>
                  </td>
                  <td className="p-3.5 font-bold text-slate-600 whitespace-nowrap">
                    {row.period}
                  </td>
                  <td className="p-3.5 text-xs text-slate-600 font-medium leading-relaxed">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* European Comparison Table */}
      <section
        id="country-comparison"
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 scroll-mt-28"
      >
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-black text-slate-950">
            {article.comparison.title}
          </h2>
          <p className="text-xs text-slate-500 font-semibold">
            مقایسه تطبیقی با شرایط همسان سال ۲۰۲۶ و نتیجه‌گیری مشروط به شرایط متقاضی.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-right border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-800 text-white">
                <th className="p-3.5 font-black">معیار مقایسه</th>
                {article.comparison.countries.map((c, i) => (
                  <th
                    key={i}
                    className={`p-3.5 font-black ${
                      i === 0 ? "bg-red-700 text-white" : ""
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {article.comparison.rows.map((r, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                >
                  <td className="p-3.5 font-extrabold text-slate-900">
                    {r.criterion}
                  </td>
                  {r.values.map((val, vIdx) => (
                    <td
                      key={vIdx}
                      className={`p-3.5 text-xs sm:text-sm leading-relaxed ${
                        vIdx === 0
                          ? "font-extrabold text-slate-900 bg-red-50/30"
                          : "font-medium text-slate-700"
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
          {article.comparison.conclusion}
        </div>
      </section>

      {/* Legal Basis & Rejection Risks */}
      <section
        id="legal-analysis"
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 scroll-mt-28"
      >
        <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
          <Scale className="w-5 h-5 text-red-600" />
          <span>مبنای قانونی، مرجع رسیدگی و خطاهای رایج پرونده</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <h3 className="text-sm font-black text-slate-900">
              قوانین حاکم و مرجع مسئول
            </h3>
            <ul className="space-y-2 text-xs text-slate-700 font-semibold leading-relaxed">
              {article.legalBasis.laws.map((law, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{law}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-slate-200 text-xs text-slate-600 font-bold">
              مرجع رسیدگی:{" "}
              <span className="text-slate-900">
                {article.legalBasis.authority}
              </span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200/80 space-y-3">
            <h3 className="text-sm font-black text-rose-900 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              <span>خطاهای مهلک و ریسک‌های رد یا تأخیر</span>
            </h3>
            <ul className="space-y-2.5 text-xs text-rose-950 font-semibold leading-relaxed">
              {article.legalBasis.risksAndMistakes.map((risk, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono font-black text-rose-600 shrink-0">
                    !
                  </span>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Step-by-step Execution Roadmap */}
      <section
        id="execution-steps"
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 scroll-mt-28"
      >
        <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
          <ListChecks className="w-5 h-5 text-red-600" />
          <span>مراحل گام‌به‌گام اجرایی در سال ۲۰۲۶</span>
        </h2>

        <ol className="space-y-3">
          {article.executionSteps.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm font-bold text-slate-800 leading-relaxed"
            >
              <span className="w-7 h-7 rounded-xl bg-slate-900 text-amber-400 font-mono font-black text-xs flex items-center justify-center shrink-0 tabular-nums">
                {idx + 1}
              </span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Specialized FAQ Section (matches FAQPage Schema) */}
      <section
        id="article-faq"
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 scroll-mt-28"
      >
        <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-red-600" />
          <span>پرسش‌های متداول تخصصی (FAQ)</span>
        </h2>

        <div className="space-y-3">
          {article.faqs.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-right text-xs sm:text-sm font-black text-slate-900 hover:bg-slate-100/70 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-red-600" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-slate-200/70 text-xs sm:text-sm text-slate-700 font-medium leading-8 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Sources & YMYL Legal Disclaimer */}
      <section
        id="official-sources"
        className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5 scroll-mt-28"
      >
        <h2 className="text-lg sm:text-xl font-black text-slate-950 flex items-center gap-2">
          <Landmark className="w-5 h-5 text-red-600" />
          <span>منابع رسمی دولتی و مراجع قانونی اسپانیا</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {article.officialSources.map((src, idx) => (
            <a
              key={idx}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl border border-slate-200 hover:border-red-300 bg-slate-50 hover:bg-red-50/30 transition-colors flex items-center justify-between gap-3 group"
            >
              <div className="min-w-0">
                <div className="text-xs font-black text-slate-900 group-hover:text-red-700 truncate">
                  {src.label}
                </div>
                <div className="text-[11px] font-mono text-slate-500 mt-0.5 truncate" dir="ltr">
                  {src.authority} · {src.url}
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-red-600 shrink-0" />
            </a>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-[11px] sm:text-xs text-slate-600 font-semibold leading-relaxed">
          توجه حقوقی (YMYL): این گزارش تحلیلی بر اساس قوانین و نرخ‌های در دسترس تا تاریخ{" "}
          <span className="font-mono font-bold text-slate-800">
            {article.dateModified}
          </span>{" "}
          تدوین شده و جایگزین مشاوره حقوقی رسمی وکیل عضو کانون وکلای اسپانیا (Colegio de Abogados) نیست. تصمیم نهایی بررسی و صدور اقامت منحصراً بر عهده مراجع ذیصلاح دولت اسپانیا است.
        </div>
      </section>

      {/* Conversion CTA Box */}
      <section className="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 border border-slate-800 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-black text-amber-400">
            اسپانیا‌نشین (Spain-iran.ir) · اقدام هوشمند
          </div>
          <h2 className="text-lg sm:text-xl font-black text-white">
            {article.cta.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed">
            {article.cta.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateSection(article.cta.targetSection)}
            className="px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-black transition-colors cursor-pointer flex items-center gap-2"
          >
            <span>{article.cta.buttonLabel}</span>
            <ArrowRight className="w-4 h-4 -scale-x-100" />
          </button>
          <a
            href="https://wa.me/989306229790"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-bold transition-colors"
          >
            ارتباط واتساپ پشتیبانی
          </a>
        </div>
      </section>

      {/* Related Articles Internal Linking */}
      {relatedArticles.length > 0 && (
        <section
          aria-label="مقالات مرتبط پیشنهادی"
          className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
        >
          <h2 className="text-base sm:text-lg font-black text-slate-950">
            مقالات و راهنماهای تحلیلی مرتبط
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedArticles.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectArticle(rel.slug)}
                className="p-4 rounded-2xl border border-slate-200 hover:border-red-300 bg-slate-50/70 hover:bg-white text-right transition-all cursor-pointer flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-black text-red-600 block">
                    {rel.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 group-hover:text-red-600 leading-relaxed line-clamp-2">
                    {rel.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-semibold line-clamp-2 leading-relaxed">
                    {rel.excerpt}
                  </p>
                </div>
                <div className="text-[11px] font-black text-slate-700 group-hover:text-red-600 flex items-center gap-1 pt-2 border-t border-slate-200/70">
                  <span>مطالعه صفحه مقاله</span>
                  <ArrowRight className="w-3.5 h-3.5 -scale-x-100" />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
