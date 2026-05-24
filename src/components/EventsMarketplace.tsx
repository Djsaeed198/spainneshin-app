import React, { useState } from 'react';
import { INITIAL_EVENTS, INITIAL_MARKETPLACE, INITIAL_DISCOUNTS } from '../data';
import { EventItem, MarketplaceItem, DiscountProduct } from '../types';
import { Pin, Calendar, Tag, Plus, ShoppingBag, BadgeAlert, Coins, Share2, Check } from 'lucide-react';

export default function EventsMarketplace() {
  const [activeTab, setActiveTab] = useState<'events' | 'marketplace' | 'discounts'>('discounts');
  
  // States for interactive simulated listings
  const [marketItems, setMarketItems] = useState<MarketplaceItem[]>(INITIAL_MARKETPLACE);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  
  // Form input states
  const [title, setTitle] = useState<string>('');
  const [price, setPrice] = useState<string>('');
  const [location, setLocation] = useState<string>('مادرید');
  const [category, setCategory] = useState<string>('لوازم خانگی');
  const [contact, setContact] = useState<string>('');

  const handleAddListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price) return;

    const newItem: MarketplaceItem = {
      id: `mkt_new_${Date.now()}`,
      title,
      price: parseFloat(price) || 0,
      location,
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=500&auto=format&fit=crop&q=60', // random high quality generic placeholder
      contact: contact.trim() ? contact : '@buyer_contact',
      date: 'هم‌اکنون',
      category
    };

    setMarketItems([newItem, ...marketItems]);
    setTitle('');
    setPrice('');
    setContact('');
    setShowAddForm(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700 text-lg">
            📣
          </div>
          <div>
            <h3 className="font-bold text-stone-800 text-lg">اتاق همسفر، رویدادها و رادار تخفیف</h3>
            <p className="text-xs text-stone-500 font-medium">به هم پیوستن رویدادهای شب فرهنگی، وسایل دست دوم و رادار تخفیف زنجیره‌های اسپانیا</p>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="bg-stone-100 p-1 rounded-xl flex gap-1">
          <button
            onClick={() => setActiveTab('discounts')}
            className={`text-xs font-extrabold px-3 py-1.5 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === 'discounts' ? 'bg-white text-stone-800 shadow-xs' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            🏷️ رادار تخفیف
          </button>
          <button
            onClick={() => setActiveTab('events')}
            className={`text-xs font-extrabold px-3 py-1.5 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === 'events' ? 'bg-white text-stone-800 shadow-xs' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            📅 رویدادهای ایرانی
          </button>
          <button
            onClick={() => { setActiveTab('marketplace'); setShowAddForm(false); }}
            className={`text-xs font-extrabold px-3 py-1.5 rounded-lg border border-transparent transition-all cursor-pointer ${
              activeTab === 'marketplace' ? 'bg-white text-stone-800 shadow-xs' : 'text-stone-500 hover:text-stone-800'
            }`}
          >
            🛒 نیازمندی‌ها
          </button>
        </div>
      </div>

      {/* RENDER - DISCOUNTS TAB */}
      {activeTab === 'discounts' && (
        <div className="space-y-4">
          <div className="bg-amber-50/70 border border-amber-150/40 p-4 rounded-xl text-xs text-amber-900 leading-relaxed font-bold">
            💡 رادار تخفیف به‌صورت دوره‌ای تخفیف‌های پرطرفدار و هفتگی بزرگترین خواربارفروشی‌ها و فروشگاه‌های بزرگ اسپانیا (Mercadona / Carrefour / El Corte Inglés) را برای کاهش هزینه‌های معیشت شما اسکن می‌کند.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {INITIAL_DISCOUNTS.map((disc) => (
              <div key={disc.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs hover:shadow-sm transition-all text-right flex flex-col justify-between">
                <div className="p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2 py-0.5 rounded">
                      {disc.badge}
                    </span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                      disc.store === 'Mercadona' ? 'bg-emerald-100 text-emerald-800' :
                      disc.store === 'Carrefour' ? 'bg-blue-100 text-blue-800' :
                      disc.store === 'El Corte Inglés' ? 'bg-purple-100 text-purple-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {disc.store}
                    </span>
                  </div>

                  <h4 className="font-bold text-stone-850 text-xs line-clamp-2 h-10 mb-2 leading-relaxed">
                    {disc.title}
                  </h4>

                  <span className="text-[10px] text-stone-400 block mb-1">دسته‌بندی: {disc.category}</span>
                </div>

                <div className="bg-stone-50 p-3.5 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-stone-400 line-through block font-mono">
                      {disc.originalPrice}
                    </span>
                    <span className="text-sm font-black font-mono text-emerald-700">
                      {disc.discountedPrice}
                    </span>
                  </div>
                  <span className="text-[9px] text-stone-400 font-medium">تا {disc.validUntil}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RENDER - EVENTS TAB */}
      {activeTab === 'events' && (() => {
        const [selectedRegion, setSelectedRegion] = useState('madrid');

        const regionalHolidays: Record<string, { date: string; name: string; desc: string }[]> = {
          madrid: [
            { date: "۲ مه", name: "Dia de la Comunidad", desc: "روز مادریدی مستقل - جشن آزادی استان" },
            { date: "۱۵ مه", name: "Fiesta de San Isidro", desc: "روز حامی سنتی شهر مادرید (تعطیل عمومی در پایتخت)" },
            { date: "۹ نوامبر", name: "Virgen de la Almudena", desc: "جشن مذهبی بانوی مادریدی" }
          ],
          catalonia: [
            { date: "۲۳ آوریل", name: "Sant Jordi", desc: "روز کتاب و گل رز کاتالان (تعطیلی نمادین مدارس)" },
            { date: "۲۴ ژوئن", name: "Sant Joan", desc: "جشن کهن آتش‌بازی تابستانی کاتالونیا" },
            { date: "۱۱ سپتامبر", name: "Diada Nacional", desc: "روز ملی کانون‌های کاتالونیا" }
          ],
          valencia: [
            { date: "۱۹ مارس", name: "San José / Fallas", desc: "اوج جشن فایاس سوزانی والنسیا" },
            { date: "۹ اکتبر", name: "Dia de la Comunitat Valenciana", desc: "روز بزرگ رسمی ایالت والنسیا" }
          ]
        };

        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Events (originally grid-span-3) */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {INITIAL_EVENTS.map((ev) => (
                  <div key={ev.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
                    <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute top-2.5 right-2.5 bg-stone-900/80 text-white text-[9px] font-bold px-2 py-1 rounded">
                        {ev.category}
                      </span>
                    </div>

                    <div className="p-4 text-right flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-stone-850 text-xs mb-3 leading-relaxed h-10 line-clamp-2">
                          {ev.title}
                        </h4>
                        
                        <div className="space-y-1 text-[10px] text-stone-500 font-semibold mb-3 font-sans">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-stone-400" />
                            <span>تاریخ: {ev.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Pin className="w-3.5 h-3.5 text-stone-400" />
                            <span>{ev.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between items-center pt-3 border-t border-stone-100 text-xs text-sans">
                        <span className="text-[10px] text-stone-400 font-semibold">بلیت ورود:</span>
                        <span className="font-bold text-orange-600">{ev.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: Regional Holidays Calendar */}
              <div className="lg:col-span-4 bg-stone-50 border border-stone-200 p-4.5 rounded-xl space-y-4 text-right">
                <span className="text-[10px] text-orange-700 font-black block">📅 تقویم تعطیلات تفکیک شده بر اساس ایالت‌ها:</span>
                <p className="text-[10px] text-stone-400 font-medium leading-relaxed">
                  در اسپانیا تعطیلات منطقه‌ای به‌شدت بر کارکرد سوپرمارکت‌ها و ادارات دولتی (نظیر اداره خارجی خفه‌کننده) تاثیرگذار است. ایالت خود را فیلتر کنید:
                </p>

                <div className="flex gap-2 justify-end">
                  <button
                    onClick={() => setSelectedRegion('madrid')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-black cursor-pointer transition-all ${selectedRegion === 'madrid' ? 'bg-orange-600 text-white' : 'bg-white border border-stone-250 text-stone-600'}`}
                  >
                    مادرید
                  </button>
                  <button
                    onClick={() => setSelectedRegion('catalonia')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-black cursor-pointer transition-all ${selectedRegion === 'catalonia' ? 'bg-orange-600 text-white' : 'bg-white border border-stone-250 text-stone-600'}`}
                  >
                    کاتالونیا / بارسلون
                  </button>
                  <button
                    onClick={() => setSelectedRegion('valencia')}
                    className={`px-3 py-1 rounded-lg text-[10px] font-black cursor-pointer transition-all ${selectedRegion === 'valencia' ? 'bg-orange-600 text-white' : 'bg-white border border-stone-250 text-stone-600'}`}
                  >
                    والنسیا
                  </button>
                </div>

                <div className="space-y-2 pt-2 border-t border-stone-200">
                  {regionalHolidays[selectedRegion]?.map((hol, idx) => (
                    <div key={idx} className="bg-white border border-stone-150 p-2.5 rounded-lg text-right text-xs">
                      <div className="flex justify-between items-center text-[10px] font-black mb-1">
                        <span className="text-orange-700">{hol.date}</span>
                        <span className="font-mono text-stone-850">{hol.name}</span>
                      </div>
                      <p className="text-[10px] text-stone-400 font-bold">{hol.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        );
      })()}

      {/* RENDER - MARKETPLACE TAB */}
      {activeTab === 'marketplace' && (
        <div className="space-y-5">
          <div className="flex justify-between items-center border-b border-stone-100 pb-3">
            <span className="text-[10px] text-stone-500 font-bold block">وسایل خانگی مستعمل، خدمات مبله یا کرایه اتاق دانشجوئی (Habitación)</span>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="text-[10px] font-bold text-orange-700 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-lg hover:bg-orange-100 transition-all cursor-pointer"
            >
              ثبت رایگان آگهی وسایل
            </button>
          </div>

          {/* Add Item Form */}
          {showAddForm && (
            <form onSubmit={handleAddListing} className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-4">
              <h4 className="font-bold text-stone-800 text-xs">ارسال آگهی جدید نیازمندی‌های اسپانیا</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="عنوان کالا یا آپارتمان (مثال: فروش کاناپه راحتی ایکیا)"
                    className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-orange-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="قیمت پیشنهادی (یورو)"
                    className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-orange-500 outline-none text-left"
                    required
                  />
                </div>
                <div>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs"
                  >
                    <option value="لوازم خانگی">لوازم خانگی</option>
                    <option value="املاک و اتاق">املاک و اتاق</option>
                    <option value="ورزشی و تفریحی">ورزشی و تفریحی</option>
                  </select>
                </div>
                <div>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="شهر و منطقه (مثال: مادرید - Sol)"
                    className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="راه‌ارتباطی (مثلاً تلفن یا آیدی تلگرام)"
                    className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs text-left"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-stone-500 px-3 py-1.5 text-xs font-semibold hover:bg-stone-100 rounded-lg"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-1.5 text-xs font-bold rounded-lg cursor-pointer"
                >
                  انتشار آگهی
                </button>
              </div>
            </form>
          )}

          {/* Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketItems.map((item) => (
              <div key={item.id} className="bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs hover:shadow-sm transition-all flex flex-col justify-between">
                <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 right-2.5 bg-stone-900/80 text-white text-[9px] font-bold px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>

                <div className="p-4 text-right flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-stone-850 text-xs mb-3 leading-relaxed limit-line-2 h-10 line-clamp-2">
                      {item.title}
                    </h4>
                    
                    <div className="space-y-1 text-[10px] text-stone-400 font-semibold mb-3">
                      <div>محل: {item.location}</div>
                      <div>زمان: {item.date}</div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-stone-100 text-xs">
                    <span className="text-[10px] text-stone-500 font-bold">تماس: <span className="font-mono text-orange-700">{item.contact}</span></span>
                    <span className="font-bold text-emerald-700 font-mono">{item.price} €</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
