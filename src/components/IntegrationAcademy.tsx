import React, { useState } from "react";
import { Award, Compass, Heart, HelpCircle, BadgeCheck, BookOpen, AlertCircle, ShoppingBag, Landmark, Volume2, ShieldCheck, UserCheck } from "lucide-react";

interface IntegrationChallenge {
  id: string;
  title: string;
  points: number;
  description: string;
  completed: boolean;
}

interface CultureRule {
  title: string;
  summary: string;
  tips: string;
}

interface ExpatStory {
  author: string;
  yearsInSpain: number;
  city: string;
  story: string;
}

interface IntegrationAcademyProps {
  onChallengeComplete?: (points: number, reason: string) => void;
}

export default function IntegrationAcademy({ onChallengeComplete }: IntegrationAcademyProps) {
  const [activeTab, setActiveTab] = useState<"challenges" | "culture" | "civic" | "support">("culture");

  const cultureDictionary: CultureRule[] = [
    {
      title: "بوسه احوالپرسی گونه‌ها (Dos besos)",
      summary: "رایج‌ترین شیوه معارفه صمیمانه بین زن و مرد، یا دو تا زن در حین برخورد اجتماعی اول.",
      tips: "ابتدا گونه سمت راست سپس گونه سمت چپ را به صورت نمادین نزدیک کنید. نیازی به تماس شدید لب‌ها نیست. شیوه رسمی کاری همواره دست دادن صمیمانه است.",
    },
    {
      title: "ملاقات اداری شایسته (Matador Administrativo)",
      summary: "چگونگی مواجهه صبورانه با مراجع دولتی اسپانیایی بدون تنش.",
      tips: "ابتدا با لبخند و لفظ Buenos días یا Buenas tardes شروع کنید. صحبت آرام به زبان اسپانیولی یا خواهش مودبانه جهت کندتر حرف زدن معجزه می‌کند.",
    },
    {
      title: "تفاوت‌های منطقه‌ای خلقیات (Regiones de España)",
      summary: "تفاوت‌های رفتاری عاطفی ساکنان کاتالونیا، مادرید و جنوب اسپانیا (اندلس).",
      tips: "کاتالونیایی‌ها حریم خصوصی محکمی دارند؛ مادریدی‌ها پرانرژی و بسیار رک هستند؛ اهالی جنوب بسیار خونگرم، اجتماعی و صمیمی هستند.",
    },
  ];

  const stories: ExpatStory[] = [
    {
      author: "ثنا میرزایی",
      yearsInSpain: 4,
      city: "بارسلون",
      story: "یادمه ۶ ماه اول مهاجرت در بارسلون همش گریه میکردم. زبانم خیلی قوی نبود و تنهای تنها بودم و سختی‌های اداری منو خسته کرده بود. اما از پا نیفتادم، شروع کردم به صحبت مداوم با مردم محلی و پیدا کردن دوست‌های هم‌سلیقه. الان خودم یه کافه رو اداره میکنم و اسپانیا برام مثل خانه دومه."
    },
    {
      author: "مهدی علوی",
      yearsInSpain: 6,
      city: "مادرید",
      story: "مهاجرت تجربه شیرین اما پر فراز و نشیبیه. در مادرید یاد گرفتم که چطور با صبوری و گشاده‌رویی می‌توان کارهای قانونی و زندگی روزمره رو با موفقیت جلو برد."
    }
  ];

  // Integration Challenges States
  const [challenges, setChallenges] = useState<IntegrationChallenge[]>([
    {
      id: "ch1",
      title: "آشنایی با آداب بوسه گونه‌ها",
      points: 20,
      description: "مطالعه و درک رسم Dos besos در روابط اجتماعی روزمره برای پیوند فرهنگی صمیمانه.",
      completed: false
    },
    {
      id: "ch2",
      title: "آداب و کلام رسمی شهرداری",
      points: 30,
      description: "فراگیری جملات بقا برای مکالمه محترمانه در حین مراجعه حضوری به ماموران اداری.",
      completed: false
    },
    {
      id: "ch3",
      title: "تقویم حراج‌های Rebajas",
      points: 15,
      description: "رعایت زمان‌بندی خریدهای سالانه دولتی در بازه زمستانه و تابستانه رسمی.",
      completed: false
    }
  ]);

  const handleCompleteChallenge = (id: string, points: number, title: string) => {
    setChallenges(prev =>
      prev.map(ch => (ch.id === id ? { ...ch, completed: true } : ch))
    );
    if (onChallengeComplete) {
      onChallengeComplete(points, `انجام ماموریت شهروندی: ${title}`);
    }
  };

  return (
    <div id="integration-academy" className="bg-white border border-slate-200 p-6 rounded-3xl space-y-6 text-right">
      
      {/* Academy Header and Tab Toggler */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 pb-4 border-b border-slate-100">
        <div>
          <h3 className="font-black text-slate-800 text-lg flex items-center justify-end lg:justify-start gap-2">
            <span>آکادمی زندگی و پل فرهنگی 🎓</span>
            <span className="bg-purple-100 text-purple-850 text-[10px] font-bold px-2 py-0.5 rounded-md">Integration Academy</span>
          </h3>
          <p className="text-xs text-slate-400 font-bold">مهارت‌های مدنی، آداب رفتار بومی، تقویم حراج‌های Rebajas و گوش شنوا برای روزهای تنهایی</p>
        </div>

        {/* Local switcher options */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center w-full lg:w-auto">
          <button
            onClick={() => setActiveTab("challenges")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === "challenges" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🎯 ماموریت‌های شهروندی
          </button>
          <button
            onClick={() => setActiveTab("support")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === "support" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🤝 گوش شنوا (تجربیات مهاجرت)
          </button>
          <button
            onClick={() => setActiveTab("civic")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === "civic" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🚌 آداب مدنی رسمی
          </button>
          <button
            onClick={() => setActiveTab("culture")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === "culture" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            💃 رفتارهای نانوشته بومی
          </button>
        </div>
      </div>

      {/* --- TAB 1: INTEGRATION CHALLENGES SYSTEM --- */}
      {activeTab === "challenges" && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {challenges.map((ch) => (
              <div
                key={ch.id}
                className={`p-4 rounded-2xl border text-right transition-all flex flex-col justify-between ${
                  ch.completed 
                    ? "bg-purple-50/20 border-purple-100 opacity-80" 
                    : "bg-slate-50/50 border-slate-200 hover:bg-white hover:border-purple-200 hover:shadow-xs"
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-[10px] font-black">
                    <span className="text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">
                      {ch.points} امتیاز اسپانیا
                    </span>
                    <Award className="w-4 h-4 text-purple-600" />
                  </div>
                  <h4 className="font-extrabold text-slate-850 text-xs sm:text-sm pt-1">{ch.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">{ch.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 mt-3">
                  {ch.completed ? (
                    <span className="text-[10px] text-emerald-700 font-extrabold flex items-center justify-center gap-1">
                      <BadgeCheck className="w-4 h-4" /> ماموریت با موفقیت تایید شد
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleCompleteChallenge(ch.id, ch.points, ch.title)}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white text-[10px] font-black py-1.5 rounded-lg cursor-pointer transition-colors"
                    >
                      ثبت و اعمال امتیاز
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- TAB 2: UNWRITTEN LAWS & CULTURE BRIDGE --- */}
      {activeTab === "culture" && (
        <div className="space-y-5 animate-fade-in text-right">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cultureDictionary.map((rule, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 p-4 rounded-2xl text-right space-y-2 hover:bg-white transition-colors flex flex-col justify-between"
              >
                <div className="space-y-1">
                  <span className="text-[10px] bg-sky-100 text-sky-850 font-black px-2 py-0.5 rounded">
                    رسم محلی
                  </span>
                  <h4 className="font-black text-slate-850 text-xs sm:text-sm pt-1">{rule.title}</h4>
                  <p className="text-[11px] text-slate-500 font-black">{rule.summary}</p>
                  <p className="text-[11px] text-slate-700 font-semibold leading-relaxed pt-2 border-t border-slate-150/55">
                    {rule.tips}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-[10px] text-slate-400 font-bold flex items-center gap-1 justify-end">
                  <span>راهنمای آداب و رفتار بومی اسپانیا</span>
                  <UserCheck className="w-4 h-4 text-sky-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- TAB 3: CIVIC GUIDE & REBAJAS CALENDAR --- */}
      {activeTab === "civic" && (
        <div className="space-y-6 animate-fade-in text-right">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Civic Standards left Card */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-extrabold text-xs text-slate-800 border-b border-slate-100 pb-2 flex items-center justify-end gap-1.5">
                <span>دستورالعمل‌های زیست بوم سالم شهری</span>
                <Landmark className="w-4 h-4 text-emerald-600" />
              </h4>

              <div className="space-y-3 font-semibold text-xs text-slate-700">
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
                  <strong className="text-slate-900 block mb-1">🚇 رعایت سکوت در اتوبوس و مترو:</strong>
                  <p className="text-[11px] text-slate-400 leading-relaxed">اسپانیایی‌ها در حین استفاده از حمل و نقل عمومی به شدت با صدای بلند صحبت کردن تلفنی یا پخش موسیقی مخالفت دارند. حتما از هندزفری استفاده کنید.</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
                  <strong className="text-slate-900 block mb-1">🚶 حق تقدم بی‌چون و چرای خط کشی عابر:</strong>
                  <p className="text-[11px] text-slate-400 leading-relaxed">به محض گذاشتن یک پا بر روی خط سفید عابر پیاده، رانندگان موظف به ترمز صددرصدی هستند. رعایت حق تقدم عابرین پیاده از وظایف مهم مدنی است.</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl">
                  <strong className="text-slate-900 block mb-1">♻️ تفکیک در ساعات قانونی:</strong>
                  <p className="text-[11px] text-slate-400 leading-relaxed">شهرداری‌ها خالی کردن زباله‌های عادی را معمولا بین ساعت ۲۰:۰۰ الی ۲۳:۰۰ شب مجاز می‌دانند تا بوی نامطبوع معابر عمومی را در بر نگیرد.</p>
                </div>
              </div>
            </div>

            {/* Rebajas Sales Right Card */}
            <div className="lg:col-span-5 bg-purple-950 text-white rounded-2xl p-5 space-y-4 flex flex-col justify-between">
              <div>
                <span className="p-1 px-1.5 bg-yellow-400 text-purple-950 text-[9px] font-black rounded">
                  فصل ویژه خرید مصرفی دولت
                </span>
                <h5 className="font-mono font-black text-xs text-yellow-300 flex items-center gap-1.5 justify-end mt-1">
                  <span>Rebajas: تقویم تخفیف‌های حراج قانونی</span>
                  <ShoppingBag className="w-4 h-4" />
                </h5>
                <p className="text-[11px] text-purple-100 font-medium leading-relaxed mt-2">
                  دولت اسپانیا بر خلاف کشورهای دیگر، تاریخ دقیق فصلی حراج‌ها را تنظیم میکند تا فروشگاه‌ها نتوانند تخفیفات غیرواقعی بگذارند.
                </p>
              </div>

              <div className="space-y-2 text-[10px] font-bold">
                <div className="flex justify-between items-center border-b border-white/10 pb-1">
                  <span className="text-yellow-300 font-mono">۷ ژانویه الی اواخر مارس</span>
                  <span>❄️ حراج زمستانه بزرگ (Rebajas de Invierno)</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-1">
                  <span className="text-yellow-300 font-mono">۱ جولای الی ۳۱ آگوست</span>
                  <span>☀️ حراج تابستانه پرطرفدار (Rebajas de Verano)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-emerald-400">۲۵ الی ۲۸ نوامبر</span>
                  <span>🔥 جمعه سیاه و سایبر دوشنبه</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* --- TAB 4: BAD DAY SUPPORT / SHARING EXPERIENCES --- */}
      {activeTab === "support" && (
        <div className="space-y-5 animate-fade-in text-right">
          <div className="bg-rose-50 border border-rose-200 p-4.5 rounded-2xl flex items-start gap-3">
            <Heart className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-extrabold text-rose-950 text-xs">گوش شنوا و همدردی جامعه ایرانی مقیم اسپانیا (تنهایی مهاجرت)</h4>
              <p className="text-[11px] text-rose-900 font-bold leading-relaxed mt-1">
                مهاجرت فقط برگه تاییدیه و پول نیست؛ روزهای دلتنگی برای خیابان‌های شلوغ تهران، صدای اذان، بوی نان داغ و دوری از پدر و مادر همواره وجود دارد. خواندن داستان هموطنانی که این روزها را با موفقیت پشت سر گذاشتند انگیزه مضاعفی ایجاد میکند.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {stories.map((story, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200 p-5 rounded-2xl text-right flex flex-col justify-between hover:border-rose-300 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="bg-rose-100 text-rose-700 text-[10px] font-black px-2.5 py-1 rounded-md">
                      ساکن {story.city} | {story.yearsInSpain} سال مقیم اسپانیا
                    </span>
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-100" />
                  </div>
                  <p className="text-xs text-slate-600 font-semibold leading-relaxed whitespace-pre-line italic">
                    "{story.story}"
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3 mt-4 text-[10px] text-slate-400 font-bold block">
                  نوشته شده توسط داوطلب گرامی: <strong className="text-slate-700">{story.author}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
