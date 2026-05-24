import React, { useState } from 'react';
import { INITIAL_FORUM_POSTS } from '../data';
import { ForumPost, ForumReply } from '../types';
import { MessageSquare, ArrowUp, ArrowDown, User, Calendar, Plus, ChevronDown, Check } from 'lucide-react';

export default function ForumDiscussion() {
  const [posts, setPosts] = useState<ForumPost[]>(INITIAL_FORUM_POSTS);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [replyInput, setReplyInput] = useState<string>('');
  const [newPostTitle, setNewPostTitle] = useState<string>('');
  const [newPostContent, setNewPostContent] = useState<string>('');
  const [newPostCategory, setNewPostCategory] = useState<'students' | 'housing' | 'jobs' | 'general'>('general');
  const [showNewPostForm, setShowNewPostForm] = useState<boolean>(false);

  const handleUpvote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPosts(prev => prev.map(p => {
      if (p.id === id) return { ...p, upvotes: p.upvotes + 1 };
      return p;
    }));
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const newPost: ForumPost = {
      id: `p_new_${Date.now()}`,
      title: newPostTitle,
      content: newPostContent,
      author: 'کاربر همکار',
      upvotes: 1,
      repliesCount: 0,
      category: newPostCategory,
      date: new Date().toISOString().split('T')[0],
      replies: []
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle('');
    setNewPostContent('');
    setShowNewPostForm(false);
  };

  const handleAddReply = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!replyInput.trim()) return;

    const newReply: ForumReply = {
      id: `rep_new_${Date.now()}`,
      author: 'کاربر همکار',
      content: replyInput,
      upvotes: 1,
      date: new Date().toISOString().split('T')[0]
    };

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          repliesCount: p.repliesCount + 1,
          replies: [...p.replies, newReply]
        };
      }
      return p;
    }));

    setReplyInput('');
  };

  const filteredPosts = posts.filter(p => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-700 text-lg">
            💬
          </div>
          <div>
            <h3 className="font-bold text-stone-800 text-lg">تالار گفتگوی ایرانیان و دانشجویان در اسپانیا</h3>
            <p className="text-xs text-stone-500 font-medium">مشاوره تودرتو و تجربیات زیسته مهاجرین در شهرهای گوناگون</p>
          </div>
        </div>

        <button
          onClick={() => setShowNewPostForm(!showNewPostForm)}
          className="bg-orange-600 hover:bg-orange-500 active:scale-95 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-sm shadow-orange-100 cursor-pointer text-center"
        >
          <Plus className="w-4 h-4" />
          <span>ارسال پرسش جدید</span>
        </button>
      </div>

      {/* New Post Form */}
      {showNewPostForm && (
        <form onSubmit={handleCreatePost} className="bg-stone-50 border border-stone-200 rounded-xl p-4 mb-6 space-y-4">
          <h4 className="font-bold text-stone-800 text-xs">طرح پرسش یا انتقال تجربه جدید در اسپانیا</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <input
                type="text"
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                placeholder="عنوان پرسش را وارد کنید (مثال: هزینه غذا در بارسلون چقدر است؟)"
                className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-orange-500 outline-none"
                required
              />
            </div>
            <div>
              <select
                value={newPostCategory}
                onChange={(e) => setNewPostCategory(e.target.value as any)}
                className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-orange-500 outline-none"
              >
                <option value="general">عمومی (General)</option>
                <option value="students">دانشجویی (Students)</option>
                <option value="housing">مسکن و اجاره آپارتمان (Housing)</option>
                <option value="jobs">کاریابی و تخصص‌ها (Jobs)</option>
              </select>
            </div>
          </div>
          <div>
            <textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="جزئیات و توضیحات را به فارسی بنویسید..."
              className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2.5 text-xs h-24 focus:ring-1 focus:ring-orange-500 outline-none"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNewPostForm(false)}
              className="text-stone-500 px-3 py-1.5 text-xs font-semibold hover:bg-stone-100 rounded-lg"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-1.5 text-xs font-bold rounded-lg cursor-pointer"
            >
              انتشار پرسش
            </button>
          </div>
        </form>
      )}

      {/* Categories Bar */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'all'
              ? 'bg-orange-600 border-orange-600 text-white shadow-xs'
              : 'bg-stone-50 border-stone-150 text-stone-600 hover:bg-stone-100'
          }`}
        >
          🌐 کلیه تالارها
        </button>
        <button
          onClick={() => setSelectedCategory('students')}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'students'
              ? 'bg-orange-150/20 border-orange-200 text-orange-850'
              : 'bg-white border-stone-150 text-stone-600 hover:bg-stone-50'
          }`}
        >
          🎓 تحصیل و امور دانشجویی
        </button>
        <button
          onClick={() => setSelectedCategory('housing')}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'housing'
              ? 'bg-orange-150/20 border-orange-200 text-orange-850'
              : 'bg-white border-stone-150 text-stone-600 hover:bg-stone-50'
          }`}
        >
          🏠 اجاره خانه و هم‌اتاقی
        </button>
        <button
          onClick={() => setSelectedCategory('jobs')}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'jobs'
              ? 'bg-orange-150/20 border-orange-200 text-orange-850'
              : 'bg-white border-stone-150 text-stone-600 hover:bg-stone-50'
          }`}
        >
          💼 بازار کار و Autónomo
        </button>
        <button
          onClick={() => setSelectedCategory('circles')}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'circles'
              ? 'bg-orange-150/20 border-orange-200 text-orange-850'
              : 'bg-white border-stone-150 text-stone-600 hover:bg-stone-0'
          }`}
        >
          👔 پاتوق‌های شغلی تخصصی
        </button>
        <button
          onClick={() => setSelectedCategory('kindness')}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'kindness'
              ? 'bg-orange-150/20 border-orange-200 text-orange-850'
              : 'bg-white border-stone-150 text-stone-600 hover:bg-stone-50'
          }`}
        >
          🌸 دیوار مهربانی و بخشش وسایل
        </button>
        <button
          onClick={() => setSelectedCategory('badges_system')}
          className={`px-3 py-1.5 rounded-lg border text-xs font-bold shrink-0 transition-all cursor-pointer ${
            selectedCategory === 'badges_system'
              ? 'bg-orange-150/20 border-orange-200 text-orange-850'
              : 'bg-white border-stone-150 text-stone-600 hover:bg-stone-50'
          }`}
        >
          🎖️ نشان‌ها و گیمیفیکیشن کانون
        </button>
      </div>

      {/* Conversations Stack */}
      <div className="space-y-4">
        {/* --- SPECIAL VIEW: PROFESSIONAL CIRCLES --- */}
        {selectedCategory === 'circles' && (
          <div className="space-y-4 animate-fade-in text-right">
            <div className="bg-amber-50 border border-amber-200 text-amber-950 p-4 rounded-xl leading-relaxed text-xs">
              <strong>👔 توضیح کارگاه صنف:</strong> برای مبارزه با انزوا و بهبود تعاملات تخصصی، حلقه‌های گفتگوی کانال‌های رسمی تلگرامی و انجمن‌های ثبت شده ایرانیان مقیم اسپانیا را در زیر دسته‌بندی کرده‌ایم.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-stone-200 p-4 rounded-xl space-y-2.5">
                <span className="text-[9px] bg-amber-100 text-amber-800 font-extrabold px-2 py-0.5 rounded">
                  پزشکان و دندان‌پزشکان
                </span>
                <h5 className="font-extrabold text-xs text-stone-900">حلقه تخصصی معادل‌سازی مدارک درمانی (Homologación Médica)</h5>
                <p className="text-[11px] text-stone-500 leading-relaxed font-semibold">
                  بیش از ۱۵۰ پزشک ایرانی در حال گذراندن آزمون‌های MIR اسپانیا هستند. در این گروه تجربیات خرید کتاب‌های مرجوعی و آزمون‌های شبیه‌ساز را هماهنگ کنید.
                </p>
                <button
                  onClick={() => alert("لینک دعوت به پاتوق تلگرامی گروه پزشکان ارسال شد.")}
                  className="w-full bg-stone-900 text-white font-black text-[10px] py-1.5 rounded-lg hover:bg-stone-850 cursor-pointer"
                >
                  🔗 ورود به گروه پزشکان ایرانی اسپانیا
                </button>
              </div>

              <div className="bg-white border border-stone-200 p-4 rounded-xl space-y-2.5 font-sans">
                <span className="text-[9px] bg-blue-100 text-blue-800 font-extrabold px-2 py-0.5 rounded">
                  مهندسان IT و دیجیتال نومدها
                </span>
                <h5 className="font-extrabold text-xs text-stone-900 font-sans">حلقه توسعه‌دهندگان و فریلنسرهای مقیم بارسلون/مادرید</h5>
                <p className="text-[11px] text-stone-500 leading-relaxed font-semibold font-sans">
                  اشتراک پرونده‌های مالیاتی Autónomo، فاکتورهای فصلی (Modelo 130) و یافتن فضاهای کار اشتراکی ارزان‌قیمت در قطب فناوری ۲۲@ بارسلون.
                </p>
                <button
                  onClick={() => alert("لینک دعوت به پاتوق تلگرامی گروه مهندسان IT صادر شد.")}
                  className="w-full bg-stone-900 text-white font-black text-[10px] py-1.5 rounded-lg hover:bg-stone-850 cursor-pointer"
                >
                  🔗 ورود به حلقه تلگرامی لژیونرهای IT
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- SPECIAL VIEW: WALL OF KINDNESS --- */}
        {selectedCategory === 'kindness' && (() => {
          // Inner items state
          const [items, setItems] = useState([
            { id: 1, title: "میز تحریر بیضی ایکیا (همراه پایه چوبی)", city: "مادرید - منطقه تتروان", status: "ready", desc: "بدون لقی، مناسب دانشجویان بورسیه مادریدی" },
            { id: 2, title: "کتاب یادگیری زبان کاتالانی پاسه آ پاسه", city: "بارسلون - ساکس", status: "donated", desc: "همراه با سی‌دی صوتی تلفظ اصیل" },
            { id: 3, title: "بخاری برقی روبروم دیواری کوچک (کم‌مصرف)", city: "مالاگا - کادیز", status: "ready", desc: "مناسب زمستان و سوئیت‌های فاقد پکیج مرکزی" }
          ]);

          const claimItem = (id: number) => {
            setItems(prev => prev.map(it => {
              if (it.id === id) return { ...it, status: "donated" };
              return it;
            }));
            alert("درخواست شما با موفقیت ثبت شد! اطلاعات ارتباطی اهداکننده برایتان تلگرام می‌شود.");
          };

          return (
            <div className="space-y-4 animate-fade-in text-right">
              <div className="bg-red-50/50 border border-red-200 text-red-950 p-4 rounded-xl leading-relaxed text-xs">
                <strong>🌸 دیوار مهربانی اسپانیانشین (Items Donation Wall):</strong> به جای دورانداختن لوازم در موعد اسباب‌کشی، آن‌ها را رایگان به جامعه تازه وارد همکار در اسپانیا اعطا کنید و امتیاز España بگیرید.
              </div>

              <div className="space-y-3">
                {items.map(it => (
                  <div key={it.id} className="bg-white border border-stone-150 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded ${it.status === 'ready' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-500'}`}>
                          {it.status === 'ready' ? 'آماده اهدا و ارسال' : 'واگذار شد'}
                        </span>
                        <h5 className="font-extrabold text-xs text-stone-900">{it.title}</h5>
                      </div>
                      <p className="text-[11px] text-stone-500 font-bold">{it.desc}</p>
                      <span className="text-[10px] text-stone-400 block font-semibold">📍 موقعیت کالا: {it.city}</span>
                    </div>

                    {it.status === 'ready' && (
                      <button
                        onClick={() => claimItem(it.id)}
                        className="bg-orange-600 hover:bg-orange-500 text-white font-extrabold text-[10px] px-4 py-2 rounded-lg cursor-pointer transition-colors whitespace-nowrap"
                      >
                        📬 درخواست دریافت کالا
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* --- SPECIAL VIEW: BADGES AND GAMIFICATION --- */}
        {selectedCategory === 'badges_system' && (
          <div className="space-y-5 animate-fade-in text-right">
            <div className="bg-indigo-50 border border-indigo-200 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-indigo-705 font-bold block">🎖️ پروفایل شایستگی کاربری شما:</span>
                <h4 className="font-black text-xs sm:text-sm text-indigo-900">همکار گرامی: فرزاد حسینی (مقیم بارسلون)</h4>
                <p className="text-[11px] text-indigo-800 font-semibold leading-relaxed">
                  سطح کاربری: <strong className="text-indigo-950">سطح ۴ (یار فعال مادرید)</strong> • امتیاز تعاملی: <strong className="text-indigo-950">۴۲۰ امتیاز (XP)</strong>
                </p>
              </div>
              <div className="bg-white px-4 py-2 rounded-xl text-center border border-indigo-250 font-black text-indigo-900 shrink-0">
                <span className="text-[9px] text-stone-400 block font-bold">باقیمانده تا لول بعد</span>
                <span className="text-sm font-mono block">۸۰ XP</span>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="font-extrabold text-stone-800 text-xs">مدال‌ها و نشان‌های فعال شما در فروم تفصیلی:</h5>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-white border border-stone-200 p-4 rounded-xl text-center space-y-2">
                  <div className="text-3xl">🛡️</div>
                  <h6 className="font-extrabold text-xs text-stone-900">مترجم افتخاری</h6>
                  <p className="text-[10px] text-stone-400 font-bold">برای ترجمه بیش از ۳ سند عمومی برای دانشجوهای همکار تازه وارد.</p>
                </div>

                <div className="bg-white border border-stone-200 p-4 rounded-xl text-center space-y-2">
                  <div className="text-3xl">🩺</div>
                  <h6 className="font-extrabold text-xs text-stone-900">همیار درمانی</h6>
                  <p className="text-[10px] text-stone-400 font-bold">برای معرفی داروخانه‌های شبانه‌روزی کانون و خدمات پزشکی با چربی خون.</p>
                </div>

                <div className="bg-white border border-stone-200 p-4 rounded-xl text-center space-y-2 opacity-50 relative">
                  <span className="absolute top-2 right-2 text-[9px] bg-stone-100 text-stone-700 font-bold px-1 py-0.5 rounded">قفل شده</span>
                  <div className="text-3xl filter grayscale">🤝</div>
                  <h6 className="font-extrabold text-xs text-stone-900">یاریگر مهربانی اسپانیا</h6>
                  <p className="text-[10px] text-stone-400 font-bold">برای واگذاری رایگان دست‌کم ۲ کالا به هموطنان مهاجر تازه وارد روی دیوار مهربانی.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedCategory !== 'circles' && selectedCategory !== 'kindness' && selectedCategory !== 'badges_system' && (
          filteredPosts.map((post) => {
            const isExpanded = activePostId === post.id;
            return (
              <div
                key={post.id}
                className={`border border-stone-200 rounded-xl overflow-hidden transition-all ${
                  isExpanded ? 'bg-stone-50/20 ring-1 ring-orange-500/10' : 'bg-white'
                }`}
              >
                {/* Post Summary Row */}
                <div
                  onClick={() => setActivePostId(isExpanded ? null : post.id)}
                  className="p-4 cursor-pointer flex items-start gap-4 hover:bg-stone-50/50"
                >
                  {/* Vote panel */}
                  <div className="flex flex-col items-center bg-stone-50 border border-stone-150 rounded-lg p-1.5 shrink-0 hover:bg-orange-50/20">
                    <button
                      onClick={(e) => handleUpvote(post.id, e)}
                      className="p-1 hover:text-orange-600 active:scale-90 text-stone-400 transition-colors"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-black font-mono text-stone-700 my-0.5">{post.upvotes}</span>
                  </div>

                  {/* Main outline */}
                  <div className="flex-1 text-right">
                    <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                        post.category === 'students' ? 'bg-blue-50 text-blue-800' :
                        post.category === 'housing' ? 'bg-emerald-50 text-emerald-800' :
                        post.category === 'jobs' ? 'bg-amber-50 text-amber-805' : 'bg-stone-100 text-stone-750'
                      }`}>
                        {post.category === 'students' ? 'دانشجویی' :
                         post.category === 'housing' ? 'مسکن' :
                         post.category === 'jobs' ? 'کاریابی' : 'عمومی'}
                      </span>
                      <span className="text-[10px] text-stone-400 font-semibold">{post.author}</span>
                      <span className="text-[10px] text-stone-300">•</span>
                      <span className="text-[10px] text-stone-400 font-mono">{post.date}</span>
                    </div>

                    <h4 className="font-bold text-stone-850 text-xs sm:text-sm leading-snug">{post.title}</h4>
                    <p className="text-[11px] text-stone-500 line-clamp-2 mt-1 px-0.5 leading-relaxed">
                      {post.content}
                    </p>
                    
                    <div className="flex items-center gap-1 mt-3 text-[10px] text-orange-600 font-bold">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{post.repliesCount} پاسخ ثبت شده</span>
                      <ChevronDown className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </div>
                  </div>
                </div>

                {/* Expanded Replies Block */}
                {isExpanded && (
                  <div className="border-t border-stone-155 bg-stone-50/40 p-4 space-y-4">
                    {/* Detailed original text */}
                    <div className="bg-white border border-stone-200 p-4 rounded-xl text-xs text-stone-700 leading-relaxed font-medium">
                      {post.content}
                    </div>

                    <h5 className="font-extrabold text-stone-700 text-[10px] pb-1 border-b border-stone-100">پاسخ‌های کاربران با امتیازدهی کیفی:</h5>
                    
                    {post.replies.length > 0 ? (
                      <div className="space-y-3 pr-2 border-r-2 border-stone-100">
                        {post.replies.map((reply) => (
                          <div key={reply.id} className="bg-white p-3 rounded-xl border border-stone-150/70 text-right">
                            <div className="flex items-center justify-between mb-1 text-[10px] text-stone-400 font-semibold">
                              <span className="text-stone-600">{reply.author}</span>
                              <span className="font-mono">{reply.date}</span>
                            </div>
                            <p className="text-xs text-stone-600 leading-relaxed font-medium">{reply.content}</p>
                            <div className="mt-2 text-[10px] text-stone-400/80 font-mono">تاییدیه پاسخدهنده: +{reply.upvotes} با کیفیت</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center text-stone-400 text-[10px] py-2">هنوز هیچ پاسخی برای این موضوع ارسال نشده است.</p>
                    )}

                    {/* Add reply form */}
                    <form onSubmit={(e) => handleAddReply(post.id, e)} className="flex gap-2">
                      <input
                        type="text"
                        value={replyInput}
                        onChange={(e) => setReplyInput(e.target.value)}
                        placeholder="پاسخ تخصصی یا تجربه‌ی خود را کامنت بنویسید..."
                        className="flex-1 bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-orange-500"
                        required
                      />
                      <button
                        type="submit"
                        className="bg-stone-800 hover:bg-stone-700 text-white px-4 py-2 rounded-lg text-xs font-bold cursor-pointer"
                      >
                        ثبت نظر
                      </button>
                    </form>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
