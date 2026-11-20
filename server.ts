import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import { db } from './src/db/index.ts';
import { exchangeRateHistory, newsletterSubscribers } from './src/db/schema.ts';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini API client to prevent startup failure if key is missing
let aiClient: GoogleGenAI | null = null;
function getGenAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Database Query Layer Helpers (Robust 2-Layer Error Handling)
async function logExchangeRate(toman: number, rials: number) {
  try {
    await db.insert(exchangeRateHistory).values({
      rateInToman: toman,
      rateInRials: rials,
    });
  } catch (error) {
    console.error("Database query failed in logExchangeRate:", error);
    throw new Error("Unable to log exchange rate to database.", { cause: error });
  }
}

async function subscribeNewsletter(email: string) {
  try {
    await db.insert(newsletterSubscribers)
      .values({ email, status: 'subscribed' })
      .onConflictDoUpdate({
        target: newsletterSubscribers.email,
        set: { status: 'subscribed' }
      });
  } catch (error) {
    console.error("Database query failed in subscribeNewsletter:", error);
    throw new Error("Unable to subscribe email in database.", { cause: error });
  }
}

// 1. API: Exchange Rate Converter (Euro to IRR - simulated live updates)
app.get("/api/exchange-rate", async (req, res) => {
  const baseRate = 67500; // Average Euro to Toman (67,500 Toman per Euro)
  // Add a slight realistic daily fluctuation
  const minuteSeed = new Date().getMinutes();
  const fluctuation = Math.sin(minuteSeed) * 250;
  const currentRate = Math.round(baseRate + fluctuation);
  
  // Router Layer: Log rate to database with error isolation
  try {
    await logExchangeRate(currentRate, currentRate * 10);
  } catch (err) {
    console.warn("Database rate logging skipped due to error:", err);
  }

  res.json({
    rateInToman: currentRate,
    rateInRials: currentRate * 10,
    lastUpdated: new Date().toISOString(),
    formattedRate: currentRate.toLocaleString('fa-IR')
  });
});

// 1b. API: Newsletter Subscribe (Real persistent Cloud SQL integration)
app.post("/api/newsletter-subscribe", async (req, res) => {
  const { email } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: "لطفاً یک نشانی ایمیل معتبر وارد کنید." });
  }

  try {
    await subscribeNewsletter(email);
    res.json({ success: true });
  } catch (error: any) {
    console.error("Router layer error in newsletter-subscribe:", error);
    res.status(500).json({ error: "خطایی در پایگاه داده رخ داد. لطفاً بعداً تلاش کنید." });
  }
});

// 2. API: Autonomous Tax Calculator Info
app.post("/api/calculate-tax", (req, res) => {
  const { salary, autonomyType } = req.body;
  const parsedSalary = parseFloat(salary) || 0;
  
  // Basic progressive personal income tax simulation (IRPF) for Spain
  // Up to 12450 € -> 19%
  // 12450 € to 20200 € -> 24%
  // 20200 € to 35200 € -> 30%
  // 35200 € to 60000 € -> 37%
  // 60000 € to 300000 € -> 45%
  // More than 300000 € -> 47%
  
  let totalTax = 0;
  let remainingSalary = parsedSalary;
  
  type Bracket = { limit: number; rate: number };
  const brackets: Bracket[] = [
    { limit: 12450, rate: 0.19 },
    { limit: 7750, rate: 0.24 },  // 20200 - 12450
    { limit: 15000, rate: 0.30 }, // 35200 - 20200
    { limit: 24800, rate: 0.37 }, // 60000 - 35200
    { limit: 240000, rate: 0.45 }, // 300000 - 60000
    { limit: Infinity, rate: 0.47 }
  ];
  
  for (const bracket of brackets) {
    if (remainingSalary <= 0) break;
    const taxableAmount = Math.min(remainingSalary, bracket.limit);
    totalTax += taxableAmount * bracket.rate;
    remainingSalary -= taxableAmount;
  }
  
  // Security/Autónomo Fee
  let socialSecurity = 0;
  if (autonomyType === 'autonomo') {
    // Autónomo basic rate in Spain is around €300/month after standard discount, or €80 flat rate for first year
    socialSecurity = 80 * 12; // first year promo flat rate
  } else {
    // Employed (Cuenta ajena)
    socialSecurity = parsedSalary * 0.0635; // typical employee contribution (around 6.35%)
  }
  
  const netEarnings = parsedSalary - totalTax - socialSecurity;
  const monthlyNet = netEarnings / 12;
  const effectiveTaxRate = parsedSalary > 0 ? (totalTax / parsedSalary) * 100 : 0;
  
  res.json({
    grossAnnual: parsedSalary,
    annualTax: totalTax,
    annualSocialSecurity: socialSecurity,
    netAnnual: netEarnings,
    netMonthly: monthlyNet,
    effectiveTaxRate: parseFloat(effectiveTaxRate.toFixed(2)),
    baseBrackets: "مبنای مالیات بر درآمد اشخاص حقیقی اسپانیا (IRPF) سال ۲۰۲۶"
  });
});

// 3. API: Chat (Gemini 3.5-flash with fallback)
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    const ai = getGenAI();

    // If key is missing or invalid, respond with highly personalized simulations for Spain to avoid failures in clean preview environments
    if (!ai) {
      const msgLower = (message || "").toLowerCase();
      let responseText = "";
      
      if (msgLower.includes("nie") || msgLower.includes("اقامت") || msgLower.includes("کارت")) {
        responseText = `دستیار اسپانیانشین (شبیه‌ساز):
برای گرفتن کارت اقامت اسپانیا (TIE) و شماره شناسایی خارجی (NIE)، مراحل زیر الزامی است:
۱. اخذ وقت قبلی (Cita Previa) از سامانه رسمی شهرداری یا پلیس.
۲. پر کردن فرم EX-15 برای NIE موقت یا EX-17 برای کارت TIE.
۳. پرداخت فیش بانکی مربوطه (Tasa 790).
۴. به همراه داشتن اسناد هویتی پاسپورت، گواهی ثبت‌نام شهرداری (Empadronamiento) و دعوت‌نامه یا تائیدیه پذیرش ویزا.`;
      } else if (msgLower.includes("حقوق") || msgLower.includes("مالیات") || msgLower.includes("یورو")) {
        responseText = `دستیار اسپانیانشین (شبیه‌ساز):
در اسپانیا مالیات بر درآمد شخصی (IRPF) به صورت پلکانی است و از ۱۹٪ (برای درآمدهای تا ۱۲,۴۵۰ یورو) شروع شده و تا ۴۷٪ بالا می‌رود. خوداشتغال‌ها (Autónomos) در ابتدا می‌توانند از نرخ کاهش‌یافته حق بیمه ماهانه ۸۰ یورو استفاده کنند و با گذشت زمان این هزینه بیشتر می‌شود. از فرم محاسبه‌گر حقوق ما در بالای صفحه نیز می‌توانید برای محاسبات دقیق استفاده نمایید.`;
      } else if (msgLower.includes("شهرداری") || msgLower.includes("امپادرونامیینتو") || msgLower.includes("empadronamiento")) {
        responseText = `دستیار اسپانیانشین (شبیه‌ساز):
ثبت شهرداری یا Empadronamiento برای تمام ساکنان اسپانیا ضروری است و پایه اثبات حضور شما در اسپانیاست. مدارک لازم: پاسپورت، قرارداد اجاره خانه، و فیش قبوض خانه یا فرم رضایت صاحب‌خانه. ثبت‌نام در دفتر شهرداری محلی (Ayuntamiento) انجام می‌شود.`;
      } else {
        responseText = `دستیار اسپانیانشین (شبیه‌ساز):
سلام! به دستیار هوشمند مهاجرت و اقامت و زندگی اسپانیا خوش آمدید. من می‌توانم به شما در زمینه کارهای قانونی در اسپانیا (عضویت در بیمه سلامت، حساب بانکی، خدمات مترجمان رسمی، اقامت تمکن مالی و دیجیتال نومد) مشاوره بدهم. 

💡 [نکته فنی برای توسعه‌دهنده]: برای استفاده از قدرت کامل هوش مصنوعی Gemini، لطفا کلید API معتبر خود را با عنوان GEMINI_API_KEY در زبانه Secrets در پنل راست تنظیم کنید. در حال حاضر از مدل شبیه‌سازی محلی کارهای اسپانیا برای پاسخ به شما استفاده می‌کنم.`;
      }
      
      return res.json({ text: responseText, success: true });
    }

    const systemInstruction = `You are "دستیار اسپانیانشین" (Espanyanexen Assistant), a smart, professional, highly helpful AI counselor specialized in Spain laws, residency paths, and public life for Persian-speaking migrants.
Keep your tone warm, reassuring, list-oriented, and highly practical.
You are fully knowledgeable of:
- NIE/TIE (Foreigner Identification Number / Residence Card) requirements, Cita Previa, and Tasa fees.
- Empadronamiento (Town hall population registration) which is critical for healthcare, education, and document regularisation in Spain.
- Residency Schemes: Digital Nomad Visa (visa para nómadas digitales) for workers with monthly income ~€2,600+, Non-Lucrative Visa (Visa de residencia no lucrativa) requiring static savings around €30,000/year, Student Visas (Estudios), Golden Visa.
- Spanish taxes: IRPF progressive rates (19% to 47%), Autonomo fixed/progressive security fees, and Spain VAT (IVA, general 21%, reduced 10%, super-reduced 4%).
- Public Health (Seguridad Social): how to get the TSI (Tarjeta Sanitaria Individual) card using empadronamiento.
- Housing: rental contracts (contrato de arrendamiento) protected by the LAU (Ley de Arrendamientos Urbanos), fianza deposits (usually 1-2 months).
- Best Spanish stores: Mercadona, Carrefour, El Corte Inglés, MediaMarkt.

Respond completely in Persian (Farsi) using well-formatted markdown, brief paragraphs, and bold steps. Put essential Spanish terms in parenthesis like (Cita Previa) so the user gains confidence. Avoid exposing any API keys or technical codes.`;

    const mappedContents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        mappedContents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.message }]
        });
      }
    }
    mappedContents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: mappedContents,
      config: {
        systemInstruction,
        temperature: 0.65,
      }
    });

    res.json({ text: response.text || "پاسخ معتبری از هوش مصنوعی دریافت نشد. لطفاً مجدداً امتحان کنید.", success: true });
  } catch (error: any) {
    console.error("Gemini server API error:", error);
    res.status(500).json({ error: error.message || "Gemini Server Error", success: false });
  }
});

// 4. SEO Special endpoints for direct indexable responses
app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(`User-agent: *
Allow: /

Sitemap: https://espanyanexen.es/sitemap.xml`);
});

app.get('/sitemap.xml', (req, res) => {
  res.type('application/xml');
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Primary Persian Portal links -->
  <url>
    <loc>https://espanyanexen.es/</loc>
    <lastmod>2026-05-24</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://espanyanexen.es/calculator</loc>
    <lastmod>2026-05-24</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://espanyanexen.es/residency</loc>
    <lastmod>2026-05-24</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`);
});

// Vite middleware configuration for serving the client-side SPA
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
