import React, { useState } from 'react';
import { INITIAL_BUSINESSES, CITIES } from '../data';
import { Business, CategoryType } from '../types';
import { Search, MapPin, Check, Phone, Star, Copy, Share2, Award, Landmark } from 'lucide-react';

export default function ServiceFinder({ 
  selectedCity, 
  setSelectedCity 
}: { 
  selectedCity: string; 
  setSelectedCity: (city: string) => void;
}) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyPhone = (id: string, phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredBusinesses = INITIAL_BUSINESSES.filter(b => {
    // City filter
    if (selectedCity !== 'all' && b.city !== selectedCity && b.city !== 'all') return false;
    
    // Category filter
    if (selectedCategory !== 'all' && b.category !== selectedCategory) return false;
    
    // Search query filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = b.name.toLowerCase().includes(q);
      const matchDesc = b.description.toLowerCase().includes(q);
      const matchAddress = b.address.toLowerCase().includes(q);
      return matchName || matchDesc || matchAddress;
    }
    
    return true;
  });

  // Hotspot city coordinates for mock Spain SVG map
  // Spain is bounded roughly, so we place points elegantly on a mock graphic
  const mapHotspots = [
    { city: 'madrid', name: 'مادرید (Madrid)', x: '50%', y: '50%', color: 'bg-red-500' },
    { city: 'barcelona', name: 'بارسلون (Barcelona)', x: '85%', y: '32%', color: 'bg-blue-600' },
    { city: 'valencia', name: 'والنسیا (Valencia)', x: '73%', y: '56%', color: 'bg-emerald-500' },
    { city: 'malaga', name: 'مالاگا (Málaga)', x: '35%', y: '84%', color: 'bg-amber-500' },
    { city: 'alicante', name: 'آلیکانته (Alicante)', x: '70%', y: '68%', color: 'bg-indigo-500' },
    { city: 'sevilla', name: 'سویا (Sevilla)', x: '25%', y: '78%', color: 'bg-pink-500' },
  ];

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700 text-lg">
          📍
        </div>
        <div>
          <h3 className="font-bold text-stone-800 text-lg">نقشه تفصیلی خدمات و فیلتر جغرافیایی</h3>
          <p className="text-xs text-stone-500 font-medium">کسب‌وکارهای مجاز فارسی‌زبان، مترجمان رسمی و دپارتمان‌های کارهای اسپانیا</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive Spain SVG Locator */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="bg-stone-50 rounded-xl p-4 border border-stone-100 text-center relative">
            <span className="text-[10px] font-bold text-stone-500 block mb-3">نقشه راهنمای لوکیشن‌های تاییدشده (جهت فیلتر روی شهر کلیک کنید)</span>
            
            {/* Styled Spain Mockup Map Canvas */}
            <div className="relative aspect-[4/3] bg-[#fcfbfa] border border-stone-200/60 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
              {/* Minimal geometric paths representative of Iberian Peninsula */}
              <svg viewBox="0 0 400 300" className="w-full h-full fill-stone-100 stroke-stone-300 stroke-2 opacity-90">
                {/* Spain map contour representation */}
                <path d="M 50 150 L 80 80 L 150 70 L 250 85 L 350 100 L 380 160 L 330 220 L 290 260 L 200 280 L 140 260 L 110 270 L 70 240 L 90 180 Z" className="fill-stone-100 stroke-stone-300" />
                {/* Balearic Islands */}
                <circle cx="360" cy="180" r="12" className="fill-stone-200 stroke-stone-300" />
                <circle cx="378" cy="165" r="7" className="fill-stone-200 stroke-stone-300" />
                {/* Atlantic lines representation */}
                <line x1="100" y1="210" x2="100" y2="250" className="stroke-stone-200 stroke-1" strokeDasharray="4" />
                <line x1="50" y1="180" x2="100" y2="180" className="stroke-stone-200 stroke-1" strokeDasharray="4" />
              </svg>

              {/* Spots Overlay */}
              {mapHotspots.map(spot => (
                <button
                  key={spot.city}
                  onClick={() => setSelectedCity(spot.city)}
                  style={{ left: spot.x, top: spot.y }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer outline-none transition-all group ${
                    selectedCity === spot.city ? 'scale-125 z-20' : 'hover:scale-115'
                  }`}
                >
                  <span className={`absolute inline-flex h-4 w-4 rounded-full ${spot.color} opacity-40 animate-ping ${selectedCity === spot.city ? 'block' : 'hidden'}`} />
                  <div className={`w-3.5 h-3.5 rounded-full ${spot.color} border-2 border-white shadow-sm flex items-center justify-center`} />
                  <span className={`absolute top-4 right-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap text-[9px] font-bold px-1.5 py-0.5 rounded border shadow-xs transition-colors ${
                    selectedCity === spot.city 
                      ? 'bg-stone-900 border-stone-850 text-white' 
                      : 'bg-white border-stone-200 text-stone-700 group-hover:bg-stone-50'
                  }`}>
                    {spot.name.split(' (')[0]}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 justify-center mt-3">
              <button
                onClick={() => setSelectedCity('all')}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border cursor-pointer transition-all ${
                  selectedCity === 'all' 
                    ? 'bg-teal-600 border-teal-600 text-white' 
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                نمایش تمام شهرهای اسپانیا
              </button>
              {CITIES.filter(c => c.id !== 'all').map(city => (
                <button
                  key={city.id}
                  onClick={() => setSelectedCity(city.id)}
                  className={`text-[10px] font-medium px-2 py-1 rounded-lg border cursor-pointer transition-all ${
                    selectedCity === city.id 
                      ? 'bg-teal-50 border-teal-200 text-teal-800' 
                      : 'bg-stone-50/60 border-stone-200 text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {city.name.split(' (')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Directory Display */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            {/* Quick search input */}
            <div className="mb-4 relative">
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجوی نام پزشک، وکیل، مترجم، صرافی یا نشانی اداری در اسپانیا..."
                className="w-full pr-10 pl-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:border-teal-500 focus:outline-none text-xs text-stone-800 font-medium"
              />
            </div>

            {/* Quick Category filter tabs */}
            <div className="flex gap-2 mb-5 overflow-x-auto pb-2 scrollbar-none">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-stone-900 border-stone-900 text-white shadow-xs'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                📱 همه دسته‌ها
              </button>
              <button
                onClick={() => setSelectedCategory('blacklist')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'blacklist'
                    ? 'bg-red-900 border-red-900 text-white'
                    : 'bg-white border-stone-200 text-red-705 hover:bg-red-50/50'
                }`}
              >
                🛑 لیست سیاه کلاهبرداران
              </button>
              <button
                onClick={() => setSelectedCategory('jurado_docs')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'jurado_docs'
                    ? 'bg-indigo-700 border-indigo-700 text-white'
                    : 'bg-white border-stone-200 text-indigo-700 hover:bg-indigo-50/50'
                }`}
              >
                📜 مترجمان قسم‌خورده (Jurado)
              </button>
              <button
                onClick={() => setSelectedCategory('insured_docs')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'insured_docs'
                    ? 'bg-cyan-700 border-cyan-700 text-white'
                    : 'bg-white border-stone-200 text-cyan-700 hover:bg-cyan-50/50'
                }`}
              >
                🩺 پزشکان با پوشش بیمه
              </button>
              <button
                onClick={() => setSelectedCategory('physicians')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'physicians'
                    ? 'bg-teal-600 border-teal-600 text-white'
                    : 'bg-white border-stone-200 text-teal-705 hover:bg-stone-55'
                }`}
              >
                🏥 خدمات متفرقه درمانی
              </button>
              <button
                onClick={() => setSelectedCategory('legal')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'legal'
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white border-stone-200 text-blue-750 hover:bg-stone-55'
                }`}
              >
                ⚖️ وکلای خوش‌نام مهاجرت
              </button>
              <button
                onClick={() => setSelectedCategory('translators')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'translators'
                    ? 'bg-violet-600 border-violet-600 text-white'
                    : 'bg-white border-stone-200 text-violet-755 hover:bg-stone-55'
                }`}
              >
                🌐 خدمات عمومی ترجمه
              </button>
              <button
                onClick={() => setSelectedCategory('stores')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'stores'
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'bg-white border-stone-200 text-amber-705 hover:bg-stone-55'
                }`}
              >
                🛒 فروشگاه‌ها
              </button>
              <button
                onClick={() => setSelectedCategory('emergency')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
                  selectedCategory === 'emergency'
                    ? 'bg-red-650 border-red-650 text-white'
                    : 'bg-white border-stone-200 text-red-700 hover:bg-stone-55'
                }`}
              >
                🚨 تلفن‌های اضطراری
              </button>
            </div>

            {/* Results Grid List */}
            <div className="space-y-3.5 max-h-[420px] overflow-y-auto pr-1">
              {/* --- SPECIAL VIEW: ANTI-SCAM BLACKLIST --- */}
              {selectedCategory === 'blacklist' && (
                <div className="space-y-3 animate-fade-in text-right">
                  <div className="bg-red-50 border border-red-200 text-red-950 p-4 rounded-xl space-y-2">
                    <span className="text-[10px] font-black block text-red-800">⚠️ بیانیه صنف مبارزه با کلاهبرداری اسپانیانشین:</span>
                    <p className="text-[11px] leading-relaxed font-bold">
                      برخی افراد یا کانال‌های تلگرامی ادعای نفوذ در ادارات مهاجرت، گارانتی ۱۰۰٪ قبولی پرونده در قبال رشوه‌های کلان (€5,000 تا €10,000)، یا رزرو چمدانی نوبت‌های انگشت‌نگاری (Cita Previa) را دارند. کلیه گزارش‌های ثبت شده توسط هموطنان در خصوص این پرونده‌ها در زیر افشا شده است:
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-white border-2 border-red-100 p-4 rounded-xl space-y-2.5">
                      <div className="flex justify-between items-center text-[10px] font-black">
                        <span className="bg-red-100 text-red-750 px-2.5 py-1 rounded">گزارش کلاهبرداری مالیاتی</span>
                        <span className="text-stone-500">محل گزارش: کانال کذایی مادریدی</span>
                      </div>
                      <h5 className="font-extrabold text-xs text-red-900">دفتر غیرقانونی ویزاگیر «آریا پاد / AriaPad» (نام فرضی تجاری)</h5>
                      <p className="text-[11px] text-stone-600 leading-relaxed font-medium">
                        <strong>شرح پرونده:</strong> پرداخت مبلغ ۴,۰۰۰ یورو پیش‌پرداخت بابت اخذ ویزای دیجیتال نومد. نمایندگان مدعی نفوذ در وزارتخانه کار مادرید شدند، اما پیوست سوء‌پیشینه را جعل کرده و نهایتاً پرونده با اتهام جعل اسناد دولتی ریجکت و پیگرد قضایی ثبت شد.
                      </p>
                      <div className="bg-stone-50 p-2.5 rounded text-[10px] font-black text-emerald-800 leading-relaxed">
                        💡 <strong>توصیه حفاظتی:</strong> هیچ پولی پیش از عقد قرارداد ثبتی دارای شماره کد مالیاتی CIF رسمی اسپانیا و بررسی امضای معتبر وکیل عضو کانون (Abogado Colegiado) پرداخت نکنید.
                      </div>
                    </div>

                    <div className="bg-white border-2 border-red-100 p-4 rounded-xl space-y-2.5">
                      <div className="flex justify-between items-center text-[10px] font-black">
                        <span className="bg-red-100 text-red-750 px-2.5 py-1 rounded">فروش نامعتبر نوبت انگشت‌نگاری</span>
                        <span className="text-stone-500">محل گزارش: شهر بارسلون</span>
                      </div>
                      <h5 className="font-extrabold text-xs text-red-900">دلالی موقت تلگرامی با شناسه مستعار (Sp_Cita_Previa)</h5>
                      <p className="text-[11px] text-stone-600 leading-relaxed font-semibold">
                        <strong>شرح پرونده:</strong> اخذ مبالغ ۳۰۰ یورو به ازای اعطای نوبت‌های ساختگی اداره پلیس ملی بارسلون جهت انگشت‌نگاری TIE با فتوشاپ کردن رسیدهای چاپی دیگر هموطنان.
                      </p>
                      <div className="bg-stone-50 p-2.5 rounded text-[10px] font-black text-emerald-800 leading-relaxed">
                        💡 <strong>توصیه حفاظتی:</strong> از ابزار اختصاصی «رادار اتوماتیک نوبت‌گیر اسپانیانشین» در تب ابزارهای پیشرفته جهت چک خودکار نوبت پلیس در بستر وب‌سایت مهاجرتی رسمی استفاده کنید.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* --- SPECIAL VIEW: CERTIFIED SWORN TRANSLATORS --- */}
              {selectedCategory === 'jurado_docs' && (
                <div className="space-y-3 animate-fade-in text-right">
                  <div className="bg-indigo-50 border border-indigo-200 text-indigo-950 p-4 rounded-xl space-y-1.5">
                    <span className="text-[10px] font-black block text-indigo-800">⚖️ اصالت ترجمه رسمی قسم‌خورده (Traductor Jurado):</span>
                    <p className="text-[11px] leading-relaxed font-semibold">
                      مترجمان رسمی معتمد وزارت امور خارجه اسپانیا (MAEC) مجاز به مهر کردن اسناد فارسی به اسپانیایی بدون نیاز به تایید سفارت در مادرید هستند. لیست مترجمان بومی ثبت شده در صنف ملی به شرح زیر است:
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <div className="bg-white border border-stone-200 p-4 rounded-xl space-y-2 hover:border-indigo-400/50 transition-colors">
                      <div className="flex justify-between items-center text-[10px] uppercase font-bold font-mono text-indigo-650">
                        <span>Traductor Oficial Autorizado</span>
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">عضو فعال MAEC</span>
                      </div>
                      <h5 className="font-black text-xs sm:text-sm text-stone-900">دکتر پیمان رحمانی (مترجم رسمی مقیم مادرید)</h5>
                      <div className="flex flex-col gap-1 text-[11px] text-stone-600 font-bold">
                        <span>📱 تلفن ارتباط صوتی/واتساپ: <strong className="font-mono text-indigo-700 font-black">+34 612 345 678</strong></span>
                        <span>✉️ ایمیل آکادمیک: <strong className="font-mono text-indigo-700">jurado.rahmani@maec.es</strong></span>
                      </div>
                      <p className="text-[10px] text-stone-400 font-bold leading-normal">
                        ترجمه‌ها با گواهی اصالت الکترونیکی (Firma Digital) تایید شده و برای پرونده‌های اقامت دیجیتال نومد و تمکن به راحتی قابل قبولی در کلیه پورتال‌های اینترنتی نظیر Sede Electronica می‌باشند.
                      </p>
                    </div>

                    <div className="bg-white border border-stone-200 p-4 rounded-xl space-y-2 hover:border-indigo-400/50 transition-colors">
                      <div className="flex justify-between items-center text-[10px] uppercase font-bold font-mono text-indigo-650">
                        <span>Traductor oficial en barcelona</span>
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">عضو فعال MAEC</span>
                      </div>
                      <h5 className="font-black text-xs sm:text-sm text-stone-900">استاد مهرداد صدری (مترجم قسم‌خورده در ایالت کاتالونیا)</h5>
                      <div className="flex flex-col gap-1 text-[11px] text-stone-600 font-bold">
                        <span>📱 تلفن ارتباط صوتی/واتساپ: <strong className="font-mono text-indigo-700 font-black">+34 688 123 456</strong></span>
                        <span>✉️ ایمیل آکادمیک: <strong className="font-mono text-indigo-700">sadri.traductor@gmail.com</strong></span>
                      </div>
                      <p className="text-[10px] text-stone-400 font-bold leading-normal">
                        مستقر در مرکز شهر بارسلون (نزدیک میدان کاتالونیا). امکان دریافت مدارک از سراسر دنیا به صورت اسکن دیجیتال با رزولوشن ۳۰۰ dpi.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* --- SPECIAL VIEW: INSURED DOCTORS --- */}
              {selectedCategory === 'insured_docs' && (
                <div className="space-y-3 animate-fade-in text-right">
                  <div className="bg-cyan-50 border border-cyan-200 text-cyan-950 p-4 rounded-xl space-y-1.5">
                    <span className="text-[10px] font-black block text-cyan-800">🩺 خدمات درمانی دوجانبه فارسی‌زبان زیر پوشش بیمه خصوصی:</span>
                    <p className="text-[11px] leading-relaxed font-semibold">
                      برای متقاضیانی که اقامت‌های تمکن مالی یا دیجیتال نومد داشته و بیمه بدون فرانشیز (Adeslas / Sanitas) دارند، مراجعه به پزشک فارسی‌زبان از اشتباهات تشخیصی بزرگ به علت موانع گرامری جلوگیری می‌کند:
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    <div className="bg-white border border-stone-200 p-4 rounded-xl space-y-2 hover:border-cyan-400/50 transition-colors">
                      <div className="flex justify-between items-center text-[10px] font-bold text-cyan-750">
                        <span>پزشکی عمومی و داخلی خانواده</span>
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">Sanitas & Adeslas & DKV</span>
                      </div>
                      <h5 className="font-black text-xs sm:text-sm text-stone-900 font-sans">دکتر سارا منصوری (مستقر در مرکز درمانی تِکنون بارسلون)</h5>
                      <div className="flex flex-col gap-1 text-[11px] text-stone-605 font-bold">
                        <span>🏥 بیمارستان هدف: <strong className="text-stone-850">Centro Médico Teknon (Barcelona)</strong></span>
                        <span>📱 تلفن نوبت‌گیری منشی بخش فارسی: <strong className="font-mono text-cyan-800 font-black">+34 932 112 111</strong></span>
                      </div>
                      <p className="text-[10px] text-stone-400 font-semibold leading-normal">
                        مورد پذیرش تمام و کمال کسانی که کارت بیمه پایه عاری از فرانشیز را به همراه دارند. بدون اخذ عوارض نقدی در مراجعه حضوری.
                      </p>
                    </div>

                    <div className="bg-white border border-stone-200 p-4 rounded-xl space-y-2 hover:border-cyan-400/50 transition-colors">
                      <div className="flex justify-between items-center text-[10px] font-bold text-cyan-750">
                        <span>متخصص کودکان و اطفال (Pediatría)</span>
                        <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">Sanitas & Mapfre</span>
                      </div>
                      <h5 className="font-black text-xs sm:text-sm text-stone-900 font-sans">دکتر آرش همتی (بیمارستان دانشگاهی مادریدی کویرون سالود)</h5>
                      <div className="flex flex-col gap-1 text-[11px] text-stone-605 font-bold">
                        <span>🏥 بیمارستان هدف: <strong className="text-stone-850">Hospital Universitario Quirónsalud (Madrid)</strong></span>
                        <span>📱 تلفن نوبت‌گیری منشی بخش فارسی: <strong className="font-mono text-cyan-800 font-black">+34 914 531 300</strong></span>
                      </div>
                      <p className="text-[10px] text-stone-400 font-semibold leading-normal">
                        متخصص عالی‌رتبه کودکان با سوابق طولانی مهاجرتی، حامی دوره‌های واکسیناسیون نوزادان در سیستم سلامت اطفال اسپانیا.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* DEFAULT INTERACTIVE SENSOR GRID FLOW */}
              {selectedCategory !== 'blacklist' && selectedCategory !== 'jurado_docs' && selectedCategory !== 'insured_docs' && (
                filteredBusinesses.length > 0 ? (
                  filteredBusinesses.map((b) => (
                    <div
                      key={b.id}
                      className={`p-4 rounded-xl border transition-all ${
                        b.featured 
                          ? 'bg-amber-50/20 border-amber-200 shadow-xs' 
                          : 'bg-white border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2.5">
                        <div className="flex items-center gap-3">
                          <div className={`w-8.5 h-8.5 rounded-lg flex items-center justify-center font-bold text-xs ${
                            b.category === 'physicians' ? 'bg-teal-100 text-teal-800' :
                            b.category === 'legal' ? 'bg-blue-100 text-blue-800' :
                            b.category === 'translators' ? 'bg-violet-100 text-violet-800' :
                            b.category === 'stores' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
                          }`}>
                            {b.avatarLetter}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h4 className="font-bold text-stone-850 text-xs">{b.name}</h4>
                              {b.verified && (
                                <span className="text-[9px] bg-sky-100 text-sky-850 px-1.5 py-0.5 rounded-md font-bold flex items-center gap-0.5">
                                  <Check className="w-2.5 h-2.5 stroke-[3]" /> تایید شده
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-stone-400 font-semibold uppercase font-mono">
                              {b.category} • {b.city.toUpperCase()}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                          <span className="text-xs font-bold font-mono text-stone-700">{b.rating}</span>
                          <span className="text-[10px] text-stone-400 font-mono">({b.reviewCount})</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-stone-600 leading-relaxed mb-3 pr-11.5 font-medium">{b.description}</p>

                      <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                        <div className="flex items-center gap-2 text-[10px] text-stone-50 pr-1.5 font-semibold">
                          <MapPin className="w-3 text-stone-400" />
                          <span>{b.address}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopyPhone(b.id, b.phone)}
                          className="text-[10px] px-3 py-1.5 bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200 rounded-lg flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer font-bold shrink-0"
                        >
                          {copiedId === b.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              <span className="text-emerald-750">کپی شد</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-stone-400" />
                              <span className="font-mono">{b.phone}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center p-8 text-stone-400 text-xs font-semibold bg-stone-50 rounded-xl border border-stone-100">
                    هیچ کسب‌وکار یا خدماتی با این فیلترها و عبارت جستجو در شهر انتخابی یافت نشد.
                  </div>
                )
              )}
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-teal-50/50 border border-teal-150/40 rounded-xl text-[11px] text-teal-900 leading-relaxed font-bold flex items-center gap-2">
            <Award className="w-4 h-4 text-teal-700 shrink-0" />
            <span>ثبت آگهی خدماتی در پلتفرم برای معرفی مترجمان، وکلا و سوپرمارکت‌های ایرانی رایگان است.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
