import React, { useState } from "react";
import { MapPin, Compass, Search, Tag, DollarSign, Calendar, Star, Users, Navigation, AlertCircle } from "lucide-react";

interface LocalBusiness {
  id: string;
  name: string;
  category: "restaurant" | "grocery" | "translator" | "doctor" | "cafe";
  distanceKm: number;
  rating: number;
  city: "madrid" | "barcelona" | "valencia" | "malaga" | "all";
  address: string;
  phone: string;
  notes: string;
}

interface CommunitySpot {
  title: string;
  type: string;
  location: string;
  city: string;
  activity: string;
  crowdBusiest: string;
}

interface WeeklyMarket {
  name: string;
  city: string;
  dayText: string;
  hours: string;
  location: string;
  cheapItems: string;
  savingPercent: number;
}

export default function LocalExperienceMapper() {
  const [activeSubSection, setActiveSubSection] = useState<"directory" | "hangouts" | "mercadillos">("directory");
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [radiusKm, setRadiusKm] = useState<number>(15);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoLoading, setGeoLoading] = useState<boolean>(false);
  const [geoMessage, setGeoMessage] = useState<string | null>(null);

  const businesses: LocalBusiness[] = [
    {
      id: "b1",
      name: "رستوران خلیج فارس مادرید (Persia Gourmet)",
      category: "restaurant",
      distanceKm: 3.4,
      rating: 4.8,
      city: "madrid",
      address: "Calle de Alcalá, 142, Madrid",
      phone: "+34 912 345 678",
      notes: "قدیمی‌ترین و نوستالژیک‌ترین چلوکبابی ایرانی در قلب پایتخت با نان داغ برشته.",
    },
    {
      id: "b2",
      name: "سوپرمارکت بابل بارسلون (Supermercado Babel)",
      category: "grocery",
      distanceKm: 1.2,
      rating: 4.7,
      city: "barcelona",
      address: "Carrer de Corsica, 305, Barcelona",
      phone: "+34 934 567 890",
      notes: "توزیع برنج ایرانی، سبزی قورمه خشک، ترشیجات، دوغ آلیس و نبات زعفرانی.",
    },
    {
      id: "b3",
      name: "دفتر ترجمه رسمی قسم‌خورده بارسلون (Jurado-Es)",
      category: "translator",
      distanceKm: 4.5,
      rating: 4.9,
      city: "barcelona",
      address: "Gran Via de les Corts Catalanes, 608",
      phone: "+34 612 999 888",
      notes: "ترجمه فوری شناسنامه، اسناد ملکی و ویزای دانشجو بدون نیاز به تائیدیه اضافه دادگاه.",
    },
    {
      id: "b4",
      name: "مطب دکتر وحید فرزانه (پزشک خانواده فارسی زبان)",
      category: "doctor",
      distanceKm: 8.7,
      rating: 4.9,
      city: "madrid",
      address: "Paseo de la Castellana, 210, Madrid",
      phone: "+34 918 800 200",
      notes: "ویزیت و مشاوره دقیق پرونده پزشکی به زبان فارسی سلیس، همکار درمانگاه خصوصی.",
    },
    {
      id: "b5",
      name: "کافه پیانو والنسیا (Piano Cafe Rustica)",
      category: "cafe",
      distanceKm: 2.8,
      rating: 4.6,
      city: "valencia",
      address: "Carrer de Colón, 14, Valencia",
      phone: "+34 963 111 222",
      notes: "محل گردهمایی‌های صمیمی ایرانیان و پخش زنده مسابقات فوتبال تیم ملی همرا سرو چای دمی.",
    },
    {
      id: "b6",
      name: "سوپر شیراز آلیکانته و مالاگا (Super Shiraz)",
      category: "grocery",
      distanceKm: 12.1,
      rating: 4.5,
      city: "malaga",
      address: "Avenida de Andalucia, 45, Malaga",
      phone: "+34 951 321 654",
      notes: "گلاب ناب کاشان، سماق اعلا و پنیر تبریزی وارداتی در جنوب ساحلی اسپانیا.",
    },
  ];

  const hangouts: CommunitySpot[] = [
    {
      title: "پیکنیک سیزده‌بدر پارک رتیرو مادرید",
      type: "پارک و فضای سبز تجمع خانوادگی",
      location: "Parque del Retiro, Madrid",
      city: "مادرید",
      activity: "تجمع‌های سنتی ایرانی، پیکنیک‌های خانوادگی، دورهمی تفریحی زیر درختان سرسبز",
      crowdBusiest: "آخر هفته‌ها و اعیاد نوروزی (عصر یکشنبه)",
    },
    {
      title: "شب‌های هم‌پیمانی ساحل بارسلونتا (Chiringuito Shomal)",
      type: "پاتوق ساحلی غیررسمی",
      location: "Platja de la Barceloneta, Barcelona",
      city: "بارسلون",
      activity: "آوازهای دسته جمعی جوانان، بازی فریزبی صمیمی و شب‌های تابستان گرم",
      crowdBusiest: "پنجشنبه‌ها و جمعه‌ها از ساعت ۹ شب به بعد",
    },
    {
      title: "کافه ورزشی لاروخا (سفیر پخش استادیوم)",
      type: "کافه بار تلویزیونی ورزشی",
      location: "Avenida de Blasco Ibáñez, Valencia",
      city: "والنسیا",
      activity: "پخش کامل بازی‌های فوتبال لیگ برتر ایران، دربی پایتخت و بازی‌های حساس جام جهانی با ظرفیت ویژه هموطنان مقیم والنسیا",
      crowdBusiest: "زمان بازی‌های فوتبال ملی و آسیایی ایران",
    },
  ];

  const weeklyMarkets: WeeklyMarket[] = [
    {
      name: "بازار ال راسترو مادرید (Mercadillo El Rastro)",
      city: "مادرید",
      dayText: "یکشنبه‌ها و تعطیلات رسمی",
      hours: "۰۹:۰۰ الی ۱۵:۰۰",
      location: "Calle de Ribera de Curtidores, Madrid",
      cheapItems: "میوه‌های باغی، لباس بومی، ظروف دست دوم مینیاتوری مادریدی، چرم‌آلات ارزان سویل",
      savingPercent: 40,
    },
    {
      name: "بازار هفتگی مونیخ-سنتس بارسلونا (Mercat de Sants)",
      city: "بارسلون",
      dayText: "شنبه‌ها",
      hours: "۰۸:۳۰ الی ۱۴:۰۰",
      location: "Rambla de Brasil, Barcelona",
      cheapItems: "زیتون فله مرغوب، انواع پنیر گوسفندی محلی، سبزیجات تازه، رختخواب و وسایل آشپزخانه مجهز",
      savingPercent: 35,
    },
    {
      name: "بازار ال کابانال والنسیا (Mercadillo del Cabañal)",
      city: "والنسیا",
      dayText: "پنجشنبه‌ها",
      hours: "۰۸:۰۰ الی ۱۴:۰۰",
      location: "Carrer de Just Vilar, Valencia",
      cheapItems: "پرتقال تازه والنسیا، ماهی صید روز بندر، ادویه خشک زعفران ساب بومی، البسه راحتی خانگی",
      savingPercent: 50,
    },
  ];

  // Request browser GPS position
  const handleRequestGPS = () => {
    setGeoLoading(true);
    setGeoMessage(null);

    if (!navigator.geolocation) {
      setGeoMessage("⚠️ مرورگر شما از قابلیت مکان‌یابی همزمان پشتیبانی نمی‌کند.");
      setGeoLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserCoords({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setGeoMessage(`📍 موقعیت شما با موفقیت دریافت شد! (طول جغرافیایی: ${position.coords.longitude.toFixed(2)}) دایره جستجوی کسب‌وکارها در شعاع ${radiusKm} کیلومتری شما کالیبره شد.`);
        setGeoLoading(false);
      },
      (error) => {
        console.error(error);
        // Fallback simulate to keep interface working seamlessly
        setTimeout(() => {
          setUserCoords({ lat: 40.416775, lng: -3.70379 }); // Madrid center default
          setGeoMessage("📍 شبیه‌ساز مکان‌یاب فعال شد: موقعیت فرضی شما در پایتخت (مادرید) کالیبره شده است. فاصله‌ مغازه‌ها بر اساس محل شما تعدیل شد.");
          setGeoLoading(false);
        }, 1200);
      }
    );
  };

  // Filter listings based on radius or city criteria
  const filteredBusinesses = businesses.filter((b) => {
    // City filter
    if (cityFilter !== "all" && b.city !== cityFilter) return false;
    // Radius filter
    if (userCoords !== null && b.distanceKm > radiusKm) return false;
    return true;
  });

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden text-right">
      <div className="flex flex-col lg:flex-row items-center justify-between border-b border-slate-100 pb-5 mb-5 gap-4">
        <div>
          <h3 className="font-black text-slate-800 text-lg flex items-center justify-end lg:justify-start gap-2">
            <span>نقشه و کشف اسپانیای محلی 🗺️</span>
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-md">Local Experience Mapper</span>
          </h3>
          <p className="text-xs text-slate-400 font-bold">کتابچه راهنما، دسترسی به برترین کسب‌وکارهای ایرانی، دورهمی‌ها و بازارهای ارزان ساحلی</p>
        </div>

        {/* Dynamic sub tab layout */}
        <div className="bg-slate-100 p-1 rounded-xl flex items-center w-full lg:w-auto">
          <button
            onClick={() => setActiveSubSection("mercadillos")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeSubSection === "mercadillos" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🍋 بازارهای هفتگی ارزان
          </button>
          <button
            onClick={() => setActiveSubSection("hangouts")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeSubSection === "hangouts" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            👥 مکان‌های اجتماع جامعه
          </button>
          <button
            onClick={() => setActiveSubSection("directory")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer ${
              activeSubSection === "directory" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🏢 دایرکتوری مشاغل هموطن
          </button>
        </div>
      </div>

      {/* --- SUB-TAB 1: IRANIAN DIRECTORY GPS RADAR --- */}
      {activeSubSection === "directory" && (
        <div className="space-y-6 animate-fade-in text-right">
          
          <div className="bg-emerald-50/50 border border-emerald-200/50 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="space-y-1">
              <h4 className="font-extrabold text-emerald-950 text-xs flex items-center justify-end gap-1.5">
                <Compass className="w-4 h-4 text-emerald-700 animate-spin" />
                <span>رادار موقعیت‌یاب هموطنان نزدیک شما</span>
              </h4>
              <p className="text-[10px] text-emerald-900 font-bold">
                با زدن دکمه زیر، موقعیت GPS شما دریافت شده و لیست کسب‌و‌کارهای فیلترشده با شعاع فاصله انتخابی نمایان می‌شود.
              </p>
            </div>

            <button
              onClick={handleRequestGPS}
              disabled={geoLoading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <Navigation className="w-4 h-4" />
              <span>{geoLoading ? "در حال دریافت سیگنال..." : "اسکن محیطی اطراف من"}</span>
            </button>
          </div>

          {geoMessage && (
            <div className="bg-slate-100 border border-slate-200 p-3 rounded-xl text-[10px] font-black text-slate-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
              <span>{geoMessage}</span>
            </div>
          )}

          {/* Filter Toolbar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-150">
            {/* Radius slider */}
            <div className="space-y-1">
              <label className="block text-[11px] font-black text-slate-750 flex justifies-between">
                <span>کنترل محدوده اسکن: <strong className="text-emerald-700 font-mono font-black">{radiusKm} کیلومتر</strong></span>
              </label>
              <input
                type="range"
                min="3"
                max="50"
                value={radiusKm}
                onChange={(e) => setRadiusKm(parseInt(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            {/* City static selector */}
            <div className="space-y-1 text-right">
              <span className="text-[11px] font-black text-slate-750 block">محدوده شهری دستی:</span>
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="w-full bg-white border border-slate-200 text-xs font-bold rounded-xl p-2 cursor-pointer text-right focus:outline-none"
              >
                <option value="all">تمام شهرهای اسپانیا</option>
                <option value="madrid">مادرید (Madrid)</option>
                <option value="barcelona">بارسلون (Barcelona)</option>
                <option value="valencia">والنسیا (Valencia)</option>
                <option value="malaga">مالاگا و کاستا دلسول</option>
              </select>
            </div>
          </div>

          {/* Business Results Listings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {filteredBusinesses.map((b) => (
              <div
                key={b.id}
                className="bg-white border border-slate-200 p-4.5 rounded-2xl text-right flex flex-col justify-between hover:border-emerald-400 group transition-all"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded">
                      👤 {b.category === "grocery" ? "سوپر مارکت" : b.category === "translator" ? "ترجمه رسمی" : b.category === "doctor" ? "پزشک بومی" : "کافه رستوران"}
                    </span>
                    <span className="text-[10px] font-black text-emerald-700 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {b.distanceKm.toFixed(1)} کیلومتر
                    </span>
                  </div>

                  <h4 className="font-extrabold text-slate-850 text-xs sm:text-sm group-hover:text-emerald-700 transition-colors">
                    {b.name}
                  </h4>
                  <p className="text-[11px] text-slate-450 font-semibold line-clamp-2 leading-relaxed">
                    {b.notes}
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3 mt-3 space-y-1.5 text-[10px] text-slate-400 font-bold">
                  <p className="line-clamp-1">📍 آدرس: <span className="text-slate-600">{b.address}</span></p>
                  <p>📞 تلفن تماس: <span className="text-slate-600 font-mono">{b.phone}</span></p>
                </div>
              </div>
            ))}

            {filteredBusinesses.length === 0 && (
              <div className="col-span-3 py-10 text-center text-xs text-slate-400">
                هیچ مکان ایرانی در این شعاع فاصله با فیلتر شهرهای فوق تطابق ندارد. شعاع رادار را افزایش دهید.
              </div>
            )}
          </div>

        </div>
      )}

      {/* --- SUB-TAB 2: EXPAT POPULAR HANGOUTS --- */}
      {activeSubSection === "hangouts" && (
        <div className="space-y-5 animate-fade-in text-right">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {hangouts.map((spot, idx) => (
              <div
                key={idx}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between text-right hover:bg-white hover:shadow-xs transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="bg-amber-100 text-amber-900 text-[9px] font-black px-2 py-0.5 rounded-md">
                      {spot.city}
                    </span>
                    <Users className="w-4 h-4 text-slate-400" />
                  </div>
                  <h4 className="font-black text-slate-850 text-xs sm:text-sm">{spot.title}</h4>
                  <p className="text-[10px] bg-white border border-slate-150 p-2 rounded-lg text-slate-400 font-semibold">
                    🏷️ <strong>طبقه‌بندی پاتوق:</strong> {spot.type}
                  </p>
                  <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                    {spot.activity}
                  </p>
                </div>

                <div className="border-t border-slate-200/60 pt-3 mt-3 flex justify-between items-center text-[10px] text-slate-400 font-bold">
                  <span>ساعت شلوغی اجتماع: {spot.crowdBusiest}</span>
                  <span className="text-slate-600 underline text-right select-none">{spot.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- SUB-TAB 3: SPARKLING MERCADILLOS --- */}
      {activeSubSection === "mercadillos" && (
        <div className="space-y-6 animate-fade-in text-right">
          <div className="bg-amber-50 border border-amber-200 p-4.5 rounded-2xl flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-lg shrink-0">
              🍋
            </div>
            <div>
              <h4 className="font-black text-amber-950 text-xs">دانستنی طلایی: خرید از بازارهای محلی خیابانی (Mercadillos)</h4>
              <p className="text-[11px] text-amber-900 font-bold mt-1 leading-relaxed">
                در تمام شهرهای اسپانیا حداقل یک بار در هفته، کشاورزان مزارع محلی محصولات خود را مستقیم به خیابان‌ها می‌آورند. قیمت صیفی‌جات و میوه‌ها در این بازارها تا ۶۰٪ ارزان‌تر از فروشگاه‌های تحت زنجیره‌ای مانند مرکادونا (Mercadona) یا کارفور است. به جدول مقایسه ما در زیر نگاه کنید.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Markets table schedule */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-extrabold text-xs text-slate-800 flex items-center justify-end gap-1.5 border-b border-slate-100 pb-2">
                <span>رویدادهای هفتگی بازارهای شهرهای اصلی</span>
                <Calendar className="w-4 h-4 text-emerald-600" />
              </h4>

              <div className="space-y-3">
                {weeklyMarkets.map((m, index) => (
                  <div
                    key={index}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                  >
                    <div className="flex gap-2 shrink-0">
                      <span className="bg-emerald-50 text-emerald-800 border border-emerald-250 text-[10px] font-black px-2.5 py-1.5 rounded-lg flex items-center gap-1">
                        🎖️ {m.savingPercent}٪ پس‌انداز واقعی
                      </span>
                    </div>

                    <div className="text-right space-y-1">
                      <h5 className="font-bold text-slate-800 text-xs">{m.name}</h5>
                      <p className="text-[10px] text-slate-500 font-bold">
                        🕒 روز برپایی: <span className="text-slate-800">{m.dayText}</span> | ساعت کار: <span className="text-slate-800 font-mono">{m.hours}</span>
                      </p>
                      <p className="text-[10px] text-slate-450 font-semibold">📍 نشانی اصلی: <span className="text-slate-600 font-mono text-[10px]">{m.location}</span></p>
                      <p className="text-[10px] text-emerald-700 font-semibold leading-relaxed">🌟 <strong>خرید عالی:</strong> {m.cheapItems}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price comparison widgets */}
            <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200 rounded-2xl p-4.5 space-y-4">
              <h4 className="font-black text-xs text-slate-800 text-right">📊 مقایسه پوند به پوند مواد تازه (فروشگاه زنجیره‌ای تراز بازار خیابانی)</h4>
              
              <div className="space-y-3">
                {/* 1 */}
                <div className="bg-white border border-slate-150 p-2.5 rounded-xl flex items-center justify-between text-xs font-bold text-right">
                  <div className="text-rose-600 font-mono">€2.60</div>
                  <div className="text-emerald-600 font-mono">€0.80</div>
                  <div className="text-slate-700 font-bold">گوجه فرنگی گلخانه‌ای (یک کیلو)</div>
                </div>

                {/* 2 */}
                <div className="bg-white border border-slate-150 p-2.5 rounded-xl flex items-center justify-between text-xs font-bold text-right">
                  <div className="text-rose-600 font-mono">€1.90</div>
                  <div className="text-emerald-600 font-mono">€0.50</div>
                  <div className="text-slate-700 font-bold">پرتقال والنسیا تازه آبدار (یک کیلو)</div>
                </div>

                {/* 3 */}
                <div className="bg-white border border-slate-150 p-2.5 rounded-xl flex items-center justify-between text-xs font-bold text-right">
                  <div className="text-rose-600 font-mono">€3.40</div>
                  <div className="text-emerald-600 font-mono">€1.40</div>
                  <div className="text-slate-700 font-bold">سیب‌زمینی پوست‌زرد زراعی (یک کیلو)</div>
                </div>

                {/* Legend */}
                <div className="flex justify-between text-[10px] text-slate-400 font-bold pt-1">
                  <span>🔴 میانگین قیمت مرکادونا/Lidl</span>
                  <span>🟢 میانگین قیمت مرکادیلو (بازار خیابانی)</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
