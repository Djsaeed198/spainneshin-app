import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Send,
  Bot,
  User,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  Copy,
  Check,
  Trash2,
  ThumbsUp,
  ThumbsDown,
  Volume2,
  ChevronDown,
  ChevronUp,
  FileText,
  Building2,
  CreditCard,
  HeartPulse,
  Briefcase,
  GraduationCap,
  Plane,
  Home,
  Landmark,
  BookOpen,
  Zap,
  Globe,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types & Interfaces                                                */
/* ------------------------------------------------------------------ */

interface ChatMessage {
  role: "user" | "model";
  message: string;
  timestamp?: number;
  id?: string;
}

interface QuickTopic {
  icon: React.ElementType;
  label: string;
  prompt: string;
  color: string;
  category: string;
}

/* ------------------------------------------------------------------ */
/*  Constants – Spanish Immigration Topics 2026                       */
/* ------------------------------------------------------------------ */

const QUICK_TOPICS: QuickTopic[] = [
  {
    icon: Plane,
    label: "ویزای دیجیتال نومد",
    prompt:
      "شرایط کامل ویزای دیجیتال نومد (Nómada Digital) اسپانیا در سال ۲۰۲۶ چیست؟ مدارک، درآمد مورد نیاز و مراحل درخواست را توضیح بده.",
    color: "from-indigo-500/20 to-blue-500/20 border-indigo-400/30 text-indigo-200",
    category: "اقامت",
  },
  {
    icon: Building2,
    label: "ثبت پادرون شهرداری",
    prompt:
      "چگونه ثبت Empadronamiento (پادرون) در شهرداری اسپانیا بگیریم؟ مدارک لازم برای اجاره‌نشین‌ها و اتاق‌نشین‌ها را کامل توضیح بده.",
    color: "from-amber-500/20 to-orange-500/20 border-amber-400/30 text-amber-200",
    category: "پادرون",
  },
  {
    icon: CreditCard,
    label: "دریافت NIE",
    prompt:
      "مراحل دریافت NIE در اسپانیا چیست؟ چه مدارکی لازم است و چگونه از طریق Cita Previa وقت بگیریم؟",
    color: "from-emerald-500/20 to-teal-500/20 border-emerald-400/30 text-emerald-200",
    category: "NIE/TIE",
  },
  {
    icon: HeartPulse,
    label: "کارت درمانی TSI",
    prompt:
      "چگونه کارت TSI (بیمه درمانی عمومی اسپانیا) دریافت کنیم؟ شرایط و مدارک لازم برای مهاجران تازه‌وارد چیست؟",
    color: "from-rose-500/20 to-pink-500/20 border-rose-400/30 text-rose-200",
    category: "درمان",
  },
  {
    icon: Briefcase,
    label: "مالیات فریلنسرها",
    prompt:
      "به عنوان فریلنسر (Autónomo) در اسپانیا چه مالیات‌هایی باید بپردازم؟ مدل 130، مالیات بر ارزش افزوده IVA و سهم تامین اجتماعی را توضیح بده.",
    color: "from-purple-500/20 to-fuchsia-500/20 border-purple-400/30 text-purple-200",
    category: "مالیات",
  },
  {
    icon: GraduationCap,
    label: "تبدیل اقامت دانشجویی",
    prompt:
      "چگونه اقامت دانشجویی (Estancia por Estudios) را به اقامت کاری (Residencia y Trabajo) تبدیل کنیم؟ شرایط و مراحل را توضیح بده.",
    color: "from-cyan-500/20 to-sky-500/20 border-cyan-400/30 text-cyan-200",
    category: "اقامت",
  },
  {
    icon: Home,
    label: "الحاق خانواده",
    prompt:
      "شرایط درخواست Reagrupación Familiar (الحاق خانواده) در اسپانیا چیست؟ حداقل درآمد و مدارک مورد نیاز را توضیح بده.",
    color: "from-lime-500/20 to-green-500/20 border-lime-400/30 text-lime-200",
    category: "خانواده",
  },
  {
    icon: Landmark,
    label: "تابعیت اسپانیا",
    prompt:
      "شرایط دریافت تابعیت اسپانیا (Nacionalidad por Residencia) برای متقاضیان ایرانی چیست؟ آزمون‌های DELE و CCSE و مدت اقامت مورد نیاز را توضیح بده.",
    color: "from-yellow-500/20 to-amber-500/20 border-yellow-400/30 text-yellow-200",
    category: "تابعیت",
  },
];

const CATEGORIES = ["همه", "اقامت", "NIE/TIE", "پادرون", "مالیات", "تابعیت", "خانواده", "درمان"];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function AIChatBot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      message:
        "سلام! 👋 من **حقوق‌یار هوشمند اسپانیانشین** هستم.\n\nمی‌توانم در مورد قوانین اقامت ۲۰۲۶، پادرون شهرداری، ویزای دیجیتال نومد، مالیات فریلنسرها، بیمه درمانی TSI، تابعیت اسپانیا و هر موضوع اداری دیگری راهنمایی‌تان کنم.\n\nسؤال‌تان را بنویسید یا یکی از موضوعات پیشنهادی را انتخاب کنید. ⬇️",
      timestamp: Date.now(),
      id: "welcome",
    },
  ]);
  const [inputText, setInputText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("همه");
  const [showTopics, setShowTopics] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [errorCount, setErrorCount] = useState<number>(0);

  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  /* ------------------------- Handlers ------------------------- */

  const handleSendMessage = useCallback(
    async (textToSend: string) => {
      if (!textToSend.trim() || loading) return;

      const userMsg: ChatMessage = {
        role: "user",
        message: textToSend.trim(),
        timestamp: Date.now(),
        id: `u-${Date.now()}`,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInputText("");
      setLoading(true);
      setShowTopics(false);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: textToSend,
            history: messages.slice(-10), // آخرین ۱۰ پیام برای context
          }),
        });

        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        const replyText =
          data && data.success && data.text
            ? data.text
            : "متأسفانه نتوانستم پاسخ مناسبی تولید کنم. لطفاً سؤال خود را به شکل دیگری بپرسید.";

        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            message: replyText,
            timestamp: Date.now(),
            id: `m-${Date.now()}`,
          },
        ]);
        setErrorCount(0);
      } catch (e) {
        console.error("[AIChatBot]", e);
        setErrorCount((c) => c + 1);
        setMessages((prev) => [
          ...prev,
          {
            role: "model",
            message:
              "⚠️ خطا در اتصال به سرور هوشمند.\n\nلطفاً موارد زیر را بررسی کنید:\n• اتصال اینترنت\n• VPN (در صورت نیاز)\n• یک بار دیگر تلاش کنید",
            timestamp: Date.now(),
            id: `e-${Date.now()}`,
          },
        ]);
      } finally {
        setLoading(false);
        // بازگرداندن فوکوس به input
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    },
    [loading, messages]
  );

  const handleClearChat = useCallback(() => {
    setMessages([
      {
        role: "model",
        message:
          "گفتگو پاکسازی شد. 🧹\n\nمایلید درباره کدام مرحله از اقامت قانونی در اسپانیا صحبت کنیم؟",
        timestamp: Date.now(),
        id: "cleared",
      },
    ]);
    setShowTopics(true);
    setErrorCount(0);
  }, []);

  const handleCopyMessage = useCallback((text: string, id?: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id || null);
    setTimeout(() => setCopiedId(null), 1800);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage(inputText);
      }
    },
    [inputText, handleSendMessage]
  );

  /* ------------------------- Effects ------------------------- */

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  useEffect(() => {
    // فوکوس اولیه روی input
    inputRef.current?.focus();
  }, []);

  /* ------------------------- Filter Topics ------------------------- */

  const filteredTopics =
    selectedCategory === "همه"
      ? QUICK_TOPICS
      : QUICK_TOPICS.filter((t) => t.category === selectedCategory);

  /* ------------------------- Render Helpers ------------------------- */

  const formatTime = (ts?: number) => {
    if (!ts) return "";
    const d = new Date(ts);
    return d.toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  /* ================================================================ */
  /*  Render                                                          */
  /* ================================================================ */

  return (
    <section
      dir="rtl"
      aria-label="چت‌بات هوشمند حقوقیار اسپانیانشین"
      className="bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white rounded-3xl border border-slate-800 shadow-2xl flex flex-col h-[640px] relative overflow-hidden"
    >
      {/* پرچم اسپانیا */}
      <div
        className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-l from-red-600 via-yellow-400 to-red-600 z-10"
        aria-hidden="true"
      />

      {/* هاله‌های تزئینی */}
      <div
        className="absolute -top-20 -right-20 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-20 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* ============ Header ============ */}
      <header className="relative z-10 flex items-center justify-between border-b border-slate-800/80 px-5 py-3.5 pt-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 to-red-700 border border-red-500/40 flex items-center justify-center shadow-lg shadow-red-900/30">
              <Sparkles className="w-5 h-5 text-white animate-pulse" />
            </div>
            <span
              className="absolute -bottom-0.5 -left-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-950 rounded-full"
              aria-label="آنلاین"
            />
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 justify-end">
              <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full font-bold">
                ● آنلاین
              </span>
              <h3 className="font-black text-sm text-slate-100">
                حقوقیار اسپانیانشین
              </h3>
            </div>
            <p className="text-[10px] text-slate-400 font-medium mt-0.5">
              دستیار هوشمند مبتنی بر قوانین ۲۰۲۶ اسپانیا
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShowTopics((s) => !s)}
            className="text-[10px] text-slate-400 hover:text-slate-100 p-2 bg-slate-900/60 rounded-lg border border-slate-800 transition-all active:scale-95 cursor-pointer"
            title={showTopics ? "بستن موضوعات" : "نمایش موضوعات"}
            aria-label="نمایش یا بستن موضوعات پیشنهادی"
          >
            {showTopics ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            onClick={handleClearChat}
            className="text-[10px] text-slate-400 hover:text-red-300 p-2 bg-slate-900/60 rounded-lg border border-slate-800 transition-all active:scale-95 cursor-pointer"
            title="پاک کردن گفتگو"
            aria-label="پاک کردن کل گفتگو"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* ============ Topics Panel ============ */}
      {showTopics && (
        <div className="relative z-10 px-5 pt-3 pb-1 border-b border-slate-800/50">
          {/* Categories */}
          <div
            className="flex flex-wrap gap-1.5 mb-2.5 overflow-x-auto"
            role="tablist"
            aria-label="دسته‌بندی موضوعات"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-[9.5px] font-bold px-2.5 py-1 rounded-full transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-red-600 text-white shadow-md shadow-red-900/30"
                    : "bg-slate-800/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Topics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 max-h-[88px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
            {filteredTopics.map((topic, i) => {
              const Icon = topic.icon;
              return (
                <button
                  key={i}
                  onClick={() => handleSendMessage(topic.prompt)}
                  disabled={loading}
                  className={`group text-right p-2 rounded-xl bg-gradient-to-br ${topic.color} border transition-all hover:scale-[1.02] active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
                  aria-label={`پرسش در مورد ${topic.label}`}
                >
                  <div className="flex items-center gap-1.5 justify-end mb-0.5">
                    <span className="text-[10px] font-black truncate">
                      {topic.label}
                    </span>
                    <Icon className="w-3 h-3 shrink-0" />
                  </div>
                  <span className="text-[8.5px] opacity-60 font-mono">
                    {topic.category}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ============ Messages ============ */}
      <div
        className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent"
        role="log"
        aria-live="polite"
        aria-label="پیام‌های گفتگو"
      >
        {messages.map((msg, idx) => {
          const isModel = msg.role === "model";
          return (
            <div
              key={msg.id || idx}
              className={`flex gap-2.5 max-w-[88%] animate-[fadeIn_0.3s_ease-out] ${
                isModel ? "self-start" : "self-end flex-row-reverse"
              }`}
              style={{
                animation: "fadeIn 0.3s ease-out",
              }}
            >
              {/* Avatar */}
              <div
                className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center shadow-md ${
                  isModel
                    ? "bg-gradient-to-br from-red-600 to-red-700"
                    : "bg-gradient-to-br from-slate-100 to-slate-200"
                }`}
              >
                {isModel ? (
                  <Bot className="w-4 h-4 text-white" />
                ) : (
                  <User className="w-4 h-4 text-slate-800" />
                )}
              </div>

              {/* Bubble */}
              <div className="flex flex-col gap-1 max-w-full">
                <div
                  className={`p-3.5 rounded-2xl text-[11.5px] leading-relaxed shadow-md ${
                    isModel
                      ? "bg-slate-800/80 text-slate-100 border border-slate-700/60 rounded-tr-sm"
                      : "bg-gradient-to-br from-red-600 to-red-700 text-white rounded-tl-sm"
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans text-right leading-6">
                    {msg.message}
                  </div>
                </div>

                {/* Message footer */}
                <div
                  className={`flex items-center gap-1.5 text-[9px] text-slate-500 px-1 ${
                    isModel ? "justify-start" : "justify-end"
                  }`}
                >
                  <span className="font-mono">{formatTime(msg.timestamp)}</span>
                  {isModel && msg.id !== "welcome" && msg.id !== "cleared" && (
                    <button
                      onClick={() => handleCopyMessage(msg.message, msg.id)}
                      className="hover:text-slate-200 transition-colors cursor-pointer"
                      aria-label="کپی پیام"
                      title="کپی"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Loading bubble */}
        {loading && (
          <div className="flex gap-2.5 self-start max-w-[85%]">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center">
              <Bot className="w-4 h-4 text-white animate-pulse" />
            </div>
            <div className="bg-slate-800/80 text-slate-300 border border-slate-700/60 p-3.5 rounded-2xl rounded-tr-sm flex items-center gap-2.5">
              <div className="flex gap-1 shrink-0">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full animate-bounce" />
              </div>
              <span className="text-[11px] font-medium">
                در حال بررسی مرجع قوانین اسپانیا...
              </span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* ============ Error Banner ============ */}
      {errorCount >= 2 && (
        <div className="mx-4 mb-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-[10px] flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
          <span className="font-semibold">
            چندین خطا پشت‌سرهم رخ داده. لطفاً اتصال اینترنت یا VPN خود را
            بررسی کنید.
          </span>
        </div>
      )}

      {/* ============ Input ============ */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="relative z-10 flex gap-2 px-4 pb-4 pt-2 border-t border-slate-800/60"
        aria-label="فرم ارسال پیام"
      >
        <input
          ref={inputRef}
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="سؤال خود را به فارسی بنویسید… (مثلاً مالیات Autónomo چقدر است؟)"
          disabled={loading}
          aria-label="ورودی متن سؤال"
          className="flex-1 bg-slate-900/70 border border-slate-800 focus:border-red-500/60 focus:ring-2 focus:ring-red-500/20 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none text-right transition-all"
        />
        <button
          type="submit"
          disabled={loading || !inputText.trim()}
          aria-label="ارسال پیام"
          className="bg-gradient-to-br from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:from-slate-700 disabled:to-slate-700 text-white w-11 h-11 shrink-0 rounded-xl flex items-center justify-center active:scale-95 transition-all cursor-pointer disabled:cursor-not-allowed shadow-lg shadow-red-900/20 disabled:shadow-none"
        >
          {loading ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4 -scale-x-100" />
          )}
        </button>
      </form>

      {/* ============ Footer ============ */}
      <footer className="px-5 pb-3 text-center">
        <p className="text-[9px] text-slate-500 font-medium">
          ⚡ پاسخ‌ها بر اساس قوانین جاری اسپانیا (BOE 2026) · برای موارد حقوقی
          خاص با وکیل مشورت کنید.
        </p>
      </footer>

      {/* ============ Global Keyframes ============ */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 5px;
          height: 5px;
        }
        .scrollbar-thin::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 6px;
        }
        .scrollbar-thin::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}</style>
    </section>
  );
}