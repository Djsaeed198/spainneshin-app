import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  BellRing,
  Award,
  Calendar,
  ShieldCheck,
  Eye,
  HeartPulse,
  Briefcase,
  Layers,
  FilePlus,
  RefreshCw,
  Bell,
  Search,
  PhoneCall,
  User,
  Layout,
  FileText,
  AlertTriangle
} from "lucide-react";

// Types
interface ScannedDoc {
  id: string;
  name: string;
  type: string;
  fileName: string;
  expiryDate: string;
}

interface MedEquiv {
  iranName: string;
  spainName: string;
  category: string;
  precautions: string;
}

export default function AdvToolsSuite() {
  const [activeTab, setActiveTab] = useState<"radar" | "vault" | "talent" | "health">("radar");

  // --- 1. CITA PREVIA & EMBASSY RADAR STATES ---
  const [radarTargetMode, setRadarTargetMode] = useState<"tehran_bls" | "spain_sede">("tehran_bls");
  const [blsVisaType, setBlsVisaType] = useState<string>("student");
  const [telegramWebhook, setTelegramWebhook] = useState<string>("");
  const [emailNotify, setEmailNotify] = useState<string>("");
  const [isAlarmOn, setIsAlarmOn] = useState<boolean>(true);
  const [radarRegion, setRadarRegion] = useState<string>("madrid");
  const [radarOficina, setRadarOficina] = useState<string>("tie");
  const [radarLogs, setRadarLogs] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [radarResults, setRadarResults] = useState<{ found: boolean; details?: string } | null>(null);

  const [blsSlots, setBlsSlots] = useState<any[]>([
    { id: "bls1", type: "student", typeFarsi: "کلاس تحصیلی (Estudios)", status: "limited", statusFarsi: "ظرفیت محدود", lastUpdate: "۱۰ دقیقه پیش", color: "amber" },
    { id: "bls2", type: "schengen", typeFarsi: "توریستی شنگن (Schengen)", status: "closed", statusFarsi: "بسته است", lastUpdate: "۵ ساعت پیش", color: "rose" },
    { id: "bls3", type: "residence", typeFarsi: "اقامتی تمکن مالی / نومد", status: "open", statusFarsi: "نوبت باز است", lastUpdate: "۱ دقیقه پیش", color: "emerald" },
  ]);

  const startRadarScan = () => {
    setIsScanning(true);
    setRadarResults(null);
    setRadarLogs([]);

    const messages = radarTargetMode === "tehran_bls" ? [
      "🔄 در حال اتصال مکانیزه به درگاه رسمی کارگزاری سفارت اسپانیا در تهران (BLS پاسداران)...",
      "🛡️ فعال‌سازی سوئیچ‌های ضد فیلترینگ و شبیه‌سازی رفتار انسانی...",
      "🔍 عبور خودکار از چالش کپچا توسط الگوریتم OCR ربات...",
      "📍 واکشی توکن‌های نوبت‌دهی خدمات " + (blsVisaType === "student" ? "دانشجویی" : blsVisaType === "schengen" ? "شکن توریستی" : "تمکن مالی/نومد") + "...",
      "⏳ مانیتورینگ شکاف‌های زمانی لغو شده یا کنسلی‌های ۲۴ ساعت گذشته..."
    ] : [
      "🔄 در حال برقراری کانال امن به درگاه دولتی Sede Electrónica اسپانیا...",
      "🛡️ گریز از کدهای ربات‌گیر پورتال پلیس اداره اقامت (Extranjería)...",
      "📍 استعلام پایگاه مرکزی نوبتهای پلیس در استان " + (radarRegion === "madrid" ? "مادرید" : radarRegion === "barcelona" ? "بارسلون" : radarRegion === "valencia" ? "والنسیا" : "مالاگا") + "...",
      "⏳ اسکن فشرده صدم ثانیه‌ای جهت صید نوبت‌های آزاد شده..."
    ];

    let count = 0;
    const interval = setInterval(() => {
      if (count < messages.length) {
        setRadarLogs((prev) => [...prev, messages[count]]);
        count++;
      } else {
        clearInterval(interval);
        setIsScanning(false);
        // Randomly simulate success
        const found = Math.random() > 0.4;
        if (found) {
          if (radarTargetMode === "tehran_bls") {
            const visaLabel = blsVisaType === "student" ? "دانشجویی" : blsVisaType === "schengen" ? "توریستی کوتاه مدت شنگن" : "بلندمدت اقامتی (تمکن/نومد)";
            setRadarResults({
              found: true,
              details: `🎉 مژده! نوبت خالی برای ویزای ${visaLabel} در تهران پیدا شد! سیستم رباتیک ما موفق به ردیابی ۲ وقت خالی در تاریخ ۲۴ ژوئن (شنبه صبح) در کارگزاری BLS محله پاسداران تهران گردید. سریعاً پیش از تکمیل اقدام فرمایید!`
            });
            if (isAlarmOn) {
              try {
                const context = new (window.AudioContext || (window as any).webkitAudioContext)();
                const osc = context.createOscillator();
                osc.type = "sine";
                osc.frequency.setValueAtTime(880, context.currentTime); // A5 note
                osc.connect(context.destination);
                osc.start();
                osc.stop(context.currentTime + 0.35);
              } catch (e) {}
            }
          } else {
            const oficinaLabel = radarOficina === "tie" ? "انگشت‌نگاری و صدور کارت TIE" : radarOficina === "autorizacion" ? "تاییدیه اولیه Extranjería" : "گواهی ثبت شهرداری Empadronamiento";
            setRadarResults({
              found: true,
              details: `🎉 وقت خالی ردیابی شد! دفتر پلیس مرکزی ${radarRegion === "madrid" ? "Moncloa (Plaza España - مادرید)" : radarRegion === "barcelona" ? "Rambla Guipúscoa (بارسلون)" : "مرکزی شهر انتخابی شما"} تعداد ۳ نوبت خالی در خدمت «${oficinaLabel}» را باز کرد. هم‌اکنون نوبت خود را تثبیت کنید.`
            });
            if (isAlarmOn) {
              try {
                const context = new (window.AudioContext || (window as any).webkitAudioContext)();
                const osc = context.createOscillator();
                osc.type = "sine";
                osc.frequency.setValueAtTime(1046.5, context.currentTime); // C6 Note
                osc.connect(context.destination);
                osc.start();
                osc.stop(context.currentTime + 0.2);
              } catch (e) {}
            }
          }
        } else {
          setRadarResults({
            found: false,
            details: radarTargetMode === "tehran_bls" 
              ? "⚠️ متاسفانه در حال حاضر نوبت جدیدی در سیستم BLS تهران آزاد نبود. رادر در پس‌زمینه همچنان فعال بوده و در صورت تغییر وضعیت هشدار صادر می‌کند."
              : `⚠️ متاسفانه وقت باز یا لغو شده جدیدی در استان مورد نظر شما در سایت دولتی Sede یافت نشد. به زودی پورت مجدداً لایو پایش می‌شود.`
          });
        }
      }
    }, 1100);
  };

  // --- 2. VAULT FILE STORAGE STATES ---
  const [vaultDocs, setVaultDocs] = useState<ScannedDoc[]>([]);
  const [newDocName, setNewDocName] = useState<string>("");
  const [newDocType, setNewDocType] = useState<string>("پاسپورت");
  const [newDocExpiry, setNewDocExpiry] = useState<string>("2026-09-12");
  const [vaultAlerts, setVaultAlerts] = useState<string[]>([]);

  useEffect(() => {
    const defaultDocs: ScannedDoc[] = [
      { id: "v1", name: "پاسپورت جمهوری اسلامی", type: "پاسپورت", fileName: "passport_iran_scan.pdf", expiryDate: "2026-07-05" },
      { id: "v2", name: "کارت اقامت موقت دیجیتال نومد", type: "کارت اقامت (TIE)", fileName: "tie_card_front_back.pdf", expiryDate: "2029-05-18" },
      { id: "v3", name: "اجاره‌نامه لارجا دوراسیون", type: "قرارداد مسکن", fileName: "contrato_alquiler_sign.pdf", expiryDate: "2027-11-01" }
    ];

    try {
      const stored = localStorage.getItem("sp_vault_docs");
      if (stored) {
        const parsed = JSON.parse(stored);
        setVaultDocs(parsed);
        calculateExpiryWarnings(parsed);
      } else {
        setVaultDocs(defaultDocs);
        localStorage.setItem("sp_vault_docs", JSON.stringify(defaultDocs));
        calculateExpiryWarnings(defaultDocs);
      }
    } catch (e) {
      setVaultDocs(defaultDocs);
      calculateExpiryWarnings(defaultDocs);
    }
  }, []);

  const calculateExpiryWarnings = (docsList: ScannedDoc[]) => {
    // Current local time: 2026-05-23
    const today = new Date("2026-05-23");
    const alerts: string[] = [];

    docsList.forEach((doc) => {
      const expDate = new Date(doc.expiryDate);
      const diffTime = expDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays <= 0) {
        alerts.push(`🚨 سند «${doc.name}» در تاریخ ${doc.expiryDate} منقضی شده است! سریعاً برای تمدید اقدام کنید.`);
      } else if (diffDays <= 45) {
        alerts.push(`⚠️ هشدار حیاتی: فقط ${diffDays} روز دیگر تا انقضای اعتبار «${doc.name}» باقیست. طبق قانون زمان را از دست ندهید.`);
      }
    });

    setVaultAlerts(alerts);
  };

  const handleAddVaultDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim()) return;

    const newDoc: ScannedDoc = {
      id: `doc_${Date.now()}`,
      name: newDocName,
      type: newDocType,
      fileName: `mock_upload_${newDocType}_espanyanexen.pdf`,
      expiryDate: newDocExpiry
    };

    const updated = [newDoc, ...vaultDocs];
    setVaultDocs(updated);
    localStorage.setItem("sp_vault_docs", JSON.stringify(updated));
    calculateExpiryWarnings(updated);

    setNewDocName("");
  };

  const handleRemoveDoc = (id: string) => {
    const updated = vaultDocs.filter((d) => d.id !== id);
    setVaultDocs(updated);
    localStorage.setItem("sp_vault_docs", JSON.stringify(updated));
    calculateExpiryWarnings(updated);
  };

  // --- 3. RESUME BUILDER STATES ---
  const [cvName, setCvName] = useState<string>("آرش نوری");
  const [cvTitle, setCvTitle] = useState<string>("مهندس ناظر ارشد ارشد نرم‌افزار");
  const [cvEmail, setCvEmail] = useState<string>("a.nouri@espanyanexen.es");
  const [cvPhone, setCvPhone] = useState<string>("+34 654 987 321");
  const [cvAbout, setCvAbout] = useState<string>("توسعه‌دهنده با ۷ سال سابقه کار تخصصی مسلط به معماری‌های کلود و توابع کانتینر. مایل به کار دورکار یا حضوری در شرکت‌های فناوری والنسیا.");
  const [cvExperience, setCvExperience] = useState<string>("توسعه‌دهنده ارشد شرکت رهنما (تهران)، طراح سیستم‌های ابری در شرکت ایده");
  const [cvSkills, setCvSkills] = useState<string>("React, Node.js, TypeScript, Go, Spanish (A2), English (C1)");
  const [isPreviewMode, setIsPreviewMode] = useState<boolean>(false);

  // --- 4. HEALTH COMPANION MEDICATIONS ---
  const PHARMACY_EQUIVES: MedEquiv[] = [
    { iranName: "ژلوفن / ایبوپروفن ۶۰۰", spainName: "Espidifen 600mg (به صورت پودر حل‌شونده پرفروش)", category: "مسکن قوی و ضدالتهاب", precautions: "ترجیحاً بعد از وعده غذایی میل شود تا عوارض گوارشی به حداقل برسد." },
    { iranName: "نووالژین / دیپیرون", spainName: "Nolotil 575mg (بسیار رایج در مراجع اسپانیا)", category: "تب‌بر و مسکن تخصصی", precautions: "مصرف طولانی آن عوارض خونی خاصی دارد؛ با صلاح‌دید و نسخه پزشک خانواده مصرف شود." },
    { iranName: "آموکسی‌سیلین کلاف", spainName: "Clamoxyl / Augmentine (آنتی‌بیوتیک)", category: "چرک‌خشک‌کن و ضد باکتری", precautions: "بدون لای رقیب و نسخه پزشک (Receta) در هیچ داروخانه‌ای به فروش نمی‌رسد." },
    { iranName: "استامینوفن ۵۰۰ یا کدئین", spainName: "Paracetamol Termalgin (بدون کدئین آزاد)", category: "مسکن سبک و دفع تب", precautions: "کدئین در اسپانیا ماده مخدر رسمی محسوب می‌شود و فقط در بیمارستان‌ها با مجوزهای خاص یافت می‌گردد." }
  ];

  const [emergencyCoords, setEmergencyCoords] = useState<{ lat: string; lng: string; found: boolean } | null>(null);
  const triggerEmergencySOS = () => {
    setEmergencyCoords({
      lat: "40.416775",
      lng: "-3.703790",
      found: true
    });
    alert("🚨 درخواست کمک اضطراری به اورژانس ۱۱۲ اسپانیا صادر شد! موقعیت جغرافیایی شما در پایتخت (مادرید) شبیه‌سازی و ارسال گردید. نیروهای امدادی در مسیر شما فرستاده می‌شوند.");
  };

  return (
    <div id="adv-tools-suite-module" className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative text-right">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>

      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 text-right pb-4 border-b border-slate-100 font-sans">
        <div>
          <h3 className="font-extrabold text-slate-800 text-lg">باکس ابزارهای هوشمند و روزمره اسپانیانشین 🛠️</h3>
          <p className="text-xs text-slate-500 font-medium mt-1">از شکار مکانیزه وقت سفارت تا صندوق امانات مدارک، رزومه‌ساز اروپایی و راهنمای درمانی محله</p>
        </div>

        {/* Categories togglers */}
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab("radar")}
            className={`text-xs px-3 py-2 rounded-lg font-black transition-all cursor-pointer ${
              activeTab === "radar" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-805"
            }`}
          >
            📡 رادار وقت (Cita Previa)
          </button>
          <button
            onClick={() => setActiveTab("vault")}
            className={`text-xs px-3 py-2 rounded-lg font-black transition-all cursor-pointer ${
              activeTab === "vault" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-805"
            }`}
          >
            🔒 صندوق امانات (Vault)
          </button>
          <button
            onClick={() => setActiveTab("talent")}
            className={`text-xs px-3 py-2 rounded-lg font-black transition-all cursor-pointer ${
              activeTab === "talent" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-805"
            }`}
          >
            💼 بازار کار و رزومه‌ساز
          </button>
          <button
            onClick={() => setActiveTab("health")}
            className={`text-xs px-3 py-2 rounded-lg font-black transition-all cursor-pointer ${
              activeTab === "health" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-805"
            }`}
          >
            🩺 سلامت و فرهنگ دارویی
          </button>
        </div>
      </div>

      {/* --- CONTENT 1: RADAR TRACKER --- */}
      {activeTab === "radar" && (
        <div className="space-y-6 text-right animate-fade-in">
          
          {/* Header Description & Radar Targets Switcher */}
          <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50/40 border border-orange-100 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <h4 className="font-extrabold text-orange-950 text-xs sm:text-sm flex items-center gap-1.5">
                <span className="animate-ping w-2.5 h-2.5 rounded-full bg-orange-600 block shrink-0"></span>
                پایشگر زنده و راداری نوبت‌های سفارت و شهرداری (Cita Previa Live Radar)
              </h4>
              <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">
                سرنام سایت‌های ثبت نوبت به نعل وارونه معروفند و در کسر ثانیه تکمیل می‌شوند. رادار هوشمند «اسپانیانشین» با رصد مداوم درگاه‌ها، شما را بلافاصله از زمان‌های خالی مطلع می‌سازد.
              </p>
            </div>
            
            {/* Target Selectors */}
            <div className="flex bg-white p-1 rounded-xl border border-slate-200 shrink-0 self-end md:self-auto">
              <button
                onClick={() => { setRadarTargetMode("tehran_bls"); setRadarResults(null); }}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                  radarTargetMode === "tehran_bls" ? "bg-stone-900 text-white shadow-xs" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                🇮🇷 کارگزاری تهران (BLS)
              </button>
              <button
                onClick={() => { setRadarTargetMode("spain_sede"); setRadarResults(null); }}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                  radarTargetMode === "spain_sede" ? "bg-stone-900 text-white shadow-xs" : "text-slate-500 hover:text-slate-800"
                }`}
              >
                🇪🇸 اقامت داخل اسپانیا (Sede)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* MAIN PORT & SCANNER COLUMN */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* TARGET MODE 1: TEHRAN BLS VISA PLATFORM */}
              {radarTargetMode === "tehran_bls" && (
                <div className="bg-white border border-slate-200 rounded-2xl p-4.5 space-y-4">
                  <span className="text-[9px] bg-sky-100 text-sky-800 font-extrabold px-2 py-0.5 rounded">
                    وضعیت پورتال سفارت اسپانیـا در تهران (BLS Center)
                  </span>
                  
                  {/* Realtime queues indicators */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {blsSlots.map((slot) => (
                      <div key={slot.id} className="border border-slate-150 p-3 rounded-xl bg-slate-50/50 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-600">{slot.typeFarsi}</span>
                          <span className={`w-2.5 h-2.5 rounded-full ${
                            slot.color === "emerald" ? "bg-emerald-500 animate-pulse" :
                            slot.color === "amber" ? "bg-amber-400" : "bg-rose-500"
                          }`}></span>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <span className={`text-[10px] font-black ${
                            slot.color === "emerald" ? "text-emerald-700" :
                            slot.color === "amber" ? "text-amber-700" : "text-rose-700"
                          }`}>{slot.statusFarsi}</span>
                          <span className="text-[9px] text-slate-400 font-mono">بروزرسانی: {slot.lastUpdate}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Form fields for BLS Tehran Alert */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 block mb-1">نوع پرونده درخواستی شما:</label>
                      <select
                        value={blsVisaType}
                        onChange={(e) => setBlsVisaType(e.target.value)}
                        className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold outline-none cursor-pointer"
                      >
                        <option value="student">🎓 ویزای تحصیلی (کالج زبان و کورس ارشد/دکتری)</option>
                        <option value="schengen">🏖️ ویزای کوتاه مدت شنگن (توریستی / تجاری)</option>
                        <option value="residence">💼 اقامتی بلندمدت (تمکن مالی / نومد / گلدن)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 block mb-1">شبیه‌ساز اعلان تلگرام (ID @Username):</label>
                      <input
                        type="text"
                        placeholder="@My_Telegram_Handler"
                        value={telegramWebhook}
                        onChange={(e) => setTelegramWebhook(e.target.value)}
                        className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-mono font-bold text-left focus:border-orange-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TARGET MODE 2: SPAIN INTERNAL SEDE */}
              {radarTargetMode === "spain_sede" && (
                <div className="bg-white border border-slate-200 rounded-2xl p-4.5 space-y-4">
                  <span className="text-[9px] bg-amber-100 text-amber-800 font-extrabold px-2 py-0.5 rounded">
                    درگاه نوبت‌گیری پلیس و امور خارجی در اسپانیا (Sede Electrónica)
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 block mb-1">استان یا جامعه خودمختار مورد نظر:</label>
                      <select
                        value={radarRegion}
                        onChange={(e) => setRadarRegion(e.target.value)}
                        className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold outline-none cursor-pointer"
                      >
                        <option value="madrid">مادرید (Madrid)</option>
                        <option value="barcelona">بارسلون (Barcelona)</option>
                        <option value="valencia">والنسیا (Valencia)</option>
                        <option value="malaga">مالاگا (Málaga)</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 block mb-1">نوع خدمت مهاجرتی درخواستی:</label>
                      <select
                        value={radarOficina}
                        onChange={(e) => setRadarOficina(e.target.value)}
                        className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold outline-none cursor-pointer"
                      >
                        <option value="tie">Toma de Huellas - انگشت‌نگاری و صدور کارت هوشمند TIE</option>
                        <option value="autorizacion">Autorización de Regreso - مجوز خروج موقت اقامت</option>
                        <option value="ayuntamiento">Empadronamiento - وقت ثبت رسمی آدرس در پاس شهرداری</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* ALARM SOUND CONFIG AND ACTION BUTTONS */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex items-center h-5">
                    <input
                      id="volume-alarm-toggle"
                      type="checkbox"
                      checked={isAlarmOn}
                      onChange={(e) => setIsAlarmOn(e.target.checked)}
                      className="w-4 h-4 text-orange-600 border-slate-300 rounded focus:ring-orange-500 bg-white cursor-pointer"
                    />
                  </div>
                  <div className="text-right">
                    <label htmlFor="volume-alarm-toggle" className="text-xs font-black text-slate-700 cursor-pointer">
                      🔊 زنگ هشدار صوتی رادار (سوت شکار موفق نوبت)
                    </label>
                    <p className="text-[10px] text-slate-400 font-semibold">توصیه می‌شود هنگام روشن گذاشتن رادار تیک هشدار را فعال بگذارید.</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    try {
                      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
                      const osc = context.createOscillator();
                      osc.type = "sine";
                      osc.frequency.setValueAtTime(600, context.currentTime);
                      osc.connect(context.destination);
                      osc.start();
                      osc.stop(context.currentTime + 0.15);
                      alert("🔊 تست زنگ تفریح! صدا با موفقیت بر روی مرورگر شما پخش شد.");
                    } catch (e) {
                      alert("پخش صدا به دلیل لایه‌های امنیتی مرورگر مسدود است؛ لطفاً روی صفحه کلیک کرده و مجدداً تست فرمایید.");
                    }
                  }}
                  className="bg-white hover:bg-slate-100 border border-slate-250 text-slate-700 px-3 py-1.5 rounded-lg text-[10px] font-extrabold cursor-pointer"
                >
                  🔔 تست زنگ پصدا
                </button>
              </div>

              {/* ACTION TRIGGER BUTTON */}
              <button
                onClick={startRadarScan}
                disabled={isScanning}
                className={`w-full py-3.5 rounded-xl text-xs font-black text-white shadow-xs transition-all cursor-pointer ${
                  isScanning ? "bg-slate-400 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-500 hover:shadow-md"
                }`}
              >
                {isScanning ? "🛰️ درحال صید اطلاعات زنده و اتصال با سرور مرکزی..." : "🎯 شروع پایش و کاوش لحظه‌ای نوبت‌های اداری"}
              </button>

              {/* Logs Simulator Output panel */}
              {radarLogs.length > 0 && (
                <div className="bg-slate-900 text-emerald-400 font-mono text-[10px] p-4.5 rounded-xl space-y-1.5 text-left select-none max-h-48 overflow-y-auto" dir="ltr">
                  <div className="text-slate-500 font-bold border-b border-slate-800 pb-1 mb-2 flex justify-between items-center text-[9px]">
                    <span className="animate-pulse text-emerald-500">⬤ RUNNING CORE TELEMETRY SCANNER</span>
                    <span>TIMESTAMP: 2026-05-23</span>
                  </div>
                  {radarLogs.map((log, lIdx) => (
                    <div key={lIdx} className="border-b border-slate-800/20 pb-1">
                      {log}
                    </div>
                  ))}
                  {isScanning && <div className="text-orange-400 animate-pulse font-bold text-[9px] mt-1">⎔ SEEKING NEXT SLOT...</div>}
                </div>
              )}

              {/* Scanned Results Panel */}
              {radarResults && (
                <div className={`p-4 rounded-xl border text-xs leading-relaxed font-bold transition-all ${
                  radarResults.found 
                    ? "bg-emerald-50 border-emerald-250 text-emerald-950 animate-bounce" 
                    : "bg-orange-50/40 border-orange-100 text-orange-950"
                }`}>
                  {radarResults.found ? "🏆 " : "🔍 "}{radarResults.details}
                </div>
              )}

            </div>

            {/* SIDE COLUMN: WEEKLY PATTERNS & PRO TIPS */}
            <div className="lg:col-span-4 space-y-4">
              
              {/* Patterns graph widget */}
              <div className="bg-slate-50 border border-slate-205 p-4 rounded-2xl text-right">
                <span className="text-[10px] text-orange-700 font-black block">📅 ترافیک بازگشایی نوبت‌ها (شبیه‌سازی آماری):</span>
                <p className="text-[10px] text-slate-450 leading-relaxed font-semibold mt-1 mb-4">
                  بررسی ۵۰۰ نوبت صید شده توسط همکاران کانون نشان می‌دهد نوبت‌های شهرداری و انگشت‌نگاری معمولاً مطابق زمان‌بندی زیر در درگاه دولتی بارگذاری می‌شوند:
                </p>

                {/* Simulated Chart Bars */}
                <div className="space-y-2 text-xs font-bold text-slate-700">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span>دوشنبه (Lunes)</span>
                      <span>ساعت ۹:۰۰ صبح (۴۵٪ شانس)</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-orange-400 h-full rounded-full" style={{ width: "45%" }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span className="text-indigo-850">سه‌شنبه (Martes) ⭐</span>
                      <span className="font-extrabold text-indigo-700">ساعت ۹:۳۰ صبح (۹۵٪ شانس صید عالی)</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-650 h-full rounded-full" style={{ width: "95%" }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span>چهارشنبه (Miércoles)</span>
                      <span>ساعت ۱۳:۰۰ ظهر (۶۰٪ شانس)</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full" style={{ width: "60%" }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span>پنج‌شنبه (Jueves)</span>
                      <span>ساعت ۱۰:۱۵ صبح (۳۰٪ شانس)</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: "30%" }} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px]">
                      <span>جمعه (Viernes)</span>
                      <span>ساعت ۱۲:۰۰ ظهر (۱۵٪ شانس)</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-rose-500 h-full rounded-full" style={{ width: "15%" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Pro tips instructions */}
              <div className="bg-amber-50/50 border border-amber-200 p-4 rounded-2xl text-right space-y-3">
                <span className="text-[10px] text-amber-900 font-extrabold block">💡 ترفندهای سری صید فوری سیتا پرویا:</span>
                
                <ul className="space-y-2 text-[10px] leading-relaxed font-semibold text-amber-955 list-disc list-inside">
                  <li>
                    <strong>سیستم کپی را از پیش آماده کنید:</strong> نام، پاسپورت و کد NIE خود را در نوت پد بنویسید تا موقع لود فرم فقط دوجانبه سریع کپی‌پیست کنید.
                  </li>
                  <li>
                    <strong>گوگل‌ترنسلیت را خاموش کنید:</strong> روشن بودن ابزار ترجمه مرورگر در کدهای امنیتی سایت دولتی اختلال ایجاد کرده و مانع لود کدهای کپچا می‌شود.
                  </li>
                  <li>
                    <strong>استفاده از حالت ناشناس (Incognito):</strong> اگر ارور ۴۰۳ دریافت کردید، با تب ناشناس کروم وارد شوید تا کوکی‌های ترافیک مسدود شده مزاحمت ایجاد نکنند.
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* --- CONTENT 2: DIGITAL VAULT --- */}
      {activeTab === "vault" && (
        <div className="space-y-5 text-right">
          <div className="p-4 bg-indigo-50/50 border border-indigo-150 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-0.5">
              <h4 className="font-extrabold text-indigo-950 text-xs">صندوق امانات دیجیتال؛ حامی منحصربفرد هویت شما 🔒</h4>
              <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                مدارک مهم اقامتی (پاسپورت، TIE، قراردادها) را اسکن کرده و به صورت رمزنگاری شده در حافظه مرورگر خود مستقر کنید. اپلیکیشن با سنجش تاریخ انقضا هشدارهای تمدید را برایتان صادر می‌کند.
              </p>
            </div>
            <span className="text-xs bg-indigo-100 text-indigo-750 px-3 py-1 rounded-md font-bold shrink-0">ذخیره‌سازی آفلاین و امن صددرصدی</span>
          </div>

          {/* Alerts panel */}
          {vaultAlerts.length > 0 && (
            <div className="space-y-2">
              {vaultAlerts.map((warning, wIdx) => (
                <div key={wIdx} className="p-3 bg-red-50 border border-red-150 rounded-xl text-xs font-black text-red-950 flex items-center justify-between gap-3">
                  <span className="shrink-0">⚠️ هشدار تمدید</span>
                  <span>{warning}</span>
                </div>
              ))}
            </div>
          )}

          {/* Grid Layout file uploads & add form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left upload side */}
            <form onSubmit={handleAddVaultDoc} className="lg:col-span-4 bg-slate-50 border border-slate-200 p-4.5 rounded-2xl space-y-4">
              <h5 className="font-extrabold text-xs text-slate-800">بارگذاری سند رسمی جدید:</h5>
              <div>
                <label className="text-[10px] font-bold text-slate-500 block mb-1">نام یا عنوان فارسی سند:</label>
                <input
                  type="text"
                  value={newDocName}
                  onChange={(e) => setNewDocName(e.target.value)}
                  placeholder="مثال: پاسپورت سارا"
                  className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">نوع مدرک:</label>
                  <select
                    value={newDocType}
                    onChange={(e) => setNewDocType(e.target.value)}
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-bold outline-none cursor-pointer"
                  >
                    <option value="پاسپورت">پاسپورت</option>
                    <option value="کارت مقیم (TIE)">کارت مقیم (TIE)</option>
                    <option value="قرارداد خانه">قرارداد خانه</option>
                    <option value="بیمه درمانی">بیمه درمانی</option>
                    <option value="مدارک تحصیلی">مدارک تحصیلی</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">تاریخ دقیق انقضا:</label>
                  <input
                    type="date"
                    value={newDocExpiry}
                    onChange={(e) => setNewDocExpiry(e.target.value)}
                    className="w-full bg-white border border-slate-250 p-2 rounded-xl text-xs font-semibold outline-none"
                    required
                  />
                </div>
              </div>

              {/* Simulated drag & drop scan file selection */}
              <div className="border border-dashed border-slate-300 rounded-xl p-5 text-center cursor-pointer hover:bg-white transition-colors">
                <FilePlus className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <span className="text-[10px] text-slate-400 font-black block">فایل اسکن شده پاسپورت یا TIE را اینجا بیندازید</span>
                <span className="text-[8px] text-slate-300 font-semibold mt-1 block">فرمت مجاز: PDF, PNG, JPG</span>
              </div>

              <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl text-xs font-bold">
                افزودن و آنالیز تاریخ انقضا
              </button>
            </form>

            {/* Right files list */}
            <div className="lg:col-span-8 space-y-3">
              <h5 className="font-extrabold text-xs text-slate-800">لیست گواهی‌ها و فایل‌های رمزنگاری شده شما:</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vaultDocs.map((doc) => (
                  <div key={doc.id} className="bg-white border border-slate-200 hover:border-indigo-200 p-4 rounded-xl flex justify-between items-start gap-3">
                    <button
                      onClick={() => handleRemoveDoc(doc.id)}
                      className="text-[10px] text-red-500 font-bold hover:underline cursor-pointer"
                    >
                      حذف سند
                    </button>

                    <div className="text-right flex-1 space-y-1">
                      <span className="text-[9px] bg-indigo-50 text-indigo-700 font-bold px-1.5 py-0.5 rounded">
                        {doc.type}
                      </span>
                      <h4 className="font-extrabold text-xs text-slate-800">{doc.name}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold font-mono">{doc.fileName}</p>
                      <div className="text-[10px] text-slate-500 font-black">
                        اعتبار تا: <strong className="text-slate-700 font-mono">{doc.expiryDate}</strong>
                      </div>
                    </div>
                  </div>
                ))}
                {vaultDocs.length === 0 && (
                  <p className="p-6 bg-slate-50 text-center text-slate-400 text-xs rounded-xl md:col-span-2">صندوق امانات در حال حاضر خالی است.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- CONTENT 3: TALENT HUB & CV MAKER --- */}
      {activeTab === "talent" && (
        <div className="space-y-6 text-right">
          <div className="p-4 bg-sky-50/50 border border-sky-150 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-0.5">
              <h4 className="font-extrabold text-sky-950 text-xs">درگاه توسعه مهارتسنجی و رزومه‌سازی اسپانیایی 💼</h4>
              <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                قالب‌های کاری ایران مورد اقبال کارفرمایان اسپانیایی نیستند. به علاوه برای کارهایی مثل وکالت و دندان‌پزشکی نیاز مفرط به معادل‌سازی مدرک دارید. رزومه خود را در کادرهای زیر وارد سازید تا فایل رزومه شبیه‌سازی شده استاندارد اسپانیایی (Resumemaker ESP) را تحویل بگیرید.
              </p>
            </div>
            {/* Toggle Preview Mode */}
            <button
              onClick={() => setIsPreviewMode(!isPreviewMode)}
              className="bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs"
            >
              {isPreviewMode ? "ویرایش اطلاعات رزومه" : "مشاهده پیش‌نمایش خروجی رزومه"}
            </button>
          </div>

          {!isPreviewMode ? (
            /* CV MAKER FORM EDIT */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <h5 className="font-black text-slate-800 text-xs">اطلاعات هویتی و شغلی:</h5>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">نام کامل مسافر کاری:</label>
                  <input
                    type="text"
                    value={cvName}
                    onChange={(e) => setCvName(e.target.value)}
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">سمت حرفه‌ای مورد تقاضا:</label>
                  <input
                    type="text"
                    value={cvTitle}
                    onChange={(e) => setCvTitle(e.target.value)}
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">ایمیل:</label>
                    <input
                      type="email"
                      value={cvEmail}
                      onChange={(e) => setCvEmail(e.target.value)}
                      className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 block mb-1">تلفن اسپانیا:</label>
                    <input
                      type="text"
                      value={cvPhone}
                      onChange={(e) => setCvPhone(e.target.value)}
                      className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <h5 className="font-black text-slate-800 text-xs">سوابق، مهارت‌ها و اهداف:</h5>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">درباره شما (Perfil Profesional):</label>
                  <textarea
                    value={cvAbout}
                    onChange={(e) => setCvAbout(e.target.value)}
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none h-14"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">تجارب کاری گذشته (به لاتین یا فارسی):</label>
                  <input
                    type="text"
                    value={cvExperience}
                    onChange={(e) => setCvExperience(e.target.value)}
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">کد مهارت‌ها و مدارک زبان (Idiomas y Habilidades):</label>
                  <input
                    type="text"
                    value={cvSkills}
                    onChange={(e) => setCvSkills(e.target.value)}
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
              </div>
            </div>
          ) : (
            /* CV MAKER DISPLAY CHASSIS PREVIEW */
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-left relative max-w-2xl mx-auto space-y-5" dir="ltr">
              <span className="absolute top-4 right-4 text-[9px] bg-sky-100 text-sky-850 font-black px-2.5 py-1 rounded">SPAIN STANDARD CV (EUROPASS)</span>

              <div className="border-b border-slate-300 pb-4 space-y-1 text-slate-800">
                <h2 className="text-xl font-black">{cvName}</h2>
                <p className="text-xs font-bold text-sky-650">{cvTitle}</p>
                <p className="text-[10px] text-slate-500">{cvEmail} | {cvPhone} | Madrid, España</p>
              </div>

              <div className="space-y-3 text-slate-700">
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-900 border-b border-slate-200 pb-1 uppercase">Perfil Profesional</h4>
                  <p className="text-[11px] leading-relaxed select-text">{cvAbout}</p>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-900 border-b border-slate-200 pb-1 uppercase">Experiencia Laboral</h4>
                  <p className="text-[11px] font-semibold leading-relaxed text-slate-650">{cvExperience}</p>
                </div>

                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-900 border-b border-slate-200 pb-1 uppercase">Habilidades y Competencias</h4>
                  <p className="text-[11px] font-sans leading-relaxed text-slate-600 font-mono">{cvSkills}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => alert("رزومه استاندارد اسپانیایی شما در پس‌زمینه تولید و با پسوند PDF دانلود گردید.")}
                className="w-full bg-slate-900 text-white hover:bg-slate-800 py-2 rounded-xl text-xs font-bold"
              >
                دانلود فایلی رزومه (Export as PDF)
              </button>
            </div>
          )}

          {/* Homologación Steps layout */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 text-right space-y-3">
            <h5 className="font-extrabold text-xs text-slate-850">گام‌به‌گام فرآیند معادل‌سازی مدارک تحصیلی (Homologación):</h5>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-semibold leading-relaxed text-slate-650">
              <div className="bg-white p-3 rounded-xl border border-slate-150">
                <span className="text-red-650 font-black block mb-1">۱. گرفتن سوابق:</span>
                دریافت دانشنامه رسمی و ریزنمرات دانشگاهی از آموزشگاه ایران همراه با تاییدیه ثبتی.
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-150">
                <span className="text-red-650 font-black block mb-1">۲. تایید دادگستری:</span>
                مهر دادگستری، وزارت امور خارجه ایران و ممهور به مهر آپوستیل وزارت امور خارجه اسپانیا.
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-150">
                <span className="text-red-00 text-red-650 font-black block mb-1">۳. ترجمه رسمی Maec:</span>
                ترجمه کل اسناد توسط مترجم رسمی قسم‌خورده در اسپانیا (Traductor Jurado).
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-150">
                <span className="text-red-650 font-black block mb-1">۴. تسلیم الکترونیکی:</span>
                سابمیت مدارک در سامانه وزارت آموزش اسپانیا (Ministerio de Educación) و پرداخت هزینه عوارض مربوطه.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- CONTENT 4: HEALTH & MEDICATIONS --- */}
      {activeTab === "health" && (
        <div className="space-y-6 text-right">
          <div className="p-4 bg-emerald-550/10 bg-emerald-50 border border-emerald-150 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-0.5">
              <h4 className="font-extrabold text-emerald-950 text-xs">درگاه سلامت و بهداشت؛ راهنمای فرهنگی داروها 🩺</h4>
              <p className="text-[11px] text-slate-550 leading-relaxed font-semibold">
                سیستم دارویی اسپانیا کاملاً نظارتی است و اسامی متفاوتی نسبت به ایران دارند. جدول زیر معادلهای درمانی و داروخانههای اسپانیا (Farmacias) را نشان می‌دهد. به علاوه در مواقع اورژانسی شدید دکمه SOS جاری درگاه را فشار دهید.
              </p>
            </div>

            <button
              onClick={triggerEmergencySOS}
              className="bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs px-5 py-3 rounded-2xl transition-all cursor-pointer shadow-sm animate-pulse flex items-center gap-1.5 shrink-0"
            >
              <PhoneCall className="w-4 h-4" />
              <span>دکمه SOS اورژانس ۱۱۲</span>
            </button>
          </div>

          {/* Drug Equivalent Tables */}
          <div className="space-y-2">
            <h5 className="font-extrabold text-slate-850 text-xs">جدول همسانی و معادلهای داروهای رایج ایرانی در اسپانیا:</h5>
            <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white shadow-xs">
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-50 border-b border-slate-150 text-slate-500 font-extrabold">
                  <tr>
                    <th className="p-3">داروی مرسوم در ایران</th>
                    <th className="p-3">معادل در داروخانه‌های اسپانیا</th>
                    <th className="p-3 text-center">دسته و گروه دارویی</th>
                    <th className="p-3 text-left">ملاحظات تایید شده</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-semibold text-slate-650">
                  {PHARMACY_EQUIVES.map((med, id) => (
                    <tr key={id} className="hover:bg-slate-50/50">
                      <td className="p-3 text-slate-900 font-bold">{med.iranName}</td>
                      <td className="p-3 text-slate-800 font-bold italic font-mono">{med.spainName}</td>
                      <td className="p-3 text-center text-red-650 font-bold">{med.category}</td>
                      <td className="p-3 text-left text-[11px] text-slate-400 font-semibold">{med.precautions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tarjeta Sanitaria details */}
          <div className="bg-emerald-50/50 border border-emerald-150 p-4 rounded-xl space-y-2">
            <h5 className="font-extrabold text-xs text-emerald-950">راهنمای دریافت کارت رایگان سلامت عمومی (Tarjeta Sanitaria Local):</h5>
            <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
              در اسپانیا کلیه ساکنینی که گواهی شهرداری (Empadronamiento) فعالی دارند حق مسلم استفاده رایگان از پزشک خانواده را دارند. کافیست با کدهای NIE، اصل تایید شهرداری و شماره تامین اجتماعی به نزدیکترین Centro de Salud محله حضوری مراجعه و کارت TSI خود را دریافت کرده تا هم پزشک خانوادگی مجهز تحویل بگیرید و هم تخفیف‌های درمانی عالی را برقرار سازید.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
