import React, { useState, useEffect } from "react";
import {
  Sparkles,
  TrendingUp,
  Bell,
  FileText,
  CheckCircle,
  ArrowRight,
  Settings,
  Info,
  RefreshCw,
  Layers,
  Calendar,
  ShieldCheck,
  Mail,
  Send,
  ChevronRight,
  Check,
  AlertTriangle,
  FileSpreadsheet,
  Download,
  Fingerprint,
  UserCheck,
  MapPin,
  HelpCircle
} from "lucide-react";

interface SmartAdditionsSuiteProps {
  onPointsAdded?: (pts: number, reason: string) => void;
}

export default function SmartAdditionsSuite({ onPointsAdded }: SmartAdditionsSuiteProps) {
  const [activeTab, setActiveTab] = useState<"residency" | "rate" | "alerts" | "contract">("residency");

  // --- 1. RESIDENCY DASHBOARD STATES ---
  const [residencyPath, setResidencyPath] = useState<"nomad" | "student" | "nonlucrative">("nomad");
  const [completedSteps, setCompletedSteps] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("sp_res_completed_steps");
      return stored ? JSON.parse(stored) : ["step-1", "step-2"];
    } catch {
      return ["step-1", "step-2"];
    }
  });
  const [targetRenewalDate, setTargetRenewalDate] = useState<string>("2027-04-15");
  const [renterAptType, setRenterAptType] = useState<string>("madrid_center");

  // Save steps to localStorage
  const toggleStep = (stepId: string) => {
    let updated;
    if (completedSteps.includes(stepId)) {
      updated = completedSteps.filter(s => s !== stepId);
    } else {
      updated = [...completedSteps, stepId];
      if (onPointsAdded) {
        onPointsAdded(15, `تکمیل گام جدید در چک‌لیست اقامت: ${stepId}`);
      }
    }
    setCompletedSteps(updated);
    localStorage.setItem("sp_res_completed_steps", JSON.stringify(updated));
  };

  const nomadSteps = [
    { id: "step-1", title: "بررسی تمکن مالی و درآمد ماهیانه", desc: "اثبات درآمد حداقل ۷۸,۰۰۰,۰۰۰ تومان در ماه (۲,۶۴۰ یورو)", tip: "پرینت ۳ ماهه حساب متصل به فاکتورهای رسمی ترجیحا زبان انگلیسی." },
    { id: "step-2", title: "ترجمه رسمی عدم سوءپیشینه و آپوستیل", desc: "ترجمه رسمی قوه قضائیه به همران هولوگرام آپوستیل دادگستری ایران", tip: "سوءپیشینه فقط ۳ ماه از تاریخ صدور اعتبار دارد." },
    { id: "step-3", title: "امضا و ثبت قرارداد سه‌ماهه با کارفرمای خارجی", desc: "قرارداد باید اثبات کند کار شما به صورت ریموت / دورکاری است", tip: "نام کارفرما، مبلغ و تعهدات باید به طور مجزا قید گردد." },
    { id: "step-4", title: "ارسال پرونده به پورتال مهاجرتی UGE", desc: "ثبت از داخل خاک اسپانیا (اقامت ۳ ساله مستقیم)", tip: "ترجیحاً در ساعات ابتدایی صبح دوشنبه برای سریع‌تر لود شدن آپلود کنید." },
    { id: "step-5", title: "ثبت آدرس و شهرداری (Empadronamiento)", desc: "مراجعه به شهرداری محلی کانتون جهت ثبت دفتری محل سکونت جدید", tip: "صاحب‌خانه باید برود یا فرم رضایت امضا کند." },
    { id: "step-6", title: "انگشت‌نگاری و صدور کارت فیزیکی TIE", desc: "مراجعه حضوری به اداره پلیس ملی و دریافت کارت هوشمند هویت خارجی", tip: "عکس رسمی بدون رتوش با پس‌زمینه سفید به همراه داشته باشید." }
  ];

  const studentSteps = [
    { id: "step-1", title: "اخذ پذیرش رسمی از کالج زبان یا دانشگاه", desc: "ثبت‌نام رسمی در کورسهای دست‌کم ۲۰ ساعت در هفته در اسپانیا", tip: "کالج منتخب باید معتبر توسط Instituto Cervantes باشد." },
    { id: "step-2", title: "بیمه درمانی سینیسترو ثرو (Sin Copago)", desc: "خرید بیمه درمانی تمام‌عیار اختصاصی مراجع اسپانیایی بدون فرانشیز", tip: "بیمه‌ شرکت‌های آدسلاس یا سانیتاس بسیار محبوب و معتبرند." },
    { id: "step-3", title: "گواهی تمکن مالی یورو در حساب بانکی", desc: "اثبات داشتن وجوه حد نصاب IPREM معادل سالانه ۷,۲۰۰ یورو", tip: "تمکن بانک پاسارگاد یا سامان با نرخ رسمی یورو دولتی مقبول است." },
    { id: "step-4", title: "ملاقات حضوری در سفارت تهران (BLS)", desc: "تحویل فیزیکی پرونده و مصاحبه تخصصی اولیه", tip: "فرم ویزای ملی را به صورت دست‌نویس با خودکار آبی پر کنید." },
    { id: "step-5", title: "ترخیص درگاه فرودگاه و انگشت‌نگاری TIE", desc: "ثبت اقامت دانش‌آموزی در پلیس مرکزی ظرف ۳۰ روز پس از ورود", tip: "مجوز کار تا ۳۰ ساعت در هفته به صورت خودکار فعال است." }
  ];

  const currentSteps = residencyPath === "nomad" ? nomadSteps : studentSteps;
  const progressPercent = Math.round((completedSteps.filter(id => currentSteps.some(cs => cs.id === id)).length / currentSteps.length) * 100);

  // --- 2. REAL-TIME RATE STATES ---
  const [rateSource, setRateSource] = useState<"free_market" | "nima" | "gold_partner">("free_market");
  const [currentEURPrice, setCurrentEURPrice] = useState<number>(67850);
  const [dailyChange, setDailyChange] = useState<number>(-0.35);
  const [conversionDirection, setConversionDirection] = useState<"eur_to_irr" | "irr_to_eur">("eur_to_irr");
  const [calcInEuro, setCalcInEuro] = useState<string>("100");
  const [calcInToman, setCalcInToman] = useState<string>("6,785,000");
  const [isRefreshingRate, setIsRefreshingRate] = useState<boolean>(false);
  const [rateHistory, setRateHistory] = useState<number[]>([68100, 68300, 68050, 67900, 67950, 67800, 67850]);
  const [rateAlertVal, setRateAlertVal] = useState<string>("67000");
  const [rateAlertActive, setRateAlertActive] = useState<boolean>(false);

  // Simulator of price refresh
  const triggerRateRefresh = () => {
    setIsRefreshingRate(true);
    setTimeout(() => {
      let base = 67850;
      let change = -0.35;
      if (rateSource === "nima") {
        base = 52400;
        change = +0.12;
      } else if (rateSource === "gold_partner") {
        base = 67600;
        change = -0.05;
      } else {
        base = 67850 + Math.floor((Math.random() - 0.5) * 300);
        change = parseFloat(((Math.random() - 0.5) * 1.5).toFixed(2));
      }
      setCurrentEURPrice(base);
      setDailyChange(change);
      
      // Update Conversion Outputs
      if (conversionDirection === "eur_to_irr") {
        const parsed = parseFloat(calcInEuro.replace(/,/g, "")) || 0;
        setCalcInToman((parsed * base).toLocaleString("fa-IR"));
      } else {
        const parsed = parseFloat(calcInToman.replace(/,/g, "")) || 0;
        setCalcInEuro((parsed / base).toFixed(1));
      }

      // Update history chart data
      const newHist = [...rateHistory.slice(1), base];
      setRateHistory(newHist);

      setIsRefreshingRate(false);
      if (onPointsAdded) {
        onPointsAdded(5, "استعلام قیمت زنده و به‌روزرسانی نوسان ارز");
      }
    }, 850);
  };

  useEffect(() => {
    triggerRateRefresh();
  }, [rateSource]);

  const handleRateValChange = (val: string, direction: "eur_to_irr" | "irr_to_eur") => {
    if (direction === "eur_to_irr") {
      setCalcInEuro(val);
      const cleaned = parseFloat(val) || 0;
      setCalcInToman(Math.round(cleaned * currentEURPrice).toLocaleString("fa-IR"));
    } else {
      setCalcInToman(val);
      const cleaned = parseFloat(val.replace(/,/g, "")) || 0;
      if (currentEURPrice > 0) {
        setCalcInEuro((cleaned / currentEURPrice).toFixed(1));
      }
    }
  };

  // --- 3. SMART ALERTS STATES ---
  const [alertTypeFilters, setAlertTypeFilters] = useState<string[]>(["cita", "law", "currency"]);
  const [telegramId, setTelegramId] = useState<string>("@iranian_madrid_bot");
  const [emailAlerts, setEmailAlerts] = useState<string>("espananeshin@gmail.com");
  const [lastSystemNotifications, setLastSystemNotifications] = useState<any[]>([
    { id: 1, type: "cita", title: "🟢 بازگشایی وقت‌های اداره اقامت (TIE)", body: "تعداد ۱۵ نوبت خالی برای انگشت‌نگاری در منطقه Rambla Guipúscoa بارسلون ردیابی شد.", time: "۳ دقیقه پیش", badge: "مهم" },
    { id: 2, type: "law", title: "📜 بروزرسانی درگاه دولتی BOE", desc: "قانون اثبات بیمه سفارت آسان‌تر شد؛ اکنون مدارک آنلاین قابل ارسال است.", time: "۱ ساعت پیش", badge: "حقوقی" },
    { id: 3, type: "currency", title: "📉 افت کانال قیمتی یورو آزاد", body: "نرخ پایه یورو به کمتر از ۶۷,۷۰۰ تومان عقب‌نشینی کرد؛ بهترین فرصت تمکن.", time: "۳ ساعت پیش", badge: "ارز" },
    { id: 4, type: "cita", title: "⚠️ هشدار ترافیک درگاه BLS پاسداران", body: "سفارت اسپانیا برای دوره‌های تحصیلی تابستان ظرفیت پذیرش را محدود کرد.", time: "دیروز", badge: "سفارت" },
  ]);
  const [isAlertSubscribed, setIsAlertSubscribed] = useState<boolean>(true);
  const [localToast, setLocalToast] = useState<{ show: boolean; title: string; body: string } | null>(null);

  const triggerTestAlert = () => {
    setLocalToast({
      show: true,
      title: "📡 رادار هوشمند: نوبت ویژه آزاد شد!",
      body: "سیستم اعلان آنی ما موفق به ردیابی ۱ نوبت لغو شده در دفتر پلیس Aluche مادرید برای فردا ساعت ۹ صبح گردید."
    });

    // Sound alert
    try {
      const context = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.connect(gain);
      gain.connect(context.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, context.currentTime); // tone A5
      gain.gain.setValueAtTime(0.5, context.currentTime);
      osc.start();
      osc.stop(context.currentTime + 0.25);
    } catch (e) {
      console.log("Audio not allowed yet");
    }

    setTimeout(() => {
      setLocalToast(null);
    }, 5000);

    if (onPointsAdded) {
      onPointsAdded(10, "تست زیرسیستم اعلانات هوشمند و خروجی صوتی");
    }
  };

  const toggleFilter = (filterType: string) => {
    if (alertTypeFilters.includes(filterType)) {
      setAlertTypeFilters(alertTypeFilters.filter(f => f !== filterType));
    } else {
      setAlertTypeFilters([...alertTypeFilters, filterType]);
    }
  };

  // --- 4. BILINGUAL CONTRACT BUILDER ---
  const [contractTemplate, setContractTemplate] = useState<"rental" | "sublease" | "services">("rental");
  const [ownerName, setOwnerName] = useState<string>("Carlos Moreno");
  const [tenantName, setTenantName] = useState<string>("علی رضایی (Ali Rezaei)");
  const [rentPriceVal, setRentPriceVal] = useState<number>(850);
  const [fianzaMonthsVal, setFianzaMonthsVal] = useState<number>(2);
  const [landlordPassport, setLandlordPassport] = useState<string>("Y1802938-Z");
  const [tenantPassport, setTenantPassport] = useState<string>("MP9872513");
  const [contractDays, setContractDays] = useState<number>(365);
  const [generatedDocText, setGeneratedDocText] = useState<any>(null);
  const [previewTab, setPreviewTab] = useState<"bilingual" | "spanish" | "farsi">("bilingual");
  const [isDocCopied, setIsDocCopied] = useState<boolean>(false);

  const buildContractDocument = () => {
    if (contractTemplate === "rental") {
      setGeneratedDocText({
        spanish: `CONTRATO DE ARRENDAMIENTO DE VIVIENDA LAU
Reunidos:
De una parte, como Arrendador: Don/Doña ${ownerName}, con documento de identidad nº ${landlordPassport}.
De otra parte, como Arrendatario: Don/Doña ${tenantName}, con pasaporte/NIE nº ${tenantPassport}.

CLAUSULAS:
PRIMERA: El arrendador cede en alquiler el inmueble por el plazo de 1 año (${contractDays} días).
SEGUNDA: La renta mensual acordada es de ${rentPriceVal} Euros, pagaderas dentro de los primeros 5 días del mes.
TERCERA: El arrendatario entrega el importe de ${(rentPriceVal * fianzaMonthsVal).toLocaleString()} Euros en concepto de FIANZA legal (${fianzaMonthsVal} meses).
CUARTA: Los gastos de suministros (luz, agua, gas) correrán a cargo del Arrendatario.`,
        
        farsi: `قرارداد مکتوب اجاره مسکن قانونی (مطابق قانون LAU اسپانیا)
طرفین قرارداد:
طرف اول مالک (Arrendador): جناب/سرکار خانم ${ownerName} با شماره شناسایی ${landlordPassport}.
طرف دوم مستاجر (Arrendatario): جناب آقای/خانم ${tenantName} با شماره پاسپورت/کارت هویت ${tenantPassport}.

بندهای قرارداد (Clausulas):
بند اول: مالک، ملک مذکور را به مدت ۱ سال کامل (معادل ${contractDays} روز) به اجاره واگذار می‌کند.
بند دوم: اجاره‌بها ماهانه معادل ${rentPriceVal} یورو تعیین گردید که باید ظرف ۵ روز اول هر ماه تسویه شود.
بند سوم: مستاجر مبلغ ${(rentPriceVal * fianzaMonthsVal).toLocaleString()} یورو را به عنوان ودیعه مسکن (پول پیش) به میزان ${fianzaMonthsVal} ماه اجاره به مالک تسلیم کرد.
بند چهارم: هزینه‌های جاری از جمله برق، آب و گاز در تعهد تام مستاجر خواهد بود.`
      });
    } else if (contractTemplate === "sublease") {
      setGeneratedDocText({
        spanish: `CONTRATO DE ALQUILER DE HABITACION (SUBARRENDAMIENTO)
De una parte: ${ownerName} (Arrendador de habitación)
De otra parte: ${tenantName} (Inquilino de habitación)

CONDICIONES:
1. Se cede el uso exclusivo de la habitación número 2 situada en el piso compartido.
2. La fianza fijada es de ${(rentPriceVal * fianzaMonthsVal).toLocaleString()} Euros.
3. El pago mensual es de ${rentPriceVal} Euros e incluye el acceso a internet y zonas comunes (cocina y baño).
4. El contrato tiene una duración de 6 meses prorrogables de mutuo acuerdo.`,
        
        farsi: `اجاره‌نامه رسمی اتاق شخصی در آپارتمان مشترک (Subarriendo)
مابین طرفین:
جناب آقای ${ownerName} (به عنوان موجر اتاق)
و جناب آقای/خانم ${tenantName} (به عنوان مستاجر اتاق)

شرایط ثبتی:
۱. حق استفاده اختصاصی از اتاق شماره ۲ واقع در آپارتمان هم‌خانگی واگذار می‌شود.
۲. پول پیش یا ودیعه معادل ${(rentPriceVal * fianzaMonthsVal).toLocaleString()} یورو به صورت امانی تودیع می‌شود.
۳. اجاره‌بهای ماهانه معادل ${rentPriceVal} یورو می‌باشد که شامل اینترنت پرسرعت و دسترسی به فضاهای عمومی (آشپزخانه و حمام) است.
۴. مدت اعتبار اولیه قرارداد ۶ ماه بوده و در صورت رضایت طرفین قابل تمدید است.`
      });
    } else {
      setGeneratedDocText({
        spanish: `CONTRATO DE PRESTACION DE SERVICIOS PROFESIONALES (Freelance)
De una parte contratante: S.L. ${ownerName} (Cliente con sede registrada)
De otra parte contratista: Don/Doña ${tenantName} (Profesional Autónomo)

ACUERDOS:
1. El contratista prestará servicios de desarrollo informático, diseño o consultoría remota.
2. La retribución se establece en ${rentPriceVal} Euros mensuales, facturados al final de cada mes de servicio.
3. El plazo de entrega de los informes obligatorios mensuales se cifra en 30 días laborables.
4. Ley Aplicable: Las partes se someten a la jurisdicción de los tribunales de España.`,
        
        farsi: `قرارداد ارائه خدمات حرفه‌ای دورکاری و فریلنسر (پورتال دیپلماتیک نومد)
مابین طرفین محترم:
شرکت حقوقی ${ownerName} (کارفرما و متقاضی دورکار مستقر در اتحادیه اروپا)
و جناب آقای/خانم ${tenantName} (پیمانکار آزاد و متخصص فریلنسر)

مفاد موافقت‌نامه:
۱. مجری متعهد به ارائه خدمات برنامه‌نویسی، طراحی یا مشاوره فنی در فواصل مورد نیاز دورکاری است.
۲. مخرج مالی ماهیانه معادل ${rentPriceVal} یورو تعیین می‌گردد که با فاکتور رسمی Autónomo در پایان هر ماه واریز می‌شود.
۳. مهلت ارائه گزارش کاری ماهانه ۳۰ روز کاری از مبدا فاکتور است.
۴. صلاحیت قضایی: این قرارداد طبق قوانین حاکمیتی تجاری و مدنی پادشاهی اسپانیا به مراجع ذی‌صلاح ارجاع می‌شود.`
      });
    }
  };

  useEffect(() => {
    buildContractDocument();
  }, [contractTemplate, ownerName, tenantName, rentPriceVal, fianzaMonthsVal, landlordPassport, tenantPassport, contractDays]);

  const copyContractToClipboard = () => {
    if (!generatedDocText) return;
    let fullText = "";
    if (previewTab === "bilingual") {
      fullText = `================ SPANISH TEXT ================\n${generatedDocText.spanish}\n\n================ FARSI TRANSLATION ================\n${generatedDocText.farsi}`;
    } else if (previewTab === "spanish") {
      fullText = generatedDocText.spanish;
    } else {
      fullText = generatedDocText.farsi;
    }
    navigator.clipboard.writeText(fullText);
    setIsDocCopied(true);
    setTimeout(() => setIsDocCopied(false), 2000);

    if (onPointsAdded) {
      onPointsAdded(15, `کپی متن قرارداد اداری و ترجمه رسمی دوزبانه قالب ${contractTemplate}`);
    }
  };

  return (
    <div id="smart-additions-suite-container" className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs relative overflow-hidden text-right font-sans">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-indigo-500 via-amber-400 to-indigo-500"></div>

      {/* Main header block */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-5 border-b border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="bg-indigo-100 text-indigo-800 text-[10px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-600 animate-pulse" />
              ویژگی‌های لایو هوشمند
            </span>
            <h3 className="font-extrabold text-slate-800 text-lg">باکس ابزارهای درخواستی و ویژه مهاجرین 🚀</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            دسترسی متمرکز به پایشگرهای پیشرفته اقامتی، نرخ ارز نوسانی بازار، هشدارهای خودکار ایمیل/تلگرام و رزومه‌ساز قراردادهای قانونی دوزبانه.
          </p>
        </div>

        {/* Categories togglers to match the exact 4 pills of the image screenshots */}
        <div className="flex flex-wrap gap-2.5 bg-slate-100 p-1.5 rounded-2xl shrink-0">
          <button
            onClick={() => setActiveTab("residency")}
            className={`text-xs px-3.5 py-2.5 rounded-xl font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "residency" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>✨</span>
            <span>بهبود داشبورد اقامت</span>
          </button>
          <button
            onClick={() => setActiveTab("rate")}
            className={`text-xs px-3.5 py-2.5 rounded-xl font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "rate" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>📊</span>
            <span>ویجت نرخ لحظه‌ای</span>
          </button>
          <button
            onClick={() => setActiveTab("alerts")}
            className={`text-xs px-3.5 py-2.5 rounded-xl font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "alerts" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>🔔</span>
            <span>اعلانات هوشمند</span>
          </button>
          <button
            onClick={() => setActiveTab("contract")}
            className={`text-xs px-3.5 py-2.5 rounded-xl font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === "contract" ? "bg-white text-slate-800 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <span>📄</span>
            <span>پیش‌نویس قرارداد</span>
          </button>
        </div>
      </div>

      {/* Local Toast Alert simulator */}
      {localToast && (
        <div className="fixed top-5 right-5 z-50 max-w-sm bg-slate-900 text-white p-4.5 rounded-2xl shadow-xl border border-slate-700 animate-slide-in flex items-start gap-3 text-right" dir="rtl">
          <div className="w-9 h-9 flex items-center justify-center bg-orange-500 rounded-full shrink-0 text-white text-lg">
            📣
          </div>
          <div className="space-y-1">
            <h5 className="font-extrabold text-[11px] text-orange-400">{localToast.title}</h5>
            <p className="text-[10px] text-slate-300 leading-relaxed font-semibold">{localToast.body}</p>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 🏆 TAB 1: RESIDENCY DASHBOARD UPGRADE */}
      {activeTab === "residency" && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Control Form & Visual Progress Circle */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 p-5 rounded-2.5xl space-y-5">
              <div className="text-right">
                <span className="text-[10px] text-indigo-700 font-black block">گزینه‌های مسیر پرونده اقامتی:</span>
                <p className="text-[10px] text-slate-400 leading-relaxed mt-0.5">درصد تایید و تکمیل اسناد پرونده بر مبنای درگاه‌های BOE اسپانیا</p>
              </div>

              {/* Path Switchers */}
              <div className="grid grid-cols-3 gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
                <button
                  onClick={() => setResidencyPath("nomad")}
                  className={`text-[10px] py-1.5 rounded-lg font-black transition-all cursor-pointer ${
                    residencyPath === "nomad" ? "bg-indigo-650 text-white" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  نومد (Nomad)
                </button>
                <button
                  onClick={() => setResidencyPath("student")}
                  className={`text-[10px] py-1.5 rounded-lg font-black transition-all cursor-pointer ${
                    residencyPath === "student" ? "bg-indigo-650 text-white" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  تحصیلی
                </button>
                <button
                  onClick={() => setResidencyPath("nonlucrative")}
                  className={`text-[10px] py-1.5 rounded-lg font-black transition-all cursor-pointer ${
                    residencyPath === "nonlucrative" ? "bg-indigo-650 text-white font-black" : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  تمکن مالی
                </button>
              </div>

              {/* Circular Gauge visualization */}
              <div className="flex flex-col items-center justify-center py-2 bg-white border border-slate-150 rounded-2xl relative overflow-hidden">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="50"
                      className="text-slate-100"
                      strokeWidth="10"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="50"
                      className="text-indigo-600 transition-all duration-1000"
                      strokeWidth="10"
                      strokeDasharray={2 * Math.PI * 50}
                      strokeDashoffset={2 * Math.PI * 50 * (1 - progressPercent / 100)}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-black font-mono text-slate-800">{progressPercent}%</span>
                    <span className="text-[8px] text-slate-400 font-extrabold block">اماده‌سازی مدارک</span>
                  </div>
                </div>

                <div className="text-center mt-3 mr-1">
                  <span className="text-[10px] font-black text-slate-700 block">
                    {completedSteps.length} از {currentSteps.length} مدرک تایید شده است
                  </span>
                </div>
              </div>

              {/* Target Renewals Countdown */}
              <div className="bg-amber-50/50 border border-amber-100 p-3.5 rounded-xl space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold text-amber-900">
                  <span className="font-mono">{targetRenewalDate}</span>
                  <span>🗓️ زمان سررسید پرونده بعدی:</span>
                </div>
                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                  توصیه می‌شود دست‌کم ۴۵ روز قبل از این تاریخ مدارک هویتی خود را جهت بازشدن پورتال ثبت مجدد، ارسال بفرمایید.
                </p>
                <label htmlFor="renewal-date-picker" className="sr-only">تاریخ سررسید تمدید اقامت</label>
                <input
                  id="renewal-date-picker"
                  type="date"
                  value={targetRenewalDate}
                  onChange={(e) => setTargetRenewalDate(e.target.value)}
                  className="w-full mt-2 p-1 px-2 text-[10px] font-mono border border-slate-200 bg-white rounded-lg focus:outline-none"
                />
              </div>

            </div>

            {/* Timed Step Flow List */}
            <div className="lg:col-span-8 bg-white border border-slate-200 p-5 rounded-2.5xl space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <span className="text-[9px] bg-indigo-50 text-indigo-800 font-extrabold px-2 py-0.5 rounded">
                  {residencyPath === "nomad" ? "ویزای فوق تخصصی نومد ۳ ساله" : residencyPath === "student" ? "ویزای ۱ ساله مینی‌کورسی مجمع" : "اقامت مستقل تمکن مالی غیر سودآور"}
                </span>
                <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm">گام‌های پیشبرد پرونده و تاییدیه آفیسر پلیس</h4>
              </div>

              {residencyPath === "nonlucrative" ? (
                <div className="p-10 text-center space-y-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center text-amber-650 mx-auto text-xl font-bold">⚠️</div>
                  <h5 className="font-extrabold text-slate-800 text-xs">قفل هوشمند پرونده تمکن مالی (غیرسودآور)</h5>
                  <p className="text-[10px] text-slate-500 max-w-sm mx-auto leading-relaxed">
                    با توجه به حساسیت شدید مراجع کنسولگری اسپانیا روی اقامت تمکن مالی، توصیه می‌شود اسناد حقوقی ملکی و حساب ماهانه خود را ابتدا ممیزی کنید.
                  </p>
                  <button
                    onClick={() => setResidencyPath("nomad")}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-[10px] px-4 py-2 rounded-xl"
                  >
                    انتقال به چک‌لیست معتبر نومد دیجیتال
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[380px] overflow-y-auto pr-1">
                  {currentSteps.map((step, idx) => {
                    const isChecked = completedSteps.includes(step.id);
                    return (
                      <div
                        key={step.id}
                        onClick={() => toggleStep(step.id)}
                        className={`p-3.5 rounded-2xl border text-right cursor-pointer transition-all flex gap-3 ${
                          isChecked
                            ? "bg-indigo-50/40 border-indigo-200"
                            : "bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50/20"
                        }`}
                      >
                        <div className="pt-0.5 shrink-0">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
                            isChecked ? "bg-indigo-650 text-white" : "border border-slate-300 text-transparent"
                          }`}>
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        </div>

                        <div className="space-y-1 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[9px] text-slate-400 font-mono">گام {idx + 1}</span>
                            <span className={`text-[9px] font-bold ${isChecked ? "text-indigo-700" : "text-slate-500"}`}>
                              {isChecked ? "تکمیل شده" : "نیمه‌کاره"}
                            </span>
                          </div>
                          <h5 className="font-extrabold text-slate-800 text-xs leading-snug">{step.title}</h5>
                          <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{step.desc}</p>
                          <p className="text-[9px] text-amber-700 font-bold bg-amber-50/50 p-1 px-2 rounded-md mt-1 border border-amber-100">
                            💡 {step.tip}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 📊 TAB 2: REAL-TIME EXCHANGE RATE INDEX */}
      {activeTab === "rate" && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Rates chart and display */}
            <div className="lg:col-span-8 bg-slate-50 border border-slate-220 p-5 rounded-2.5xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-1.5 self-end">
                  <span className="text-[10px] font-bold text-slate-500">منبع نرخ‌گذاری:</span>
                  <select
                    value={rateSource}
                    onChange={(e: any) => setRateSource(e.target.value)}
                    className="text-[10px] font-bold bg-white border border-slate-250 rounded-lg p-1 px-2 focus:outline-none"
                  >
                    <option value="free_market">صرافی آزاد تهران (نبض بازار)</option>
                    <option value="nima">حواله دولتی سامانه نیما</option>
                    <option value="gold_partner">نرخ همکاران ویژه اسپانیانشین</option>
                  </select>
                </div>
                
                <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm">نرخ پایه تسعیر یورو به تومان (زنده و تاریخی)</h4>
              </div>

              {/* Price visual card */}
              <div className="bg-white border border-slate-200 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
                <button
                  onClick={triggerRateRefresh}
                  disabled={isRefreshingRate}
                  className="bg-slate-800 text-white hover:bg-slate-700 active:scale-95 transition-all p-2 px-3 rounded-xl flex items-center gap-1.5 text-xs font-black shrink-0 cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingRate ? "animate-spin" : ""}`} />
                  <span>بروزرسانی مجدد</span>
                </button>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-bold">بذرهای نوسانی بازار آزاد تهران:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                        dailyChange >= 0 ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                      }`} dir="ltr">
                        {dailyChange >= 0 ? `+${dailyChange}` : dailyChange}%
                      </span>
                      <span className="text-xl sm:text-2xl font-black font-mono text-slate-800">
                        {currentEURPrice.toLocaleString("fa-IR")}
                      </span>
                      <span className="text-xs font-bold text-slate-600">تومان</span>
                    </div>
                  </div>
                  
                  <div className="w-12 h-12 bg-rose-50 rounded-full border border-rose-100 flex items-center justify-center text-xl">
                    💶
                  </div>
                </div>
              </div>

              {/* Weekly bar-chart simulation */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-450 font-black block">📈 روند نوسانات بهای یورو در بازه ۷ روز گذشته:</span>
                
                <div className="grid grid-cols-7 gap-2 items-end h-28 bg-white border border-slate-200 p-4 rounded-xl">
                  {rateHistory.map((val, idx) => {
                    const min = Math.min(...rateHistory) - 100;
                    const max = Math.max(...rateHistory) + 100;
                    const percent = ((val - min) / (max - min)) * 100;
                    
                    return (
                      <div key={idx} className="flex flex-col items-center justify-end h-full group relative">
                        {/* Tooltip on Hover */}
                        <div className="absolute bottom-full mb-1 opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-[9px] p-1 px-1.5 rounded pointer-events-none select-none transition-all z-10 font-mono">
                          {val.toLocaleString()} تومان
                        </div>
                        <div
                          className="w-full bg-slate-300 group-hover:bg-indigo-650 rounded-md transition-all duration-500"
                          style={{ height: `${percent}%` }}
                        />
                        <span className="text-[8px] text-slate-400 font-mono mt-1">روز {idx + 1}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Quick converter tool column */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 p-5 rounded-2.5xl space-y-5">
              <h5 className="font-extrabold text-slate-800 text-xs">تبدیل‌گر صدم‌ثانیه‌ای ارز</h5>
              
              <div className="space-y-3 font-sans">
                {/* Switcher */}
                <div className="flex bg-white rounded-xl border border-slate-200 p-1">
                  <button
                    onClick={() => {
                      setConversionDirection("eur_to_irr");
                      handleRateValChange(calcInEuro, "eur_to_irr");
                    }}
                    className={`flex-1 py-1 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                      conversionDirection === "eur_to_irr" ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    یورو به تومان
                  </button>
                  <button
                    onClick={() => {
                      setConversionDirection("irr_to_eur");
                      handleRateValChange(calcInToman, "irr_to_eur");
                    }}
                    className={`flex-1 py-1 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                      conversionDirection === "irr_to_eur" ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    تومان به یورو
                  </button>
                </div>

                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">مقدار به یورو (EUR)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-mono">€</span>
                    <input
                      type="number"
                      value={calcInEuro}
                      onChange={(e) => handleRateValChange(e.target.value, "eur_to_irr")}
                      className="w-full pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-left text-xs font-mono font-black text-slate-800"
                      placeholder="e.g. 100"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] text-slate-600 font-bold block mb-1">معادل به تومان ایران (TMN)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[10px] font-bold">تومان</span>
                    <input
                      type="text"
                      value={calcInToman}
                      onChange={(e) => handleRateValChange(e.target.value.replace(/,/g, ""), "irr_to_eur")}
                      className="w-full pl-12 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-left text-xs font-mono font-black text-slate-800"
                      placeholder="e.g. 6,785,000"
                    />
                  </div>
                </div>
              </div>

              {/* Set alert rules */}
              <div className="bg-amber-50/50 border border-amber-200 p-3.5 rounded-xl space-y-2">
                <span className="text-[10px] text-slate-700 font-black block">🔔 زنگ هوشمند ریزش قیمت یورو:</span>
                <p className="text-[9px] text-slate-450 font-bold leading-relaxed">هرگاه یورو پایین‌تر از عدد مقرر آمد، به من تلگرام/پیامک فرست.</p>
                
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={rateAlertVal}
                    onChange={(e) => setRateAlertVal(e.target.value)}
                    className="w-24 bg-white border border-slate-250 p-1.5 rounded-lg text-xs font-mono text-center focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={() => {
                      setRateAlertActive(!rateAlertActive);
                      if (!rateAlertActive && onPointsAdded) {
                        onPointsAdded(10, `فعال‌سازی هشدار ارزی برای یورو زیر ${rateAlertVal} تومان`);
                      }
                    }}
                    className={`flex-1 text-[10px] font-black rounded-lg transition-all ${
                      rateAlertActive ? "bg-red-650 text-white" : "bg-slate-200 text-slate-700 hover:bg-slate-250"
                    }`}
                  >
                    {rateAlertActive ? "لغو هشدار" : "فعال‌سازی ردیاب"}
                  </button>
                </div>
                {rateAlertActive && (
                  <span className="text-[9px] text-emerald-700 font-black block">🟢 ردیاب فعال است؛ درگاه مانیتور می‌شود.</span>
                )}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 🔔 TAB 3: SMART NOTIFICATIONS */}
      {activeTab === "alerts" && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Live Notifications Feed */}
            <div className="lg:col-span-8 bg-slate-50 border border-slate-200 p-5 rounded-2.5xl space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <button
                  onClick={triggerTestAlert}
                  className="bg-orange-650 text-white hover:bg-orange-600 font-black text-[10px] p-1.5 px-3 rounded-xl transition-all shadow-3xs cursor-pointer"
                >
                  🔊 شبیه‌سازی و تست زنگ اعلان لایو
                </button>
                <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm">هماهنگ‌ساز زنده رادارها و اطلاعیه‌های رسمی</h4>
              </div>

              {/* Feed items */}
              <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
                {lastSystemNotifications.map((notif) => (
                  <div key={notif.id} className="bg-white border border-slate-200 p-3.5 rounded-2xl flex items-start gap-3.5 text-right relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1 h-full bg-slate-400"></div>
                    
                    <div className={`w-9 h-9 flex items-center justify-center rounded-xl shrink-0 text-medium ${
                      notif.type === "cita" ? "bg-emerald-50 text-emerald-650" :
                      notif.type === "law" ? "bg-amber-50 text-amber-650" : "bg-sky-50 text-sky-650"
                    }`}>
                      {notif.type === "cita" ? "📅" : notif.type === "law" ? "📜" : "💰"}
                    </div>

                    <div className="space-y-0.5 flex-1">
                      <div className="flex justify-between items-center gap-2">
                        <span className="text-[9px] text-slate-400 font-mono">{notif.time}</span>
                        <span className="text-[9.5px] bg-slate-100 text-slate-800 font-black px-1.5 py-0.2 rounded">
                          {notif.badge}
                        </span>
                      </div>
                      <h5 className="font-extrabold text-slate-800 text-xs">{notif.title}</h5>
                      <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                        {notif.body || notif.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Subscriptions configurations and Channels */}
            <div className="lg:col-span-4 bg-slate-50 border border-slate-200 p-5 rounded-2.5xl space-y-5">
              <h5 className="font-extrabold text-slate-800 text-xs">پیکربندی هوشمند درگاه‌های ارتباطی</h5>
              
              <div className="space-y-4 text-xs font-semibold leading-relaxed font-sans">
                
                {/* Toggles filters */}
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-500 font-bold block mb-1">علاقه‌مند به دریافت اعلانات زیر هستم:</span>
                  
                  <div className="space-y-1">
                    <label className="flex items-center gap-2 cursor-pointer bg-white p-2 border border-slate-150 rounded-xl">
                      <input
                        type="checkbox"
                        checked={alertTypeFilters.includes("cita")}
                        onChange={() => toggleFilter("cita")}
                        className="w-3.5 h-3.5 text-indigo-600 rounded"
                      />
                      <span className="text-[10px] font-extrabold text-slate-700">هشدارهای خودکار نوبت پلیس و سفارت</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer bg-white p-2 border border-slate-150 rounded-xl">
                      <input
                        type="checkbox"
                        checked={alertTypeFilters.includes("law")}
                        onChange={() => toggleFilter("law")}
                        className="w-3.5 h-3.5 text-indigo-600 rounded"
                      />
                      <span className="text-[10px] font-extrabold text-slate-700">تغییرات ناگهانی در قوانین مهاجرتی BOE</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer bg-white p-2 border border-slate-150 rounded-xl">
                      <input
                        type="checkbox"
                        checked={alertTypeFilters.includes("currency")}
                        onChange={() => toggleFilter("currency")}
                        className="w-3.5 h-3.5 text-indigo-600 rounded"
                      />
                      <span className="text-[10px] font-extrabold text-slate-700">قیمت لحظه‌ای یورو مسافرتی و حواله‌ای</span>
                    </label>
                  </div>
                </div>

                {/* Email notify address input */}
                <div>
                  <label className="text-[10px] text-slate-500 block mb-1 font-bold">آدرس ایمیل جهت دریافت بولتن هفتگی:</label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="email"
                      value={emailAlerts}
                      onChange={(e) => setEmailAlerts(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 border border-slate-205 bg-white rounded-xl text-left text-[10px] font-mono focus:outline-none"
                    />
                  </div>
                </div>

                {/* Telegram notifier username input */}
                <div>
                  <label className="text-[10px] text-slate-500 block mb-1 font-bold">شناسه پیام‌رسان تلگرامی شما:</label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-450 font-mono text-[9px] font-black">@</span>
                    <input
                      type="text"
                      value={telegramId}
                      onChange={(e) => setTelegramId(e.target.value)}
                      className="w-full pl-6 pr-3 py-1.5 border border-slate-205 bg-white rounded-xl text-left text-[10px] font-mono focus:outline-none"
                    />
                  </div>
                  <p className="text-[9px] text-slate-400 leading-relaxed font-semibold mt-1">
                    جهت فعال‌سازی ارتباط، ربات تلگرامی ما به ادرس <code>@Espananeshin_Bot</code> را استارت کنید.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setIsAlertSubscribed(!isAlertSubscribed);
                    if (!isAlertSubscribed && onPointsAdded) {
                      onPointsAdded(15, "لینک کانال اعلانات لایو و ثبت نام در پایگاه خبرنامه کانون");
                    }
                  }}
                  className={`w-full py-2.5 mt-2 rounded-xl text-xs font-black transition-all ${
                    isAlertSubscribed ? "bg-slate-805 text-white" : "bg-indigo-600 text-white"
                  }`}
                >
                  {isAlertSubscribed ? "✓ سرویس پایش راداری فعال است" : "اتصال و فعال‌سازی نوتیفیکیشن"}
                </button>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 📄 TAB 4: BILINGUAL CONTRACT BUILDER */}
      {activeTab === "contract" && (
        <div className="space-y-6 animate-fade-in text-right">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Template Inputs Column */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-200 p-5 rounded-2.5xl space-y-4">
              <div className="text-right pb-1 border-b border-slate-100">
                <span className="text-[10px] text-indigo-700 font-extrabold block">قالب‌های رسمی قرارداد اداری اسپانیا:</span>
                <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed font-semibold">تهیه پیش‌نویس اسناد حقوقی و تطبیق ترجمه دقیق به زبان فارسی</p>
              </div>

              {/* Template Selectors */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 block mb-1 font-bold">انتخاب تیپ قرارداد رسمی:</label>
                <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-slate-205">
                  <button
                    onClick={() => setContractTemplate("rental")}
                    className={`text-[9px] py-2 rounded-lg font-black transition-all cursor-pointer ${
                      contractTemplate === "rental" ? "bg-slate-900 text-white" : "text-slate-500"
                    }`}
                  >
                    اجاره‌نامه لارجا
                  </button>
                  <button
                    onClick={() => setContractTemplate("sublease")}
                    className={`text-[9px] py-2 rounded-lg font-black transition-all cursor-pointer ${
                      contractTemplate === "sublease" ? "bg-slate-900 text-white" : "text-slate-500"
                    }`}
                  >
                    اجاره اتاق
                  </button>
                  <button
                    onClick={() => setContractTemplate("services")}
                    className={`text-[9px] py-2 rounded-lg font-black transition-all cursor-pointer ${
                      contractTemplate === "services" ? "bg-slate-900 text-white" : "text-slate-500"
                    }`}
                  >
                    ارائه خدمات فنی
                  </button>
                </div>
              </div>

              {/* Input Form structure */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[9px] text-slate-600 block mb-1 font-bold">موجر / کارفرما:</label>
                    <input
                      type="text"
                      className="w-full bg-white border border-slate-205 p-2 rounded-lg text-[10px] font-bold"
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-slate-600 block mb-1 font-bold">کد هویتی (DNI/CIF):</label>
                    <input
                      type="text"
                      className="w-full bg-white border border-slate-205 p-2 rounded-lg text-[10px] font-mono font-bold"
                      value={landlordPassport}
                      onChange={(e) => setLandlordPassport(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[9px] text-slate-600 block mb-1 font-bold">مستاجر / مجری:</label>
                    <input
                      type="text"
                      className="w-full bg-white border border-slate-205 p-2 rounded-lg text-[10px] font-bold"
                      value={tenantName}
                      onChange={(e) => setTenantName(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-slate-600 block mb-1 font-bold">پاسپورت / کد NIE:</label>
                    <input
                      type="text"
                      className="w-full bg-white border border-slate-205 p-2 rounded-lg text-[10px] font-mono font-bold"
                      value={tenantPassport}
                      onChange={(e) => setTenantPassport(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[9px] text-slate-600 block mb-1 font-bold">بهاء ماهانه (EUR):</label>
                    <input
                      type="number"
                      className="w-full bg-white border border-slate-205 p-2 rounded-lg text-[10px] font-mono font-bold"
                      value={rentPriceVal}
                      onChange={(e) => setRentPriceVal(parseInt(e.target.value) || 0)}
                    />
                  </div>

                  <div>
                    <label className="text-[9px] text-slate-600 block mb-1 font-bold">تعداد ماه ودیعه:</label>
                    <input
                      type="number"
                      className="w-full bg-white border border-slate-205 p-2 rounded-lg text-[10px] font-mono font-bold"
                      value={fianzaMonthsVal}
                      onChange={(e) => setFianzaMonthsVal(parseInt(e.target.value) || 1)}
                    />
                  </div>

                  <div>
                    <label className="text-[9px] text-slate-600 block mb-1 font-bold">مدت قرارداد (روز):</label>
                    <input
                      type="number"
                      className="w-full bg-white border border-slate-205 p-2 rounded-lg text-[10px] font-mono font-bold"
                      value={contractDays}
                      onChange={(e) => setContractDays(parseInt(e.target.value) || 365)}
                    />
                  </div>
                </div>
              </div>

              {/* Official legal advice note */}
              <div className="bg-amber-50/50 border border-amber-200 p-3 rounded-xl flex gap-1.5 mt-2">
                <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[9px] text-amber-900 leading-relaxed font-bold">
                  <strong>نکته حایز اهمیت:</strong> طبق تغییرات جدید قانون مسکن اسپانیا (Ley de Vivienda 2024)، پرداخت کمیسیون بنگاه املاک به طور کامل برعهده مالک بوده و دریافت وجه کمیسیون از مستاجر برای مسکن دائم ممنوع است.
                </p>
              </div>

            </div>

            {/* Smart Side-by-side Bilingual preview output */}
            <div className="lg:col-span-7 bg-white border border-slate-200 p-5 rounded-2.5xl space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-2 border-b border-slate-100">
                <div className="flex gap-1.5 bg-slate-50 border border-slate-200 p-1 rounded-lg self-end">
                  <button
                    onClick={() => setPreviewTab("bilingual")}
                    className={`text-[9px] font-bold px-2 py-1 rounded-md cursor-pointer ${
                      previewTab === "bilingual" ? "bg-indigo-650 text-white" : "text-slate-500"
                    }`}
                  >
                    نمایش دو زبانه تطبیقی
                  </button>
                  <button
                    onClick={() => setPreviewTab("spanish")}
                    className={`text-[9px] font-bold px-2 py-1 rounded-md cursor-pointer ${
                      previewTab === "spanish" ? "bg-indigo-650 text-white" : "text-slate-500"
                    }`}
                  >
                    Spanish (رسمی)
                  </button>
                  <button
                    onClick={() => setPreviewTab("farsi")}
                    className={`text-[9px] font-bold px-2 py-1 rounded-md cursor-pointer ${
                      previewTab === "farsi" ? "bg-indigo-650 text-white" : "text-slate-500"
                    }`}
                  >
                    فارسی‌ روان
                  </button>
                </div>

                <h4 className="font-extrabold text-slate-800 text-xs sm:text-sm">پیش‌نمایش نهایی پیش‌نویس سند قانونی</h4>
              </div>

              {generatedDocText ? (
                <div className="bg-slate-900 text-slate-200 p-4 rounded-xl font-mono text-[9px] max-h-72 overflow-y-auto space-y-4">
                  
                  {/* BILINGUAL LAYOUT */}
                  {previewTab === "bilingual" && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 leading-relaxed">
                      
                      {/* Left side Spanish */}
                      <div className="space-y-2 border-r md:border-r-0 md:border-l border-slate-700/60 pb-4 md:pb-0 md:pl-4 text-left" dir="ltr">
                        <div className="text-[8px] bg-slate-800 text-slate-400 font-bold px-2 py-0.5 rounded uppercase inline-block mb-1"> испанский (Español)</div>
                        {generatedDocText.spanish.split("\n").map((line: string, i: number) => (
                          <p key={i} className={line.startsWith("CONTRATO") || line.startsWith("Reunidos") || line.startsWith("CLAUSULAS") ? "font-bold text-white text-[10px]" : "text-slate-350"}>
                            {line}
                          </p>
                        ))}
                      </div>

                      {/* Right side Persian */}
                      <div className="space-y-2 text-right" dir="rtl">
                        <div className="text-[8px] bg-indigo-950 text-indigo-300 font-bold px-2 py-0.5 rounded inline-block mb-1">ترجمه انطباقی مراجع ایرانی</div>
                        {generatedDocText.farsi.split("\n").map((line: string, i: number) => (
                          <p key={i} className={line.startsWith("اجاره‌نامه") || line.startsWith("قرارداد") || line.startsWith("بندهای") || line.startsWith("مابین") ? "font-bold text-white text-[10.5px]" : "text-slate-350"}>
                            {line}
                          </p>
                        ))}
                      </div>

                    </div>
                  )}

                  {/* SPANISH ONLY */}
                  {previewTab === "spanish" && (
                    <div className="leading-relaxed text-left text-[10px]" dir="ltr">
                      {generatedDocText.spanish.split("\n").map((line: string, i: number) => (
                        <p key={i} className={line.startsWith("CONTRATO") || line.startsWith("Reunidos") || line.startsWith("CLAUSULAS") ? "font-bold text-white text-xs" : "text-slate-300"}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* FARSI ONLY */}
                  {previewTab === "farsi" && (
                    <div className="leading-relaxed text-right text-[10px]" dir="rtl">
                      {generatedDocText.farsi.split("\n").map((line: string, i: number) => (
                        <p key={i} className={line.startsWith("اجاره‌نامه") || line.startsWith("قرارداد") || line.startsWith("بندهای") || line.startsWith("مابین") ? "font-bold text-white text-xs" : "text-slate-300"}>
                          {line}
                        </p>
                      ))}
                    </div>
                  )}

                </div>
              ) : (
                <div className="p-10 text-center text-slate-400 text-xs font-bold leading-relaxed">
                  در حال شبیه‌سازی و تولید محتوای هوشمند قرارداد...
                </div>
              )}

              {/* Action commands */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={copyContractToClipboard}
                  className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>{isDocCopied ? "✓ متن قرارداد کپی شد" : "کپی متن کامل سند انتخابی"}</span>
                </button>

                <button
                  onClick={() => {
                    // Simulate pdf download
                    const element = document.createElement("a");
                    const file = new Blob([previewTab === "spanish" ? generatedDocText.spanish : previewTab === "farsi" ? generatedDocText.farsi : `${generatedDocText.spanish}\n\n================================\n\n${generatedDocText.farsi}`], {type: "text/plain"});
                    element.href = URL.createObjectURL(file);
                    element.download = `contrato_${contractTemplate}_espananeshin.txt`;
                    document.body.appendChild(element);
                    element.click();
                    document.body.removeChild(element);

                    if (onPointsAdded) {
                      onPointsAdded(20, "دانلود فایل پیش‌نویس نهایی سند دوزبانه");
                    }
                  }}
                  className="bg-white hover:bg-slate-50 border border-slate-350 text-slate-700 font-extrabold text-xs py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>دانلود فایل متنی</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
