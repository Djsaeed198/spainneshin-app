export interface CityInfo {
  id: string;
  name: string;
  province: string;
  image: string;
  averageRent: string;
  population: string;
  highlights: string[];
}

export const SPAIN_CITIES: CityInfo[] = [
  {
    id: "madrid",
    name: "مادرید",
    province: "Comunidad de Madrid",
    image:
      "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=600&q=80&auto=format&fit=crop",
    averageRent: "۹۵۰ – ۱,۳۰۰ € (تک‌خوابه)",
    population: "۳.۳ میلیون",
    highlights: ["پایتخت اقتصادی", "بزرگ‌ترین بازار کار", "IFEMA و نمایشگاه‌ها"],
  },
  {
    id: "barcelona",
    name: "بارسلونا",
    province: "Cataluña",
    image:
      "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80&auto=format&fit=crop",
    averageRent: "۹۰۰ – ۱,۲۰۰ € (تک‌خوابه)",
    population: "۱.۶ میلیون",
    highlights: ["قطب فناوری و استارتاپ", "MWC Barcelona", "فرهنگ کاتالان"],
  },
  {
    id: "valencia",
    name: "والنسیا",
    province: "Comunidad Valenciana",
    image:
      "https://images.unsplash.com/photo-1562883676-8c7feb83f09b?w=600&q=80&auto=format&fit=crop",
    averageRent: "۶۵۰ – ۸۵۰ € (تک‌خوابه)",
    population: "۸۰۰ هزار",
    highlights: ["کیفیت زندگی بالا", "هزینه پایین‌تر", "بندر تجاری مهم"],
  },
  {
    id: "malaga",
    name: "مالاگا",
    province: "Andalucía",
    image:
      "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?w=600&q=80&auto=format&fit=crop",
    averageRent: "۷۰۰ – ۹۰۰ € (تک‌خوابه)",
    population: "۵۸۰ هزار",
    highlights: ["قطب نومد دیجیتال", "ساحل کوستا دل سول", "آب و هوای مدیترانه‌ای"],
  },
  {
    id: "sevilla",
    name: "سویا",
    province: "Andalucía",
    image:
      "https://images.unsplash.com/photo-1559386484-97dfc0e15539?w=600&q=80&auto=format&fit=crop",
    averageRent: "۵۵۰ – ۷۵۰ € (تک‌خوابه)",
    population: "۶۹۰ هزار",
    highlights: ["میراث فرهنگی", "هزینه پایین", "قلب اندلس"],
  },
  {
    id: "bilbao",
    name: "بیلبائو",
    province: "País Vasco",
    image:
      "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=600&q=80&auto=format&fit=crop",
    averageRent: "۸۰۰ – ۱,۰۰۰ € (تک‌خوابه)",
    population: "۳۵۰ هزار",
    highlights: ["صنعت و مهندسی", "موزه گوگنهایم", "کیفیت زندگی بالا"],
  },
];
