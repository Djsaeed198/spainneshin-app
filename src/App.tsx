import React, { useState, useEffect, useMemo } from "react";
const spainIranLogo = "/assets/aistudio/Spain_neshin_25457349.webp";
import ExchangeRateBox from "./components/ExchangeRateBox";
import TaxCalculator from "./components/TaxCalculator";
import ResidenceTracker from "./components/ResidenceTracker";
import AIChatBot from "./components/AIChatBot";
import ServiceFinder from "./components/ServiceFinder";
import ForumDiscussion from "./components/ForumDiscussion";
import EventsMarketplace from "./components/EventsMarketplace";
import ImmigrationSuite from "./components/ImmigrationSuite";
import { motion, AnimatePresence } from "motion/react";

// Import New Sections
import CommunityGallery from "./components/CommunityGallery";
import CarpoolNetworking from "./components/CarpoolNetworking";

// Import Completed Smart Features
import LocalExperienceMapper from "./components/LocalExperienceMapper";
import FinancialSmartManager from "./components/FinancialSmartManager";
import SEOCenter from "./components/SEOCenter";

import ImmigrationMethods from "./components/ImmigrationMethods";
import SpainDigitalNomadWorkspace from "./components/SpainDigitalNomadWorkspace";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import SpainCountryPage from "./components/SpainCountryPage";
import DashboardPage from "./components/DashboardPage";
import ArticleDetailPage from "./components/ArticleDetailPage";
import { SPAIN_CITIES } from "./data/spainCities";
import { SPAIN_PULSE_ARTICLES } from "./data/spainPulseArticles";
import {
  SPAIN_CITY_ARTICLES,
  CITY_ID_TO_ARTICLE_SLUG,
} from "./data/spainCityArticles";
import {
  SECTION_TO_PERSIAN_PATH,
  PERSIAN_PATH_TO_SECTION,
  PAGE_SEO_META,
  normalizePathname,
} from "./data/persianRoutes";

// Import 15 Super-App Modules
import AdminImmigrationHub from "./components/AdminImmigrationHub";
import CareerJobsHub from "./components/CareerJobsHub";
import FinanceTaxLegalHub from "./components/FinanceTaxLegalHub";
import HousingLivingHub from "./components/HousingLivingHub";
import EducationLanguageHub from "./components/EducationLanguageHub";
import HealthcareHub from "./components/HealthcareHub";
import FamilySeniorsHub from "./components/FamilySeniorsHub";
import BusinessTradeHub from "./components/BusinessTradeHub";
import TourismLifestyleHub from "./components/TourismLifestyleHub";

import {
  BookOpen,
  MapPin,
  Search,
  HelpCircle,
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  Mail,
  Sparkles,
  Building,
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Newspaper,
  Map,
  BadgeAlert,
  Home,
  Briefcase,
  Users,
  Wrench,
  User,
  CheckCircle,
  Menu,
  X,
  Bell,
  Activity,
  Calendar,
  Globe,
  Heart,
  ArrowUp,
  Compass,
  Laptop,
  GraduationCap,
  HeartPulse,
  Baby,
  Building2,
  UtensilsCrossed,
  Coins,
  FileCheck,
  Flame,
  Scale,
  TrendingUp,
  Play,
  Pause,
  Sun,
  Moon,
  Wifi,
  Instagram,
  MessageCircle,
  Send,
  Star,
  Quote,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  SEO & Structured Data Helpers                                    */
/* ------------------------------------------------------------------ */

const SITE_META = {
  title: "اسپانیا‌نشین | مرجع مهاجرت، اقامت و مالیات اسپانیا ۲۰۲۶",
  description:
    "پرتال جامع اسپانیا‌نشین (Spain-Neshin): راهنمای اقامت، ویزای دیجیتال نومد، NIE و TIE، مالیات IRPF، قانون بکهام و زندگی در اسپانیا با استناد به منابع رسمی.",
  keywords:
    "اسپانیا‌نشین, Spain-Neshin, مهاجرت به اسپانیا, اقامت اسپانیا, ویزای دیجیتال نومد اسپانیا, تمکن مالی اسپانیا, NIE, TIE, Cita Previa, Beckham Law, مالیات IRPF, پادرون, Empadronamiento, ثبت شرکت SL, تابعیت اسپانیا",
  url: "https://Spain-iran.ir",
  image: "/assets/aistudio/spian-Hero_82de634d.webp",
  locale: "fa_IR",
  alternateLocale: "es_ES",
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_META.url}/`,
      url: `${SITE_META.url}/`,
      name: "اسپانیا‌نشین",
      alternateName: "Spain-Neshin",
      description: SITE_META.description,
      inLanguage: ["fa-IR", "es-ES"],
      datePublished: "2025-01-15",
      dateModified: "2026-11-28",
      publisher: {
        "@type": "Organization",
        name: "اسپانیا‌نشین (Spain-Neshin)",
        logo: `${SITE_META.url}${spainIranLogo}`,
      },
    },
    {
      "@type": "Organization",
      name: "اسپانیا‌نشین",
      alternateName: "Spain-Neshin",
      url: `${SITE_META.url}/`,
      logo: `${SITE_META.url}${spainIranLogo}`,
      sameAs: [
        "https://instagram.com/spaina.neshin",
        "https://wa.me/989306229790",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+98-21-9169-3955",
        contactType: "customer support",
        availableLanguage: ["Persian", "Spanish", "English"],
      },
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  Main Component                                                    */
/* ------------------------------------------------------------------ */

export default function App() {
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [activeArticleSlug, setActiveArticleSlug] = useState<string | null>(
    () => {
      try {
        const cleanSlug = normalizePathname(window.location.pathname).replace(
          /^\//,
          ""
        );
        if (!cleanSlug) return null;
        const matched = [...SPAIN_PULSE_ARTICLES, ...SPAIN_CITY_ARTICLES].find(
          (a) => a.slug === cleanSlug
        );
        return matched ? matched.slug : null;
      } catch {
        return null;
      }
    }
  );
  const [articleSliderIndex, setArticleSliderIndex] = useState<number>(0);
  const [isNewsSliderPlaying, setIsNewsSliderPlaying] = useState<boolean>(true);
  const [newsTrackerIndex, setNewsTrackerIndex] = useState<number>(0);
  const [isNewsTrackerPaused, setIsNewsTrackerPaused] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Newsletter
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [newsletterMessage, setNewsletterMessage] = useState<string>("");

  // Navigation (Dedicated Multi-Page Section IDs)
  const [activeSection, setActiveSection] = useState<
    | "home"
    | "about"
    | "spain"
    | "immigration"
    | "admin_cita"
    | "contact"
    | "dashboard"
    | "nomad"
    | "careers"
    | "finance_tax"
    | "housing"
    | "education"
    | "healthcare"
    | "family_seniors"
    | "business_b2b"
    | "lifestyle_tourism"
    | "services"
    | "community"
    | "tools"
  >(() => {
    try {
      const normalized = normalizePathname(window.location.pathname);
      const matched = PERSIAN_PATH_TO_SECTION[normalized];
      if (matched) {
        return matched as any;
      }
    } catch {
      // ignore sandbox URL errors
    }
    return "home";
  });

  // Clocks
  const [madridTime, setMadridTime] = useState<string>("");
  const [tehranTime, setTehranTime] = useState<string>("");

  // Points
  const [espanaPoints, setEspanaPoints] = useState<number>(() => {
    try {
      const stored = localStorage.getItem("sp_espana_points");
      return stored ? parseInt(stored, 10) : 240;
    } catch {
      return 240;
    }
  });
  const [pointsNotification, setPointsNotification] = useState<string | null>(
    null
  );

  const addEspanaPoints = (amount: number, reason: string) => {
    setEspanaPoints((prev) => {
      const next = prev + amount;
      localStorage.setItem("sp_espana_points", next.toString());
      return next;
    });
    setPointsNotification(`🎉 ${amount}+ امتیاز اسپانیا بابت: ${reason}`);
    setTimeout(() => setPointsNotification(null), 4500);
  };

  const articles = useMemo(() => SPAIN_PULSE_ARTICLES, []);
  const allStandaloneArticles = useMemo(
    () => [...SPAIN_PULSE_ARTICLES, ...SPAIN_CITY_ARTICLES],
    []
  );
  const activeArticleObj = useMemo(
    () =>
      activeArticleSlug
        ? allStandaloneArticles.find((a) => a.slug === activeArticleSlug) || null
        : null,
    [activeArticleSlug, allStandaloneArticles]
  );

  const scrollToPageContent = () => {
    requestAnimationFrame(() => {
      const el = document.getElementById("page-content-anchor");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  const openArticlePage = (slug: string) => {
    setActiveArticleSlug(slug);
    setIsMoreMenuOpen(false);
    setIsMobileMenuOpen(false);
    try {
      window.history.pushState({ article: slug }, "", encodeURI(`/${slug}`));
    } catch {
      // ignore sandbox URL errors
    }
    scrollToPageContent();
  };

  const closeArticlePage = () => {
    setActiveArticleSlug(null);
    try {
      const backPath = SECTION_TO_PERSIAN_PATH[activeSection] || "/";
      window.history.pushState({ tab: activeSection }, "", encodeURI(backPath));
    } catch {
      // ignore sandbox URL errors
    }
    if (activeSection === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      scrollToPageContent();
    }
  };

  const navigateToSection = (rawSectionId: string) => {
    const sectionId = rawSectionId === "profile" ? "spain" : rawSectionId;
    setActiveArticleSlug(null);
    setActiveSection(sectionId as any);
    setIsMoreMenuOpen(false);
    setIsMobileMenuOpen(false);
    try {
      const targetPath = SECTION_TO_PERSIAN_PATH[sectionId] || "/";
      window.history.pushState({ tab: sectionId }, "", encodeURI(targetPath));
    } catch {
      // ignore sandbox URL errors
    }
    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      scrollToPageContent();
    }
  };

  useEffect(() => {
    if (!isMoreMenuOpen && !isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMoreMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMoreMenuOpen, isMobileMenuOpen]);

  useEffect(() => {
    const handlePopState = () => {
      try {
        const normalized = normalizePathname(window.location.pathname);
        const cleanSlug = normalized.replace(/^\//, "");
        const matchedArticle = allStandaloneArticles.find(
          (a) => a.slug === cleanSlug
        );
        if (matchedArticle) {
          setActiveArticleSlug(matchedArticle.slug);
        } else {
          setActiveArticleSlug(null);
          const matchedSection = PERSIAN_PATH_TO_SECTION[normalized];
          setActiveSection((matchedSection || "home") as any);
        }
      } catch {
        // ignore sandbox URL errors
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [allStandaloneArticles]);

  /* ------------------------- SEO: Per-Page Head Injection ------------------------- */
  useEffect(() => {
    document.documentElement.lang = "fa";
    document.documentElement.dir = "rtl";

    // When viewing a standalone article page, ArticleDetailPage manages article-specific head SEO
    if (activeArticleObj) return;

    const pageSeo = PAGE_SEO_META[activeSection] || PAGE_SEO_META.home;
    const sectionPath = SECTION_TO_PERSIAN_PATH[activeSection] || "/";
    const sectionUrl = `${SITE_META.url}${sectionPath}`;

    document.title = pageSeo.title;

    // Meta description & OpenGraph
    const setMeta = (name: string, content: string, attr = "name") => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("description", pageSeo.description);
    setMeta("keywords", SITE_META.keywords);
    setMeta("author", "تحریریه حقوقی و اقامتی اسپانیا‌نشین (Spain-Neshin)");
    setMeta(
      "robots",
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    setMeta("theme-color", "#c20e1a");
    setMeta("og:title", pageSeo.title, "property");
    setMeta("og:description", pageSeo.description, "property");
    setMeta("og:image", `${SITE_META.url}${SITE_META.image}`, "property");
    setMeta("og:url", sectionUrl, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:locale", SITE_META.locale, "property");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", pageSeo.title);
    setMeta("twitter:description", pageSeo.description);
    setMeta("twitter:image", `${SITE_META.url}${SITE_META.image}`);

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", sectionUrl);

    // Dynamic per-page JSON-LD
    const existingDynamicLd = document.head.querySelector(
      'script[data-spain-neshin-ld="true"]'
    );
    if (existingDynamicLd) existingDynamicLd.remove();
    const pageStructuredData = {
      "@context": "https://schema.org",
      "@graph": [
        ...STRUCTURED_DATA["@graph"],
        {
          "@type": "WebPage",
          "@id": sectionUrl,
          url: sectionUrl,
          name: pageSeo.title,
          description: pageSeo.description,
          inLanguage: "fa-IR",
          isPartOf: { "@id": `${SITE_META.url}/` },
        },
        ...(activeSection !== "home"
          ? [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "خانه",
                    item: `${SITE_META.url}/`,
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: pageSeo.breadcrumb,
                    item: sectionUrl,
                  },
                ],
              },
            ]
          : []),
      ],
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-spain-neshin-ld", "true");
    script.textContent = JSON.stringify(pageStructuredData);
    document.head.appendChild(script);

    return () => {
      document.head
        .querySelectorAll('script[data-spain-neshin-ld="true"]')
        .forEach((s) => s.remove());
    };
  }, [activeArticleObj, activeSection]);

  /* ------------------------- Live Clocks ------------------------- */
  useEffect(() => {
    const updateTime = () => {
      try {
        const date = new Date();
        setMadridTime(
          date.toLocaleTimeString("fa-IR", {
            timeZone: "Europe/Madrid",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            numberingSystem: "latn",
          })
        );
        setTehranTime(
          date.toLocaleTimeString("fa-IR", {
            timeZone: "Asia/Tehran",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            numberingSystem: "latn",
          })
        );
      } catch {
        const d = new Date();
        const pad = (v: number) => (v < 10 ? `0${v}` : `${v}`);
        setMadridTime(`${pad(d.getHours())}:${pad(d.getMinutes())}`);
        setTehranTime(
          `${pad((d.getHours() + 2) % 24)}:${pad(d.getMinutes())}`
        );
      }
    };
    updateTime();
    const timerId = setInterval(updateTime, 10000);
    return () => clearInterval(timerId);
  }, []);

  /* ------------------------- Newsletter ------------------------- */
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus("submitting");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail)) {
      setNewsletterStatus("error");
      setNewsletterMessage("لطفاً یک نشانی ایمیل معتبر وارد کنید.");
      return;
    }

    fetch("/api/newsletter-subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: newsletterEmail }),
    })
      .then((res) => {
        if (!res.ok)
          return res
            .json()
            .then((data) => {
              throw new Error(data.error || "خطایی در ثبت عضویت رخ داد.");
            });
        return res.json();
      })
      .then(() => {
        addEspanaPoints(30, "عضویت در خبرنامه هفتگی پایش تغییرات اقامتی");
        setNewsletterStatus("success");
        setNewsletterMessage(
          "اشتراک شما با موفقیت فعال شد! هر شنبه صبح آخرین تحولات قوانین مهاجرتی را دریافت خواهید کرد."
        );
        setNewsletterEmail("");
      })
      .catch((err: any) => {
        setNewsletterStatus("error");
        setNewsletterMessage(err.message || "خطایی در ثبت عضویت رخ داد.");
      });
  };

  /* ------------------------- Articles loaded from SPAIN_PULSE_ARTICLES ------------------------- */

  /* ------------------------- Auto-play slider ------------------------- */
  useEffect(() => {
    if (!isNewsSliderPlaying) return;
    const timer = setInterval(() => {
      setArticleSliderIndex((prev) => (prev + 1) % articles.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isNewsSliderPlaying, articles.length]);

  /* ------------------------- Auto-play News tracker ------------------------- */
  useEffect(() => {
    if (isNewsTrackerPaused || allStandaloneArticles.length === 0) return;
    const timer = setInterval(() => {
      setNewsTrackerIndex((prev) => (prev + 1) % allStandaloneArticles.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isNewsTrackerPaused, allStandaloneArticles.length]);

  const currentTrackerArticle =
    allStandaloneArticles[newsTrackerIndex % allStandaloneArticles.length];

  /* ------------------------- Data for nav ------------------------- */
  const secondaryNavLinks = [
    { id: "nomad", label: "ویزای دیجیتال نومد", icon: Laptop },
    { id: "finance_tax", label: "مالیات و بانک", icon: Coins },
    { id: "housing", label: "مسکن و اجاره", icon: Building },
    { id: "careers", label: "شغل و رزومه", icon: Briefcase },
    { id: "education", label: "آموزش و مدرک", icon: GraduationCap },
    { id: "healthcare", label: "بهداشت و درمان", icon: HeartPulse },
    { id: "family_seniors", label: "خانواده و ارث", icon: Baby },
    { id: "business_b2b", label: "تجارت و شرکت SL", icon: Building2 },
    { id: "lifestyle_tourism", label: "اصناف و تورها", icon: UtensilsCrossed },
    { id: "services", label: "چک‌لیست اقامت", icon: FileCheck },
    { id: "community", label: "جامعه و گفتگو", icon: Users },
    { id: "tools", label: "ابزارها و صرافی", icon: Wrench },
  ];

  const isSecondaryActive =
    !activeArticleObj &&
    secondaryNavLinks.some((item) => item.id === activeSection);

  /* ================================================================ */
  /*  Render                                                          */
  /* ================================================================ */

  return (
    <div
      className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans selection:bg-red-500/10 selection:text-red-700"
      dir="rtl"
      lang="fa"
    >
      {/* ==================== Points Notification ==================== */}
      <AnimatePresence>
        {pointsNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            role="status"
            aria-live="polite"
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-amber-500/30 text-amber-400 font-extrabold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-2"
          >
            <span>{pointsNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== Slim News Tracker Banner (Above Menu) ==================== */}
      {currentTrackerArticle && (
        <div
          aria-label="News tracker"
          onMouseEnter={() => setIsNewsTrackerPaused(true)}
          onMouseLeave={() => setIsNewsTrackerPaused(false)}
          className="bg-slate-950 text-slate-100 border-b border-slate-800 relative z-50"
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
            {/* Label */}
            <div className="flex items-center gap-2 shrink-0">
              <span
                dir="ltr"
                className="bg-red-600 text-white text-[10px] font-black tracking-wide px-2 py-0.5 rounded whitespace-nowrap"
              >
                News tracker
              </span>
            </div>

            {/* Sliding Article Track */}
            <div className="flex-1 min-w-0 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.a
                  key={currentTrackerArticle.id}
                  href={`/${currentTrackerArticle.slug}`}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  onClick={(e) => {
                    e.preventDefault();
                    openArticlePage(currentTrackerArticle.slug);
                  }}
                  className="w-full text-right flex items-center gap-2 text-[11px] sm:text-xs font-bold text-slate-200 hover:text-amber-300 transition-colors cursor-pointer truncate"
                >
                  <span className="text-amber-400 font-black shrink-0 hidden sm:inline">
                    [{currentTrackerArticle.category}]
                  </span>
                  <span className="truncate">{currentTrackerArticle.title}</span>
                </motion.a>
              </AnimatePresence>
            </div>

            {/* Compact Slider Controls */}
            <div className="flex items-center gap-1 shrink-0" dir="ltr">
              <span className="text-[10px] font-mono text-slate-400 tabular-nums hidden sm:inline mr-1">
                {newsTrackerIndex + 1}/{allStandaloneArticles.length}
              </span>
              <button
                type="button"
                aria-label="خبر قبلی"
                onClick={() =>
                  setNewsTrackerIndex(
                    (prev) =>
                      (prev - 1 + allStandaloneArticles.length) %
                      allStandaloneArticles.length
                  )
                }
                className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label={isNewsTrackerPaused ? "پخش اسلایدر اخبار" : "توقف اسلایدر اخبار"}
                onClick={() => setIsNewsTrackerPaused((prev) => !prev)}
                className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-amber-400 transition-colors cursor-pointer"
              >
                {isNewsTrackerPaused ? (
                  <Play className="w-3 h-3" />
                ) : (
                  <Pause className="w-3 h-3" />
                )}
              </button>
              <button
                type="button"
                aria-label="خبر بعدی"
                onClick={() =>
                  setNewsTrackerIndex(
                    (prev) => (prev + 1) % allStandaloneArticles.length
                  )
                }
                className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== Header (Clean Minimal Editorial Bar) ==================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        {isMoreMenuOpen && (
          <div
            className="fixed inset-0 z-30"
            aria-hidden="true"
            onClick={() => setIsMoreMenuOpen(false)}
          />
        )}

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 lg:gap-6 relative z-40">
          {/* Zone 1: Clean Brand Lockup */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection("home");
            }}
            className="flex items-center gap-2 lg:gap-2.5 shrink-0 cursor-pointer group"
          >
            <img
              src={spainIranLogo}
              alt="لوگوی اسپانیانشین"
              className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white border border-slate-200 object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="font-black text-sm lg:text-base text-slate-950 tracking-tight whitespace-nowrap group-hover:text-red-600 transition-colors">
              اسپانیا‌نشین
            </span>
          </a>

          {/* Zone 2: Ordered Primary Nav (قبل از داشبورد) */}
          <nav
            className="hidden md:flex items-center gap-3 lg:gap-5 xl:gap-6"
            aria-label="ناوبری اصلی"
          >
            {[
              { id: "home", label: "خانه" },
              { id: "about", label: "درباره ما" },
              { id: "spain", label: "اسپانیا" },
              { id: "immigration", label: "خدمات مهاجرتی" },
              { id: "admin_cita", label: "خدمات اداری" },
            ].map((link) => {
              const active = !activeArticleObj && activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={SECTION_TO_PERSIAN_PATH[link.id] || "/"}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(link.id);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-[11.5px] lg:text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? "font-black text-red-600 after:content-[''] after:absolute after:inset-x-0 after:-bottom-[18px] after:h-[2px] after:bg-red-600"
                      : "font-bold text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}

            {/* سایر بخش‌ها */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsMoreMenuOpen((prev) => !prev)}
                aria-expanded={isMoreMenuOpen}
                aria-haspopup="menu"
                className={`relative py-1 text-[11.5px] lg:text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors flex items-center gap-1 ${
                  isSecondaryActive || isMoreMenuOpen
                    ? "font-black text-red-600"
                    : "font-bold text-slate-600 hover:text-slate-950"
                }`}
              >
                <span>سایر بخش‌ها</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    isMoreMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isMoreMenuOpen && (
                <div
                  role="menu"
                  className="absolute top-full right-0 mt-4 w-[440px] bg-white rounded-2xl border border-slate-200 shadow-xl p-4 z-50 text-right space-y-3"
                >
                  <div className="grid grid-cols-2 gap-1.5">
                    {secondaryNavLinks.map((item) => {
                      const Icon = item.icon;
                      const active =
                        !activeArticleObj && activeSection === item.id;
                      return (
                        <a
                          key={item.id}
                          role="menuitem"
                          href={SECTION_TO_PERSIAN_PATH[item.id] || "/"}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToSection(item.id);
                          }}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? "bg-red-50 text-red-700 font-black"
                              : "text-slate-700 hover:bg-slate-50 hover:text-slate-950 font-bold"
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 ${
                              active ? "text-red-600" : "text-slate-400"
                            }`}
                          />
                          <span className="truncate">{item.label}</span>
                        </a>
                      );
                    })}
                  </div>
                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500 px-1">
                    <span>امتیاز فعالیت شما در پرتال:</span>
                    <span className="font-mono font-black text-slate-900 tabular-nums">
                      {espanaPoints} SP
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* تماس با ما */}
            <a
              href={SECTION_TO_PERSIAN_PATH.contact}
              onClick={(e) => {
                e.preventDefault();
                navigateToSection("contact");
              }}
              aria-current={
                !activeArticleObj && activeSection === "contact"
                  ? "page"
                  : undefined
              }
              className={`relative py-1 text-[11.5px] lg:text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                !activeArticleObj && activeSection === "contact"
                  ? "font-black text-red-600 after:content-[''] after:absolute after:inset-x-0 after:-bottom-[18px] after:h-[2px] after:bg-red-600"
                  : "font-bold text-slate-600 hover:text-slate-950"
              }`}
            >
              تماس با ما
            </a>
          </nav>

          {/* Zone 3: داشبورد + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={SECTION_TO_PERSIAN_PATH.dashboard}
              onClick={(e) => {
                e.preventDefault();
                navigateToSection("dashboard");
              }}
              aria-current={
                !activeArticleObj && activeSection === "dashboard"
                  ? "page"
                  : undefined
              }
              className={`px-3 lg:px-4 py-1.5 lg:py-2 rounded-lg text-xs font-black transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !activeArticleObj && activeSection === "dashboard"
                  ? "bg-red-600 text-white"
                  : "bg-slate-950 hover:bg-red-600 text-white"
              }`}
            >
              داشبورد
            </a>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 max-h-[75vh] overflow-y-auto space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "home", label: "خانه" },
                { id: "about", label: "درباره ما" },
                { id: "spain", label: "اسپانیا" },
                { id: "immigration", label: "خدمات مهاجرتی" },
                { id: "admin_cita", label: "خدمات اداری" },
                { id: "contact", label: "تماس با ما" },
                { id: "dashboard", label: "داشبورد" },
              ].map((link) => {
                const active = !activeArticleObj && activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={SECTION_TO_PERSIAN_PATH[link.id] || "/"}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection(link.id);
                    }}
                    className={`px-3 py-2.5 rounded-xl text-xs font-black text-right cursor-pointer transition-colors ${
                      active
                        ? "bg-slate-950 text-white"
                        : "bg-slate-50 text-slate-800 hover:bg-slate-100"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-1.5">
              {secondaryNavLinks.map((item) => {
                const Icon = item.icon;
                const active = !activeArticleObj && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={SECTION_TO_PERSIAN_PATH[item.id] || "/"}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection(item.id);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-right cursor-pointer transition-colors ${
                      active
                        ? "bg-red-50 text-red-700 font-black"
                        : "text-slate-600 hover:bg-slate-50 font-bold"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* ==================== Main ==================== */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full space-y-9">
        {/* ==================== Persistent Hero Section (Top of All Pages) ==================== */}
        <section
          className="rounded-3xl border border-slate-800 bg-slate-950 text-white shadow-xl overflow-hidden text-right"
          aria-label="معرفی پورتال اسپانیا‌نشین"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* ستون محتوا و فراخوان اقدام */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-400">
                  <span>اسپانیا‌نشین</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span dir="ltr" className="font-mono text-slate-300">
                    Spain-iran.ir
                  </span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-slate-400">به‌روزرسانی پاییز ۱۴۰۵</span>
                </div>

                {activeSection === "home" && !activeArticleObj ? (
                  <h1 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-black leading-[1.3] text-white [text-wrap:balance]">
                    مرجع هوشمند مهاجرت، اقامت و زندگی در{" "}
                    <span className="text-amber-400">اسپانیا</span>
                  </h1>
                ) : (
                  <p className="text-2xl sm:text-3xl lg:text-[2.15rem] font-black leading-[1.3] text-white [text-wrap:balance]">
                    مرجع هوشمند مهاجرت، اقامت و زندگی در{" "}
                    <span className="text-amber-400">اسپانیا</span>
                  </p>
                )}

                <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed max-w-xl">
                  از دریافت اولین شماره NIE و کارت فیزیکی TIE تا محاسبه دقیق
                  مالیات IRPF، قانون بکهام، رزرو نوبت Cita Previa و انتخاب
                  شهر — راهنمای مستند به قوانین رسمی دولت اسپانیا برای
                  فارسی‌زبانان.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={SECTION_TO_PERSIAN_PATH.admin_cita}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("admin_cita");
                    }}
                    className={`px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-black transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                      !activeArticleObj && activeSection === "admin_cita"
                        ? "bg-red-500 ring-2 ring-amber-400/60"
                        : "bg-red-600 hover:bg-red-500"
                    }`}
                  >
                    <span>مدارک اقامت و فرم‌های PDF</span>
                    <ArrowRight className="w-4 h-4 -scale-x-100" />
                  </a>

                  <a
                    href={SECTION_TO_PERSIAN_PATH.nomad}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("nomad");
                    }}
                    className={`px-5 py-3 rounded-xl border text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      !activeArticleObj && activeSection === "nomad"
                        ? "bg-white/20 border-amber-400 text-amber-300"
                        : "bg-white/10 hover:bg-white/15 border-white/15"
                    }`}
                  >
                    بررسی ویزای دیجیتال نومد
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-bold text-slate-400 pt-1">
                  <span className="text-slate-500">دسترسی سریع:</span>
                  <a
                    href={SECTION_TO_PERSIAN_PATH.finance_tax}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("finance_tax");
                    }}
                    className={`hover:text-amber-400 hover:underline transition-colors cursor-pointer ${
                      !activeArticleObj && activeSection === "finance_tax"
                        ? "text-amber-400 underline"
                        : ""
                    }`}
                  >
                    محاسبه مالیات و بکهام
                  </a>
                  <span aria-hidden="true" className="text-slate-700">/</span>
                  <a
                    href={SECTION_TO_PERSIAN_PATH.immigration}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("immigration");
                    }}
                    className={`hover:text-amber-400 hover:underline transition-colors cursor-pointer ${
                      !activeArticleObj && activeSection === "immigration"
                        ? "text-amber-400 underline"
                        : ""
                    }`}
                  >
                    انواع ویزا و اقامت
                  </a>
                  <span aria-hidden="true" className="text-slate-700">/</span>
                  <a
                    href={SECTION_TO_PERSIAN_PATH.services}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("services");
                    }}
                    className={`hover:text-amber-400 hover:underline transition-colors cursor-pointer ${
                      !activeArticleObj && activeSection === "services"
                        ? "text-amber-400 underline"
                        : ""
                    }`}
                  >
                    چک‌لیست ۱۰۰ روز اول
                  </a>
                </div>
              </div>
            </div>

            {/* ستون تصویر شاخص اسپانیا */}
            <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px] lg:min-h-full bg-slate-900 overflow-hidden">
              <img
                src="/assets/hero-madrid-spain-2026.webp"
                alt="نمای معماری خیابان گران ویا و ساختمان متروپلیس مادرید، اسپانیا"
                width={1376}
                height={768}
                fetchPriority="high"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover block"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-bold text-slate-200 pointer-events-none">
                <span dir="ltr" className="font-mono text-amber-300">
                  Gran Vía · Madrid, España
                </span>
                <span className="text-slate-300">
                  منابع رسمی BOE و Inclusión
                </span>
              </div>
            </div>
          </div>

          {/* نوار دسترسی سریع ۴ ماژول کلیدی در پایین Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-800 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-slate-800 bg-slate-900/60">
            {[
              {
                num: "۰۱",
                title: "اداری، NIE و Cita Previa",
                sub: "فرم‌های EX-15، EX-17 و Tasa 790",
                target: "admin_cita",
              },
              {
                num: "۰۲",
                title: "ویزای دیجیتال نومد",
                sub: "قانون Ley 14/2013 و همراه خانواده",
                target: "nomad",
              },
              {
                num: "۰۳",
                title: "مالیات و قانون بکهام",
                sub: "محاسبه IRPF، مدل ۱۰۰ و حساب بانکی",
                target: "finance_tax",
              },
              {
                num: "۰۴",
                title: "مسکن و استقرار شهری",
                sub: "اجاره خانه، پادرون و مقایسه شهرها",
                target: "housing",
              },
            ].map((item) => {
              const isItemActive =
                !activeArticleObj && activeSection === item.target;
              return (
                <a
                  key={item.target}
                  href={SECTION_TO_PERSIAN_PATH[item.target] || "/"}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(item.target);
                  }}
                  className={`p-4 sm:px-5 text-right transition-colors cursor-pointer flex items-center justify-between gap-3 group ${
                    isItemActive
                      ? "bg-white/[0.08]"
                      : "hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div
                      className={`text-xs font-black transition-colors truncate ${
                        isItemActive
                          ? "text-amber-400"
                          : "text-white group-hover:text-amber-400"
                      }`}
                    >
                      <span className="font-mono text-amber-400 ml-1.5 tabular-nums">
                        {item.num}.
                      </span>
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-400 font-semibold truncate">
                      {item.sub}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-3.5 h-3.5 -scale-x-100 shrink-0 transition-colors ${
                      isItemActive
                        ? "text-amber-400"
                        : "text-slate-500 group-hover:text-amber-400"
                    }`}
                  />
                </a>
              );
            })}
          </div>
        </section>

        {/* ============ ACTIVE PAGE VIEW (ALWAYS BELOW HERO) ============ */}
        <div id="page-content-anchor" className="scroll-mt-20 space-y-6">
          {/* ============ STANDALONE ARTICLE / CITY SEO PAGE ============ */}
          {activeArticleObj ? (
            <ArticleDetailPage
              article={activeArticleObj}
              allArticles={allStandaloneArticles}
              onSelectArticle={(slug) => openArticlePage(slug)}
              onBack={() => closeArticlePage()}
              onNavigateSection={(sectionId) => navigateToSection(sectionId)}
            />
          ) : (
            <>
              {/* ============ DEDICATED PAGE BREADCRUMB & HEADER ============ */}
              {activeSection !== "home" && (
                <section className="bg-white rounded-2xl border border-slate-200 px-5 py-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-right">
                  <div className="space-y-1">
                    <nav
                      aria-label="مسیر صفحه"
                      className="flex items-center gap-1.5 text-[11px] font-bold text-slate-500"
                    >
                      <a
                        href="/"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateToSection("home");
                        }}
                        className="hover:text-red-600 transition-colors"
                      >
                        خانه
                      </a>
                      <span aria-hidden="true">/</span>
                      <span className="text-slate-900 font-black">
                        {(PAGE_SEO_META[activeSection] || PAGE_SEO_META.home).breadcrumb}
                      </span>
                    </nav>
                    {activeSection !== "admin_cita" &&
                      activeSection !== "business_b2b" && (
                        <>
                          <h1 className="text-lg sm:text-xl font-black text-slate-900">
                            {(PAGE_SEO_META[activeSection] || PAGE_SEO_META.home).h1}
                          </h1>
                          <p className="text-xs text-slate-500 font-semibold">
                            {(PAGE_SEO_META[activeSection] || PAGE_SEO_META.home).subtitle}
                          </p>
                        </>
                      )}
                  </div>

                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("home");
                    }}
                    className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black transition-colors"
                  >
                    <Home className="w-3.5 h-3.5" />
                    <span>بازگشت به خانه</span>
                  </a>
                </section>
              )}

              {/* ============ HOME ============ */}
              {activeSection === "home" && (
            <div className="space-y-9 animate-fade-in text-right">
            {/* ============ Spanish Cities Quick Access ============ */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-red-500" />
                    <span>شهرهای کلیدی اسپانیا برای مهاجران</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-semibold mt-1">
                    راهنمای تحلیلی اختصاصی هر شهر در سال ۲۰۲۶: اجاره، مالیات منطقه‌ای، بازار کار و مقایسه با اروپا
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 self-start sm:self-auto">
                  ۶ راهنمای اختصاصی شهر
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SPAIN_CITIES.map((city, idx) => {
                  const citySlug = CITY_ID_TO_ARTICLE_SLUG[city.id];
                  return (
                    <motion.a
                      key={city.id}
                      href={citySlug ? `/${citySlug}` : "/اسپانیا"}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      aria-label={`مطالعه صفحه راهنمای اختصاصی مهاجرت و زندگی در ${city.name}`}
                      onClick={(e) => {
                        if (citySlug) {
                          e.preventDefault();
                          openArticlePage(citySlug);
                        }
                      }}
                      className="group relative rounded-2xl overflow-hidden border border-slate-200 hover:border-red-300 hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between bg-white"
                    >
                      <div>
                        <div className="relative h-40 overflow-hidden bg-slate-100">
                          <img
                            src={city.image}
                            alt={`نمای شهر ${city.name} در ${city.province} اسپانیا`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src =
                                "/assets/hero-madrid-spain-2026.webp";
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                          <div className="absolute bottom-3 right-3 text-white">
                            <h4 className="font-black text-base">{city.name}</h4>
                            <span className="text-[10px] text-amber-300 font-mono">
                              {city.province}
                            </span>
                          </div>
                        </div>
                        <div className="p-4 space-y-2 bg-white">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-500 font-bold">
                              اجاره ماهانه:
                            </span>
                            <span className="font-mono font-black text-red-600">
                              {city.averageRent}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-slate-500 font-bold">
                              جمعیت:
                            </span>
                            <span className="font-mono font-black text-slate-800">
                              {city.population}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100">
                            {city.highlights.map((h, i) => (
                              <span
                                key={i}
                                className="text-[9.5px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-bold"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="px-4 py-3 bg-slate-50 group-hover:bg-red-50/40 border-t border-slate-100 flex items-center justify-between text-[11px] font-black text-red-600 transition-colors">
                        <span className="flex items-center gap-1.5">
                          <span>مطالعه صفحه کامل شهر</span>
                          <ArrowRight className="w-3.5 h-3.5 -scale-x-100 group-hover:-translate-x-0.5 transition-transform" />
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          ۲۰۲۶ SEO Guide
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </section>

            {/* ============ 15 Super-App Modules ============ */}
            <section
              className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6"
              aria-label="۱۵ ماژول اصلی سوپراپ"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-black border border-red-200">
                    <Sparkles className="w-3.5 h-3.5 text-red-600" />
                    <span>
                      سوپراپ جامع اسپانیانشین (۱۵ ماژول کاربردی و بومی‌سازی‌شده)
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    دسترسی مستقیم به صفحات اختصاصی خدمات اداری، شغلی، مالی و
                    اجتماعی
                  </h3>
                </div>
                <span className="text-xs font-mono font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                  15 Dedicated Hubs
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[
                  {
                    id: "admin_cita",
                    title: "۱. اداری، Cita و NIE/TIE",
                    desc: "رزرو وقت Cita Previa پلیس، راهنمای پادرون، مترجمان Jurado، تابعیت و پناهندگی.",
                    icon: Calendar,
                    badge: "Extranjería",
                    color: "text-indigo-600 bg-indigo-50 border-indigo-200",
                  },
                  {
                    id: "careers",
                    title: "۲. کاریابی، رزومه و ATS",
                    desc: "تخته شغل تخصصی، بهینه‌ساز رزومه اروپایی، شبیه‌ساز مصاحبه و راهنمای Autónomo.",
                    icon: Briefcase,
                    badge: "Empleo",
                    color: "text-blue-600 bg-blue-50 border-blue-200",
                  },
                  {
                    id: "finance_tax",
                    title: "۳. مالیات، بکهام و بانک",
                    desc: "محاسبه‌گر Beckham Law ۲۴٪، مدل‌های ۱۰۰/۳۰۳/۷۲۰، افتتاح حساب و بیمه‌ها.",
                    icon: Coins,
                    badge: "Hacienda",
                    color: "text-emerald-600 bg-emerald-50 border-emerald-200",
                  },
                  {
                    id: "housing",
                    title: "۴. مسکن، اجاره و خدمات",
                    desc: "بانک خانه و اتاق، حقوق مستأجر طبق LAU، فنی‌کاران و اسباب‌کشی فارسی‌زبان.",
                    icon: Building,
                    badge: "Piso & LAU",
                    color: "text-amber-600 bg-amber-50 border-amber-200",
                  },
                  {
                    id: "education",
                    title: "۵. آموزش و معادل‌سازی",
                    desc: "مراحل Homologación، تمرین CCSE و DELE، پذیرش دانشگاه‌های اسپانیا.",
                    icon: GraduationCap,
                    badge: "Homologación",
                    color: "text-teal-600 bg-teal-50 border-teal-200",
                  },
                  {
                    id: "healthcare",
                    title: "۷. بهداشت، درمان و پزشکان",
                    desc: "دایرکتوری پزشکان و روانشناسان ایرانی، رزرو مترجم پزشکی و کارت TSI.",
                    icon: HeartPulse,
                    badge: "Médicos",
                    color: "text-rose-600 bg-rose-50 border-rose-200",
                  },
                  {
                    id: "family_seniors",
                    title: "۶ و ۸. خانواده و بازنشستگی",
                    desc: "مدارس دولتی و Concertado، مهدکودک، سنوات بازنشستگی و ارث و وصیت‌نامه.",
                    icon: Baby,
                    badge: "Familia",
                    color: "text-pink-600 bg-pink-50 border-pink-200",
                  },
                  {
                    id: "business_b2b",
                    title: "۱۰. تجارت و ثبت شرکت SL",
                    desc: "تاسیس SL، اخذ NIF، ترخیص گمرکی Aduanas، کد EORI و نمایشگاه‌های IFEMA.",
                    icon: Building2,
                    badge: "Empresa SL",
                    color: "text-cyan-600 bg-cyan-50 border-cyan-200",
                  },
                  {
                    id: "lifestyle_tourism",
                    title: "۱۲-۱۵. اصناف و پارتنری",
                    desc: "سوپرمارکت‌ها و رستوران‌های ایرانی، تورها، Pareja de Hecho و باشگاه‌های ورزشی.",
                    icon: UtensilsCrossed,
                    badge: "Bazaar",
                    color: "text-orange-600 bg-orange-50 border-orange-200",
                  },
                  {
                    id: "nomad",
                    title: "کیس ویزای نومد ۲۰۲۶",
                    desc: "آماده‌سازی مدارک ۱۱ مرحله‌ای، ماتریس ۲۴ سند، نوار پیشرفت و خروجی PDF وقت سفارت.",
                    icon: Laptop,
                    badge: "Digital Nomad",
                    color: "text-purple-600 bg-purple-50 border-purple-200",
                  },
                  {
                    id: "community",
                    title: "جامعه، همسفری و گفتگو",
                    desc: "تالار گفتگو، ثبت و جستجوی همسفر (Carpool)، گالری رویدادها و تخفیف‌های ویژه.",
                    icon: Users,
                    badge: "Foro",
                    color: "text-slate-700 bg-slate-100 border-slate-300",
                  },
                  {
                    id: "tools",
                    title: "ابزارها و صرافی لحظه‌ای",
                    desc: "نرخ آنلاین یورو و ارزها، رادار محله‌ها، محاسبه‌گر هزینه‌های زندگی و دستیار هوشمند.",
                    icon: Wrench,
                    badge: "Herramientas",
                    color: "text-amber-700 bg-amber-50 border-amber-300",
                  },
                ].map((mod, idx) => {
                  const Icon = mod.icon;
                  return (
                    <motion.a
                      key={mod.id}
                      href={SECTION_TO_PERSIAN_PATH[mod.id] || "/"}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToSection(mod.id);
                      }}
                      className="p-5 rounded-2xl border border-slate-200 hover:border-red-300 hover:shadow-lg transition-all cursor-pointer bg-slate-50/50 hover:bg-white flex flex-col justify-between group text-right"
                      aria-label={`ورود به ماژول ${mod.title}`}
                    >
                      <div className="space-y-3 w-full">
                        <div className="flex items-center justify-between">
                          <div className={`p-2.5 rounded-xl border ${mod.color}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-[10px] font-mono font-bold text-slate-400 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                            {mod.badge}
                          </span>
                        </div>
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 group-hover:text-red-600 transition-colors">
                          {mod.title}
                        </h4>
                        <p className="text-[11px] text-slate-500 font-semibold leading-relaxed line-clamp-3">
                          {mod.desc}
                        </p>
                      </div>

                      <div className="w-full pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-xs font-black text-slate-700 group-hover:text-red-600 transition-colors">
                        <span>ورود به صفحه اختصاصی</span>
                        <ArrowRight className="w-3.5 h-3.5 -scale-x-100 group-hover:-translate-x-1 transition-transform" />
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </section>

            {/* ============ Digital Nomad Callout ============ */}
            <section className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 md:p-8 border border-purple-500/20 shadow-xl relative overflow-hidden">
              <div
                className="absolute inset-0 opacity-10 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1200&q=80&auto=format&fit=crop)",
                }}
                aria-hidden="true"
              />
              <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-400/30 px-3 py-1 rounded-full text-xs font-black text-amber-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>
                      سامانه جدید: پرتال ویزای دیجیتال نومد اسپانیا ۲۰۲۶
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-black text-white">
                    آماده‌سازی مدارک، چک‌لیست ۲۴ سند، محاسبه‌گر درآمد ۲۰۲۶ و
                    دانلود نسخه رسمی
                  </h3>
                  <p className="text-xs text-slate-300 font-medium leading-relaxed max-w-2xl">
                    سامانه هوشمند آماده‌سازی پرونده با راهنمای گام‌به‌گام ۱۱
                    مرحله‌ای، نوار پیشرفت درصد تکمیل، چک‌لیست رسمی ۲۴ سند،
                    ممیزی مدارک و امکان دانلود و چاپ نسخه PDF رسمی وقت سفارت.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={SECTION_TO_PERSIAN_PATH.nomad}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection("nomad");
                    }}
                    className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs px-6 py-3.5 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
                  >
                    <span>مشاهده پرونده و چک‌لیست ۱۱ مرحله‌ای</span>
                    <ArrowRight className="w-4 h-4 -scale-x-100" />
                  </a>
                </div>
              </div>
            </section>

            {/* ============ News Magazine Slider ============ */}
            <section
              className="space-y-6 bg-gradient-to-b from-white to-slate-50/50 rounded-3xl border border-slate-200 p-6 md:p-8 shadow-md relative overflow-hidden"
              aria-label="مجله و اخبار نبض اسپانیا"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 via-amber-400 to-red-600" />

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pt-1 gap-4">
                <div className="text-right">
                  <h3 className="font-black text-slate-800 text-lg flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-red-500" />
                    <span>نبض اسپانیا (مجله و اخبار ۲۰۲۶)</span>
                  </h3>
                  <p className="text-xs text-slate-500 font-extrabold mt-0.5">
                    مقالات تحلیلی با صفحات اختصاصی سئو شده، جداول هزینه و مقایسه اروپایی
                  </p>
                </div>

                <div className="flex items-center gap-3.5 self-end sm:self-auto" dir="ltr">
                  <button
                    onClick={() => setIsNewsSliderPlaying(!isNewsSliderPlaying)}
                    aria-label={
                      isNewsSliderPlaying
                        ? "توقف چرخش خودکار"
                        : "شروع چرخش خودکار"
                    }
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[10px] font-extrabold transition-all cursor-pointer ${
                      isNewsSliderPlaying
                        ? "bg-red-50 border-red-200 text-red-600"
                        : "bg-slate-100 border-slate-300 text-slate-600"
                    }`}
                  >
                    {isNewsSliderPlaying ? (
                      <Pause className="w-3 h-3" />
                    ) : (
                      <Play className="w-3 h-3" />
                    )}
                    <span>{isNewsSliderPlaying ? "در حال پخش" : "متوقف"}</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        setArticleSliderIndex(
                          (prev) => (prev - 1 + articles.length) % articles.length
                        )
                      }
                      className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-red-600 transition-all cursor-pointer bg-white active:scale-95"
                      aria-label="خبر قبلی"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span
                      className="text-[11px] font-mono font-black text-slate-500 min-w-[55px] text-center"
                      dir="rtl"
                    >
                      {articleSliderIndex + 1} از {articles.length}
                    </span>
                    <button
                      onClick={() =>
                        setArticleSliderIndex(
                          (prev) => (prev + 1) % articles.length
                        )
                      }
                      className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-red-600 transition-all cursor-pointer bg-white active:scale-95"
                      aria-label="خبر بعدی"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Tracks */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[0, 1, 2, 3].map((offset) => {
                  const targetIndex =
                    (articleSliderIndex + offset) % articles.length;
                  const art = articles[targetIndex];

                  const getCatStyle = (category: string) => {
                    switch (category) {
                      case "خبر جدید":
                        return "bg-gradient-to-l from-red-600 to-orange-500 text-white";
                      case "اخبار و قوانین":
                        return "bg-gradient-to-l from-rose-600 to-pink-500 text-white";
                      case "فریلنسری و دورکاری":
                        return "bg-gradient-to-l from-blue-600 to-cyan-600 text-white";
                      case "تمکن مالی":
                        return "bg-gradient-to-l from-emerald-600 to-teal-500 text-white";
                      case "هشدارهای حقوقی":
                        return "bg-gradient-to-l from-rose-600 to-pink-500 text-white";
                      case "بازار کار و تخصص":
                        return "bg-gradient-to-l from-purple-600 to-indigo-600 text-white";
                      case "مسکن و اجاره":
                        return "bg-gradient-to-l from-amber-600 to-orange-500 text-white";
                      case "هزینه‌های زندگی":
                        return "bg-gradient-to-l from-cyan-600 to-teal-500 text-white";
                      default:
                        return "bg-gradient-to-l from-slate-700 to-slate-900 text-white";
                    }
                  };

                  return (
                    <motion.a
                      key={art.id + "_" + offset + "_" + articleSliderIndex}
                      href={`/${art.slug}`}
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.4, delay: offset * 0.05 }}
                      aria-label={`باز کردن صفحه اختصاصی مقاله: ${art.title}`}
                      onClick={(e) => {
                        e.preventDefault();
                        openArticlePage(art.slug);
                      }}
                      onMouseEnter={() => setIsNewsSliderPlaying(false)}
                      onMouseLeave={() => setIsNewsSliderPlaying(true)}
                      className={`bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-red-500/30 hover:shadow-[0_12px_32px_rgba(239,68,68,0.11)] transition-all duration-300 cursor-pointer flex-col justify-between group h-full relative hover:-translate-y-2 select-none ${
                        offset === 0
                          ? "flex"
                          : offset === 1
                          ? "hidden md:flex"
                          : offset === 2
                          ? "hidden lg:flex"
                          : "hidden xl:flex"
                      }`}
                    >
                      <div>
                        <div className="relative aspect-[16/10.5] overflow-hidden bg-slate-100">
                          <img
                            src={art.imageUrl}
                            alt={art.imageAlt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.src =
                                "/assets/hero-madrid-spain-2026.webp";
                            }}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95 group-hover:brightness-100"
                          />
                          <span
                            className={`absolute top-3 right-3 text-[9px] font-black px-2.5 py-1 rounded-lg ${getCatStyle(
                              art.category
                            )}`}
                          >
                            {art.category}
                          </span>
                        </div>

                        <div className="p-5 text-right space-y-2">
                          <div className="flex items-center justify-end gap-2 text-[10px] text-slate-400 font-extrabold">
                            <span>{art.readTime}</span>
                            {art.dateJalali && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{art.dateJalali}</span>
                              </>
                            )}
                          </div>
                          <h4 className="font-extrabold text-slate-950 text-xs sm:text-[13px] leading-relaxed line-clamp-2 h-11 group-hover:text-red-600 transition-colors">
                            {art.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 font-bold line-clamp-2 leading-relaxed h-10">
                            {art.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="p-3.5 mx-4 mb-4 rounded-xl border border-slate-100 bg-slate-50/50 group-hover:bg-red-50/20 group-hover:border-red-100 text-right flex justify-between items-center text-[10px] text-red-600 font-black transition-all">
                        <span className="flex items-center gap-1 font-extrabold group-hover:translate-x-1 transition-transform">
                          مطالعه صفحه کامل{" "}
                          <ArrowRight className="w-3.5 h-3.5 -scale-x-100" />
                        </span>
                        <span className="text-[9px] text-slate-400">
                          صفحه اختصاصی سئو
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>

              {/* Dots */}
              <div className="flex flex-wrap justify-center items-center gap-1.5 pt-4">
                {articles.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setArticleSliderIndex(idx)}
                    aria-label={`رفتن به خبر شماره ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      articleSliderIndex === idx
                        ? "bg-red-600 w-6"
                        : "bg-slate-200 w-2 hover:bg-slate-300"
                    }`}
                    type="button"
                  />
                ))}
              </div>
            </section>

            {/* ============ Dedicated Portal Pages Directory ============ */}
            <section
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
              aria-label="صفحات اصلی پرتال"
            >
              {[
                {
                  id: "spain",
                  title: "راهنمای کشور اسپانیا",
                  desc: "آشنایی با ۶ شهر کلیدی، قوانین طلایی، ماتریس تطبیقی اقامت و آموزش زبان.",
                  cta: "ورود به صفحه اسپانیا",
                  icon: Globe,
                },
                {
                  id: "about",
                  title: "درباره اسپانیا‌نشین",
                  desc: "رسالت پرتال، روش‌شناسی راستی‌آزمایی قوانین رسمی و شفافیت تحریریه حقوقی.",
                  cta: "مطالعه صفحه درباره ما",
                  icon: ShieldCheck,
                },
                {
                  id: "contact",
                  title: "تماس و پشتیبانی رسمی",
                  desc: "ثبت درخواست مشاوره، تلفن‌های ثابت دفتر، واتساپ، اینستاگرام و ایمیل رسمی.",
                  cta: "ورود به صفحه تماس با ما",
                  icon: PhoneCall,
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.id}
                    href={SECTION_TO_PERSIAN_PATH[card.id] || "/"}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection(card.id);
                    }}
                    className="bg-white rounded-3xl border border-slate-200 hover:border-red-300 hover:shadow-md p-6 transition-all flex flex-col justify-between gap-4 group"
                  >
                    <div className="space-y-2.5">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-400 flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-black text-base text-slate-900 group-hover:text-red-600 transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-black text-red-600 pt-3 border-t border-slate-100">
                      <span>{card.cta}</span>
                      <ArrowRight className="w-4 h-4 -scale-x-100 group-hover:-translate-x-1 transition-transform" />
                    </div>
                  </a>
                );
              })}
            </section>
          </div>
        )}

        {/* ============ ABOUT PAGE (/درباره-ما) ============ */}
        {activeSection === "about" && (
          <AboutPage onNavigate={(sectionId) => navigateToSection(sectionId)} />
        )}

        {/* ============ SPAIN PAGE (/اسپانیا) ============ */}
        {activeSection === "spain" && (
          <SpainCountryPage
            onOpenArticle={(slug) => openArticlePage(slug)}
            onNavigateSection={(sectionId) => navigateToSection(sectionId)}
          />
        )}

        {/* ============ CONTACT PAGE (/تماس-با-ما) ============ */}
        {activeSection === "contact" && (
          <ContactPage
            madridTime={madridTime}
            tehranTime={tehranTime}
            onInquirySubmitted={(pts, reason) => addEspanaPoints(pts, reason)}
          />
        )}

        {/* ============ DASHBOARD PAGE (/داشبورد) ============ */}
        {activeSection === "dashboard" && (
          <DashboardPage
            espanaPoints={espanaPoints}
            onNavigate={(sectionId) => navigateToSection(sectionId)}
          />
        )}

        {/* ============ SERVICES ============ */}
        {activeSection === "services" && (
          <div className="space-y-9 animate-fade-in text-right">
            <ImmigrationSuite
              onChecklistInteract={() =>
                addEspanaPoints(10, "بروزرسانی مدارک تیک‌خورده ویزا")
              }
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
            <ResidenceTracker />
            <TaxCalculator />
          </div>
        )}

        {/* ============ COMMUNITY ============ */}
        {activeSection === "community" && (
          <div className="space-y-9 animate-fade-in text-right">
            <CommunityGallery />
            <CarpoolNetworking />
            <ForumDiscussion
              onPostInteract={() =>
                addEspanaPoints(
                  25,
                  "پاسخ به چالش‌ها و سوالات جامعه ایرانیان"
                )
              }
            />
            <EventsMarketplace />
          </div>
        )}

        {/* ============ TOOLS ============ */}
        {activeSection === "tools" && (
          <div className="space-y-9 animate-fade-in text-right">
            <LocalExperienceMapper />
            <FinancialSmartManager />
            <SEOCenter
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-8">
                <div id="services-directory">
                  <ServiceFinder
                    selectedCity={selectedCity}
                    setSelectedCity={setSelectedCity}
                  />
                </div>
              </div>
              <div className="lg:col-span-4 space-y-8">
                <ExchangeRateBox />
                <AIChatBot />
              </div>
            </div>
          </div>
        )}

        {/* ============ IMMIGRATION (/خدمات-مهاجرتی) ============ */}
        {activeSection === "immigration" && (
          <div className="space-y-9 animate-fade-in text-right">
            <ImmigrationMethods
              onOpenNomadPortal={() => navigateToSection("nomad")}
              onOpenContact={() => navigateToSection("contact")}
            />
          </div>
        )}

        {/* ============ NOMAD ============ */}
        {activeSection === "nomad" && (
          <div className="space-y-9 animate-fade-in text-right">
            <SpainDigitalNomadWorkspace
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 1 ============ */}
        {activeSection === "admin_cita" && (
          <div className="space-y-9 animate-fade-in text-right">
            <AdminImmigrationHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 2 ============ */}
        {activeSection === "careers" && (
          <div className="space-y-9 animate-fade-in text-right">
            <CareerJobsHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 3 ============ */}
        {activeSection === "finance_tax" && (
          <div className="space-y-9 animate-fade-in text-right">
            <FinanceTaxLegalHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 4 ============ */}
        {activeSection === "housing" && (
          <div className="space-y-9 animate-fade-in text-right">
            <HousingLivingHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 5 ============ */}
        {activeSection === "education" && (
          <div className="space-y-9 animate-fade-in text-right">
            <EducationLanguageHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 7 ============ */}
        {activeSection === "healthcare" && (
          <div className="space-y-9 animate-fade-in text-right">
            <HealthcareHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 6 & 8 ============ */}
        {activeSection === "family_seniors" && (
          <div className="space-y-9 animate-fade-in text-right">
            <FamilySeniorsHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULE 10 ============ */}
        {activeSection === "business_b2b" && (
          <div className="space-y-9 animate-fade-in text-right">
            <BusinessTradeHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}

        {/* ============ MODULES 12-15 ============ */}
        {activeSection === "lifestyle_tourism" && (
          <div className="space-y-9 animate-fade-in text-right">
            <TourismLifestyleHub
              onPointsAdded={(pts, reason) => addEspanaPoints(pts, reason)}
            />
          </div>
        )}
            </>
          )}
        </div>
      </main>

      {/* ==================== Footer ==================== */}
      <footer className="bg-[#0b0f1a] border-t border-slate-800 text-slate-300 mt-24 pt-16 pb-8 rounded-t-[2.5rem] relative overflow-hidden shadow-[0_-12px_40px_rgba(0,0,0,0.15)]">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-yellow-500 to-red-600" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 pb-12 border-b border-slate-800">
            {/* Brand */}
            <div className="col-span-12 md:col-span-6 lg:col-span-4 flex flex-col space-y-4 text-right">
              <div className="flex items-center gap-4">
                <img
                  src={spainIranLogo}
                  className="w-16 h-16 rounded-full bg-white p-0.5 border-2 border-red-500/30 object-contain shadow-2xl hover:rotate-6 hover:scale-105 transition-all duration-500 shrink-0"
                  alt="لوگوی اسپانیانشین"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-black text-xl text-white tracking-tight">
                    اسپانیانشین
                  </h4>
                  <span className="text-[11px] text-amber-500 font-bold block mt-0.5">
                    درگاه خدمات هوشمند و زندگی ایرانیان اسپانیا
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                مرجع ردیابی آنلاین پرونده‌های قانونی، محاسبات مالیاتی، آکادمی
                بقای زبان بومی و اشتراک‌گذاری ایمن تجارب دست‌اول زندگی در
                شبه‌جزیره ایبریا برای مهاجران و هموطنان گرامی.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full font-black">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  قوانین تأییدشده ۲۰۲۶
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10px] bg-red-500/10 text-red-200 border border-red-500/20 px-2.5 py-1 rounded-full font-black">
                  مستقل و کاملاً صنفی
                </span>
              </div>
            </div>

            {/* Contact */}
            <div className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4 flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500">
                  <PhoneCall className="w-3.5 h-3.5" />
                </span>
                <span>ارتباط با ما</span>
              </h5>

              <div className="space-y-3 text-xs font-semibold">
                <div className="space-y-2 bg-white/[0.01] border border-slate-800/60 p-3.5 rounded-2xl">
                  <span className="text-[10px] text-amber-500 block font-black mb-1.5">
                    📞 تلفن‌های دفتر ایران:
                  </span>
                  {["02191693955", "02188073287", "02188095702"].map(
                    (phone, i) => (
                      <a
                        key={i}
                        href={`tel:${phone}`}
                        className="flex items-center justify-between bg-slate-950/50 border border-slate-800 hover:border-amber-500/30 hover:bg-slate-900/80 px-2.5 py-1.5 rounded-xl transition-all group"
                      >
                        <span className="text-[9.5px] text-slate-500 font-bold group-hover:text-amber-400">
                          تلفن {i + 1}
                        </span>
                        <span className="text-amber-400 font-extrabold font-mono">
                          {phone}
                        </span>
                      </a>
                    )
                  )}
                </div>

                <div className="space-y-2 bg-white/[0.01] border border-slate-800/60 p-3.5 rounded-2xl">
                  <span className="text-[10px] text-amber-500 block font-black mb-1.5">
                    💬 پیام‌رسان‌ها:
                  </span>
                  <a
                    href="https://instagram.com/spaina.neshin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-slate-950/50 border border-slate-800 p-2.5 rounded-xl hover:border-pink-500/30 transition-all"
                  >
                    <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                      <Instagram className="w-3.5 h-3.5 text-pink-500" />
                      <span>اینستاگرام:</span>
                    </span>
                    <span className="font-mono text-amber-400 font-bold">
                      @spaina.neshin
                    </span>
                  </a>
                  <a
                    href="https://wa.me/989306229790"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-slate-950/50 border border-slate-800 p-2.5 rounded-xl hover:border-emerald-500/30 transition-all"
                  >
                    <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                      <span>واتساپ (ایران):</span>
                    </span>
                    <span className="font-mono text-amber-400 font-bold">
                      09306229790
                    </span>
                  </a>
                  <a
                    href="https://Spain-iran.ir"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between bg-slate-950/50 border border-slate-800 p-2.5 rounded-xl hover:border-amber-500/30 transition-all"
                  >
                    <span className="flex items-center gap-1.5 text-slate-300 font-bold">
                      <Globe className="w-3.5 h-3.5 text-amber-400" />
                      <span>وب‌سایت رسمی:</span>
                    </span>
                    <span className="font-mono text-amber-400 font-bold" dir="ltr">
                      Spain-iran.ir
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Clocks */}
            <div className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4 text-amber-500" />
                <span>ساعت زنده پایتخت‌ها</span>
              </h5>
              <p className="text-[11px] text-slate-400 mb-4 font-semibold">
                اطلاع سریع از تفاوت ساعت جهت تسهیل ارتباطات اداری و خانوادگی:
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3.5 bg-white/[0.02] border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center text-center">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-base">🇪🇸</span>
                    <span className="text-xs text-slate-300 font-extrabold">
                      مادرید
                    </span>
                  </div>
                  <span className="font-mono text-xl sm:text-2xl font-black tracking-wider text-amber-400">
                    {madridTime || "00:00"}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold mt-1">
                    CET
                  </span>
                </div>
                <div className="p-3.5 bg-white/[0.02] border border-slate-800/80 rounded-2xl flex flex-col items-center justify-center text-center">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="text-base">🇮🇷</span>
                    <span className="text-xs text-slate-300 font-extrabold">
                      تهران
                    </span>
                  </div>
                  <span className="font-mono text-xl sm:text-2xl font-black tracking-wider text-emerald-400">
                    {tehranTime || "00:00"}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold mt-1">
                    IRST
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-span-12 md:col-span-6 lg:col-span-2 flex flex-col text-right">
              <h5 className="font-extrabold text-sm text-slate-100 mb-4">
                ابزارهای کلیدی
              </h5>
              <div className="flex flex-col space-y-2.5 text-xs font-bold text-slate-400">
                {[
                  { label: "درباره اسپانیا‌نشین", icon: ShieldCheck, target: "about" },
                  { label: "آشنایی با شهرهای اسپانیا", icon: GraduationCap, target: "spain" },
                  { label: "خدمات مهاجرتی ۲۰۲۶", icon: Globe, target: "immigration" },
                  { label: "خدمات اداری و نوبت‌دهی", icon: FileCheck, target: "admin_cita" },
                  { label: "محاسبه‌گر مالیات و درآمد", icon: Coins, target: "finance_tax" },
                  { label: "تماس با پشتیبانی رسمی", icon: PhoneCall, target: "contact" },
                ].map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.target}
                      href={SECTION_TO_PERSIAN_PATH[link.target] || "/"}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToSection(link.target);
                      }}
                      className="hover:text-amber-500 text-slate-400 transition-colors flex items-center gap-2 cursor-pointer group text-right w-full"
                    >
                      <Icon className="w-3.5 h-3.5 group-hover:text-amber-500" />
                      <span>{link.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="mt-12 pt-10 border-t border-slate-800">
            <div className="bg-white/[0.02] border border-slate-800/60 rounded-[2rem] p-6 sm:p-8 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="text-right space-y-2 max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 text-sm">
                    📬
                  </span>
                  <h4 className="font-extrabold text-white text-base sm:text-lg">
                    اشتراک در خبرنامه مهاجرتی اسپانیانشین
                  </h4>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                  تحولات قوانین مهاجرتی، تمدید اقامت، زمان‌بندی نوبت‌های سفارت و
                  رویدادهای اجتماعی را هفتگی دریافت کنید.
                </p>
              </div>

              <div className="w-full lg:w-auto shrink-0 min-w-[280px] sm:min-w-[420px]">
                {newsletterStatus === "success" ? (
                  <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl text-xs font-bold leading-relaxed text-right">
                    {newsletterMessage}
                  </div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="submit"
                        disabled={newsletterStatus === "submitting"}
                        className="bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-black text-xs px-6 py-3.5 rounded-xl transition-all active:scale-95 cursor-pointer shadow-md disabled:opacity-50 shrink-0 w-full sm:w-auto"
                      >
                        {newsletterStatus === "submitting"
                          ? "در حال عضویت..."
                          : "عضویت در خبرنامه"}
                      </button>
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => {
                          setNewsletterEmail(e.target.value);
                          if (newsletterStatus === "error")
                            setNewsletterStatus("idle");
                        }}
                        placeholder="نشانی ایمیل شما (custom@example.com)"
                        aria-label="نشانی ایمیل"
                        className="flex-grow bg-[#0c1222] border border-slate-800 hover:border-slate-700 focus:border-amber-500/50 rounded-xl px-4 py-3.5 text-xs text-white placeholder:text-slate-500 text-left font-mono focus:outline-none transition-all focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                    {newsletterStatus === "error" && (
                      <p className="text-[11px] text-rose-400 font-bold text-right mr-1">
                        ⚠️ {newsletterMessage}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 border-t border-slate-800">
            <div className="text-center md:text-right">
              <span className="block font-bold text-slate-300">
                اسپانیانشین (درگاه خدمات و همبستگی ایرانیان مقیم اسپانیا)
              </span>
              <span className="block text-[10px] mt-1 font-semibold text-slate-500">
                کلیه حقوق مادی و معنوی محفوظ است © ۲۰۲۴-۲۰۲۶
              </span>
            </div>

            <div className="flex items-center justify-center gap-1 bg-white/[0.02] border border-slate-800/80 px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-400">
              <span>ساخته شده با</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse inline-block" />
              <span>برای همبستگی فارسی‌زبانان عزیز مقیم اسپانیا</span>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="mailto:info@Spain-iran.ir"
                className="hover:text-amber-500 text-slate-400 transition-colors flex items-center gap-1.5 font-bold"
              >
                <Mail className="w-4 h-4 text-slate-500" /> پشتیبانی
              </a>
              <span className="text-slate-800">|</span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="bg-white/5 hover:bg-white/10 text-white rounded-xl px-4 py-2 border border-white/10 transition-all hover:border-amber-500/30 flex items-center gap-1.5 font-extrabold active:scale-95 cursor-pointer"
                aria-label="بازگشت به بالای صفحه"
              >
                <span>بازگشت به بالا</span>
                <ArrowUp className="w-3 h-3 animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Global styles */}
      <style>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 6px;
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </div>
  );
}