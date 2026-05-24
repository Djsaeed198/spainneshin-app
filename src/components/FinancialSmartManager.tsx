import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { DollarSign, Percent, TrendingDown, ArrowRight, RefreshCw, ShoppingCart, HelpCircle, Plus, Trash, Info } from "lucide-react";

interface CostCompItem {
  name: string;
  mercadona: number;
  lidl: number;
  carrefour: number;
  dia: number;
  highlight: string;
}

interface UserExpense {
  id: string;
  title: string;
  amount: number;
  category: string;
}

export default function FinancialSmartManager() {
  const [activeSubTab, setActiveSubTab] = useState<"tracker" | "comparison" | "converter" | "banking_bills">("tracker");

  // Groceries Basket interactive counts
  const [basketQuantities, setBasketQuantities] = useState<Record<number, number>>({
    0: 2, // Milk
    1: 1, // Rice
    2: 1, // Olive Oil
    3: 1, // Eggs
    4: 1, // Chicken
  });

  // Expense Tracker States
  const [expenses, setExpenses] = useState<UserExpense[]>([
    { id: "e1", title: "اجاره سوئیت در بارسلون", amount: 750, category: "مسکن" },
    { id: "e2", title: "قبوض برق و آب دوماهه", amount: 140, category: "خدمات" },
    { id: "e3", title: "خرید هفتگی مرکادونا", amount: 160, category: "غذا و معیشت" },
    { id: "e4", title: "کارت اشتراک حمل و نقل T-Usual", amount: 21, category: "حمل‌و‌نقل" },
  ]);
  const [expenseTitle, setExpenseTitle] = useState<string>("");
  const [expenseAmount, setExpenseAmount] = useState<string>("");
  const [expenseCategory, setExpenseCategory] = useState<string>("مسکن");

  // Income Converter States
  const [tomanInput, setTomanInput] = useState<string>("100000000"); // 100 Million Tomans
  const [equivalentEuro, setEquivalentEuro] = useState<number>(1470); // Simulated Exchange 68,000 Tomans/Euro
  const [spainPurchasingPower, setSpainPurchasingPower] = useState<number>(750); // Net purchasing weight

  // Price comparator items matrix
  const supermarketComparison: CostCompItem[] = [
    { name: "شیر کامل بطری ۱ لیتری (Hacendado / Milbona)", mercadona: 0.92, lidl: 0.89, carrefour: 0.94, dia: 0.91, highlight: "شیر لیدل ارزان‌تر و ارگانیک است" },
    { name: "برنج دانه برشته اسپانیایی ۱ کیلو", mercadona: 1.30, lidl: 1.25, carrefour: 1.40, dia: 1.28, highlight: "لیدل همگام‌تر است، شلتوک ممتاز مرکادونا کیفی‌تر" },
    { name: "روغن زیتون فرابکر نیم‌لیتری (Virgen Extra)", mercadona: 4.80, lidl: 4.65, carrefour: 4.90, dia: 4.75, highlight: "لیدل و کاریا آفرهای دوقلو عالی دارند" },
    { name: "تخم‌مرغ لارج ۱۲ تایی (کلاس A)", mercadona: 2.10, lidl: 1.95, carrefour: 2.25, dia: 2.05, highlight: "لیدل بی رقیب زیر ۲ یورو مجاز است" },
    { name: "سینه مرغ خرد شده ۱ کیلو", mercadona: 6.90, lidl: 7.10, carrefour: 7.20, dia: 6.95, highlight: "مرکادونا به صرفه‌ترین مرغ تازه را دارد" },
  ];

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(expenseAmount);
    if (!expenseTitle.trim() || isNaN(parsedAmount) || parsedAmount <= 0) {
      alert("لطفاً اطلاعات معتبری کادر نمایید.");
      return;
    }

    const newExp: UserExpense = {
      id: "exp_" + Date.now(),
      title: expenseTitle,
      amount: parsedAmount,
      category: expenseCategory,
    };

    setExpenses((prev) => [...prev, newExp]);
    setExpenseTitle("");
    setExpenseAmount("");
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((item) => item.id !== id));
  };

  // Compile aggregations data for graph
  const categoriesMap: Record<string, number> = {};
  expenses.forEach((item) => {
    categoriesMap[item.category] = (categoriesMap[item.category] || 0) + item.amount;
  });

  const chartData = Object.keys(categoriesMap).map((cat) => ({
    name: cat,
    هزینه: categoriesMap[cat],
  }));

  const totalMonthlyCost = expenses.reduce((sum, item) => sum + item.amount, 0);

  // Convert Toman to purchasing weight in Euros
  const calculateConverter = () => {
    const tomans = parseFloat(tomanInput) || 0;
    if (tomans <= 0) return;

    // Standard rate today: approx 1 Euro = 68,000 Tomans
    const rawEuro = tomans / 68000;
    setEquivalentEuro(Math.round(rawEuro));

    // Power adjustment coefficient
    // Spain general rent index is around 2.2x compared to Tehran average, foodstuffs 1.5x.
    // Overall, 1 Euro of purchasing potential in Tehranian premium spots feels like 0.55 Euro in Madrid/Barca due to housing costs.
    const purchasingAdjustedVal = rawEuro * 0.55;
    setSpainPurchasingPower(Math.round(purchasingAdjustedVal));
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden text-right">
      <div className="flex flex-col lg:flex-row items-center justify-between border-b border-slate-100 pb-5 mb-5 gap-4">
        <div>
          <h3 className="font-black text-slate-800 text-lg flex items-center justify-end lg:justify-start gap-2">
            <span>مدیریت مالی هوشمند در اسپانیا 📊</span>
            <span className="bg-orange-100 text-orange-850 text-[10px] font-bold px-2 py-0.5 rounded-md">Financial Smart Manager</span>
          </h3>
          <p className="text-xs text-slate-400 font-bold">ماشین حساب تطابق قدرت خرید، مقایسه قیمت فروشگاه‌ها و ردیاب مخارج زندگی اسپانیایی شما</p>
        </div>

        {/* Dynamic Selector */}
        <div className="bg-slate-100 p-1 rounded-xl flex gap-1 overflow-x-auto scrollbar-none items-center w-full lg:w-auto">
          <button
            onClick={() => setActiveSubTab("banking_bills")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeSubTab === "banking_bills" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            🏦 افتتاح حساب و قبوض (Cambio de Titularidad)
          </button>
          <button
            onClick={() => setActiveSubTab("converter")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeSubTab === "converter" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            💶 تبدیل قدرت خرید تومان به یورو
          </button>
          <button
            onClick={() => setActiveSubTab("comparison")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeSubTab === "comparison" ? "bg-white text-slate-950 shadow-xs" : "text-slate-500 hover:text-slate-850"
            }`}
          >
            🛒 کجا ارزان‌تر است؟ (فروشگاه)
          </button>
          <button
            onClick={() => setActiveSubTab("tracker")}
            className={`flex-1 lg:flex-initial text-[11px] font-black py-2 px-3.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
              activeSubTab === "tracker" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            📉 ردیاب هزینه ماهیانه
          </button>
        </div>
      </div>

      {/* --- TAB 1: USER EXPENSE TRACKER --- */}
      {activeSubTab === "tracker" && (
        <div className="space-y-6 animate-fade-in text-right">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Form logger */}
            <div className="lg:col-span-4 bg-slate-50/60 border border-slate-200 rounded-2xl p-4.5 space-y-4">
              <h4 className="font-extrabold text-xs text-slate-700">✍️ ثبت هزینه جدید</h4>
              
              <form onSubmit={handleAddExpense} className="space-y-3 font-semibold text-xs text-slate-700">
                <div className="space-y-1">
                  <label className="block text-[11px] font-black text-slate-550">عنوان هزینه:</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: خرید هفتگی، اینترنت، بنزین..."
                    value={expenseTitle}
                    onChange={(e) => setExpenseTitle(e.target.value)}
                    className="w-full bg-white border border-slate-200 text-xs font-bold rounded-xl p-2.5 focus:outline-none focus:border-slate-400 text-right"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-[11px] font-black text-slate-550">هزینه به یورو (€):</label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="مثال: ۵۰"
                      value={expenseAmount}
                      onChange={(e) => setExpenseAmount(e.target.value)}
                      className="w-full bg-white border border-slate-200 text-xs font-bold rounded-xl p-2.5 focus:outline-none focus:border-slate-400 text-center font-mono"
                    />
                  </div>

                  <div className="space-y-1 text-right">
                    <label className="block text-[11px] font-black text-slate-550">دسته‌بندی:</label>
                    <select
                      value={expenseCategory}
                      onChange={(e) => setExpenseCategory(e.target.value)}
                      className="w-full bg-white border border-slate-200 text-xs font-bold rounded-xl p-2.5 focus:outline-none cursor-pointer text-right"
                    >
                      <option value="مسکن">🏠 مسکن (اجاره)</option>
                      <option value="خدمات">⚡ خدمات (قبوض)</option>
                      <option value="غذا و معیشت">🍳 غذا و سوپر</option>
                      <option value="حمل‌و‌نقل">🚌 حمل‌و‌نقل</option>
                      <option value="تفریح و متفرقه">🎉 تفریح و سفر</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-2.5 rounded-xl flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" /> ثبت در ردیاب مخارج
                </button>
              </form>

              <div className="border-t border-slate-200 pt-4 text-center">
                <span className="text-[10px] text-slate-400 font-bold block">مجموع کل مخارج ماهیانه ثبت‌شده</span>
                <span className="text-xl font-mono font-black text-slate-850 mt-1 block">
                  {totalMonthlyCost.toLocaleString()} €
                </span>
              </div>
            </div>

            {/* List & visual graph */}
            <div className="lg:col-span-8 space-y-5">
              
              {chartData.length > 0 ? (
                <div className="h-44 w-full bg-slate-50 border border-slate-150 rounded-2xl p-3 flex flex-col justify-between">
                  <h4 className="font-black text-[11px] text-slate-400 mb-2">📊 نمودار سهم دسته‌ها در سبد هزینه ماه جاری شما</h4>
                  <div className="w-full h-32 text-xs">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip formatter={(value) => [`${value} €`, "هزینه"]} />
                        <Bar dataKey="هزینه" fill="#f97316" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <div className="h-40 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center text-xs text-slate-400">
                  اطلاعات کافی برای ترسیم نمودار وجود ندارد. یک قسط هزینه جدید اضافه کنید.
                </div>
              )}

              {/* Dynamic expenses list */}
              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {expenses.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-slate-150 p-3 rounded-xl flex items-center justify-between gap-4 text-right"
                  >
                    <button
                      onClick={() => handleDeleteExpense(item.id)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                      title="حذف هزینه"
                    >
                      <Trash className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-extrabold text-slate-750 bg-slate-100 px-2 py-1 rounded">
                        {item.amount} €
                      </span>
                      <div className="text-right">
                        <h5 className="font-bold text-slate-800 text-xs">{item.title}</h5>
                        <span className="text-[10px] text-slate-400 font-bold block mt-0.5">📂 دسته‌بندی: {item.category}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      )}

      {/* --- TAB 2: SUPERMARKET PRICE COMPARISON & BASKET CALCULATOR --- */}
      {activeSubTab === "comparison" && (() => {
        const totalMercadona = supermarketComparison.reduce((sum, item, idx) => sum + item.mercadona * (basketQuantities[idx] || 0), 0);
        const totalLidl = supermarketComparison.reduce((sum, item, idx) => sum + item.lidl * (basketQuantities[idx] || 0), 0);
        const totalCarrefour = supermarketComparison.reduce((sum, item, idx) => sum + item.carrefour * (basketQuantities[idx] || 0), 0);
        const totalDia = supermarketComparison.reduce((sum, item, idx) => sum + item.dia * (basketQuantities[idx] || 0), 0);

        const cheapestStore = (() => {
          const min = Math.min(totalMercadona, totalLidl, totalCarrefour, totalDia);
          if (min === totalLidl) return { name: "لیدل (Lidl) 🏷️", val: totalLidl };
          if (min === totalMercadona) return { name: "مرکادونا (Mercadona) 🛒", val: totalMercadona };
          if (min === totalDia) return { name: "دیا (Dia) 🛍️", val: totalDia };
          return { name: "کارفور (Carrefour) 📦", val: totalCarrefour };
        })();

        return (
          <div className="space-y-6 animate-fade-in text-right">
            <div className="bg-amber-50 border border-amber-200 p-4.5 rounded-2xl flex items-center gap-3">
              <ShoppingCart className="w-7 h-7 text-amber-600 shrink-0" />
              <div className="text-right">
                <h4 className="font-black text-amber-950 text-xs">تحلیل فروشگاهی اسپانیا: کدام سبد بصرفه‌تر است؟</h4>
                <p className="text-[10px] text-amber-900 font-semibold leading-relaxed mt-1">
                  چهار غول خرده‌فروشی اسپانیا (Mercadona, Lidl, Dia, Carrefour) مکرراً بر سر کالاهای اساسی خانواده با کدهای تخفیف به رقابت می‌پردازند. قیمت‌های زیر مستخرج از پایه مارکت‌های سال ۲۰۲۶ است.
                </p>
              </div>
            </div>

            {/* Static Price Sheet */}
            <div className="overflow-x-auto border border-slate-200 rounded-2xl">
              <table className="w-full border-collapse text-xs text-right">
                <thead>
                  <tr className="bg-slate-100/80 border-b border-slate-200 text-slate-605 font-black">
                    <th className="p-3 bg-stone-50 border-r border-slate-200">کالا / محصول اساسی</th>
                    <th className="p-3 text-center">سبز مرکادونا 🛒</th>
                    <th className="p-3 text-center">زرد لیدل (Lidl) 🏷️</th>
                    <th className="p-3 text-center">قرمز کارفور 📦</th>
                    <th className="p-3 text-center">سفید دیا (Dia) 🛍️</th>
                    <th className="p-3">توصیه خرید طلایی</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150 font-semibold">
                  {supermarketComparison.map((item, index) => (
                    <tr key={index} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3 font-bold text-slate-800 bg-stone-50/50 border-r border-slate-150">{item.name}</td>
                      <td className="p-3 text-center font-mono text-slate-705">{item.mercadona.toFixed(2)} €</td>
                      <td className="p-3 text-center font-mono text-emerald-705 font-extrabold">{item.lidl.toFixed(2)} €</td>
                      <td className="p-3 text-center font-mono text-slate-705">{item.carrefour.toFixed(2)} €</td>
                      <td className="p-3 text-center font-mono text-slate-705">{item.dia.toFixed(2)} €</td>
                      <td className="p-3 text-slate-500 font-bold">{item.highlight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Interactive Checkout Basket */}
            <div className="bg-slate-50 border border-slate-250/60 rounded-3xl p-5 md:p-6 space-y-5">
              <div className="border-b border-slate-200 pb-3">
                <h4 className="font-extrabold text-slate-850 text-xs sm:text-sm">🧮 محاسبه‌گر هوشمند سبد کالا (تطبیق فاکتور صندوق)</h4>
                <p className="text-[10px] text-slate-450 font-bold mt-0.5">تعداد اقلام را تغییر دهید تا فاکتور تخمینی صندوق هر چهار سوپرمارکت به همراه معرفی برنده ارزان‌ترین قیمت فوراً محاسبه شود.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Adjust Quantities List */}
                <div className="lg:col-span-6 space-y-3">
                  {supermarketComparison.map((item, index) => (
                    <div key={index} className="bg-white border border-slate-200 p-3 rounded-xl flex items-center justify-between text-xs font-semibold">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setBasketQuantities(prev => ({ ...prev, [index]: Math.max(0, (prev[index] || 0) + 1) }))}
                          className="w-7 h-7 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-black rounded-lg text-center flex items-center justify-center cursor-pointer text-sm"
                        >
                          +
                        </button>
                        <span className="font-mono font-black text-slate-900 w-6 text-center text-xs">{(basketQuantities[index] || 0)}</span>
                        <button
                          type="button"
                          onClick={() => setBasketQuantities(prev => ({ ...prev, [index]: Math.max(0, (prev[index] || 0) - 1) }))}
                          className="w-7 h-7 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 font-black rounded-lg text-center flex items-center justify-center cursor-pointer text-sm"
                        >
                          -
                        </button>
                      </div>
                      <span className="text-slate-750 font-bold text-[11px] text-right">{item.name.split(" (")[0]}</span>
                    </div>
                  ))}
                </div>

                {/* Checkout Totals Results */}
                <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
                  <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
                    <span className="text-[9px] text-slate-400 font-extrabold block">فاکتور مرکادونا 🛒</span>
                    <span className="text-lg font-mono font-black text-emerald-800 block mt-1">{totalMercadona.toFixed(2)} €</span>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
                    <span className="text-[9px] text-slate-400 font-extrabold block">فاکتور لیدل (Lidl) 🏷️</span>
                    <span className="text-lg font-mono font-black text-amber-700 block mt-1">{totalLidl.toFixed(2)} €</span>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
                    <span className="text-[9px] text-slate-400 font-extrabold block">فاکتور کارفور 📦</span>
                    <span className="text-lg font-mono font-black text-blue-850 block mt-1">{totalCarrefour.toFixed(2)} €</span>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/80 text-center">
                    <span className="text-[9px] text-slate-400 font-extrabold block">فاکتور سوپر دیا (Dia) 🛍️</span>
                    <span className="text-lg font-mono font-black text-violet-850 block mt-1">{totalDia.toFixed(2)} €</span>
                  </div>

                  {cheapestStore.val > 0 && (
                    <div className="col-span-2 bg-emerald-50 border border-emerald-200 text-emerald-950 p-3.5 rounded-2xl text-center space-y-1">
                      <span className="text-[10px] font-black block text-emerald-800">🎉 گزینه برنده از نظر بازدهی هزینه:</span>
                      <p className="text-xs font-black">خرید این سبد از <strong className="underline text-emerald-900">{cheapestStore.name}</strong> صرفه‌جویی بهتری دارد.</p>
                      <span className="text-xs font-mono font-black text-emerald-900 block pt-0.5">مبلغ کل سبد: {cheapestStore.val.toFixed(2)} €</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* --- TAB 3: TOMANS-TO-EURO PURCHASING POWER CONVERTER --- */}
      {activeSubTab === "converter" && (
        <div className="space-y-6 animate-fade-in text-right">
          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Input fields */}
            <div className="lg:col-span-6 space-y-4">
              <h4 className="font-black text-slate-805 text-sm">🧮 شبیه‌ساز انطباق قدرت معیشت (مقایسه تومان و یورو)</h4>
              <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                میزان درآمد فریلنسری یا اندوخته ماهانه کارگاه‌های خود در ایران را (به تومان) وارد کنید تا بدانید به کارگیری آن در اسپانیا (با توجه به میانگین ۲.۲ برابری کرایه سوئیت و مخارج جانبی شهرداری در بارسلون/مادرید) چقدر قدرت خرید برایتان به ارمغان می‌آورد.
              </p>

              <div className="space-y-1.5 font-bold text-xs text-slate-700">
                <label className="block text-[11px] font-black text-slate-550">مبلغ به تومان:</label>
                <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-1.5">
                  <span className="text-[11px] text-slate-400 font-black shrink-0">تومان</span>
                  <input
                    type="number"
                    value={tomanInput}
                    onChange={(e) => setTomanInput(e.target.value)}
                    placeholder="مثال: ۱۰۰,۰۰۰,۰۰۰"
                    className="bg-transparent text-xs text-slate-800 focus:outline-none w-full text-center font-mono font-black"
                  />
                </div>
              </div>

              <button
                onClick={calculateConverter}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <RefreshCw className="w-4 h-4" /> محاسبه قدرت خرید در اسپانیا 
              </button>
            </div>

            {/* Results output view */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="bg-white border border-slate-200 p-5 rounded-2xl text-center space-y-2">
                <span className="text-[10px] text-slate-405 font-bold block">تبدیل ارزی خالص صرافی</span>
                <span className="text-2xl font-mono font-black text-slate-850 block">
                  {equivalentEuro.toLocaleString()} €
                </span>
                <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                  بر مبنای ارزش برآوردی حواله سال ۲۰۲۶ صرافی صلح‌آمیز ایرانیان مادرید.
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-250 p-5 rounded-2xl text-center space-y-2">
                <span className="text-[10px] text-amber-800 font-black block">قدرت خرید واقعی معادل در اسپانیا</span>
                <span className="text-2xl font-mono font-black text-amber-900 block animate-pulse">
                  {spainPurchasingPower.toLocaleString()} €
                </span>
                <p className="text-[10px] text-amber-800 font-medium leading-relaxed">
                  با احتساب نرخ تورم مسکن، بنزین و مخارج شهرداری کاتالونیا (معادل قدرت زندگی).
                </p>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* --- TAB 4: NON-RESIDENT BANKING & CHANGE OF UTILITIES CONTRACTS --- */}
      {activeSubTab === "banking_bills" && (() => {
        // Local temporary state variables for utilities template generator
        const [cupsReference, setCupsReference] = useState("");
        const [targetCompany, setTargetCompany] = useState("Iberdrola");
        const [tenantName, setTenantName] = useState("");
        const [tenantNie, setTenantNie] = useState("");
        const [tenantPhone, setTenantPhone] = useState("");
        const [selectedBankKey, setSelectedBankKey] = useState("revolut");

        const banksList = [
          {
            key: "revolut",
            name: "ریولوت اسپانیا (Revolut - IBAN ES)",
            type: "تمام نئوبانک آنلاین",
            fee: "کمیسیون ۰ یورو (کاملاً رایگان)",
            pros: "افتتاح آنی با پاسپورت حتی بدون داشتن کارت نیه (مدت ۳ ماه مهلت تایید)، پشتیبانی فوق‌العاده انگلیسی.",
            cons: "فاقد شعبه فیزیکی جهت واریز وجه نقد فیزیکی."
          },
          {
            key: "n26",
            name: "بانک ان۲۶ (N26 - IBAN de España)",
            type: "موبایل بانک مدرن",
            fee: "کمیسیون مالی ۰ یورو در ماه",
            pros: "کارت فوق‌العاده شیک شفاف، بدون کارمزد تبدیل ارز، پذیرفته‌شده در تمام سامانه‌های اسپانیا.",
            cons: "نیاز مبرم به آدرس فیزیکی معتبر جهت فرستادن کارت پلاستیکی."
          },
          {
            key: "sabadell",
            name: "بانک فیزیکی سابادی (Banco Sabadell)",
            type: "بانک سنتی حضوری",
            fee: "حدود ۱۲۰ یورو در سال (یا ۲۴۰ یورو اگر زیر سن مشخص باشید)",
            pros: "امکان افتتاح حساب صرفاً با پاسپورت (Non-Resident Account) در شعب مادریدی و بارسلونی به صورت دستی.",
            cons: "کمیسیون بالا در صورت عدم واریز ماهانه حقوق ثابت (Nomina)."
          }
        ];

        const generateLetter = () => {
          if (!cupsReference || !tenantName || !tenantNie) return "لطفاً ابتدا فیلدهای ستون سمت راست را جهت تولید نامه اداری تکمیل نمایید.";
          return `A la atención del departamento de Atención al Cliente de ${targetCompany}.

Por la presente, solicito formalmente el Cambio de Titularidad del contrato de suministro eléctrico con número de referencia de CUPS: ${cupsReference}.

Como nuevo arrendatario de la vivienda, el nuevo pagador y titular pasa a ser:
• Nombre completo: ${tenantName}
• NIF / NIE / Pasaporte: ${tenantNie}
• Teléfono de contacto: ${tenantPhone || 'No proporcionado'}

Agradezco de antemano la gestión y ruego me envíen la confirmación del cambio al correo electrónico de contacto de inmediato.

Atentamente,
${tenantName}`;
        };

        return (
          <div className="space-y-6 animate-fade-in text-right">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-2">
              {/* Bank Guide List */}
              <div className="lg:col-span-6 bg-white border border-slate-200 p-5 rounded-2xl space-y-4">
                <h4 className="font-extrabold text-slate-850 text-xs sm:text-sm">🏦 راهنمای افتتاح حساب بدون اقامت دائم (پاسپورت خام)</h4>
                <p className="text-[10px] text-slate-400 font-bold leading-relaxed">بسیاری از بانک‌ها از ایرانی‌ها به علت تحریم‌ها مدرک اضافی می‌خواهند. در اینجا بانک‌هایی که بدون دردسر خدمات می‌دهند را بسنجید:</p>

                <div className="space-y-3">
                  {banksList.map((bk) => (
                    <div
                      key={bk.key}
                      onClick={() => setSelectedBankKey(bk.key)}
                      className={`p-3.5 rounded-xl border-2 transition-all cursor-pointer text-right space-y-1.5 ${
                        selectedBankKey === bk.key ? "bg-amber-50/50 border-amber-400" : "bg-stone-50 border-slate-100 hover:border-slate-250"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[9px] bg-stone-200 text-stone-700 font-extrabold px-1.5 py-0.5 rounded">
                          {bk.type}
                        </span>
                        <h5 className="font-black text-slate-905 text-xs">{bk.name}</h5>
                      </div>
                      <span className="text-[10px] text-orange-700 font-extrabold block">💰 کارمزد ماهانه: {bk.fee}</span>
                      
                      {selectedBankKey === bk.key && (
                        <div className="pt-2 border-t border-slate-200 text-[11px] leading-relaxed space-y-1 animate-fade-in text-slate-650 font-bold">
                          <p className="text-emerald-800"><strong className="text-emerald-950">✓ مزایا:</strong> {bk.pros}</p>
                          <p className="text-red-800"><strong className="text-red-950">✗ نقاط ضعف:</strong> {bk.cons}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Utilities Shift Generator */}
              <div className="lg:col-span-6 bg-slate-50 border border-slate-250/60 p-5 rounded-2xl space-y-4">
                <h4 className="font-extrabold text-slate-900 text-xs sm:text-sm">🔌 ابزار انتقال نام قبض آب و برق (Cambio de Titularidad)</h4>
                <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
                  هنگامی که خانه جدیدی اجاره می‌کنید، طبق قانون، پرداخت قبوض آب و برق باید به نام مستخدم منتقل گردد. فیلدها را بر پایه اجاره‌نامه پر کنید تا متن ایمیل رسمی به زبان کاتالان/اسپانیایی برای شرکت نیروگاهی فوراً تولید شود.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-right font-bold text-[11px] text-slate-700">
                  <div className="space-y-1">
                    <label>کمپانی ارائه‌دهنده نیرو:</label>
                    <select
                      value={targetCompany}
                      onChange={(e) => setTargetCompany(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 focus:outline-none"
                    >
                      <option value="Iberdrola">Iberdrola (ایبردرولا)</option>
                      <option value="Endesa">Endesa (اندسا)</option>
                      <option value="Naturgy">Naturgy (ناتورژی)</option>
                      <option value="Holaluz">Holaluz (هولالوز)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label>کد قبض / کد مرجع CUPS:</label>
                    <input
                      type="text"
                      placeholder="مثال: ES0021000..."
                      value={cupsReference}
                      onChange={(e) => setCupsReference(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 focus:outline-none font-mono text-left"
                    />
                  </div>

                  <div className="space-y-1">
                    <label>نام و نام خانوادگی مستأجر جدید:</label>
                    <input
                      type="text"
                      placeholder="مطابق پاسپورت"
                      value={tenantName}
                      onChange={(e) => setTenantName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 focus:outline-none text-left"
                    />
                  </div>

                  <div className="space-y-1">
                    <label>شماره پاسپورت یا NIE جدید:</label>
                    <input
                      type="text"
                      placeholder="مثال: Y9876543Z"
                      value={tenantNie}
                      onChange={(e) => setTenantNie(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 focus:outline-none text-left font-mono"
                    />
                  </div>
                </div>

                {/* Cover letter template box */}
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-450 font-black block">✉️ متن نامه رسمی تولیدشده (برای کپی و ارسال):</span>
                  <textarea
                    readOnly
                    value={generateLetter()}
                    className="w-full h-32 bg-slate-900 text-emerald-400 text-[10px] font-mono p-3 rounded-lg focus:outline-none ltr text-left leading-normal resize-none"
                  />
                  {cupsReference && tenantName && tenantNie && (
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(generateLetter());
                        alert("متن کپی شد! می‌توانید آن را به کارفرما یا ایمیل پشتیبانی صادر نمایید.");
                      }}
                      className="w-full bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-[10px] py-2 rounded-lg cursor-pointer transition-colors"
                    >
                      📋 کپی متن اسپانیایی به کلیپ‌بورد تلفن همراه
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

    </div>
  );
}
