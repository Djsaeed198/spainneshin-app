import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Camera, Image, Tag, Heart, MessageSquare, Plus, Check, Send } from "lucide-react";

interface GalleryPhoto {
  id: string;
  url: string;
  city: string;
  tag: string;
  caption: string;
  submittedBy: string;
  likes: number;
  comments: string[];
  date: string;
}

const PRESET_SCENE_PHOTOS = [
  { url: "https://images.unsplash.com/photo-1583422409516-2895a77efedd?w=600&auto=format&fit=crop&q=60", name: "پارک گوئل (Park Güell)" },
  { url: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=600&auto=format&fit=crop&q=60", name: "پلازا مایور (Plaza Mayor)" },
  { url: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?w=600&auto=format&fit=crop&q=60", name: "شهر علم و هنر والنسیا" },
  { url: "https://images.unsplash.com/photo-1512756290469-ec060204ebb5?w=600&auto=format&fit=crop&q=60", name: "ساحل گرمابخش مالاگا" },
  { url: "https://images.unsplash.com/photo-1528127269322-539801943592?w=600&auto=format&fit=crop&q=60", name: "میدان تاریخی اسپانیا در سویا" }
];

const INITIAL_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    url: "https://images.unsplash.com/photo-1583422409516-2895a77efedd?w=600&auto=format&fit=crop&q=60",
    city: "barcelona",
    tag: "#بارسلون",
    caption: "غروب دل‌انگیز کاریا از پشت دیوارهای تاریخی پارک گوئل کاتالونیا 🌸 جادوی طراح بزرگ آنتونی گائودی.",
    submittedBy: "نیلوفر صمدی",
    likes: 42,
    comments: ["بسیار باشکوهه!", "واقعاً یکی از جاذبه‌های الزامی بارسلونه."],
    date: "۲۰۲۶-۰۵-۲۲"
  },
  {
    id: "g2",
    url: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=600&auto=format&fit=crop&q=60",
    city: "madrid",
    tag: "#مادرید",
    caption: "صبح زود و خلوت و دلنشینی بی نظیر در قلب پلازا مایور پایتخت اسپانیا ☕️ جایتان خالی، قهوه کن لچه به همراه چوروس گرم.",
    submittedBy: "مهرداد راد",
    likes: 35,
    comments: ["چوروس‌های نزدیک پلازا مایور فوق‌العاده‌ان!", "بهترین حس دنیا."],
    date: "۲۰۲۶-۰۵-۲۱"
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?w=600&auto=format&fit=crop&q=60",
    city: "valencia",
    tag: "#والنسیا",
    caption: "معماری فوق‌مدرن و فوتوریستی شهر علم و هنر والنسیا (Ciutat de les Arts i les Ciències). شاهکار معمار مشهور سانتیاگو کالاتراوا.",
    submittedBy: "پوریا حمیدی",
    likes: 58,
    comments: ["رنگ‌ها در آفتاب زوال بی‌نظیرن.", "شاهکار ابدی."],
    date: "۲۰۲۶-۰۵-۲۰"
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1512756290469-ec060204ebb5?w=600&auto=format&fit=crop&q=60",
    city: "malaga",
    tag: "#مالاگا",
    caption: "طبیعت دلپذیر بندری و آب و هوای مدیترانه‌ای خورشید دوست‌داشتنی مالاگا در سواحل جذاب کوستا دل سول 🌊🌊.",
    submittedBy: "مهسا آریا",
    likes: 29,
    comments: ["جذاب‌ترین شهر جنوبی!", "بسیار زیبا و آرامش‌بخش."],
    date: "۲۰۲۶-۰۵-۱۹"
  }
];

export default function CommunityGallery() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [showUploadForm, setShowUploadForm] = useState<boolean>(false);

  // Form states
  const [authorName, setAuthorName] = useState<string>("");
  const [cityInput, setCityInput] = useState<string>("madrid");
  const [captionInput, setCaptionInput] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isPresetSelect, setIsPresetSelect] = useState<boolean>(true);

  // Active Photo info for comments
  const [activeCommentPhotoId, setActiveCommentPhotoId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState<string>("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("sp_community_photos");
      if (stored) {
        setPhotos(JSON.parse(stored));
      } else {
        setPhotos(INITIAL_PHOTOS);
        localStorage.setItem("sp_community_photos", JSON.stringify(INITIAL_PHOTOS));
      }
    } catch (e) {
      setPhotos(INITIAL_PHOTOS);
    }
  }, []);

  const handleLike = (photoId: string) => {
    const updated = photos.map((p) => {
      if (p.id === photoId) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    setPhotos(updated);
    localStorage.setItem("sp_community_photos", JSON.stringify(updated));
  };

  const handleCreatePhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !captionInput.trim()) return;

    let selectedUrl = imageUrl;
    if (isPresetSelect && !selectedUrl) {
      selectedUrl = PRESET_SCENE_PHOTOS[0].url;
    } else if (!selectedUrl) {
      selectedUrl = "https://images.unsplash.com/photo-1528127269322-539801943592?w=600&auto=format&fit=crop&q=60";
    }

    const newPhoto: GalleryPhoto = {
      id: `photo_${Date.now()}`,
      url: selectedUrl,
      city: cityInput,
      tag: `#${cityInput}`,
      caption: captionInput,
      submittedBy: authorName,
      likes: 1,
      comments: [],
      date: new Date().toISOString().split("T")[0]
    };

    const nextPhotos = [newPhoto, ...photos];
    setPhotos(nextPhotos);
    localStorage.setItem("sp_community_photos", JSON.stringify(nextPhotos));

    // Reset fields
    setAuthorName("");
    setCaptionInput("");
    setImageUrl("");
    setShowUploadForm(false);
  };

  const handleAddComment = (photoId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const updated = photos.map((p) => {
      if (p.id === photoId) {
        return { ...p, comments: [...p.comments, newCommentText] };
      }
      return p;
    });

    setPhotos(updated);
    localStorage.setItem("sp_community_photos", JSON.stringify(updated));
    setNewCommentText("");
  };

  const filteredPhotos = photos.filter((p) => {
    if (selectedCity !== "all" && p.city !== selectedCity) return false;
    return true;
  });

  return (
    <div id="community-gallery-module" className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-red-500 via-amber-400 to-red-500"></div>

      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 text-right">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-lg">
            📸
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-lg">اسپانیا به روایت تصویر</h3>
            <p className="text-xs text-slate-500 font-medium mt-1">آلبوم و گالری تعاملی ایرانیان مقیم اسپانیا؛ اشتراک‌گذاری لحظه‌ها، طبیعت، کافه‌ها و شهرها</p>
          </div>
        </div>

        <button
          onClick={() => setShowUploadForm(!showUploadForm)}
          className="bg-red-650 hover:bg-red-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer shadow-xs flex items-center gap-1.5 transition-all self-start"
        >
          <Camera className="w-4 h-4" />
          <span>ارسال عکس خلاقانه جدید</span>
        </button>
      </div>

      {/* Upload Form Modal simulated inline */}
      {showUploadForm && (
        <form onSubmit={handleCreatePhoto} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl mb-6 space-y-4 text-right">
          <h4 className="font-black text-slate-800 text-xs">اشتراک‌گذاری عکس جدید از زندگی و جاذبه‌های اسپانیا</h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">نام یا نام مستعار شما:</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="مثال: بردیا م."
                className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs outline-none focus:border-red-400 font-semibold"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">شهر مربوط به تصویر:</label>
              <select
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
                className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs outline-none focus:border-red-400 font-bold"
              >
                <option value="madrid">مادرید (Madrid)</option>
                <option value="barcelona">بارسلون (Barcelona)</option>
                <option value="valencia">والنسیا (Valencia)</option>
                <option value="malaga">مالاگا (Málaga)</option>
                <option value="alicante">آلیکانته (Alicante)</option>
                <option value="sevilla">سویا (Sevilla)</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">روش انتخاب تصویر:</label>
              <div className="flex bg-white border border-slate-200 rounded-xl p-0.5">
                <button
                  type="button"
                  onClick={() => setIsPresetSelect(true)}
                  className={`flex-1 text-[10px] py-2 rounded-lg font-bold transition-all ${
                    isPresetSelect ? "bg-slate-900 text-white" : "text-slate-500"
                  }`}
                >
                  عکاسی پیش‌فرض
                </button>
                <button
                  type="button"
                  onClick={() => setIsPresetSelect(false)}
                  className={`flex-1 text-[10px] py-2 rounded-lg font-bold transition-all ${
                    !isPresetSelect ? "bg-slate-900 text-white" : "text-slate-500"
                  }`}
                >
                  آدرس تصویر (URL)
                </button>
              </div>
            </div>
          </div>

          {/* Picture Selector or Input */}
          {isPresetSelect ? (
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-500 block">انتخاب تصویر از کارت‌پستال‌های اسپانیا:</label>
              <div className="flex flex-wrap gap-2">
                {PRESET_SCENE_PHOTOS.map((pic) => (
                  <button
                    key={pic.url}
                    type="button"
                    onClick={() => setImageUrl(pic.url)}
                    className={`relative p-1 rounded-xl border-2 transition-all overflow-hidden ${
                      imageUrl === pic.url ? "border-red-500 bg-red-50/20" : "border-slate-200"
                    }`}
                  >
                    <img src={pic.url} alt={pic.name} referrerPolicy="no-referrer" className="w-14 h-11 object-cover rounded-lg" />
                    <span className="text-[9px] font-bold block mt-1 text-center truncate w-14">{pic.name}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <label className="text-[11px] font-bold text-slate-500 block mb-1">آدرس اینترنتی مستقیم عکس (Unsplash, etc.):</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs outline-none focus:border-red-400 font-mono"
              />
            </div>
          )}

          <div>
            <label className="text-[11px] font-bold text-slate-500 block mb-1">توضیح کوتاه یا حس و حال عکس کیست؟</label>
            <textarea
              value={captionInput}
              onChange={(e) => setCaptionInput(e.target.value)}
              placeholder="در مورد فستیوال، کافه دنج یا زیبایی این محله بنویسید..."
              className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs outline-none focus:border-red-400 h-20 font-semibold"
              required
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowUploadForm(false)}
              className="text-xs text-slate-500 bg-transparent hover:bg-slate-100 font-bold px-4 py-2 rounded-xl cursor-pointer"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="bg-red-650 hover:bg-red-700 text-white text-xs font-bold px-5 py-2 rounded-xl cursor-pointer shadow-xs"
            >
              انتشار در گالری
            </button>
          </div>
        </form>
      )}

      {/* Filter Cities Sub Navigation */}
      <div className="flex gap-1.5 border-b border-slate-100 pb-3 mb-5 overflow-x-auto text-right">
        <button
          onClick={() => setSelectedCity("all")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
            selectedCity === "all" ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          کل شهرهای اسپانیا
        </button>
        <button
          onClick={() => setSelectedCity("madrid")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
            selectedCity === "madrid" ? "bg-red-50 text-red-700 border border-red-100" : "bg-slate-100 text-slate-650 hover:bg-slate-200"
          }`}
        >
          #مادرید
        </button>
        <button
          onClick={() => setSelectedCity("barcelona")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
            selectedCity === "barcelona" ? "bg-red-50 text-red-700 border border-red-100" : "bg-slate-100 text-slate-650 hover:bg-slate-200"
          }`}
        >
          #بارسلون
        </button>
        <button
          onClick={() => setSelectedCity("valencia")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
            selectedCity === "valencia" ? "bg-red-50 text-red-700 border border-red-100" : "bg-slate-100 text-slate-650 hover:bg-slate-200"
          }`}
        >
          #والنسیا
        </button>
        <button
          onClick={() => setSelectedCity("malaga")}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all ${
            selectedCity === "malaga" ? "bg-red-50 text-red-700 border border-red-100" : "bg-slate-100 text-slate-650 hover:bg-slate-200"
          }`}
        >
          #مالاگا
        </button>
      </div>

      {/* Grid Layout of photos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPhotos.map((photo) => (
          <div key={photo.id} className="bg-slate-50 border border-slate-150 rounded-2xl overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              {/* Photo */}
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img src={photo.url} alt="Community shot" loading="lazy" referrerPolicy="no-referrer" className="w-full h-full object-cover select-none" />
                <span className="absolute top-2.5 right-2 text-[9px] bg-black/70 text-white font-bold px-2.5 py-1 rounded-md flex items-center gap-1">
                  <Tag className="w-3 h-3 text-red-400" />
                  <span>{photo.tag}</span>
                </span>
                <span className="absolute bottom-2.5 left-2 text-[8px] bg-white/85 text-slate-800 font-extrabold px-2 py-0.5 rounded">
                  توسط: {photo.submittedBy}
                </span>
              </div>

              {/* Text content */}
              <div className="p-4 text-right">
                <p className="text-xs text-slate-650 leading-relaxed font-semibold h-11 line-clamp-2">
                  {photo.caption}
                </p>
                <span className="text-[10px] text-slate-400 font-mono mt-1 block">{photo.date}</span>
              </div>
            </div>

            {/* Interactions */}
            <div className="p-4 pt-0 border-t border-slate-100/60 mt-2">
              <div className="flex justify-between items-center text-xs">
                {/* Comments trigger */}
                <button
                  onClick={() => setActiveCommentPhotoId(activeCommentPhotoId === photo.id ? null : photo.id)}
                  className="text-slate-550 hover:text-red-600 transition-colors flex items-center gap-1 font-bold cursor-pointer font-mono"
                >
                  <MessageSquare className="w-4 h-4 text-slate-400" />
                  <span>{photo.comments.length}</span>
                </button>

                {/* Love Button */}
                <button
                  onClick={() => handleLike(photo.id)}
                  className="text-rose-550 hover:text-rose-700 transition-colors flex items-center gap-1 font-bold font-mono cursor-pointer"
                >
                  <Heart className="w-4 h-4 text-rose-500 fill-rose-50" />
                  <span>{photo.likes}</span>
                </button>
              </div>

              {/* Comment Thread */}
              {activeCommentPhotoId === photo.id && (
                <div className="mt-3 pt-3 border-t border-slate-200/50 space-y-2 text-right">
                  <div className="space-y-1 max-h-24 overflow-y-auto">
                    {photo.comments.map((comm, cIdx) => (
                      <div key={cIdx} className="bg-white px-2.5 py-1 rounded-lg border border-slate-150/60 text-[10px] text-slate-600 font-semibold leading-relaxed">
                        {comm}
                      </div>
                    ))}
                    {photo.comments.length === 0 && (
                      <p className="text-[9px] text-slate-400 text-center py-1">اولین نفری باشید که نظر می‌دهد!</p>
                    )}
                  </div>

                  <form onSubmit={(e) => handleAddComment(photo.id, e)} className="flex items-center gap-1.5 mt-2">
                    <input
                      type="text"
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      placeholder="نظر صمیمی بیفزایید..."
                      className="flex-1 bg-white border border-slate-200 rounded-lg px-2 py-1 text-[10px] outline-none font-semibold"
                      required
                    />
                    <button type="submit" className="bg-slate-900 text-white p-1 rounded-lg cursor-pointer hover:bg-slate-800">
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
