import React, { useState, useEffect } from "react";
import { initializeApp, getApp, getApps } from "firebase/app";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
  signOut
} from "firebase/auth";
import { Calendar, CalendarPlus, Check, LogIn, LogOut, RefreshCw, AlertTriangle, ShieldCheck } from "lucide-react";

// Read Firebase config
import firebaseConfig from "../../firebase-applet-config.json";

// Initialize Firebase App if not already done
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

// Provider with requested calendar scope
const provider = new GoogleAuthProvider();
provider.addScope("https://www.googleapis.com/auth/calendar");

interface CalendarEvent {
  id: string;
  summary: string;
  start?: { dateTime?: string; date?: string };
  description?: string;
  location?: string;
}

export default function GoogleCalendarSync() {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [fetchLoading, setFetchLoading] = useState<boolean>(false);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Sync preset events list
  const presets = [
    {
      title: "تمدید بیمه سلامت دولتی (TSI) - اسپانیانشین",
      durationMins: 30,
      description: "بررسی تمدید بیمه سلامت همگانی بر پایه تاییدیه شهرداری (Empadronamiento)",
      offsetDays: 30, // 30 days from now
    },
    {
      title: "سررسید ثبت مالیاتی سه ماهه (IRPF & IVA) - Autónomo",
      durationMins: 60,
      description: "ارائه اظهارنامه فصلی خوداشتغالی به اداره مالیات اسپانیا (Hacienda)",
      offsetDays: 45,
    },
    {
      title: "شروع فصل حراج بزرگ تابستانی در اسپانیا (Rebajas)",
      durationMins: 120,
      description: "آغاز بزرگترین تخفیف‌های قانونی و توزیع البسه و لوازم با مجوز دولت اسپانیا",
      offsetDays: 38,
    },
  ];

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
      // Clean previous tokens if user logs out
      if (!firebaseUser) {
        setAccessToken(null);
        setEvents([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Handle Google Login
  const handleLogin = async () => {
    setErrorMsg(null);
    try {
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential?.accessToken) {
        setAccessToken(credential.accessToken);
        setSuccessMsg("🎉 ورود موفقیت‌آمیز! دسترسی به تقویم گوگل برقرار شد.");
        // Fetch events
        await fetchUserEvents(credential.accessToken);
      } else {
        throw new Error("توکن اختصاصی تقویم گوگل دریافت نشد. لطفاً مجوز مربوطه را تأیید کنید.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "خطا در اتصال به حساب گوگل.");
    }
  };

  // Handle Sign out
  const handleLogout = async () => {
    await signOut(auth);
    setAccessToken(null);
    setEvents([]);
    setSuccessMsg("با موفقیت از حساب جدا شدید.");
  };

  // Fetch events using Google Calendar API
  const fetchUserEvents = async (token: string) => {
    setFetchLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch(
        "https://www.googleapis.com/calendar/v3/calendars/primary/events?maxResults=10&orderBy=startTime&singleEvents=true",
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      if (!response.ok) {
        throw new Error("خطا در بارگیری رویدادها از گوگل. ممکن است نشست منقضی شده باشد.");
      }
      const data = await response.json();
      setEvents(data.items || []);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "بارگیری رویدادهای تقویم با شکست مواجه شد.");
    } finally {
      setFetchLoading(false);
    }
  };

  // Create an Event in Google Calendar
  const handleAddPreset = async (preset: { title: string; durationMins: number; description: string; offsetDays: number }) => {
    if (!accessToken) {
      setErrorMsg("ابتدا وارد حساب کاربری گوگل خود شوید.");
      return;
    }

    const confirmed = window.confirm(
      `آیا مایلید رویداد «${preset.title}» را به تقویم گوگل خود اضافه کنید؟`
    );
    if (!confirmed) return;

    setErrorMsg(null);
    setSuccessMsg(null);

    // Calculate dates
    const startDate = new Date();
    startDate.setDate(startDate.getDate() + preset.offsetDays);
    startDate.setHours(10, 0, 0, 0); // Start at 10 AM

    const endDate = new Date(startDate.getTime() + preset.durationMins * 60 * 1000);

    const eventPayload = {
      summary: preset.title,
      description: preset.description,
      location: "Spain (اسپانیا)",
      start: {
        dateTime: startDate.toISOString(),
        timeZone: "Europe/Madrid",
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: "Europe/Madrid",
      },
    };

    try {
      const response = await fetch(
        "https://www.googleapis.com/calendar/v3/calendars/primary/events",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(eventPayload),
        }
      );

      if (!response.ok) {
        throw new Error("خطا در ایجاد رویداد در سرور گوگل.");
      }

      setSuccessMsg(`📅 رویداد «${preset.title}» با موفقیت برای تاریخ ${startDate.toLocaleDateString("fa-IR")} در تقویم شما ثبت گردید!`);
      // Refresh events
      fetchUserEvents(accessToken);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "خطا در افزودن رویداد به تقویم گوگل.");
    }
  };

  if (loading) {
    return (
      <div className="bg-white border border-slate-200 rounded-3xl p-6 text-center text-xs text-slate-400">
        <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-slate-500" />
        <span>در حال بررسی حساب کاربری گوگل...</span>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative text-right">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-blue-500 via-indigo-400 to-blue-500"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 justify-end md:justify-start">
            <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2.5 py-1 rounded">
              اتصال زنده (Google Workspace)
            </span>
            <h3 className="font-extrabold text-slate-800 text-base flex items-center gap-1.5">
              <span>همگام‌سازی با تقویم گوگل</span>
              <Calendar className="w-5 h-5 text-blue-600" />
            </h3>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            قرار‌های وقت سفارت (Cita Previa)، مهلت تمدید پرونده، حراج‌ها و آزمون‌های شهروندی را در ۱ ثانیه به تلفن همراه خود بسپارید!
          </p>
        </div>

        {user && accessToken ? (
          <div className="flex items-center gap-3">
            <button
              onClick={handleLogout}
              className="bg-rose-50 hover:bg-rose-100/70 text-rose-700 text-xs font-black px-4 py-2 rounded-xl flex items-center gap-1.5 select-none transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>قطع اتصال گوگل</span>
            </button>
            <div className="text-right">
              <span className="text-xs font-black text-slate-800 block leading-tight">{user.displayName || "کاربر اسپانیانشین"}</span>
              <span className="text-[10px] text-slate-400 block">{user.email}</span>
            </div>
          </div>
        ) : (
          <button
            onClick={handleLogin}
            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-black px-5 py-2.5 rounded-xl flex items-center gap-2 transition-all shadow-sm hover:shadow active:scale-98 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>اتصال به تقویم گوگل</span>
          </button>
        )}
      </div>

      {successMsg && (
        <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold p-3.5 rounded-xl flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold p-3.5 rounded-xl flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Presets integration list */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-50/60 border border-slate-200 p-4 rounded-2xl">
            <h4 className="font-extrabold text-xs text-slate-700 mb-3 flex items-center gap-1.5">
              <span>📌 افزودن سریع سررسیدهای اسپانیا به تقویم شما</span>
            </h4>
            <div className="space-y-3">
              {presets.map((preset, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-250 p-3.5 rounded-xl flex items-center justify-between gap-4 hover:border-slate-350 transition-colors"
                >
                  <button
                    disabled={!accessToken}
                    onClick={() => handleAddPreset(preset)}
                    className={`py-2 px-3 rounded-lg text-[10px] font-black flex items-center gap-1.5 transition-colors cursor-pointer ${
                      accessToken
                        ? "bg-blue-50 text-blue-700 hover:bg-blue-100"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <CalendarPlus className="w-3.5 h-3.5" />
                    <span>افزودن به تقویم</span>
                  </button>
                  <div className="text-right">
                    <h5 className="font-bold text-slate-800 text-xs">{preset.title}</h5>
                    <p className="text-[10px] text-slate-400 font-medium mt-1">{preset.description}</p>
                    <span className="inline-block text-[9px] font-bold bg-amber-50 text-amber-800 border border-amber-200/50 rounded-md px-1.5 py-0.5 mt-2">
                      ⏰ زمان پیشنهادی: {preset.offsetDays} روز آینده
                    </span>
                  </div>
                </div>
              ))}
            </div>
            {!accessToken && (
              <p className="text-[11px] text-amber-700 font-bold mt-3 text-center">
                ⚠️ برای استفاده از دکمه‌های همگام‌سازی بالا، ابتدا دکمه «اتصال به تقویم گوگل» را بزنید.
              </p>
            )}
          </div>
        </div>

        {/* User events dynamic display */}
        <div className="lg:col-span-5">
          <div className="border border-slate-200 rounded-2xl p-4 h-full flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-4">
                {accessToken && (
                  <button
                    onClick={() => fetchUserEvents(accessToken)}
                    disabled={fetchLoading}
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                    title="بروزرسانی رویدادها"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${fetchLoading ? "animate-spin text-blue-600" : ""}`} />
                  </button>
                )}
                <h4 className="font-extrabold text-xs text-slate-700 flex items-center gap-1.5">
                  <span>۱۰ رویداد آینده تقویم شخصی شما</span>
                </h4>
              </div>

              {!accessToken ? (
                <div className="py-8 text-center text-slate-400 text-[11px] font-medium space-y-2">
                  <Calendar className="w-10 h-10 text-slate-350 mx-auto" />
                  <p>در حال حاضر به هیچ حسابی متصل نیستید.</p>
                  <p className="text-[10px]">همگام شوید تا رویدادهای زنده شما در اینجا لیست شود.</p>
                </div>
              ) : fetchLoading ? (
                <div className="py-8 text-center text-slate-400 text-xs">
                  <RefreshCw className="w-5 h-5 animate-spin mx-auto text-blue-600 mb-2" />
                  <span>در حال خواندن تقویم گوگل...</span>
                </div>
              ) : events.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-[11px] font-medium">
                  هیچ رویداد آینده‌ای یافت نشد یا تقویم شما کاملاً خالی است.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-60 overflow-y-auto">
                  {events.map((e) => {
                    const dateStr = e.start?.dateTime || e.start?.date || "";
                    const dateObj = dateStr ? new Date(dateStr) : null;
                    return (
                      <div
                        key={e.id}
                        className="p-2.5 bg-slate-50 border border-slate-150 rounded-xl text-right hover:bg-slate-100 transition-colors"
                      >
                        <h5 className="font-bold text-slate-800 text-xs line-clamp-1">{e.summary || "(بدون نام)"}</h5>
                        {dateObj && (
                          <div className="flex justify-between items-center mt-1 text-[10px] text-slate-400 font-bold">
                            <span>{dateObj.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" })}</span>
                            <span>{dateObj.toLocaleDateString("fa-IR")}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-[10px] text-slate-400 font-bold justify-end">
              <span>تمام ارتباطات به طور مستقیم با API رسمی گوگل امن شده است</span>
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
