import React, { useState, useEffect } from "react";
import { initializeApp, getApp, getApps } from "firebase/app";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  User,
  signOut
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where
} from "firebase/firestore";
import {
  FileText,
  Video,
  Mail,
  Plus,
  Trash2,
  RefreshCw,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
  Send,
  FileSpreadsheet,
  CheckCircle,
  Database,
  CloudLightning,
  Check,
  BookOpen,
  ClipboardList,
  FolderSync,
  Users
} from "lucide-react";

// Read Firebase config
import firebaseConfig from "../../firebase-applet-config.json";

// Initialize Firebase App if not already done
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

// Scopes list
const SCOPES = [
  "https://www.googleapis.com/auth/calendar",
  "https://www.googleapis.com/auth/drive",
  "https://www.googleapis.com/auth/meetings.space.created",
  "https://www.googleapis.com/auth/spreadsheets",
  "https://www.googleapis.com/auth/documents",
  "https://www.googleapis.com/auth/forms.body",
  "https://www.googleapis.com/auth/forms.responses.readonly",
  "https://www.googleapis.com/auth/gmail.send",
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/contacts"
];

// Auth scopes provider
const provider = new GoogleAuthProvider();
SCOPES.forEach(scope => provider.addScope(scope));

// Firebase custom error handler compliance
enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export default function WorkspaceIntegrationHub({ onPointsAdded }: { onPointsAdded?: (pts: number, reason: string) => void }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"sheets" | "drive" | "meet" | "gmail" | "forms" | "firebase" | "contacts">("sheets");

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  // Dynamic Workspace States
  const [spreadsheets, setSpreadsheets] = useState<{ id: string; name: string }[]>([]);
  const [scannedFiles, setScannedFiles] = useState<{ id: string; name: string; size?: string }[]>([]);
  const [meetLink, setMeetLink] = useState<string | null>(null);
  const [emails, setEmails] = useState<{ id: string; subject: string; from: string; snippet: string }[]>([]);
  const [createdForms, setCreatedForms] = useState<{ id: string; title: string; responderUri?: string }[]>([]);

  // Google Contacts States
  const [contactsList, setContactsList] = useState<{ id: string; name: string; email: string; phone: string; label: string }[]>([]);
  const [firestoreContacts, setFirestoreContacts] = useState<{ id: string; name: string; email: string; phone: string; label: string }[]>([]);
  const [newContactName, setNewContactName] = useState("");
  const [newContactEmail, setNewContactEmail] = useState("");
  const [newContactPhone, setNewContactPhone] = useState("");
  const [newContactLabel, setNewContactLabel] = useState("همیار مهاجر");

  const localContacts = [
    { name: "سفارت جمهوری اسلامی ایران در مادرید", phone: "+34913450106", email: "iranemb.mad@mfa.gov.ir", label: "نهاد دولتی و امور کنسولی" },
    { name: "وکیل بین‌المللی امور مهاجرتی (مادرید)", phone: "+34612345678", email: "abogado_spain@legal.es", label: "مشاوره حقوقی و اقامت" },
    { name: "مترجم رسمی دادگستری (Traductor Jurado)", phone: "+34654321098", email: "traduccion_oficial@jurado.es", label: "ترجمه رسمی مدارک" },
    { name: "مرکز هماهنگی امور پزشکان ایرانی در والنسیا", phone: "+34699887766", email: "valencia_pms@med.es", label: "پشتیبانی درمانی و اورژانسی" }
  ];

  // Local sample data for Sync triggers
  const localExpenses = [
    { date: "1405/03/01", category: "مسکن", desc: "واریز اجاره ماهیانه آپارتمان بارسلون", amount: "950" },
    { date: "1405/03/02", category: "معیشت", desc: "خرید هفتگی سوپرمارکت مرکادونا", amount: "84" },
    { date: "1405/03/03", category: "سفر", desc: "شارژ ماهیانه کارت حمل و نقل مترو بارسلون (T-Usual)", amount: "21" },
    { date: "1405/03/04", category: "اداری", desc: "تحویل پرونده تمدید اقامت به همراه تمبر مالیاتی Tasa-790", amount: "16" }
  ];

  const localDocuments = [
    { id: "doc_ex15", name: "پیش نویس درخواست شماره ملی موقت EX-15.docx" },
    { id: "doc_tasa", name: "سند تمبر مالیاتی پرداخت شده Tasa_790_012.pdf" },
    { id: "doc_emp", name: "گواهی ثبت نام در شهرداری والنسیا (Empadronamiento).pdf" }
  ];

  // Firestore backups list state
  const [firestoreDocs, setFirestoreDocs] = useState<{ id: string; name: string; expiryDateStr: string }[]>([]);

  // Email state Form
  const [toEmail, setToEmail] = useState<string>("iranianaustria@gmail.com");
  const [emailSubject, setEmailSubject] = useState<string>("استعلام خدمات اقامتی در اسپانیا");
  const [emailBody, setEmailBody] = useState<string>("با سلام، این ایمیل به عنوان پیش‌نویس مکاتبات اداری اسپانیانشین تنظیم گردیده است.");

  // Listen to Auth state change
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
      if (!firebaseUser) {
        setAccessToken(null);
      } else {
        // Fetch any initial data from Firestore
        fetchFirestoreDocs(firebaseUser.uid);
        fetchFirestoreContacts(firebaseUser.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      if (credential?.accessToken) {
        setAccessToken(credential.accessToken);
        setSuccessMsg("🎉 اتصال عمیق با خدمات ابری گوگل با موفقیت برقرار شد!");
        if (onPointsAdded) {
          onPointsAdded(50, "اتصال به Google Workspace و همگام‌سازی مدارک");
        }
        // Load initial files or lists
        fetchWorkspaceInfo(credential.accessToken);
      } else {
        throw new Error("توکن چندمنظوره گوگل دریافت نشد. لطفاً دسترسی‌ها را تایید نمایید.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "خطا در برقراری ارتباط با پلتفرم گوگل.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setAccessToken(null);
    setSpreadsheets([]);
    setScannedFiles([]);
    setMeetLink(null);
    setEmails([]);
    setCreatedForms([]);
    setFirestoreDocs([]);
    setFirestoreContacts([]);
    setContactsList([]);
    setSuccessMsg("نشست کاربری و دسترسی‌های گوگل قطع گردید.");
  };

  const fetchWorkspaceInfo = async (token: string) => {
    try {
      // Fetch some recent files from Drive
      const driveRes = await fetch("https://www.googleapis.com/drive/v3/files?pageSize=5&q=mimeType='application/vnd.google-apps.spreadsheet' or mimeType='application/vnd.google-apps.document'&fields=files(id,name,size)", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (driveRes.ok) {
        const driveData = await driveRes.json();
        setScannedFiles(driveData.files || []);
      }

      // Fetch sample Gmail messages
      const gmailRes = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages?q=Hacienda or Extranjeria or Cita&maxResults=3", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (gmailRes.ok) {
        const gmailData = await gmailRes.json();
        const msgList = [];
        if (gmailData.messages) {
          for (const msg of gmailData.messages.slice(0, 3)) {
            const detailRes = await fetch(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=minimal`, {
              headers: { Authorization: `Bearer ${token}` }
            });
            if (detailRes.ok) {
              const detailData = await detailRes.json();
              msgList.push({
                id: msg.id,
                subject: detailData.snippet.substring(0, 40) + "...",
                from: "Spain Admin (سیستم)",
                snippet: detailData.snippet
              });
            }
          }
          setEmails(msgList);
        }
      }

      // Fetch Google Contacts
      await fetchGoogleContacts(token);
    } catch (err) {
      console.warn("Error fetching automatic info: ", err);
    }
  };

  // Google Sheets Action: Create Budget Sheet and push expense data
  const handleSyncToSheets = async () => {
    if (!accessToken) {
      setErrorMsg("ابتدا از نوار بالا به حساب کاربری گوگل خود متصل شوید.");
      return;
    }

    const confirmed = window.confirm(
      "آیا مایلید فاکتورها و هزینه‌های بومی ثبت شده در این ماه را در یک سند جدید Google Sheets همگام‌سازی و بارگذاری کنید؟"
    );
    if (!confirmed) return;

    setApiLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      // 1. Create a Spreadsheet
      const createRes = await fetch("https://sheets.googleapis.com/v4/spreadsheets", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          properties: {
            title: "جدول معیشت و هزینه‌های مهاجرت اسپانیانشین 🇪🇸"
          }
        })
      });

      if (!createRes.ok) {
        throw new Error("ساخت گوگل شیت در درایو شما با خطا مواجه شد.");
      }

      const sheetData = await createRes.json();
      const spreadsheetId = sheetData.spreadsheetId;
      const sheetUrl = sheetData.spreadsheetUrl;

      // 2. Prepare headers
      const headers = [["تاریخ فاکتور", "دسته‌بندی", "شرح معامله", "مبلغ پایه (€)", "واحد پول ارز کمکی"]];
      const rows = localExpenses.map(exp => [exp.date, exp.category, exp.desc, exp.amount, "EUR (یورو)"]);
      const fullPayload = [...headers, ...rows];

      // 3. Populate rows via append
      const appendRes = await fetch(
        `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/Sheet1!A:E:append?valueInputOption=USER_ENTERED`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            values: fullPayload
          })
        }
      );

      if (!appendRes.ok) {
        throw new Error("خطا در اضافه کردن ردیف‌های هزینه‌ به جدول گوگل.");
      }

      setSpreadsheets(prev => [{ id: spreadsheetId, name: "جدول معیشت و هزینه‌های مهاجرت اسپانیانشین" }, ...prev]);
      setSuccessMsg(`📊 جدول محاسباتی با موفقیت ایجاد شد! اکنون می‌توانید فایل را مستقیما در گوگل درایو خود پیگیری کنید.`);
      
      if (onPointsAdded) {
        onPointsAdded(15, "سیستم همگام‌سازی خودکار مخارج با Google Sheets");
      }

      // Open in a new tab safely
      if (sheetUrl) {
        const win = window.open(sheetUrl, "_blank");
        if (win) win.focus();
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "خطا در نوشتن بر روی گوگل شیت.");
    } finally {
      setApiLoading(false);
    }
  };

  // Google Drive & Google Docs: Export Document templates to User's Google Doc
  const handleExportToGoogleDoc = async (templateName: string) => {
    if (!accessToken) {
      setErrorMsg("اتصال امن به حساب گوگل برقرار نیست.");
      return;
    }

    const confirmed = window.confirm(`آیا مایلید قالب نگارشی رزومه/نامه «${templateName}» را به یک فایل زنده Google Docs در درایو شخصی خود صادر نمایید؟`);
    if (!confirmed) return;

    setApiLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      // Create Doc
      const docRes = await fetch("https://docs.googleapis.com/v1/documents", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: `اسپانیانشین - ${templateName}`
        })
      });

      if (!docRes.ok) {
        throw new Error("ساخت سند متنی گوگل داکس با شکست روبرو گردید.");
      }

      const docObj = await docRes.json();
      const documentId = docObj.documentId;

      // Populate body text via Batch Update
      let textContent = `اسپانیانشین: سند پیش‌نویس ${templateName}\n\n`;
      textContent += `تاریخ صدور: ${new Date().toLocaleDateString("fa-IR")}\n`;
      textContent += `موضوع: ثبت تقاضای اقامتی در نهادهای رسمی کشور اسپانیا به زبان کاستیا\n`;
      textContent += `==========================================================\n\n`;
      textContent += `کاربر گرامی، این سند به درخواست پروانه اقامت شما صادر گردید. شما می‌توانید اطلاعاتNIE، جزئیات حساب بانکی و امپادرونامیینتو شهرداری خود را به راحتی ویرایش بفرمایید.\n\n`;

      const updateRes = await fetch(`https://docs.googleapis.com/v1/documents/${documentId}:batchUpdate`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          requests: [
            {
              insertText: {
                endOfSegmentLocation: {},
                text: textContent
              }
            }
          ]
        })
      });

      if (!updateRes.ok) {
        throw new Error("خطا در الحاق مفاد متنی به سند اداری گوگل.");
      }

      setScannedFiles(prev => [{ id: documentId, name: `اسپانیانشین - ${templateName}` }, ...prev]);
      setSuccessMsg(`📝 سند رسمی «اسپانیانشین - ${templateName}» در خدمات ابری گوگل درایو و داکس شما ذخیره گردید!`);
      
      if (onPointsAdded) {
        onPointsAdded(10, "صادرات قالب رسمی به ابر متنی Google Docs");
      }

      const docUrl = `https://docs.google.com/document/d/${documentId}/edit`;
      const win = window.open(docUrl, "_blank");
      if (win) win.focus();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "خطا در برقراری ارتباط با سرویس اسناد متنی.");
    } finally {
      setApiLoading(false);
    }
  };

  // Google Calendar & Meet: Schedule an video consultation call and inject Google Meet link
  const handleScheduleMeet = async () => {
    if (!accessToken) {
      setErrorMsg("لطفاً همگام‌سازی حساب گوگل خود را تکمیل کنید.");
      return;
    }

    const confirmed = window.confirm("سیستم قرار ملاقات اسپانیانشین رویدادی رسمی به همراه لینک پخش ویدیویی زنده همگانی Google Meet در تقویم شما ایجاد خواهد کرد. ادامه مایلید؟");
    if (!confirmed) return;

    setApiLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const startTime = new Date();
    startTime.setDate(startTime.getDate() + 2); // Scheduled for 2 days out
    startTime.setHours(15, 0, 0, 0);

    const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // 1 hour duration

    const meetPayload = {
      summary: "مشاوره تمدید پرونده مهاجرتی با مشاور حقوقی 🇪🇸",
      description: "جلسه مشاوره مهاجرتی از طریق سیستم خودکار درگاه همگام‌سازی اسپانیانشین. این جلسه شامل بررسی مدارک اقامتی و مشاوره‌های تصویری امن است.",
      start: {
        dateTime: startTime.toISOString(),
        timeZone: "Europe/Madrid"
      },
      end: {
        dateTime: endTime.toISOString(),
        timeZone: "Europe/Madrid"
      },
      conferenceData: {
        createRequest: {
          requestId: `consultation-meet-${Date.now()}`,
          conferenceSolutionKey: {
            type: "hangoutsMeet"
          }
        }
      }
    };

    try {
      const response = await fetch(
        "https://www.googleapis.com/calendar/v3/calendars/primary/events?conferenceDataVersion=1",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify(meetPayload)
        }
      );

      if (!response.ok) {
        throw new Error("خطا در ثبت رویداد و ساخت لینک گوگل میت در سرورهای تقویم.");
      }

      const eventData = await response.json();
      const hangoutUri = eventData.hangoutLink || (eventData.conferenceData?.entryPoints && eventData.conferenceData.entryPoints[0]?.uri);

      if (hangoutUri) {
        setMeetLink(hangoutUri);
        setSuccessMsg(`📹 جلسه تصویری شبیه‌ساز/مشاور با موفقیت رزرو شد! لینک زنده گوگل میت شما: ${hangoutUri}`);
        if (onPointsAdded) {
          onPointsAdded(15, "رزرو موفق جلسه تصویری در بسترهای Google Meet");
        }
      } else {
        setSuccessMsg("جلسه در تقویم رزرو شد اما سیستم گوگل در این ثانیه خروجی میت زنده ارسال نکرد.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "خطا در تراکنش ویدئو کنفرانس گوگل میت.");
    } finally {
      setApiLoading(false);
    }
  };

  // Gmail API: Send official inquiry letter drafts
  const handleSendGmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) {
      setErrorMsg("اتصال به جی‌میل کاربر مقدور نیست. وارد حساب گوگل شوید.");
      return;
    }

    const confirmed = window.confirm(`نامه با موضوع «${emailSubject}» آماده ارسال است. آیا از ارسال فیزیکی ایمیل به آدرس ${toEmail} مطمئن هستید؟`);
    if (!confirmed) return;

    setApiLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      // Standard MIME Format encoding for Google Mail RFC-2822 standard
      const utf8_to_b64 = (str: string) => {
        return window.btoa(unescape(encodeURIComponent(str)));
      };

      const mailRaw = [
        `To: ${toEmail}`,
        "Content-Type: text/plain; charset=utf-8",
        `Subject: =?utf-8?B?${utf8_to_b64(emailSubject)}?=`,
        "",
        emailBody
      ].join("\r\n");

      const base64Encoded = window.btoa(unescape(encodeURIComponent(mailRaw)))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      const response = await fetch("https://gmail.googleapis.com/gmail/v1/users/me/messages/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          raw: base64Encoded
        })
      });

      if (!response.ok) {
        throw new Error("پلتفرم جیمیل تقاضای ارسال را رد کرد. مجوز یا حجم ایمیل کنترل شود.");
      }

      setSuccessMsg(`✉️ ایمیل اداری شما با موضوع مقتضی با موفقیت از بستر جیمیل رسمی شما ارسال گردید!`);
      if (onPointsAdded) {
        onPointsAdded(10, "مکاتبه مستقیم با مترجم یا وکیل در اسپانیا با جیمیل");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "خطا در فرآیند ارسال ایمیل در جیمیل.");
    } finally {
      setApiLoading(false);
    }
  };

  // Google Forms API: Create gathering feedback form and survey
  const handleCreateGoogleForm = async () => {
    if (!accessToken) {
      setErrorMsg("همگام‌سازی کاربر تکمیل نیست.");
      return;
    }

    const confirmed = window.confirm("سیستم یک فرم جدید نظرسنجی با عنوان «ادغام اجتماعی ایرانیان در سراسر اسپانیا» در گوگل فرمز شما خواهد ساخت. مایلید؟");
    if (!confirmed) return;

    setApiLoading(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const response = await fetch("https://forms.googleapis.com/v1/forms", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          info: {
            title: "نظرسنجی خدمات، رفاه و ادغام جامعه فارسی‌زبانان در اسپانیا 🇪🇸",
            description: "بررسی رضایت‌مندی از خدمات ترجمه رسمی، بیمه درمانی TSI و کارگزاری‌های Cita Previa در مادرید، بارسلون و والنسیا."
          }
        })
      });

      if (!response.ok) {
        throw new Error("سرویس گوگل فرمز با خطا پاسخ داد.");
      }

      const formData = await response.json();
      setCreatedForms(prev => [
        {
          id: formData.formId,
          title: "نظرسنجی خدمات و ادغام جامعه ایرانیان اسپانیا",
          responderUri: formData.responderUri
        },
        ...prev
      ]);

      setSuccessMsg(`📝 فرم نظرسنجی جدید با موفقیت ایجاد گردید! لینک پاسخ به نظرسنجی برای توزیع در گروه‌ها در کادر زیر در دسترس است.`);
      if (onPointsAdded) {
        onPointsAdded(20, "تولید فرم آماری خدمات جامعه با Google Forms");
      }

      if (formData.responderUri) {
        const win = window.open(formData.responderUri, "_blank");
        if (win) win.focus();
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "خطا در تعاملات گوگل فرمزز.");
    } finally {
      setApiLoading(false);
    }
  };

  // Firebase integration database actions
  const fetchFirestoreDocs = async (uid: string) => {
    try {
      const q = query(collection(db, `users/${uid}/smartDocs`), where("userId", "==", uid));
      const snapshot = await getDocs(q);
      const docs: any[] = [];
      snapshot.forEach(docSnap => {
        docs.push({ id: docSnap.id, ...docSnap.data() });
      });
      setFirestoreDocs(docs);
    } catch (err) {
      console.warn("Unable to read firestore docs: ", err);
    }
  };

  const handleBackupToFirestore = async (name: string, expStr: string) => {
    if (!user) {
      setErrorMsg("برای ذخیره‌سازی ابری و پایداری در فایربیس ابتدا باید در حساب گوگل خود متصل گردید.");
      return;
    }

    setApiLoading(true);
    setErrorMsg(null);
    const docId = `doc_${Date.now()}`;
    const newDoc = {
      id: docId,
      name,
      expiryDateStr: expStr,
      userId: user.uid
    };

    try {
      await addDoc(collection(db, `users/${user.uid}/smartDocs`), newDoc);
      setSuccessMsg(`💾 برگه سند «${name}» با تاریخ اعتبار ${expStr} با موفقیت در فضای ابری فایربیس اسپانیانشین ثبت و تکثیر شد! (پشتیبان‌گیری دائمی)`);
      if (onPointsAdded) {
        onPointsAdded(15, "پشتیبان‌گیری دائمی اسناد در Firestore امن");
      }
      fetchFirestoreDocs(user.uid);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/smartDocs/${docId}`);
    } finally {
      setApiLoading(false);
    }
  };

  const handleDeleteBackup = async (id: string, firestoreId: string) => {
    if (!user) return;
    const confirmed = window.confirm("آیا مایلید این پشتیبان را از دیتابیس فضای ابری فایربیس به صورت کامل پاک کنید؟");
    if (!confirmed) return;

    setApiLoading(true);
    try {
      await deleteDoc(doc(db, `users/${user.uid}/smartDocs/${firestoreId}`));
      setSuccessMsg("سند پشتیبان شما از سرور فایربیس حذف گردید.");
      fetchFirestoreDocs(user.uid);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/smartDocs/${firestoreId}`);
    } finally {
      setApiLoading(false);
    }
  };

  // Google Contacts and People API custom integrations
  const fetchGoogleContacts = async (token: string) => {
    try {
      const gRes = await fetch("https://people.googleapis.com/v1/people/me/connections?personFields=names,emailAddresses,phoneNumbers&pageSize=50", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (gRes.ok) {
        const data = await gRes.json();
        if (data.connections) {
          const list = data.connections.map((c: any) => {
            const nameObj = c.names?.[0];
            const emailObj = c.emailAddresses?.[0];
            const phoneObj = c.phoneNumbers?.[0];
            const noteObj = c.biographies?.[0];
            return {
              id: c.resourceName,
              name: nameObj?.displayName || "بی‌نام",
              email: emailObj?.value || "بدون ایمیل",
              phone: phoneObj?.value || "بدون تلفن",
              label: noteObj?.value || "مخاطب عمومی"
            };
          });
          setContactsList(list);
        } else {
          setContactsList([]);
        }
      }
    } catch (err) {
      console.warn("Unable to fetch google contacts: ", err);
    }
  };

  const handleAddGoogleContact = async (name: string, email: string, phone: string, label: string) => {
    if (!accessToken) {
      setErrorMsg("ابتدا از نوار بالا به حساب کاربری گوگل خود متصل شوید.");
      return;
    }
    setApiLoading(true);
    setErrorMsg(null);

    try {
      const addRes = await fetch("https://people.googleapis.com/v1/people:createContact", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          names: [{ givenName: name }],
          emailAddresses: email ? [{ value: email, type: "work" }] : [],
          phoneNumbers: phone ? [{ value: phone, type: "work" }] : [],
          biographies: [{ value: label || "همیار مهاجر اسپانیانشین" }]
        })
      });

      if (addRes.ok) {
        setSuccessMsg(`👤 مخاطب «${name}» با موفقیت مستقیما به Google Contacts شما اضافه شد!`);
        if (onPointsAdded) {
          onPointsAdded(15, "افزودن همیار به مخاطبین بومی گوگل");
        }
        await fetchGoogleContacts(accessToken);
      } else {
        const errDetail = await addRes.json();
        throw new Error(errDetail.error?.message || "درخواست ثبت مخاطب رد گردید.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "خطا در برقراری ارتباط با پلتفرم مخاطبین گوگل.");
    } finally {
      setApiLoading(false);
    }
  };

  const fetchFirestoreContacts = async (uid: string) => {
    try {
      const q = query(collection(db, `users/${uid}/contacts`), where("userId", "==", uid));
      const snapshot = await getDocs(q);
      const list: any[] = [];
      snapshot.forEach(docSnap => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setFirestoreContacts(list);
    } catch (err) {
      console.warn("Unable to read firestore contacts: ", err);
    }
  };

  const handleBackupContactToFirestore = async (name: string, email: string, phone: string, label: string) => {
    if (!user) {
      setErrorMsg("برای ذخیره ابری اطلاعات فایربیس، ابتدا متصل شوید.");
      return;
    }

    setApiLoading(true);
    setErrorMsg(null);
    const contactId = `contact_${Date.now()}`;
    const path = `users/${user.uid}/contacts/${contactId}`;

    const newContact = {
      id: contactId,
      name,
      email: email || "",
      phone: phone || "",
      label: label || "بدون برچسب",
      userId: user.uid
    };

    try {
      await addDoc(collection(db, `users/${user.uid}/contacts`), newContact);
      setSuccessMsg(`💾 اطلاعات مخاطب «${name}» با موفقیت در دیتابیس ایمن Firestore پشتیبان‌گیری موقت شد.`);
      if (onPointsAdded) {
        onPointsAdded(10, "بایگانی ایمن اطلاعات همیاران در فایربیس");
      }
      fetchFirestoreContacts(user.uid);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    } finally {
      setApiLoading(false);
    }
  };

  const handleDeleteFirestoreContact = async (contactId: string) => {
    if (!user) return;
    const confirmed = window.confirm("آیا مایلید این اطلاعات پشتیبان را برای همیشه از سرور فایربیس حذف کنید؟");
    if (!confirmed) return;

    setApiLoading(true);
    const path = `users/${user.uid}/contacts/${contactId}`;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/contacts/${contactId}`));
      setSuccessMsg("اطلاعات مخاطب پشتیبان با موفقیت پاک گردید.");
      fetchFirestoreContacts(user.uid);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    } finally {
      setApiLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden relative text-right">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-indigo-600 via-sky-500 to-emerald-500"></div>

      {/* Main Header with Google Auth Connection */}
      <div className="p-6 border-b border-slate-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 bg-slate-50/50">
        <div className="space-y-1">
          <div className="flex items-center gap-2 justify-end lg:justify-start">
            <span className="bg-gradient-to-l from-indigo-100 to-sky-100 text-indigo-800 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-indigo-200">
              مرکز مدیریت ابری گوگل و فایربیس (Google Suite & Firebase)
            </span>
            <h2 className="font-extrabold text-slate-800 text-lg flex items-center gap-1.5 justify-end">
              <span>درگاه ابری هوشمند مهاجر</span>
              <CloudLightning className="w-5 h-5 text-indigo-600" />
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            تمام خدمات Google Sheets, Docs, Gmail, Drive ,Forms و دیتابیس بومی فایربیس برای بایگانی مدارک و مخارج در دسترس شماست.
          </p>
        </div>

        {authLoading ? (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <RefreshCw className="w-4 h-4 animate-spin" />
            <span>بررسی وضعیت به اتصال...</span>
          </div>
        ) : user && accessToken ? (
          <div className="bg-slate-100/80 p-2.5 rounded-2xl flex items-center gap-3 border border-slate-150">
            <button
              onClick={handleLogout}
              className="bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-rose-600 hover:text-rose-700 text-[10px] font-black px-3.5 py-2 rounded-xl flex items-center gap-1 transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>قطع اتصال ابری</span>
            </button>
            <div className="text-right">
              <span className="text-xs font-black text-slate-800 block">{user.displayName || "کاربر اسپانیانشین"}</span>
              <span className="text-[9px] text-slate-400 block">{user.email}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-xs font-bold text-emerald-800">
              {user.displayName ? user.displayName[0] : "👤"}
            </div>
          </div>
        ) : (
          <button
            onClick={handleLogin}
            className="gsi-material-button relative overflow-hidden shadow-sm hover:shadow active:scale-98 transition-all duration-200 border border-slate-250 cursor-pointer"
            style={{ borderRadius: "14px", padding: "12px 16px" }}
          >
            <div className="gsi-material-button-state"></div>
            <div className="gsi-material-button-content-wrapper flex items-center gap-3">
              <div className="gsi-material-button-icon shrink-0">
                <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style={{ display: "block", width: "20px", height: "20px" }}>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                </svg>
              </div>
              <span className="gsi-material-button-contents font-bold text-slate-800 text-xs">اتصال همه‌جانبه به گوگل‌درایو، جیمیل و فایربیس</span>
            </div>
          </button>
        )}
      </div>

      {/* Messages Alerts */}
      {errorMsg && (
        <div className="m-6 bg-rose-50 border border-rose-150 p-4 rounded-2xl flex items-center gap-3 text-rose-800 text-xs font-bold animate-pulse">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          <p>{errorMsg}</p>
        </div>
      )}

      {successMsg && (
        <div className="m-6 bg-emerald-50 border border-emerald-150 p-4 rounded-2xl flex items-center gap-3 text-emerald-800 text-xs font-bold">
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <p>{successMsg}</p>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="px-6 border-b border-slate-100 flex items-center justify-start gap-1 p-2 bg-slate-100/30 overflow-x-auto whitespace-nowrap">
        <button
          onClick={() => { setActiveTab("sheets"); setErrorMsg(null); setSuccessMsg(null); }}
          className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
            activeTab === "sheets"
              ? "bg-emerald-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>گوگل شیت (مخارج)</span>
        </button>

        <button
          onClick={() => { setActiveTab("drive"); setErrorMsg(null); setSuccessMsg(null); }}
          className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
            activeTab === "drive"
              ? "bg-blue-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>گوگل درایو و داکس</span>
        </button>

        <button
          onClick={() => { setActiveTab("meet"); setErrorMsg(null); setSuccessMsg(null); }}
          className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
            activeTab === "meet"
              ? "bg-rose-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Video className="w-4 h-4" />
          <span>گوگل میت (مشاوره تصویری)</span>
        </button>

        <button
          onClick={() => { setActiveTab("gmail"); setErrorMsg(null); setSuccessMsg(null); }}
          className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
            activeTab === "gmail"
              ? "bg-indigo-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>جیمیل (مکاتبات اداری)</span>
        </button>

        <button
          onClick={() => { setActiveTab("forms"); setErrorMsg(null); setSuccessMsg(null); }}
          className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
            activeTab === "forms"
              ? "bg-amber-600 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          <span>گوگل فرمز (نظرسنجی)</span>
        </button>

        <button
          onClick={() => { setActiveTab("firebase"); setErrorMsg(null); setSuccessMsg(null); }}
          className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
            activeTab === "firebase"
              ? "bg-amber-500 text-stone-900 shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Database className="w-4 h-4" />
          <span>پشتیبان‌گیری فایربیس (Firebase)</span>
        </button>

        <button
          onClick={() => { setActiveTab("contacts"); setErrorMsg(null); setSuccessMsg(null); }}
          className={`flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
            activeTab === "contacts"
              ? "bg-stone-850 text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Users className="w-4 h-4" />
          <span>مخاطبین همیار (Google Contacts)</span>
        </button>
      </div>

      {/* Tab Panels */}
      <div className="p-6">
        
        {/* Google Sheets Tab */}
        {activeTab === "sheets" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-emerald-50/60 p-5 rounded-2xl border border-emerald-150">
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-800 text-sm">ارسال و همگام‌سازی مخارج ماهانه در گوگل شیت شخصی</h4>
                <p className="text-[11px] text-slate-500 font-medium">هزینه‌های کاتالوگ شده اقامت در اسپانیا را در ثانیه به درایو منتقل کنید تا بر روند بودجه مسکن، خورد و خوراک تسلط داشته باشید.</p>
              </div>
              <button
                disabled={apiLoading}
                onClick={handleSyncToSheets}
                className="bg-emerald-650 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm select-none"
              >
                {apiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <FileSpreadsheet className="w-4 h-4" />}
                <span>ساخت و ترویج جدول به گوگل شیت</span>
              </button>
            </div>

            <div className="space-y-3">
              <h5 className="font-black text-slate-700 text-xs">اسناد محلی معلق جهت ارسال:</h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {localExpenses.map((exp, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-150 rounded-2xl p-4 flex justify-between items-center transition-all hover:bg-white hover:border-slate-200">
                    <div className="text-right">
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full font-bold ml-2 inline-block">
                        {exp.category}
                      </span>
                      <p className="font-bold text-slate-850 text-xs mt-1.5 leading-tight">{exp.desc}</p>
                      <span className="text-[10px] text-slate-400 block mt-1">{exp.date}</span>
                    </div>
                    <div className="text-left">
                      <span className="text-sm font-black text-slate-800 font-mono">€{exp.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {spreadsheets.length > 0 && (
              <div className="bg-slate-50 rounded-2xl p-4 space-y-2 border border-slate-150">
                <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider block">فایلهای ایجاد شده سفارشی:</span>
                {spreadsheets.map((sheet, index) => (
                  <div key={index} className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-200">
                    <span className="text-xs font-bold text-slate-700">{sheet.name}</span>
                    <a
                      href={`https://docs.google.com/spreadsheets/d/${sheet.id}/edit`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 text-xs font-bold hover:underline flex items-center gap-1"
                    >
                      <span>باز کردن فایل</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Google Drive and Docs Tab */}
        {activeTab === "drive" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="font-extrabold text-slate-800 text-sm">تبدیل پیش‌نویس اسناد اداری به اسناد ابری رسمی Google Docs</h4>
              <p className="text-[11px] text-slate-500 font-medium">قالب‌های تدوین شده بالا را برای ویرایش آزادانه در فضایی نامتناهی ترخیص کنید.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {localDocuments.map((doc, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-150 rounded-2xl p-4 flex flex-col justify-between hover:border-blue-300 transition-all hover:bg-white h-36">
                  <div>
                    <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-black">
                      قالب رسمی WORD
                    </span>
                    <p className="font-extrabold text-slate-800 text-xs mt-3 leading-snug">{doc.name}</p>
                  </div>
                  <button
                    disabled={apiLoading}
                    onClick={() => handleExportToGoogleDoc(doc.name)}
                    className="mt-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-[11px] font-black py-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-sm select-none"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>صادرات به درایو</span>
                  </button>
                </div>
              ))}
            </div>

            {scannedFiles.length > 0 && (
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-150 space-y-3">
                <h5 className="font-extrabold text-slate-700 text-xs flex items-center gap-1 justify-end">
                  <span>اسناد موجود در گوگل درایو شخصی شما:</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </h5>
                <div className="divide-y divide-slate-150">
                  {scannedFiles.map((file) => (
                    <div key={file.id} className="py-3 flex justify-between items-center text-right">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-slate-400 font-mono">
                          {file.size ? `${(parseInt(file.size) / 1024).toFixed(1)} KB` : "گوگل ابری"}
                        </span>
                        <a
                          href={`https://docs.google.com/document/d/${file.id}/edit`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 p-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>نمایش سند</span>
                        </a>
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-xs font-bold text-slate-800 block leading-tight">{file.name}</span>
                        <span className="text-[9px] text-slate-400 block font-mono">ID: {file.id.substring(0, 16)}...</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Google Meet & Calendar */}
        {activeTab === "meet" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-rose-50/50 p-5 rounded-2xl border border-rose-150">
              <div className="space-y-1">
                <span className="bg-rose-100 text-rose-800 text-[10px] font-black px-2 py-0.5 rounded-full border border-rose-200 inline-block">
                  کنفرانس زنده Google Meet
                </span>
                <h4 className="font-extrabold text-slate-850 text-sm mt-1">ساخت فوری جلسه تصویری مشاوره با وکیل در تقویم گوگل</h4>
                <p className="text-[11px] text-slate-500 font-medium font-farsi">در ۲ ثانیه رویداد فیزیکی تقویم را بسازید تا بسترهای چت تصویری زنده برای ملاقات هماهنگ با مشاور هموار شود.</p>
              </div>
              <button
                disabled={apiLoading}
                onClick={handleScheduleMeet}
                className="bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm select-none shrink-0"
              >
                {apiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Video className="w-4.5 h-4.5" />}
                <span>تنظیم قرار و دریافت لینک Meet</span>
              </button>
            </div>

            {meetLink && (
              <div className="bg-emerald-50 border border-emerald-250 rounded-2xl p-5 text-center space-y-3">
                <Check className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-extrabold text-emerald-800 text-sm">ملاقات تصویری اسپانیانشین با موفقیت رزرو شد!</h4>
                <p className="text-xs text-slate-600">می‌توانید با استفاده از پیوند زیر مستقیما به ویدیو کفرانس وارد شوید یا آن را به دوستان خود ارسال بفرمایید.</p>
                <div className="max-w-md mx-auto bg-white border border-emerald-300 p-3 rounded-xl flex items-center justify-between gap-3 shadow-inner">
                  <a
                    href={meetLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 text-xs font-black flex items-center gap-1 font-mono hover:underline"
                  >
                    {meetLink}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-lg select-none">
                    لینک زنده گوگل میت
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Gmail Official tab */}
        {activeTab === "gmail" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="font-extrabold text-slate-800 text-sm">ارسال ایمیل رسمی و استعلام‌های مهاجرتی با حساب جیمیل شما</h4>
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                مکاتبات به وکلا، دفاتر ثبت نام شهرداری و نهادهای اسپانیایی نیاز به ایمیل‌های مدون دارد. متن نامه را تدوین و در ثانیه به دست مخاطب برسانید.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Form */}
              <form onSubmit={handleSendGmail} className="lg:col-span-7 bg-slate-50 border border-slate-150 p-5 rounded-2xl space-y-4 text-right">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 block">آدرس ایمیل گیرنده (مترجم، نهاد یا وکیل):</label>
                  <input
                    type="email"
                    value={toEmail}
                    onChange={(e) => setToEmail(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-xs font-medium text-slate-800"
                    placeholder="example@agency.es"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 block">موضوع نامه مکاتباتی:</label>
                  <input
                    type="text"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-xs font-bold text-slate-800"
                    placeholder="Asunto de correo..."
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-550 block">محتوا و جزئیات دقیق نامه:</label>
                  <textarea
                    rows={4}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-xs font-medium text-slate-800"
                    placeholder="Escribir el cuerpo del correo..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={apiLoading}
                  className="w-full bg-indigo-650 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {apiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>ارسال ایمیل از بستر جیمیل شخصی من</span>
                </button>
              </form>

              {/* Right Recent messages info */}
              <div className="lg:col-span-5 space-y-4">
                <h5 className="font-extrabold text-slate-700 text-xs">پیگیری مکاتبات استعلامی پیدا شده در صندوق پیام دولتی شما:</h5>
                
                {emails.length > 0 ? (
                  <div className="space-y-3">
                    {emails.map((mail, idx) => (
                      <div key={idx} className="bg-white border border-slate-150 p-4 rounded-2.5xl space-y-1 shadow-sm text-right">
                        <span className="text-[9px] text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded">
                          مکاتبات رسمی
                        </span>
                        <h6 className="font-bold text-slate-800 text-xs mt-1.5">{mail.subject}</h6>
                        <p className="text-[10px] text-slate-500 leading-normal leading-tight mt-1">{mail.snippet}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-2xl p-6 text-center text-slate-400 text-xs font-medium space-y-2">
                    <Mail className="w-8 h-8 mx-auto text-slate-300" />
                    <p>در حال حاضر هیچ مکاتبه دولتی اسپانیایی جدیدی بارگیری نشد.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Google Forms Tab */}
        {activeTab === "forms" && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-amber-50/50 p-5 rounded-2xl border border-amber-200">
              <div className="space-y-1">
                <span className="bg-amber-100 text-amber-800 text-[10px] font-black px-2 py-0.5 rounded-full border border-amber-200 inline-block">
                  گوگل فرمز (Google Forms Creator)
                </span>
                <h4 className="font-extrabold text-slate-850 text-sm mt-1">ایجاد فرم‌های جمع‌آوری آمار و همبستگی جامعه مهاجر</h4>
                <p className="text-[11px] text-slate-500 font-medium">نظرسنجی‌های ادغام فرهنگی، دورهمی‌ها یا فیدبک چالش‌های آماری را روی درگاه گوگل‌فرمز اجرا کنید.</p>
              </div>
              <button
                disabled={apiLoading}
                onClick={handleCreateGoogleForm}
                className="bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-sm select-none shrink-0"
              >
                {apiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ClipboardList className="w-4.5 h-4.5" />}
                <span>ساخت خودکار فرم نظرسنجی</span>
              </button>
            </div>

            {createdForms.length > 0 && (
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-150 space-y-3">
                <h5 className="font-extrabold text-slate-700 text-xs">فرم‌های ایجاد شده فعال شما در گوگل:</h5>
                {createdForms.map((frm) => (
                  <div key={frm.id} className="bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center text-right">
                    <div className="flex items-center gap-3">
                      {frm.responderUri && (
                        <a
                          href={frm.responderUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-700 text-xs font-black hover:underline flex items-center gap-0.5 bg-amber-50 p-1.5 px-3 rounded-lg"
                        >
                          <span>اشتراک‌گذاری فرم</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                    <div className="space-y-1">
                      <span className="text-xs font-bold text-slate-800 block">{frm.title}</span>
                      <span className="text-[9px] text-slate-400 font-mono block">Form ID: {frm.id}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Firebase Cloud Backup Tab */}
        {activeTab === "firebase" && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="font-extrabold text-slate-805 text-sm">با همکاری فایربیس (Firebase Firestore): بایگانی و همگام‌سازی ابری دائمی</h4>
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                دیگر نگران حذف تصادفی یا مفقود شدن اسناد نباشید. فایربیس مستقیما با اطلاعات اعتباری شما، سررسید تمدید پاسپورت و مدارک را با امنیت و کدهای تودرتو ذخیره می‌کند.
              </p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-3xl p-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div className="text-right space-y-2">
                <span className="text-[10px] bg-amber-200 text-amber-900 font-black px-2.5 py-0.5 rounded mr-1 inline-block">
                  دیتابیس ابری زنده
                </span>
                <h5 className="font-extrabold text-slate-800 text-sm">سرعت، پایداری و همگام‌سازی سریع</h5>
                <p className="text-[11px] text-slate-500">لیست کنونی مدارک و سررسیدهای فیزیکی کارت اقامتی (TIE) شما در فضای دیتابیس هوشمند Firestore ذخیره می‌شود.</p>
              </div>

              <div className="flex justify-end gap-3 flex-wrap">
                <button
                  onClick={() => handleBackupToFirestore("کارت هویت فیزیکی خانواده TIE", "2027-11-20")}
                  className="bg-stone-850 hover:bg-stone-900 text-white text-[11px] font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 select-none transition-all cursor-pointer shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>پشتیبان‌گیری TIE</span>
                </button>
                <button
                  onClick={() => handleBackupToFirestore("دفترچه درمانی Tse کاتالونیا", "2028-04-15")}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 select-none transition-all cursor-pointer shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>پشتیبان‌گیری Tse سلامت</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <h5 className="font-extrabold text-slate-700 text-xs block text-right">مدارک ذخیره شده زنده شما در پایگاه داده Firestore:</h5>
              {firestoreDocs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {firestoreDocs.map((fDoc) => (
                    <div key={fDoc.id} className="bg-white border border-slate-200 rounded-2xl p-4 flex justify-between items-center text-right shadow-sm hover:border-amber-300">
                      <button
                        onClick={() => handleDeleteBackup(fDoc.id, fDoc.id)}
                        className="p-1 px-2 text-[10px] hover:bg-rose-50 border border-slate-200 hover:border-rose-150 text-rose-600 font-bold rounded-lg transition-colors cursor-pointer"
                      >
                        حذف پشتیبان
                      </button>
                      <div className="space-y-1">
                        <span className="text-xs font-black text-slate-800 block">{fDoc.name}</span>
                        <div className="flex items-center gap-2 justify-end text-[10px] text-slate-400">
                          <span className="font-mono">{fDoc.expiryDateStr}</span>
                          <span className="font-black bg-stone-100 text-slate-600 px-1.5 py-0.5 rounded">تاریخ اعتبار</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-slate-400 text-xs font-semibold space-y-2 bg-slate-50 rounded-3xl">
                  <Database className="w-10 h-10 text-slate-300 mx-auto" />
                  <p>هیچ سندی روی سرور فایربیس فیزیکی ذخیره نگردیده است. ابتدا پشتیبان‌گیری را شروع کنید.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Google Contacts Tab */}
        {activeTab === "contacts" && (
          <div className="space-y-6">
            <div className="space-y-2 text-right">
              <h4 className="font-extrabold text-slate-800 text-sm">هماهنگ‌ساز مخاطبان و همیاران مهاجر در اسپانیا</h4>
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                اطلاعات وکلا، مترجمان رسمی دادگستری، دوستان بومی و دفاتر پشتیبانی مهاجرتی را مستقیما در مخاطبین بومی گوگل (Google Contacts) یا پوشه پشتیبان فایربیس (Firebase) ذخیره نمایید.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-right">
              {/* Left Column: Form & Suggestions */}
              <div className="lg:col-span-6 space-y-6">
                {/* 1. Add Custom Contact Form */}
                <div className="bg-slate-50 border border-slate-150 p-5 rounded-2.5xl space-y-4">
                  <h5 className="font-extrabold text-slate-700 text-xs">ثبت دستی مخاطب جدید در لیست خدمات:</h5>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-550 block">نام و نام خانوادگی:</label>
                      <input
                        type="text"
                        value={newContactName}
                        onChange={(e) => setNewContactName(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-xs font-semibold text-slate-800"
                        placeholder="مثال: حمید اکبری (وکیل)"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-550 block">برچسب (پیشه/مکان):</label>
                      <input
                        type="text"
                        value={newContactLabel}
                        onChange={(e) => setNewContactLabel(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-xs font-semibold text-slate-800"
                        placeholder="مثال: مترجم رسمی"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-550 block">آدرس ایمیل:</label>
                      <input
                        type="email"
                        value={newContactEmail}
                        onChange={(e) => setNewContactEmail(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-xs font-medium text-slate-800"
                        placeholder="akbari@legal.es"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-slate-550 block">شماره تلفن اسپانیا:</label>
                      <input
                        type="text"
                        value={newContactPhone}
                        onChange={(e) => setNewContactPhone(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-xs font-medium text-slate-800"
                        placeholder="+34600112233"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      disabled={apiLoading || !newContactName}
                      onClick={() => handleAddGoogleContact(newContactName, newContactEmail, newContactPhone, newContactLabel)}
                      className="flex-1 bg-stone-850 hover:bg-stone-900 disabled:opacity-50 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {apiLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                      <span>افزودن به Google Contacts</span>
                    </button>
                    
                    <button
                      type="button"
                      disabled={apiLoading || !newContactName}
                      onClick={() => handleBackupContactToFirestore(newContactName, newContactEmail, newContactPhone, newContactLabel)}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>پشتیبان فایربیس</span>
                    </button>
                  </div>
                </div>

                {/* 2. Predefined Suggested Contacts */}
                <div className="space-y-3">
                  <h5 className="font-extrabold text-slate-700 text-xs">مخاطبین و همیاران پیشنهادی اسپانیانشین (افزودن با یک کلیک):</h5>
                  <div className="space-y-2.5">
                    {localContacts.map((c, i) => (
                      <div key={i} className="bg-white border border-slate-150 p-4 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-right">
                        <div className="flex flex-col gap-1.5 w-full md:w-auto">
                          <div className="flex items-center gap-2 justify-end md:justify-start">
                            <span className="text-[9px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                              {c.label}
                            </span>
                            <span className="text-xs font-black text-slate-800">{c.name}</span>
                          </div>
                          <div className="text-[10px] text-slate-500 font-mono flex flex-col md:flex-row gap-x-3 gap-y-1">
                            <span>تلفن: {c.phone}</span>
                            <span>ایمیل: {c.email}</span>
                          </div>
                        </div>
                        <div className="flex gap-1.5 w-full md:w-auto justify-end">
                          <button
                            onClick={() => handleAddGoogleContact(c.name, c.email, c.phone, c.label)}
                            className="text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 p-1.5 px-2.5 rounded-lg transition-colors cursor-pointer"
                          >
                            + گوگل کنتاکت
                          </button>
                          <button
                            onClick={() => handleBackupContactToFirestore(c.name, c.email, c.phone, c.label)}
                            className="text-[10px] font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 p-1.5 px-2.5 rounded-lg transition-colors cursor-pointer"
                          >
                            + بایگانی فایربیس
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Google Contacts list and Firestore List */}
              <div className="lg:col-span-6 space-y-6">
                {/* A. Live from Google Contacts */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <button
                      disabled={apiLoading || !accessToken}
                      onClick={() => fetchGoogleContacts(accessToken || "")}
                      className="text-[11px] text-indigo-600 font-black hover:underline flex items-center gap-1 transition-all cursor-pointer animate-pulse"
                    >
                      <RefreshCw className={`w-3 h-3 ${apiLoading ? "animate-spin" : ""}`} />
                      <span>بارگیری مجدد مخاطبین گوگل</span>
                    </button>
                    <h5 className="font-extrabold text-slate-700 text-xs">لیست مخاطبین زنده Google Contacts شما ({contactsList.length}):</h5>
                  </div>

                  {contactsList.length > 0 ? (
                    <div className="bg-slate-50/50 rounded-2.5xl border border-slate-150 divide-y divide-slate-150 max-h-[290px] overflow-y-auto">
                      {contactsList.map((gc, ix) => (
                        <div key={ix} className="p-3.5 flex justify-between items-center text-right hover:bg-white bg-slate-50/20">
                          <span className="text-[10px] text-slate-400 font-mono select-all">
                            {gc.phone !== "بدون تلفن" ? gc.phone : gc.email}
                          </span>
                          <div className="space-y-1">
                            <span className="text-xs font-black text-slate-800 block">{gc.name}</span>
                            <span className="text-[9px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded inline-block">
                              {gc.label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-50 rounded-2.5xl p-8 text-center text-slate-400 text-xs font-medium space-y-2">
                      <Users className="w-10 h-10 text-slate-300 mx-auto" />
                      <p>هیچ مخاطبی از حساب گوگل شما دریافت نشد. برای شروع دکمه بارگیری مجدد را فشار دهید.</p>
                    </div>
                  )}
                </div>

                {/* B. Backed up in Firebase Firestore */}
                <div className="space-y-3">
                  <h5 className="font-extrabold text-slate-705 text-xs">مخاطبین بایگانی و بکاپ شده در پایگاه داده ابری Firestore فایربیس ({firestoreContacts.length}):</h5>
                  
                  {firestoreContacts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto">
                      {firestoreContacts.map((fc) => (
                        <div key={fc.id} className="bg-white border border-slate-200 rounded-xl p-3 flex justify-between items-center text-right shadow-sm hover:border-amber-300">
                          <button
                            onClick={() => handleDeleteFirestoreContact(fc.id)}
                            className="p-1 px-2 text-[9px] hover:bg-rose-50 border border-slate-150 hover:border-rose-150 text-rose-600 font-bold rounded-lg transition-colors cursor-pointer"
                          >
                            حذف پشتیبان
                          </button>
                          <div className="space-y-1 text-right">
                            <span className="text-xs font-black text-slate-800 block">{fc.name}</span>
                            <span className="text-[9px] text-slate-400 bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded font-black">
                              {fc.label}
                            </span>
                            <div className="text-[9px] text-slate-400 font-mono">
                              {fc.phone && <div>تلفن: {fc.phone}</div>}
                              {fc.email && <div>ایمیل: {fc.email}</div>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-50 rounded-2.5xl p-6 text-center text-slate-400 text-xs font-medium space-y-2">
                      <Database className="w-8 h-8 text-slate-300 mx-auto" />
                      <p>هیچ مخاطبی در مسیر دیتابیس ابری فایربیس شما هنوز ثبت نگردیده است.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
