import React, { useState } from "react";
import {
  PhoneCall,
  Instagram,
  MessageCircle,
  Globe,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MapPin,
  AlertCircle,
} from "lucide-react";

interface ContactPageProps {
  madridTime: string;
  tehranTime: string;
  onInquirySubmitted?: (pts: number, reason: string) => void;
}

export default function ContactPage({
  madridTime,
  tehranTime,
  onInquirySubmitted,
}: ContactPageProps) {
  const [fullName, setFullName] = useState("");
  const [phoneOrWhatsapp, setPhoneOrWhatsapp] = useState("");
  const [topic, setTopic] = useState("ویزای دیجیتال نومد و تمکن مالی");
  const [targetCity, setTargetCity] = useState("مادرید");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phoneOrWhatsapp.trim() || !message.trim()) {
      setErrorMsg("لطفاً نام، شماره تماس یا واتساپ و شرح درخواست خود را کامل وارد کنید.");
      return;
    }
    setErrorMsg(null);
    const ticketId = `SN-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(ticketId);
    setFullName("");
    setPhoneOrWhatsapp("");
    setMessage("");
    onInquirySubmitted?.(20, "ثبت درخواست پشتیبانی و مشاوره رسمی");
  };

  return (
    <div className="space-y-8 animate-fade-in text-right">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Right Column: Official Channels */}
        <section className="lg:col-span-5 bg-slate-950 text-white rounded-3xl p-6 sm:p-7 border border-slate-800 shadow-lg flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/25 flex items-center justify-center text-amber-400">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-black text-white text-sm sm:text-base">
                  شماره‌های تماس و راه‌های ارتباطی رسمی
                </h2>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">
                  پاسخگویی تلفنی، واتساپی و ایمیل پشتیبانی پورتال
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="text-[11px] font-black text-amber-400 block">
                خطوط ثابت دفتر ایران:
              </span>
              {[
                { label: "تلفن ثابت ۱", value: "02191693955" },
                { label: "تلفن ثابت ۲", value: "02188073287" },
                { label: "تلفن ثابت ۳", value: "02188095702" },
              ].map((phone) => (
                <a
                  key={phone.value}
                  href={`tel:${phone.value}`}
                  className="flex items-center justify-between text-xs bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 p-3 rounded-xl transition-colors group"
                >
                  <span className="text-slate-300 font-bold">{phone.label}:</span>
                  <span className="font-mono text-amber-400 font-black group-hover:underline" dir="ltr">
                    {phone.value}
                  </span>
                </a>
              ))}
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-800">
              <span className="text-[11px] font-black text-amber-400 block">
                پیام‌رسان‌ها و ایمیل رسمی:
              </span>
              <a
                href="https://wa.me/989306229790"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 p-3 rounded-xl transition-colors"
              >
                <span className="flex items-center gap-2 font-bold text-slate-200">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>واتساپ پشتیبانی:</span>
                </span>
                <span className="font-mono text-white font-black" dir="ltr">
                  09306229790
                </span>
              </a>

              <a
                href="https://instagram.com/spaina.neshin"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 p-3 rounded-xl transition-colors"
              >
                <span className="flex items-center gap-2 font-bold text-slate-200">
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>صفحه اینستاگرام:</span>
                </span>
                <span className="font-mono text-amber-400 font-black" dir="ltr">
                  @spaina.neshin
                </span>
              </a>

              <a
                href="mailto:info@Spain-iran.ir"
                className="flex items-center justify-between text-xs bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 p-3 rounded-xl transition-colors"
              >
                <span className="flex items-center gap-2 font-bold text-slate-200">
                  <Mail className="w-4 h-4 text-sky-400" />
                  <span>ایمیل رسمی پرتال:</span>
                </span>
                <span className="font-mono text-sky-300 font-black" dir="ltr">
                  info@Spain-iran.ir
                </span>
              </a>
            </div>
          </div>

          {/* Live Capital Times */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-[11px] font-black text-slate-300">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>ساعت هماهنگی دفاتر اسپانیا و ایران</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-center">
                <span className="block text-[10px] text-slate-400 font-bold">
                  مادرید (CET)
                </span>
                <span className="font-mono text-lg font-black text-amber-400 tabular-nums">
                  {madridTime || "00:00"}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-center">
                <span className="block text-[10px] text-slate-400 font-bold">
                  تهران (IRST)
                </span>
                <span className="font-mono text-lg font-black text-emerald-400 tabular-nums">
                  {tehranTime || "00:00"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Left Column: Structured Support Form */}
        <section className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-1 border-b border-slate-100 pb-4">
            <h2 className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Send className="w-4 h-4 text-red-600" />
              <span>فرم ثبت درخواست مشاوره یا گزارش خطای قوانین</span>
            </h2>
            <p className="text-xs text-slate-500 font-semibold">
              پرسش خود درباره ویزا، نوبت Cita Previa، NIE/TIE یا مالیات اسپانیا را
              ارسال کنید تا کد پیگیری صادر شود.
            </p>
          </div>

          {submittedRef ? (
            <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-emerald-950">
                    درخواست شما با موفقیت ثبت شد
                  </h3>
                  <p className="text-xs text-emerald-800 font-semibold leading-relaxed">
                    کد پیگیری پرونده شما:{" "}
                    <span className="font-mono font-black" dir="ltr">
                      {submittedRef}
                    </span>
                    . همکاران ما در بازه اداری تهران و مادرید از طریق شماره تماس
                    یا واتساپ ثبت‌شده با شما ارتباط می‌گیرند.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black cursor-pointer transition-colors"
              >
                ثبت درخواست جدید
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 block">
                    نام و نام خانوادگی *
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثلاً: آرش رضایی"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 block">
                    شماره تماس یا واتساپ *
                  </label>
                  <input
                    type="tel"
                    value={phoneOrWhatsapp}
                    onChange={(e) => setPhoneOrWhatsapp(e.target.value)}
                    placeholder="0912... یا +34..."
                    dir="ltr"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-semibold text-left focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 block">
                    موضوع درخواست
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                  >
                    <option value="ویزای دیجیتال نومد و تمکن مالی">
                      ویزای دیجیتال نومد و تمکن مالی
                    </option>
                    <option value="امور اداری، Cita Previa و NIE/TIE">
                      امور اداری، Cita Previa و NIE/TIE
                    </option>
                    <option value="مالیات IRPF، قانون بکهام و حساب بانکی">
                      مالیات IRPF، قانون بکهام و حساب بانکی
                    </option>
                    <option value="ثبت شرکت SL و امور بازرگانی">
                      ثبت شرکت SL و امور بازرگانی
                    </option>
                    <option value="تحصیل، معادل‌سازی مدرک و مسکن">
                      تحصیل، معادل‌سازی مدرک و مسکن
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-black text-slate-700 block">
                    شهر مقصد یا محل سکونت فعلی
                  </label>
                  <div className="relative">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={targetCity}
                      onChange={(e) => setTargetCity(e.target.value)}
                      className="w-full pr-9 pl-3 py-2.5 rounded-xl border border-slate-200 text-xs font-bold bg-white focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                    >
                      <option value="مادرید">مادرید (Madrid)</option>
                      <option value="بارسلونا">بارسلونا (Barcelona)</option>
                      <option value="والنسیا">والنسیا (Valencia)</option>
                      <option value="مالاگا">مالاگا (Málaga)</option>
                      <option value="سویا">سویا (Sevilla)</option>
                      <option value="بیلبائو">بیلبائو (Bilbao)</option>
                      <option value="سایر شهرهای اسپانیا / ایران">
                        سایر شهرها / هنوز در ایران هستم
                      </option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-700 block">
                  شرح وضعیت پرونده یا سوال شما *
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="وضعیت فعلی اقامت، تاریخ ورود یا سوال دقیق خود را بنویسید..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                />
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 px-3.5 py-2.5 rounded-xl">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <span className="text-[11px] text-slate-500 font-semibold flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <span>دامنه رسمی: Spain-iran.ir</span>
                </span>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ثبت و ارسال درخواست</span>
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
