import React, { useState, useEffect } from "react";
import { Users, PlaneTakeoff, ShieldCheck, Mail, MapPin, Contact, Calendar, HelpCircle, Plus, Heart } from "lucide-react";

interface CarpoolTrip {
  id: string;
  traveler: string;
  origin: string;
  destination: string;
  date: string;
  spaceAvailable: string;
  notes: string;
  contact: string;
  likes: number;
}

interface HonoraryHost {
  id: string;
  name: string;
  city: string;
  periodInSpain: string;
  expertise: string;
  notes: string;
  contactMethod: string;
  rating: number;
}

const INITIAL_CARPOOLS: CarpoolTrip[] = [
  {
    id: "cp1",
    traveler: "آرش افشار",
    origin: "تهران (IKA)",
    destination: "مادرید (MAD)",
    date: "۲۰۲۶-۰۶-۱۰",
    spaceAvailable: "چمدان خالی (۵ کیلو مجاز جهت مدارک رسمی)",
    notes: "پرواز مستقیم پگاسوس دارم. می‌توانم مدارک تحصیلی یا نامه‌های اداری مهرشده شما را با کارمزد بسیار ناچیز آورده و در فرودگاه مادرید حضوری تحویل دهم یا پست Nacex کنم.",
    contact: "@arash_madrid",
    likes: 5
  },
  {
    id: "cp2",
    traveler: "سمانه نوری",
    origin: "شیراز (SYZ)",
    destination: "بارسلون (BCN)",
    date: "۲۰۲۶-۰۶-۱۸",
    spaceAvailable: "همسفر کودک بدون سرپرست مایل به هم‌پیمایی",
    notes: "پرواز قطری دارم. اگر کسی همسفر خانم بزرگسال برای مسیر طولانی ترانزیت دوحه می‌خواهد، خوشحال می‌شوم باهم مسیر را بپیماییم.",
    contact: "s.nouri68@yahoo.com",
    likes: 12
  }
];

const INITIAL_HOSTS: HonoraryHost[] = [
  {
    id: "host1",
    name: "مریم صدرآبادی",
    city: "بارسلون - ساکن محله Gràcia",
    periodInSpain: "۵ سال اقامت تحصیلی و اقامت کاری",
    expertise: "مسائل ثبت‌نام مهدکودک دولتی، سیستم بهداشت و سلامت کاتالونیا",
    notes: "خوشحال می‌شم به مهاجرین یا دانشجوهای تازه‌وارد بارسلون کمک کنم. نیم ساعت مشاوره دوستانه به صرف قهوه در پلازای گراسیا مهمان من باشید تا دغدغه‌های شروع فرآیند کارهایتان کم شور شود.",
    contactMethod: "پیام مستقیم در تلگرام @Sadr_Elena",
    rating: 5.0
  },
  {
    id: "host2",
    name: "امید یزدان‌پرست",
    city: "مادرید - منطقه Moncloa",
    periodInSpain: "۷ سال اقامت کاری (مهندس نرم‌افزار ارشد)",
    expertise: "اجاره قرارداد LAU، تمدید ویزای دیجیتال نومد و Autónomo مهاجرت پولی",
    notes: "با افتخار می‌توانم نیم ساعت آنلاین تجربیات خودم رو بابت افتتاح حساب و تایید فیش‌های حقوقی با متقاضیان واقعی واجد شانس درمان در میان بگذارم.",
    contactMethod: "ایمیل o.yazdan@techspain.es",
    rating: 4.9
  }
];

export default function CarpoolNetworking() {
  const [activeTab, setActiveTab] = useState<"carpool" | "hosts">("carpool");
  const [carpools, setCarpools] = useState<CarpoolTrip[]>([]);
  const [hosts, setHosts] = useState<HonoraryHost[]>([]);
  const [showPostForm, setShowPostForm] = useState<boolean>(false);

  // Carpool Form states
  const [travelerName, setTravelerName] = useState<string>("");
  const [origin, setOrigin] = useState<string>("");
  const [destination, setDestination] = useState<string>("");
  const [tripDate, setTripDate] = useState<string>("");
  const [spaceAvail, setSpaceAvail] = useState<string>("");
  const [notesInput, setNotesInput] = useState<string>("");
  const [contactInput, setContactInput] = useState<string>("");

  // Host Form States
  const [hostName, setHostName] = useState<string>("");
  const [hostCity, setHostCity] = useState<string>("madrid");
  const [hostPeriod, setHostPeriod] = useState<string>("");
  const [hostExpertise, setHostExpertise] = useState<string>("");
  const [hostNotes, setHostNotes] = useState<string>("");
  const [hostContact, setHostContact] = useState<string>("");

  useEffect(() => {
    try {
      const storedCp = localStorage.getItem("sp_carpools");
      const storedHosts = localStorage.getItem("sp_honorary_hosts");

      if (storedCp) setCarpools(JSON.parse(storedCp));
      else {
        setCarpools(INITIAL_CARPOOLS);
        localStorage.setItem("sp_carpools", JSON.stringify(INITIAL_CARPOOLS));
      }

      if (storedHosts) setHosts(JSON.parse(storedHosts));
      else {
        setHosts(INITIAL_HOSTS);
        localStorage.setItem("sp_honorary_hosts", JSON.stringify(INITIAL_HOSTS));
      }
    } catch (e) {
      setCarpools(INITIAL_CARPOOLS);
      setHosts(INITIAL_HOSTS);
    }
  }, []);

  const handleLikeTrip = (id: string) => {
    const nextCp = carpools.map((c) => {
      if (c.id === id) return { ...c, likes: c.likes + 1 };
      return c;
    });
    setCarpools(nextCp);
    localStorage.setItem("sp_carpools", JSON.stringify(nextCp));
  };

  const handleCreateCarpool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!travelerName.trim() || !contactInput.trim() || !notesInput.trim()) return;

    const newCp: CarpoolTrip = {
      id: `cp_${Date.now()}`,
      traveler: travelerName,
      origin: origin || "تهران (IKA)",
      destination: destination || "مادرید (MAD)",
      date: tripDate || new Date().toISOString().split("T")[0],
      spaceAvailable: spaceAvail || "چمدان سبک",
      notes: notesInput,
      contact: contactInput,
      likes: 1
    };

    const nextCp = [newCp, ...carpools];
    setCarpools(nextCp);
    localStorage.setItem("sp_carpools", JSON.stringify(nextCp));

    // Reset Form
    setTravelerName("");
    setOrigin("");
    setDestination("");
    setTripDate("");
    setSpaceAvail("");
    setNotesInput("");
    setContactInput("");
    setShowPostForm(false);
  };

  const handleCreateHost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hostName.trim() || !hostContact.trim() || !hostNotes.trim()) return;

    const newHost: HonoraryHost = {
      id: `host_${Date.now()}`,
      name: hostName,
      city: hostCity,
      periodInSpain: hostPeriod || "۱ سال",
      expertise: hostExpertise || "امور عمومی مهاجرتی",
      notes: hostNotes,
      contactMethod: hostContact,
      rating: 5.0
    };

    const nextHosts = [newHost, ...hosts];
    setHosts(nextHosts);
    localStorage.setItem("sp_honorary_hosts", JSON.stringify(nextHosts));

    // Reset Form
    setHostName("");
    setHostPeriod("");
    setHostExpertise("");
    setHostNotes("");
    setHostContact("");
    setShowPostForm(false);
  };

  return (
    <div id="carpooling-networking-module" className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-yellow-400 to-red-500"></div>

      {/* Header block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 text-right">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-lg">
            👥
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-lg">باشگاه همسفران و میزبان‌های افتخاری</h3>
            <p className="text-xs text-slate-500 font-medium mt-1">همسفریابی، ارسال نامه‌ها و بار سبک بین ایران و اسپانیا + جلسات مشاوره دوستانه رایگان از مقیمان قدیمی</p>
          </div>
        </div>

        {/* Toggle navigation */}
        <div className="flex bg-slate-100 p-0.5 rounded-xl border border-slate-200 self-start">
          <button
            onClick={() => { setActiveTab("carpool"); setShowPostForm(false); }}
            className={`text-xs px-4 py-2 rounded-lg font-black transition-all cursor-pointer ${
              activeTab === "carpool" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-550 hover:text-slate-800"
            }`}
          >
            ✈️ همسفران ایران - اسپانیا
          </button>
          <button
            onClick={() => { setActiveTab("hosts"); setShowPostForm(false); }}
            className={`text-xs px-4 py-2 rounded-lg font-black transition-all cursor-pointer ${
              activeTab === "hosts" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-550 hover:text-slate-800"
            }`}
          >
            🏡 میزبان‌های افتخاری بومی
          </button>
        </div>
      </div>

      {/* Main Container description & post request button */}
      <div className="bg-slate-50 border border-slate-150 p-4 rounded-2xl mb-6 flex flex-col md:flex-row items-center justify-between gap-4 text-right">
        <div className="flex-1 space-y-1">
          <h4 className="font-extrabold text-slate-850 text-xs">
            {activeTab === "carpool" ? "امکان انتقال پاکت، بسته سبک اداری یا پیدا کردن هم‌رحل در ترانزیت" : "آشنایی، گپ دوستانه و کسب مشاوره گرانبها بدون تضاد منافع"}
          </h4>
          <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
            {activeTab === "carpool"
              ? "بسیاری از ایرانیان با به اشتراک گذاشتن اندکی از حجم بار مجاز خود گره‌های بزرگی از تازه واردین (مثل انتقال کتب درسی و اصل مدارک بورسیه) را باز می‌کنند."
              : "مهاجرانی که بیش از ۳ سال در اسپانیا بوده‌اند تجربیات طلایی خود را بابت ثبت شهرداری، خرید کارت‌های حمل و نقل عمومی به شکل هدیه ۳۰ دقیقه‌ای با شما به اشتراک می‌گذارند."}
          </p>
        </div>

        <button
          onClick={() => setShowPostForm(!showPostForm)}
          className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all cursor-pointer shrink-0 self-start md:self-center"
        >
          {activeTab === "carpool" ? "ثبت اعلامیه سفر جدید" : "درخواست عضویت به عنوان میزبان افتخاری"}
        </button>
      </div>

      {/* Forms Drawer simulated inline */}
      {showPostForm && (
        <div className="bg-slate-100/50 border border-slate-200 p-5 rounded-2xl mb-6 text-right">
          {activeTab === "carpool" ? (
            /* CARPOOL FORM */
            <form onSubmit={handleCreateCarpool} className="space-y-4">
              <h4 className="font-black text-xs text-slate-800 border-b border-slate-200 pb-2">ثبت سفر جدید به اسپانیا (دوحه/استانبول)</h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">نام مسافر:</label>
                  <input
                    type="text"
                    value={travelerName}
                    onChange={(e) => setTravelerName(e.target.value)}
                    placeholder="مثال: سینا راد"
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">فرودگاه مبدا:</label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="تهران (IKA)"
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">فرودگاه مقصد:</label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="مادرید / بارسلون"
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">تاریخ پرواز:</label>
                  <input
                    type="date"
                    value={tripDate}
                    onChange={(e) => setTripDate(e.target.value)}
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">میزان حجم یا فضای خالی مجاز:</label>
                  <input
                    type="text"
                    value={spaceAvail}
                    onChange={(e) => setSpaceAvail(e.target.value)}
                    placeholder="کتاب سبک، ۲ کیلو مدارک، چمدان کامل..."
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">شناسه ارتباطی (تلگرام یا موبایل):</label>
                  <input
                    type="text"
                    value={contactInput}
                    onChange={(e) => setContactInput(e.target.value)}
                    placeholder="@ID_Telegram یا 0912..."
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 block mb-1">توضیحات تکمیلی مسافرت:</label>
                <textarea
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                  placeholder="شرایط حمل، وزن کالاها و محل تحویل حضوری بار..."
                  className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none h-20"
                  required
                />
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowPostForm(false)} className="text-xs text-slate-550 hover:bg-slate-200 px-4 py-2 rounded-xl">انصراف</button>
                <button type="submit" className="bg-indigo-650 hover:bg-indigo-700 bg-indigo-600 text-white text-xs font-bold px-5 py-2 rounded-xl">ثبت و انتشار پرواز</button>
              </div>
            </form>
          ) : (
            /* HOST FORM */
            <form onSubmit={handleCreateHost} className="space-y-4">
              <h4 className="font-black text-xs text-slate-800 border-b border-slate-200 pb-2">عضویت در پورتال میزبان‌های افتخاری ایرانیان در خاک اسپانیا</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">نام و نام خانوادگی:</label>
                  <input
                    type="text"
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    placeholder="امیررضا سهرابی"
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">شهر محل اقامت در اسپانیا:</label>
                  <input
                    type="text"
                    value={hostCity}
                    onChange={(e) => setHostCity(e.target.value)}
                    placeholder="مادرید - محله Sol"
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">مدت زمان زندگی در اسپانیا:</label>
                  <input
                    type="text"
                    value={hostPeriod}
                    onChange={(e) => setHostPeriod(e.target.value)}
                    placeholder="۴ سال"
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">حوزه یا تخصص اصلی مشاوره‌ها:</label>
                  <input
                    type="text"
                    value={hostExpertise}
                    onChange={(e) => setHostExpertise(e.target.value)}
                    placeholder="ثبت نام دانشگاه، تمدید اجاره‌نامه، گرفتن قرار پلیس..."
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 block mb-1">نحوه ارتباط دوستانه:</label>
                  <input
                    type="text"
                    value={hostContact}
                    onChange={(e) => setHostContact(e.target.value)}
                    placeholder="موبایل یا آی‌دی تلگرام"
                    className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 block mb-1">درباره خودتان و شرایط مشاوره نیم‌ساعته:</label>
                <textarea
                  value={hostNotes}
                  onChange={(e) => setHostNotes(e.target.value)}
                  placeholder="من بیشتر روزهای یکشنبه در کافه دنج فلان آزاد هستم..."
                  className="w-full bg-white border border-slate-250 p-2.5 rounded-xl text-xs font-semibold outline-none h-20"
                  required
                />
              </div>

              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowPostForm(false)} className="text-xs text-slate-550 hover:bg-slate-200 px-4 py-2 rounded-xl">انصراف</button>
                <button type="submit" className="bg-indigo-650 hover:bg-indigo-700 bg-indigo-600 text-white text-xs font-bold px-5 py-2 rounded-xl">ثبت و ارائه خدمت داوطلبانه</button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* Grid listing */}
      {activeTab === "carpool" ? (
        /* CARPOOL CARDS */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-right">
          {carpools.map((trip) => (
            <div key={trip.id} className="bg-slate-50/60 border border-slate-200/80 p-5 rounded-2xl flex flex-col justify-between hover:border-indigo-300 hover:bg-white transition-all">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-[10px] text-slate-400 font-mono">پرواز: {trip.date}</span>
                  <span className="font-extrabold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded flex items-center gap-1">
                    <PlaneTakeoff className="w-3.5 h-3.5" />
                    <span>{trip.origin} ← {trip.destination}</span>
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-black text-xs text-slate-800">مسافر: {trip.traveler}</h4>
                  <p className="text-[10px] text-red-600 font-bold bg-red-50 inline-block px-2 py-0.5 rounded-md">
                    موجود: {trip.spaceAvailable}
                  </p>
                </div>

                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                  {trip.notes}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-indigo-100 flex items-center justify-between text-xs">
                {/* Simulated Like / Voucher */}
                <button
                  onClick={() => handleLikeTrip(trip.id)}
                  className="flex items-center gap-1.5 font-bold font-mono text-slate-400 hover:text-red-600 cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span>تایید اعتبار ({trip.likes})</span>
                </button>

                <a
                  href={`https://t.me/${trip.contact.replace('@', '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-[10px] px-3.5 py-1.5 rounded-lg inline-block"
                >
                  گفتگو با تلگرام {trip.contact}
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* HOSTS CARDS */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-right">
          {hosts.map((host) => (
            <div key={host.id} className="bg-slate-50/60 border border-slate-200/80 p-5 rounded-2xl flex flex-col justify-between hover:border-indigo-300 hover:bg-white transition-all">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-black text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded flex items-center gap-0.5">
                    ★ {host.rating.toFixed(1)} میزبان ممتاز
                  </span>
                  <span className="font-bold text-slate-500 font-mono flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-500" /> {host.city}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-850 text-sm">میزبان: {host.name}</h4>
                  <p className="text-[10px] text-slate-400 font-semibold">{host.periodInSpain}</p>
                </div>

                <div className="bg-white p-2.5 rounded-xl border border-slate-150 space-y-1">
                  <span className="text-[9px] bg-indigo-100 text-indigo-900 font-extrabold px-1.5 py-0.5 rounded">نقاط تجربی قوی:</span>
                  <p className="text-[10px] font-extrabold text-slate-700 leading-relaxed">{host.expertise}</p>
                </div>

                <p className="text-[11px] text-slate-500 font-semibold leading-relaxed">
                  {host.notes}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-indigo-100 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-400 font-black">{host.contactMethod}</span>
                <button
                  onClick={() => alert(`پیام درخواست مشاوره دوستانه با ${host.name} ثبت شد! به زودی برای هماهنگی ایمیل یا نوتیفیکیشن دریافت می‌کنید.`)}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-black text-[10px] px-4 py-2 rounded-xl cursor-pointer"
                >
                  رزرو قهوه دوستانه ☕️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
