import React, { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Scatter,
  ReferenceLine
} from "recharts";
import {
  Calendar,
  Hourglass,
  Scale,
  Award,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Compass,
  TrendingUp,
  Info,
  ChevronDown
} from "lucide-react";

// Props for the simulator component
interface ResidencyPathSimulatorProps {
  selectedPath?: string;
  onPointsAdded?: (amount: number, reason: string) => void;
}

// Visa type meta-data
interface VisaPathConfig {
  id: string;
  nameFarsi: string;
  nameEnglish: string;
  initialYears: number;
  renewalYears: number;
  description: string;
  tieCode: string;
  rightsCurve: number[]; // Rights percentage per year (0 to 10)
  keyNotes: string[];
}

const VISA_CONFIGS: Record<string, VisaPathConfig> = {
  "non-lucrative": {
    id: "non-lucrative",
    nameFarsi: "تمکن مالی (Non-Lucrative)",
    nameEnglish: "Non-Lucrative Visa",
    initialYears: 1,
    renewalYears: 2,
    tieCode: "EX-01",
    description: "مخصوص افرادی که مایلند بدون کار فعال در اسپانیا، با تکیه بر درآمدهای غیرفعال (سود سهام، اجاره، بازنشستگی) اقامت کنند.",
    rightsCurve: [25, 35, 40, 50, 50, 85, 85, 85, 85, 90, 100],
    keyNotes: [
      "ممنوعیت کامل کار: با این اقامت به هیچ وجه مجاز به کار برای شرکت‌های اسپانیایی نیستید.",
      "شرط حضور ۱۸۳ روز: برای تمدید این اقامت، باید حداقل ۱۸۳ روز در سال در خاک اسپانیا حضور فیزیکی داشته باشید.",
      "قوانین مالیاتی: ماندن بالای ۱۸۳ روز شما را مشمول پرونده اقامت مالیاتی (Residente Fiscal) خواهد کرد."
    ]
  },
  "nomad": {
    id: "nomad",
    nameFarsi: "دیجیتال نومد (Digital Nomad)",
    nameEnglish: "Digital Nomad Visa",
    initialYears: 3,
    renewalYears: 2,
    tieCode: "EX-03",
    description: "ویژه متخصصان دورکار و فریلنسرهایی که برای شرکت‌های خارج از اسپانیا کار می‌کنند و درآمد ثابت دارند.",
    rightsCurve: [45, 50, 55, 60, 65, 90, 90, 90, 90, 95, 100],
    keyNotes: [
      "قانون جذاب بکام (Beckham Law): امکان استفاده از نرخ مالیات بر درآمد ثابت ۲۴ درصدی سودمند برای درآمدهای تا سقف ۶۰۰,۰۰۰ یورو.",
      "اقامت اولیه ۳ ساله: در صورت اقدام از داخل خاک اسپانیا، مستقیماً کارت ۳ ساله صادر می‌شود.",
      "اجازه کار بومی محدود: مجاز به کسب حداکثر ۲۰٪ از درآمد خود از شرکت‌های داخل اسپانیا هستید."
    ]
  },
  "golden": {
    id: "golden",
    nameFarsi: "ویزای طلایی (سرمایه‌گذاری)",
    nameEnglish: "Golden Visa / Investor",
    initialYears: 3,
    renewalYears: 5,
    tieCode: "MI-T1",
    description: "با خرید املاک و مستغلات به ارزش حداقل ۵۰۰,۰۰۰ یورو بدون نیاز به اقامت اجباری ممتد در اسپانیا کسب می‌شود.",
    rightsCurve: [60, 65, 70, 75, 80, 95, 95, 95, 95, 100, 100],
    keyNotes: [
      "عدم اجبار حضور فیزیکی: هیچ کف حضوری برای معتبر ماندن اقامت وجود ندارد، فقط یکبار ورود در هر سال کافیست.",
      "حق کار کامل: متقاضی اصلی و خانواده بلافاصله حق کارفرما یا خویش‌فرما دارند.",
      "مسیر شهروندی متفاوت: علیرغم عدم اجبار حضور، در صورت تمایل به شهروندی باید شرط حضور ۱۰ ساله متمایل را رعایت کنید."
    ]
  },
  "student": {
    id: "student",
    nameFarsi: "ویزای تحصیلی (Estancia)",
    nameEnglish: "Student Visa",
    initialYears: 1,
    renewalYears: 1,
    tieCode: "EX-00",
    description: "بشکل فنی یک «اقامت موقت موقر» (Estancia) است و سال‌های حضور دانشجویی به تنهایی ۵۰٪ برای شهروندی و ۰٪ برای اقامت طولانی دائم محاسبه می‌شوند.",
    rightsCurve: [20, 25, 30, 35, 40, 50, 60, 85, 85, 90, 100],
    keyNotes: [
      "حق کار ۳۰ ساعته: طبق قانون جدید، دانشجویان در حین تحصیل مجاز به کار نیمه‌وقت تا ۳۰ ساعت در هفته هستند.",
      "تعدیل سال‌ها: مدت زمان اقامت تحصیلی به تنهایی جزو سال‌های اقامت دائم (Larga Duración) حساب نمی‌شود مگر به اقامت کاری تعدیل شود.",
      "اصلاحیه قانون ۱ ساله: پس از اتمام ۱ سال تحصیل، می‌توانید مستقیماً و بی دردسر پرونده خود را به اقامت کاری تغییر دهید."
    ]
  },
  "work": {
    id: "work",
    nameFarsi: "ویزای کار کارمندی (Cuenta Ajena)",
    nameEnglish: "Work Permit",
    initialYears: 1,
    renewalYears: 4, // Spain recently simplified renewals to 4 yrs to avoid continuous re-application
    tieCode: "EX-07",
    description: "مبتنی بر دریافت جاب‌آفر رسمی از کارفرمای مجاز ثبت شده کارآفرین در اسپانیا که تاییدیه عدم وجود کارجو در بازار اتحادیه اروپا را گذرانده است.",
    rightsCurve: [40, 50, 55, 60, 65, 85, 85, 85, 85, 90, 100],
    keyNotes: [
      "وابستگی به کارفرما: در سال اول اقامت، حق کار شما منحصراً محدود به همان کارفرما و ایالت صادرکننده است.",
      "تسهیل در تمدید: پس از اتمام سال اول، تمدید ۴ ساله بعدی به شما آزادی کار در تمام حوزه‌ها و شهرهای اسپانیا را می‌دهد.",
      "تامین اجتماعی: دریافت این فیزیک مشروط به پرداخت مستمر کسورات و بیمه سوسیال است."
    ]
  }
};

export default function ResidencyPathSimulator({
  selectedPath = "non-lucrative",
  onPointsAdded
}: ResidencyPathSimulatorProps) {
  // Simulator Parameters
  const [currentPath, setCurrentPath] = useState<string>(selectedPath);
  const [nationalityTrack, setNationalityTrack] = useState<"standard" | "ibero" | "refugee">("standard");
  const [priorStudentYears, setPriorStudentYears] = useState<number>(0);
  const [selectedYear, setSelectedYear] = useState<number>(0);
  const [hasClaimedPoints, setHasClaimedPoints] = useState<boolean>(false);

  // Synchronize when outer selection changes
  React.useEffect(() => {
    if (selectedPath && VISA_CONFIGS[selectedPath]) {
      setCurrentPath(selectedPath);
    }
  }, [selectedPath]);

  // Read current config
  const config = useMemo(() => {
    return VISA_CONFIGS[currentPath] || VISA_CONFIGS["non-lucrative"];
  }, [currentPath]);

  // Dynamic calculations according to Spanish Extranjería law
  const citizenshipTargetYear = useMemo(() => {
    // Standard is 10. Refugee is 5. Ibero is 2.
    let baseTime = 10;
    if (nationalityTrack === "refugee") baseTime = 5;
    if (nationalityTrack === "ibero") baseTime = 2;

    // Student years discount: Under MAEC code, student years (Estancia) can cover 50% of the duration
    // but only when counting towards citizenship requirements *after* obtaining a residency permit (like modified to work).
    // Let's implement this calculation: For citizenship, student years count as 0.5 value.
    // If user has 'priorStudentYears' (e.g. 2 years), that equals 1 year of equivalent residency.
    // So the time required under visa reduces by priorStudentYears * 0.5, but they must have at least 1 year of standard residence.
    const studentCredit = Math.min(baseTime - 1, priorStudentYears * 0.5);
    const finalTarget = Math.max(1, baseTime - studentCredit);
    return Math.round(finalTarget * 10) / 10;
  }, [nationalityTrack, priorStudentYears]);

  const permResidencyYear = useMemo(() => {
    // Permanent residence (Autorización de Residencia de Larga Duración) in Spain is strictly 5 years
    // of continuous LEGAL RESIDENCE. Student years DO NOT count (0%) towards Larga Duración!
    // This is a super crucial educational difference that we explain here.
    return 5;
  }, []);

  // Compute the data points for Recharts ComposedChart
  const chartData = useMemo(() => {
    const data = [];
    for (let yr = 0; yr <= 10; yr++) {
      // Base rights percentage
      let baseRights = config.rightsCurve[yr] || 100;

      // Citizenship flag
      const isCitizen = yr >= citizenshipTargetYear;
      const isPerm = yr >= permResidencyYear;

      // Adjust rights based on permanent and citizenship status
      if (isCitizen) {
        baseRights = 100;
      } else if (isPerm) {
        baseRights = Math.max(baseRights, 85);
      }

      data.push({
        year: yr,
        "برخورداری از حقوق قانون (٪)": baseRights,
        "سابقه اقامتی": yr,
        label: `سال ${yr}`,
        statusText: isCitizen
          ? "امکان اخذ پاسپورت اروپایی 🇪🇸"
          : isPerm
          ? "اقامت دائم کارت ۵ ساله (TIE)"
          : `جواز موقت (${config.tieCode})`,
        markerSize: yr === 0 || yr === 3 || yr === 5 || yr === 10 ? 80 : 0,
        rightsLabel: `${baseRights}%`
      });
    }
    return data;
  }, [config, citizenshipTargetYear, permResidencyYear]);

  // Safe claims of community system points
  const handlePointsClaim = () => {
    if (hasClaimedPoints) return;
    setHasClaimedPoints(true);
    if (onPointsAdded) {
      onPointsAdded(20, "اجرای موفق شبیه‌ساز گام‌به‌گام اقامت اسپانیا");
    } else {
      // fallback message
      alert("🎉 +۲۰ امتیاز اسپانیا به حساب کاربری شما بابت ثبت سناریوی اقامتی تخصصی اضافه شد!");
    }
  };

  // Timeline events metadata according to calculations
  const timelineMilestones = useMemo(() => {
    const items = [
      {
        year: 0,
        title: "گام نخست: ورود با ویزای اولیه و ثبت پرونده شهرداری (Empadronamiento)",
        days: "۰ تا ۳ ماه اول ورود",
        tie: `کارت فیزیکی TIE شماره ۱ (${config.tieCode})`,
        icon: "🧭",
        desc: "تکمیل مدارک ورود، ارسال آدرس مسکن در سیستم امپادرونامیینتو محلی، و اقدام برای انگشت نگاری کارت اول (TIE) در پلیس ملی.",
        instructions: "باید برگه Cita Previa برای شعبه پلیس صادر شود. حضور متقاضی و انگشت‌نگاری با برگه عوارض پرداخت شده Tasa 790-012 الزامی است."
      },
      {
        year: config.id === "nomad" || config.id === "golden" ? 3 : 1,
        title: `تمدید دوره اول: تثبیت وضعیت و تایید مدارک حاکمیتی`,
        days: `پایان سال ${config.id === "nomad" || config.id === "golden" ? 3 : 1}`,
        tie: "کارت هویت TIE شماره ۲",
        icon: "⏳",
        desc: config.id === "student"
          ? "تمدید سالانه دوره تحصیلی با ثبت گواهی قبولی واحدها و ثبت‌نام ترم جدید تحصیلی."
          : `تمدید اقامت بدون بازگشت به ایران. اثبات تداوم شرایط ${config.nameFarsi} (حفظ تمکن مالی یا فاکتورهای دورکاری نومد).`,
        instructions: "درخواست تمدید باید حداکثر ۶۰ روز قبل یا ۹۰ روز بعد از انقضای کارت قبلی از طریق درگاه الکترونیک Mercurio ارسال شود."
      },
      {
        year: 5,
        title: "بزنگاه طلایی: دستیابی به اقامت دائمی بلندمدت (Larga Duración)",
        days: "شروع سال پنجم",
        tie: "کارت طلایی اقامت دائم ۵ ساله (حقوق کامل)",
        icon: "🔓",
        desc: "تبدیل وضعیت از موقت به دائم. از این تاریخ شما هیچ نیازی به اثبات درآمدهای کلان، ویزای حامی، ثبت‌نام تحصیلی یا اسپانسر ندارید. حق کار در هر کجای اسپانیا مشابه بومی‌ها را دارید.",
        instructions: "شرط حیاتی: حضور فیزیکی مستمر. نباید بیش از ۱۰ ماه در مجموع ۵ سال گذشته خارج از اتحادیه اروپا بوده باشید (حداکثر ۶ ماه متوالی)."
      },
      {
        year: 10,
        title: "اوج کمال حقوقی: درخواست گذرنامه و دریافت تابعیت اسپانیا (Nacionalidad)",
        days: `سال ${citizenshipTargetYear} از ورود (بر اساس شخصی‌سازی شما)`,
        tie: "گذرنامه رسمی پادشاهی اسپانیا (اتحادیه اروپا)",
        icon: "🇪🇸",
        desc: "پذیرفتن قانون پایبندی به قانون اساسی، دریافت شناسنامه اسپانیایی و حق رای کامل در انتخابات‌های بومی و اروپایی.",
        instructions: "قبولی در آزمون زبان DELE (حداقل سطح A2) و آزمون اجتماعی فرنگ CCSE به جز برای فارغ‌التحصیلان بومی مدارس الزامی است."
      }
    ];

    // Sort milestones chronologically
    return items.sort((a, b) => a.year - b.year);
  }, [config, citizenshipTargetYear]);

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden text-right space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center text-lg shrink-0">
            📊
          </div>
          <div>
            <h4 className="font-extrabold text-slate-800 text-sm">شبیه‌ساز هوشمند خط زمانی اقامت دائم و پاسپورت</h4>
            <p className="text-[11px] text-slate-500 font-medium">پیمایش بصری درصد حقوق و بازه‌های گوناگون تمدید کارت TIE/NIE در اسپانیا</p>
          </div>
        </div>

        {/* Claim Points Badge */}
        <button
          onClick={handlePointsClaim}
          disabled={hasClaimedPoints}
          className={`px-3 py-1.5 rounded-xl text-[10px] font-black transition-all flex items-center gap-1.5 cursor-pointer ${
            hasClaimedPoints
              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
              : "bg-amber-150 hover:bg-amber-200 text-amber-950 border border-amber-300 animate-pulse"
          }`}
        >
          <Award className="w-3.5 h-3.5 text-amber-700" />
          <span>{hasClaimedPoints ? "✓ ۲۰ امتیاز کسب شد" : "کسب ۲۰+ امتیاز با شبیه‌سازی"}</span>
        </button>
      </div>

      {/* Control Panel: Grid for Parameters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-slate-50 p-5 rounded-2.5xl border border-slate-150 text-right">
        {/* Param 1: Choose Visa Path */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-550 block">نوع ویزای اقامتی مد نظر شما:</label>
          <div className="relative">
            <select
              value={currentPath}
              onChange={(e) => {
                setCurrentPath(e.target.value);
                setSelectedYear(0);
              }}
              className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs font-bold text-slate-800 focus:border-amber-400 focus:outline-none cursor-pointer appearance-none"
            >
              {Object.values(VISA_CONFIGS).map((v) => (
                <option key={v.id} value={v.id}>
                  {v.nameFarsi}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          </div>
          <span className="text-[10px] text-slate-450 block font-medium leading-normal mt-1">
            {config.description}
          </span>
        </div>

        {/* Param 2: Nationality modifier */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-550 block">وضعیت تابعیت ملی یا پناهندگی:</label>
          <div className="grid grid-cols-3 gap-1 bg-slate-200/50 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setNationalityTrack("standard");
                setSelectedYear(0);
              }}
              className={`py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                nationalityTrack === "standard" ? "bg-white text-slate-850 shadow-sm" : "text-slate-550 hover:bg-white/40"
              }`}
            >
              عمومی (ایران)
            </button>
            <button
              type="button"
              onClick={() => {
                setNationalityTrack("ibero");
                setSelectedYear(0);
              }}
              className={`py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                nationalityTrack === "ibero" ? "bg-white text-slate-850 shadow-sm" : "text-slate-550 hover:bg-white/40"
              }`}
              title="دولت اسپانیا برای هم‌پیمانان ایبروامریکایی کانون‌های سریعی دارد"
            >
              لاتین/پرتغال
            </button>
            <button
              type="button"
              onClick={() => {
                setNationalityTrack("refugee");
                setSelectedYear(0);
              }}
              className={`py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                nationalityTrack === "refugee" ? "bg-white text-slate-850 shadow-sm" : "text-slate-550 hover:bg-white/40"
              }`}
            >
              پناهندگی
            </button>
          </div>
          <div className="text-[10px] text-slate-450 font-medium leading-relaxed mt-1">
            {nationalityTrack === "standard" && "زمان استاندارد تا شهروندی: ۱۰ سال اقامت مداوم قانونی و گذرنامه اسپانیایی."}
            {nationalityTrack === "ibero" && "متقاضیان با اقامت خاص کشورهای اسپانیایی‌زبان صادر می‌شوند ۲ ساله."}
            {nationalityTrack === "refugee" && "پناهندگان تایید شده پس از ۵ سال مستمر مستحق تسلیم پرونده شهروندی هستند."}
          </div>
        </div>

        {/* Param 3: Previous Student Years */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-550 block flex items-center justify-between">
            <span>مدت زمان تحصیل گذشته در اسپانیا:</span>
            <span className="font-mono bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded text-[10px] font-bold">
              {priorStudentYears} سال
            </span>
          </label>
          <input
            type="range"
            min="0"
            max="5"
            step="1"
            value={priorStudentYears}
            onChange={(e) => {
              setPriorStudentYears(parseInt(e.target.value, 10));
              setSelectedYear(0);
            }}
            className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
          />
          <div className="text-[10px] text-indigo-900 bg-indigo-50/50 border border-indigo-100 p-2 rounded-lg leading-normal font-bold">
            💡 {priorStudentYears > 0 ? (
              <span>
                معادل علمی <strong>{(priorStudentYears * 0.5)} سال</strong> اعتبار فرعی برای تابعیت. توجه: این سال‌ها تأثیری در اخذ سریع‌تر اقامت دائم (Larga Duración) ندارند.
              </span>
            ) : (
              "اگر سابقه ویزای تحصیلی اسپانیا در بدو ورود داشته‌اید، با اسلایدر بالا ضریب آن را در امتیاز شهروندی فعال کنید."
            )}
          </div>
        </div>
      </div>

      {/* Main Plot Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-right">
        {/* Recharts chart on Left (lg:col-span-8) */}
        <div className="lg:col-span-8 bg-slate-50/20 rounded-2.5xl border border-slate-150 p-4 space-y-4">
          <div className="flex justify-between items-center px-2">
            <span className="text-[10px] text-slate-400 font-bold font-mono">
              محور X: سال‌های اقامت • محور Y: درصد حقوق و پایداری جایگاه حقوقی
            </span>
            <h5 className="font-bold text-slate-700 text-xs flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>نمودار پایداری حقوق مکتسبه و روند تکاملی اقامت</span>
            </h5>
          </div>

          <div className="w-full h-[260px] font-sans">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                onClick={(state) => {
                  if (state && state.activeTooltipIndex !== undefined) {
                    setSelectedYear(state.activeTooltipIndex);
                  }
                }}
              >
                <defs>
                  <linearGradient id="colorRights" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d97706" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#d97706" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="year"
                  tick={{ fontSize: 10, fontWeight: "bold", fill: "#64748b" }}
                  stroke="#cbd5e1"
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 10, fontWeight: "bold", fill: "#64748b" }}
                  stroke="#cbd5e1"
                  tickFormatter={(val) => `%${val}`}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const dataObj = payload[0].payload;
                      return (
                        <div className="bg-slate-900 text-white p-3.5 rounded-xl border border-slate-800 shadow-xl text-right text-xs space-y-1.5 max-w-[240px] font-sans">
                          <p className="font-extrabold text-[#f59e0b] border-b border-white/10 pb-1 flex justify-between">
                            <span>سال {dataObj.year} از شروع ورود</span>
                            <span>{dataObj.rightsLabel} درصد پایداری حقوق</span>
                          </p>
                          <p className="font-bold text-white leading-normal">{dataObj.statusText}</p>
                          <p className="text-[10px] text-slate-350">جهت مشاهده قوانین دقیق جزئیات این سال، روی نقطه کلیک نمایید.</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                {/* Reference Area for Permanent and Citizenship */}
                <ReferenceLine x={permResidencyYear} stroke="#10b981" strokeDasharray="4 4">
                  {/* Label doesn't render perfectly in all browsers, relying on chart markers */}
                </ReferenceLine>
                <Area
                  type="monotone"
                  dataKey="برخورداری از حقوق قانون (٪)"
                  stroke="#d97706"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRights)"
                />
                <Line
                  type="monotone"
                  dataKey="برخورداری از حقوق قانون (٪)"
                  stroke="#ea580c"
                  strokeWidth={1}
                  dot={{ r: 4, stroke: "#ffffff", strokeWidth: 1.5, fill: "#ea580c" }}
                  activeDot={{ r: 6 }}
                />
                {/* Milestone scatter points */}
                <Scatter
                  dataKey="markerSize"
                  fill="#ffffff"
                  stroke="#1e293b"
                  strokeWidth={2}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* Interactive node commentary helper text */}
          <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl text-xs font-semibold leading-relaxed text-slate-650 text-center">
            {selectedYear !== null ? (
              <span className="text-slate-800">
                ⭐ تحلیل فاز سال <strong className="text-indigo-650 font-mono font-black">{selectedYear}</strong>: شما حدود <strong className="text-amber-800 font-mono font-black">{chartData[selectedYear]?.["برخورداری از حقوق قانون (٪)"]}%</strong> از امتیازات ثبات و آزادی كامل اقامت در اسپانیا را دارا هستید. {chartData[selectedYear]?.statusText}
              </span>
            ) : (
              "💡 بر روی هر کدام از نودهای سالانه خط زمانی کلیک نمایید تا فرآیند بهینه آن سال را در زیر مشاهده کنید."
            )}
          </div>
        </div>

        {/* Dynamic Visa Path Tips on Right (lg:col-span-4) */}
        <div className="lg:col-span-4 bg-orange-50/20 border border-orange-100 rounded-2.5xl p-5 space-y-4">
          <h5 className="font-extrabold text-orange-950 text-xs flex items-center justify-start gap-1">
            <Info className="w-4 h-4 text-orange-700 shrink-0" />
            <span>نکات حاکمیتی ویزای {config.nameFarsi}</span>
          </h5>

          <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
            مسیر {config.nameEnglish} ملزم به تکرار چندگانه پرونده‌ها با ضوابط ویژه است:
          </p>

          <div className="space-y-3 pt-1">
            {config.keyNotes.map((note, ix) => (
              <div key={ix} className="flex gap-2 text-[11px] leading-relaxed font-bold text-slate-700">
                <span className="text-orange-600 text-xs shrink-0 mt-0.5">•</span>
                <span>{note}</span>
              </div>
            ))}
          </div>

          {/* Absence Limits Caution Box */}
          <div className="bg-red-50 border border-red-100 p-3.5 rounded-xl space-y-1.5 mt-2">
            <h6 className="font-black text-red-950 text-[10px] flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
              <span>خط قرمز غیبت (Absence Limits) در اسپانیا:</span>
            </h6>
            <ul className="text-[10px] text-red-900 space-y-1 list-disc pr-3 font-semibold leading-relaxed">
              <li><strong>محدودیت تمدید سالانه:</strong> حداکثراز دست دادن ۱۸۳ روز حضور فیزیکی در سال در زمان تمدید کارت‌های موقت (مگر در ویزای طلایی).</li>
              <li><strong>محدودیت اقامت دائم:</strong> مجموع غیبت‌ها در کل ۵ سال نباید از ۱۰ ماه تجاوز کند.</li>
              <li><strong>محدودیت پرونده شهروندی:</strong> عدم غیبت مداوم بالای ۳ ماه متوالی در بازه منتهی به تفویض تسلیحات حقوق شهروندی.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Vertical Stepper timeline showing concrete process milestone cards */}
      <div className="space-y-4 pt-2">
        <h5 className="font-black text-slate-700 text-xs text-right mb-4 flex items-center gap-1.5 justify-end">
          <Calendar className="w-4 h-4 text-slate-400" />
          <span>مراحل گام‌به‌گام ویزیت مراجع دولت اسپانیا (Extranjería / Comisaría)</span>
        </h5>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {timelineMilestones.map((step, idx) => {
            const isHighlight = selectedYear !== null && selectedYear === step.year;
            return (
              <div
                key={idx}
                className={`border rounded-2xl p-4.5 space-y-3 transition-all relative ${
                  isHighlight
                    ? "bg-amber-500/10 border-amber-400 shadow-md ring-1 ring-amber-300"
                    : "bg-white border-slate-205 hover:bg-slate-50/50"
                }`}
              >
                {/* Year Badge */}
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="text-[9px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded font-mono">
                    {step.days}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs">{step.icon}</span>
                    <span className="text-xs font-black text-indigo-950">
                      سال {step.year}
                    </span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h6 className="font-bold text-slate-800 text-[11px] leading-relaxed">
                    {step.title}
                  </h6>
                  <span className="text-[9px] font-extrabold text-slate-400 font-mono block">
                    کد مدرک/کارت: {step.tie}
                  </span>
                </div>

                <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                  {step.desc}
                </p>

                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-205 text-[9px] text-slate-600 font-medium leading-normal">
                  <strong>دستورالعمل اداری:</strong> {step.instructions}
                </div>

                {isHighlight && (
                  <div className="absolute -top-2 left-4 bg-amber-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded shadow-sm animate-bounce">
                    انتخاب شده
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
