import React, { useState } from "react";
import { FileText, ShieldAlert, BadgeInfo, CalendarDays, UploadCloud, Copy, Check, Timer, Trash, Plus } from "lucide-react";

interface SmartDoc {
  id: string;
  name: string;
  expiryDateStr: string;
  daysRemaining: number;
}

export default function DigitalPaperworkWizard() {
  const [activeTab, setActiveTab] = useState<"ocr" | "archive">("ocr");

  // Document scan OCR simulator states
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [selectedDocType, setSelectedDocType] = useState<string>("ex15");
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<number>(0);
  const [parsedForm, setParsedForm] = useState<Record<string, string> | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Smart Archive States
  const [archiveDocs, setArchiveDocs] = useState<SmartDoc[]>([
    { id: "d1", name: "کارت اقامت فیزیکی TIE (شخصی)", expiryDateStr: "2026-07-20", daysRemaining: 58 },
    { id: "d2", name: "پاسپورت جمهوری اسلامی", expiryDateStr: "2029-12-11", daysRemaining: 1300 },
    { id: "d3", name: "سند امپادرونامیینتو شهرداری بارسلون", expiryDateStr: "2026-06-15", daysRemaining: 23 },
  ]);
  const [newDocName, setNewDocName] = useState<string>("");
  const [newDocExpiry, setNewDocExpiry] = useState<string>("");

  // Scan simulation
  const handleStartScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setParsedForm(null);

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            // Populate based on selection
            if (selectedDocType === "ex15") {
              setParsedForm({
                "نام کامل متقاضی": "علیرضا موسوی",
                "کد شناسایی ملی (NIE)": "Y8765432-Z",
                "نشانی سکونت اعلامی": "Calle de Provença, 280, Barcelona",
                "کد پستی (Código Postal)": "08008",
                "شماره گذرنامه": "N45321098",
                "موضوع ابراز نیاز": "باز کردن حساب بانکی و امضای اجاره مسکن LAU",
              });
            } else if (selectedDocType === "tasa") {
              setParsedForm({
                "نوع برگه بانکی": "Tasa Model 790 Code 012",
                "مبلغ قابل پرداخت برای کارت": "۱۶.۰۸ یورو",
                "شناسه مرجع تراکنش": "90210048392",
                "نهاد صادر‌کننده رسمی": "Dirección General de la Policía (نیروی پلیس ملّی)",
                "وضعیت ممهور بانک": "آماده برای پرداخت در ATM شعبه BBVA یا Caixa",
              });
            } else {
              setParsedForm({
                "نام ثبت شده": "Alireza Mousavi",
                "کد آدرس ثبتی شهرداری": "RE-839210",
                "تعداد ساکنین منزل": "۱ نفر (مجرد)",
                "تاریخ تایید امضاهای شهرداری": "۲۰۲۶-۰۴-۱۰",
                "نشانی فیزیکی کالیبره": "Calle de Provença, 280, 2A, Barcelona",
              });
            }
            setIsScanning(false);
          }, 300);
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const handleCopy = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  // Add Document to Archive
  const handleAddArchive = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim() || !newDocExpiry) {
      alert("لطفاً فیلدها را بادقت پر قالب بگذارید.");
      return;
    }

    const expDate = new Date(newDocExpiry);
    const today = new Date();
    const diffTime = expDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const newDoc: SmartDoc = {
      id: "doc_" + Date.now(),
      name: newDocName,
      expiryDateStr: newDocExpiry,
      daysRemaining: diffDays,
    };

    setArchiveDocs((prev) => [...prev, newDoc]);
    setNewDocName("");
    setNewDocExpiry("");
  };

  const handleDeleteDoc = (id: string) => {
    setArchiveDocs((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden text-right">
      <div className="flex flex-col lg:flex-row items-center justify-between border-b border-slate-100 pb-5 mb-5 gap-4">
        <div>
          <h3 className="font-black text-slate-800 text-lg flex items-center justify-end lg:justify-start gap-2">
            <span>مدیریت هوشمند اسناد کاغذی (Paperwork Wizard) 📄</span>
            <span className="bg-sky-100 text-sky-850 text-[10px] font-bold px-2 py-0.5 rounded-md">Digital Paperwork</span>
          </h3>
          <p className="text-xs text-slate-400 font-bold">مبدل عکس فرم‌های اسپانیایی به متن کپی‌شدنی و بایگانی هشداردار تمدید کارت‌های اقامت</p>
        </div>

        {/* Dynamic Selector */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center w-full lg:w-auto">
          <button
            onClick={() => setActiveTab("archive")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === "archive" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            ⏰ بایگانی هشداردار تاریخ انقضاء
          </button>
          <button
            onClick={() => setActiveTab("ocr")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === "ocr" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            📸 اسکنر و فیلترخوان عکس فرم‌ها
          </button>
        </div>
      </div>

      {/* --- SUB-TAB 1: MOCK IMAGE OCR OCR SIMULATOR --- */}
      {activeTab === "ocr" && (
        <div className="space-y-6 animate-fade-in text-right">
          <div className="bg-sky-50/50 border border-sky-200/50 p-4 rounded-2xl">
            <h4 className="font-extrabold text-xs text-sky-950 flex items-center justify-end gap-1.5">
              <span>مبدل هوشمند عکس فرم کاغذی به متون دیجیتال (OCR)</span>
              <FileText className="w-4 h-4 text-sky-700" />
            </h4>
            <p className="text-[10px] text-sky-900 font-bold mt-1 leading-relaxed">
              فرم اداری دریافتی خود را انتخاب کنید، یک عکس فرضی آپلود کنید و ببینید چطور هوش مصنوعی اطلاعات مورد نیاز برای تایپ نظیر NIE، آدرس و کدهای پستی را استخراج و آماده کپی به شما تحویل می‌دهد.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Input Side: Drag and Drop emulator */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-1">
                <label className="block text-[11px] font-black text-slate-550">فرم مورد نظر را انتخاب کنید:</label>
                <select
                  value={selectedDocType}
                  onChange={(e) => setSelectedDocType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs font-bold rounded-xl p-2.5 focus:outline-none cursor-pointer text-right"
                >
                  <option value="ex15">فرم EX-15 برای کد ان‌آی‌ایی (NIE)</option>
                  <option value="tasa">فیش عوارض پرداخت تاسا ۷۹۰ (Tasa 790)</option>
                  <option value="padron">سند امپادرونامیینتو شهرداری (Empadronamiento)</option>
                </select>
              </div>

              {/* Upload Drop Zone */}
              <div
                onClick={handleStartScan}
                className="border-2 border-dashed border-slate-300 hover:border-sky-500 rounded-3xl p-6 text-center cursor-pointer transition-colors bg-slate-50/40 hover:bg-sky-50/10 space-y-3 py-10"
              >
                <UploadCloud className="w-10 h-10 text-slate-400 mx-auto animate-bounce" />
                <div className="space-y-1">
                  <span className="text-xs font-extrabold text-slate-800 block">انتخاب یا رها کردن عکس فرم کاغذی</span>
                  <p className="text-[10px] text-slate-400 font-bold">فرمت‌های مجاز: JPG, PNG, PDF حداکثر ۵ مگابایت</p>
                </div>

                <button
                  type="button"
                  className="bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-black px-4 py-2 rounded-xl mt-2 select-none pointer-events-none"
                >
                  تکمیل و آنالیز OCR فوری
                </button>
              </div>

              {/* Progress bar */}
              {isScanning && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                    <span>دروازه پردازش اسناد و فایل‌ها...</span>
                    <span>{scanProgress}٪</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-sky-500 to-indigo-500 h-full transition-all duration-150"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Output Side: Parsed Fields */}
            <div className="lg:col-span-7">
              <div className="border border-slate-200 rounded-2xl p-4.5 bg-slate-50/20 h-full flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-xs text-slate-800 mb-3 block">⚙️ متون استخراج شده آماده برای کپی و کار اداری</h4>
                  
                  {parsedForm ? (
                    <div className="space-y-2.5">
                      {Object.entries(parsedForm).map(([key, value]) => (
                        <div
                          key={key}
                          className="bg-white border border-slate-150 p-2.5 rounded-xl flex items-center justify-between gap-4 text-right hover:border-sky-250 transition-colors"
                        >
                          <button
                            onClick={() => handleCopy(key, value as string)}
                            className="p-1 px-2.5 text-[10px] font-bold text-sky-700 bg-sky-50 hover:bg-sky-100 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                          >
                            {copiedField === key ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span className="text-emerald-700">کپی شد!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>کپی</span>
                              </>
                            )}
                          </button>

                          <div className="text-right">
                            <span className="text-[10px] text-slate-400 font-black block">{key}</span>
                            <span className="text-xs font-extrabold text-slate-800 block mt-0.5">{value as string}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center text-slate-400 text-xs font-semibold space-y-2">
                      <FileText className="w-12 h-12 text-slate-300 mx-auto" />
                      <p>با کشیدن عکس فرم یا انتخاب گزینه، آنالیزخوان خودکار فعال می‌شود.</p>
                      <p className="text-[10px] text-slate-400">فاکتورهای چاپی EX-15 و Tasaها بومی سازی شده‌اند.</p>
                    </div>
                  )}
                </div>

                <div className="border-t border-slate-200 pt-3 mt-4 text-[10px] text-slate-400 font-semibold text-center">
                  🔐 تصاویر بلافاصله در مرورگر شما اسکن شده و هیچ کپی از آنها در سرورها نگهداری نمی‌شود.
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* --- SUB-TAB 2: AUTO EXPIRY ARCHIVE WITH AUTOMATED ALERTS --- */}
      {activeTab === "archive" && (
        <div className="space-y-6 animate-fade-in text-right">
          
          <div className="bg-amber-50 border border-amber-250 p-4.5 rounded-2xl flex items-start gap-3">
            <ShieldAlert className="w-8 h-8 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-extrabold text-amber-950 text-xs">سامانه هوشمند جلوگیر از ابطال ناخواسته اقامت اسپانیا</h4>
              <p className="text-[11px] text-amber-900 font-bold leading-relaxed mt-1">
                دولت اسپانیا جریمه‌های سنگینی برای انقضای مدارک یا تمدید نکردن آدرس شهرداری در نظر دارد. اگر سندی به محدوده ۶۰ روز مانده به انقضا برسد، سامانه تذکرات را به رنگ قرمز زنگدار مجهز می‌کند تا بلافاصله اقدام کنید.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Logger form */}
            <div className="lg:col-span-5 bg-slate-50/60 border border-slate-200 rounded-2xl p-4.5 space-y-4">
              <h4 className="font-extrabold text-xs text-slate-700">📌 ثبت سند هویتی جدید برای بایگانی</h4>
              
              <form onSubmit={handleAddArchive} className="space-y-3 font-semibold text-xs text-slate-700">
                <div className="space-y-1">
                  <label className="block text-[11px] font-black text-slate-550">عنوان مدرک:</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: کارت اقامت خود من، پاسپورت همسر..."
                    value={newDocName}
                    onChange={(e) => setNewDocName(e.target.value)}
                    className="w-full bg-white border border-slate-200 text-xs font-bold rounded-xl p-2.5 focus:outline-none focus:border-slate-400 text-right"
                  />
                </div>

                <div className="space-y-1 text-right">
                  <label className="block text-[11px] font-black text-slate-550">تاریخ مندرج انقضاء فیزیکی:</label>
                  <input
                    type="date"
                    required
                    value={newDocExpiry}
                    onChange={(e) => setNewDocExpiry(e.target.value)}
                    className="w-full bg-white border border-slate-200 text-xs font-bold rounded-xl p-2.5 focus:outline-none focus:border-slate-400 text-center font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> ذخیره در پورتال اسناد
                </button>
              </form>
            </div>

            {/* Right: Dynamic warnings archive */}
            <div className="lg:col-span-7 space-y-3.5">
              <h4 className="font-extrabold text-xs text-slate-800">📂 پرونده مدارک رصد‌شده شما</h4>
              
              <div className="space-y-3">
                {archiveDocs.map((doc) => {
                  const isCritical = doc.daysRemaining <= 60;
                  return (
                    <div
                      key={doc.id}
                      className={`border p-4 rounded-2xl flex flex-col justify-between text-right gap-3 transition-colors ${
                        isCritical
                          ? "bg-rose-50/80 border-rose-200"
                          : "bg-white border-slate-200"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <button
                          onClick={() => handleDeleteDoc(doc.id)}
                          className="p-1 px-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <Trash className="w-4 h-4" />
                        </button>

                        <div className="text-right">
                          <h5 className="font-bold text-slate-850 text-xs sm:text-sm">{doc.name}</h5>
                          <span className="text-[10px] text-slate-400 font-bold block mt-1">🕒 تاریخ اسمی انقضا: {doc.expiryDateStr}</span>
                        </div>
                      </div>

                      {/* Explicitly mandated alert line if critical */}
                      {isCritical ? (
                        <div className="bg-rose-100 border border-rose-300 p-2.5 rounded-xl text-[11px] font-extrabold text-rose-800 flex items-center justify-center gap-1.5 animate-pulse">
                          <ShieldAlert className="w-4 h-4 text-rose-700 shrink-0" />
                          <span>دوست عزیز، برای تمدید کارت اقامتت باید از همین هفته اقدام کنی.</span>
                        </div>
                      ) : (
                        <div className="text-[10px] text-emerald-800 font-bold bg-emerald-50 border border-emerald-100 p-2.5 rounded-xl flex items-center justify-center gap-1.5">
                          <span>سند در حاشیه کاملاً امن و دور از مهلت انقضاء فوری قرار دارد. ({doc.daysRemaining} روز مانده)</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
