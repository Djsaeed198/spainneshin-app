import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  CheckCircle2,
  Clock,
  Euro,
  FileText,
  Users,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Download,
  Upload,
  Calendar,
  Building,
  ArrowRight,
  HelpCircle,
  AlertTriangle,
  ExternalLink,
  Laptop,
  Check,
  Briefcase,
  Globe,
  Award,
  CreditCard,
  UserCheck,
  MessageSquare,
  FileCheck,
  Printer,
  X,
  Search,
  Filter,
  Copy,
  CheckCheck,
  Mail,
  MapPin
} from "lucide-react";

// Types
export interface NomadDocument {
  id: string;
  name: string;
  persianName: string;
  category: "main_focus" | "application_forms" | "can_wait";
  target: "main" | "spouse" | "both";
  translationType: "sworn" | "self" | "none" | "autofill";
  hasApostille: boolean;
  estimatedDays: number;
  status: "todo" | "in_review" | "ready";
  fileUrl?: string;
  fileName?: string;
  fileSize?: string;
  expertNotes?: string;
}

export interface CaseManager {
  id: string;
  name: string;
  title: string;
  country: string;
  flag: string;
  avatar: string;
  bio: string;
  languages: string[];
  casesHandled: number;
  successRate: string;
}

interface SpainDigitalNomadWorkspaceProps {
  onPointsAdded?: (pts: number, reason: string) => void;
}

export default function SpainDigitalNomadWorkspace({ onPointsAdded }: SpainDigitalNomadWorkspaceProps) {
  // Top Navigation View state: Overview vs My steps
  const [activeTab, setActiveTab] = useState<"overview" | "steps">("overview");

  // User Role Switcher for RBAC simulation: Applicant vs Case Manager vs Admin
  const [currentRole, setCurrentRole] = useState<"applicant" | "expert" | "admin">("applicant");

  // Filter States for Documents
  const [docCategoryTab, setDocCategoryTab] = useState<"in_prep" | "ready">("in_prep");
  const [translationFilter, setTranslationFilter] = useState<string>("all");
  const [familyFilter, setFamilyFilter] = useState<string>("all");
  const [apostilleOnly, setApostilleOnly] = useState<boolean>(false);
  const [unreadOnly, setUnreadOnly] = useState<boolean>(false);

  // Income Calculator States
  const [includeSpouse, setIncludeSpouse] = useState<boolean>(true);
  const [childrenCount, setChildrenCount] = useState<number>(0);

  // Step-by-step active step & Accordion state
  const [selectedStepIndex, setSelectedStepIndex] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [stepsViewMode, setStepsViewMode] = useState<"accordion" | "focused">("accordion");
  const [expandedStepIndexes, setExpandedStepIndexes] = useState<number[]>([0]);

  const toggleStepExpand = (index: number) => {
    setExpandedStepIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const toggleStepCompleted = (index: number) => {
    setCompletedSteps((prev) => {
      const next = prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index];
      return next;
    });
    if (onPointsAdded) {
      onPointsAdded(30, `بروزرسانی وضعیت مرحله ${index + 1} از فرآیند ویزای نومد`);
    }
  };

  // Collapsible Dictionary
  const [openDictItem, setOpenDictItem] = useState<string | null>("apostille");

  // Sample letter copy state
  const [copiedSample, setCopiedSample] = useState<boolean>(false);
  const handleCopySample = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSample(true);
    setTimeout(() => setCopiedSample(false), 2000);
  };

  // Booking Modal State
  const [bookingExpert, setBookingExpert] = useState<CaseManager | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [bookingDate, setBookingDate] = useState<string>("2026-07-20");
  const [bookingTime, setBookingTime] = useState<string>("11:00 CEST");

  // Auto-fill Forms Modal
  const [isAutoFillModalOpen, setIsAutoFillModalOpen] = useState<boolean>(false);
  const [autoFillData, setAutoFillData] = useState({
    fullName: "سعید محمدی (Saeed Mohammadi)",
    passportNumber: "N12345678",
    nieNumber: "Y8765432Z",
    dateOfBirth: "1990-05-14",
    currentCountry: "Spain (Madrid)",
    employerName: "TechNova Global Ltd.",
    employerCountry: "United Kingdom",
    jobTitle: "Senior Cloud & Software Architect",
    contractDate: "2023-01-15",
    monthlySalary: "3950",
    hasRemoteLetter: true
  });
  const [generatedForms, setGeneratedForms] = useState<string[]>([]);

  // PDF Export Modal State
  const [isExportPdfModalOpen, setIsExportPdfModalOpen] = useState<boolean>(false);
  const [pdfExportMode, setPdfExportMode] = useState<"all" | "completed_only" | "ready_docs">("all");
  const [pdfApplicantName, setPdfApplicantName] = useState<string>("سعید محمدی (Saeed Mohammadi)");
  const [pdfPassportNo, setPdfPassportNo] = useState<string>("N12345678");
  const [pdfTargetConsulate, setPdfTargetConsulate] = useState<string>("سفارت پادشاهی اسپانیا در تهران / کنسولگری مادرید");
  const [pdfAppointmentDate, setPdfAppointmentDate] = useState<string>("2026-08-15");

  // Case Managers List (from provided prompt and screenshots)
  const caseManagers: CaseManager[] = [
    {
      id: "evgeniia",
      name: "Evgeniia M.",
      title: "Senior Case Manager",
      country: "اسپانیا (بارسلون)",
      flag: "🇪🇸",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
      bio: "اوگیوگنیا شخصاً ویزای دیجیتال نومد اسپانیا را اخذ کرد و سپس به صورت حرفه‌ای به صدها پرونده از آمریکا، کانادا، بریتانیا و خاورمیانه در اخذ مجوز ۳ ساله کمک کرده است.",
      languages: ["اسپانیایی", "انگلیسی", "روسی"],
      casesHandled: 340,
      successRate: "99.4%"
    },
    {
      id: "polina",
      name: "Polina M.",
      title: "Senior Case Manager",
      country: "اسپانیا (مادرید)",
      flag: "🇪🇸",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
      bio: "متخصص ارشد حقوق مهاجرت و قراردادهای دورکاری چندملیتی، تطبیق مدارک مالیاتی با حداقل درآمد سال ۲۰۲۶ و پیگیری استعلامات سفارت.",
      languages: ["اسپانیایی", "انگلیسی"],
      casesHandled: 295,
      successRate: "98.9%"
    },
    {
      id: "mikhail",
      name: "Mikhail P.",
      title: "Senior Case Manager & Attorney",
      country: "اسپانیا (والنسیا)",
      flag: "🇪🇸",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      bio: "وکیل رسمی دعاوی اقامتی در اسپانیا، کارشناس بارگذاری تله‌ماتیک در پرتال مرکوریو (Mercurio) و دریافت سریع تاییدیه‌های اداری.",
      languages: ["اسپانیایی", "انگلیسی", "فارسی (مقدماتی)"],
      casesHandled: 410,
      successRate: "99.8%"
    },
    {
      id: "alena",
      name: "Alena M.",
      title: "Migrun & Spain Relocation Expert",
      country: "اسپانیا (مالاگا)",
      flag: "🇪🇸",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
      bio: "مشاوره جامع در انواع اقامت‌های اسپانیا از دیجیتال نومد تا استارتاپ و خوداشتغالی؛ همراهی روانی و اداری از روز برنامه‌ریزی تا تحویل کارت فیزیکی TIE.",
      languages: ["اسپانیایی", "انگلیسی"],
      casesHandled: 215,
      successRate: "99.1%"
    }
  ];

  // Initial Documents List (Strictly matching the 24 documents from screenshots)
  const [documents, setDocuments] = useState<NomadDocument[]>([
    // Main Focus (11 documents)
    {
      id: "doc_1",
      name: "Service contract",
      persianName: "قرارداد رسمی استخدام یا خدمات دورکاری",
      category: "main_focus",
      target: "main",
      translationType: "sworn",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "باید حداقل ۳ ماه قبل منعقد شده باشد و اجازه صریح دورکاری در اسپانیا درج گردد."
    },
    {
      id: "doc_2",
      name: "Annex to contract",
      persianName: "متمم یا پیوست شرایط دورکاری قرارداد",
      category: "main_focus",
      target: "main",
      translationType: "sworn",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "در صورتی که مفاد قرارداد اولیه شامل دورکاری نباشد، الحاقیه ضروری است."
    },
    {
      id: "doc_3",
      name: "Company extract",
      persianName: "استعلام ثبت رسمی شرکت کارفرما در کشور مبدا",
      category: "main_focus",
      target: "main",
      translationType: "sworn",
      hasApostille: true,
      estimatedDays: 14,
      status: "todo",
      expertNotes: "شرکت باید حداقل ۱ سال تمام سابقه ثبت رسمی داشته باشد و آپوستیل بخورد."
    },
    {
      id: "doc_4",
      name: "Letter from the client / employer",
      persianName: "نامه رسمی کارفرما مبنی بر تایید اجازه کار در اسپانیا",
      category: "main_focus",
      target: "main",
      translationType: "self",
      hasApostille: false,
      estimatedDays: 7,
      status: "todo",
      expertNotes: "باید روی سربرگ رسمی با درج حقوق ماهانه و موافقت کارفرما با اقامت شما در اسپانیا باشد."
    },
    {
      id: "doc_5",
      name: "Confirmation of education or experience",
      persianName: "مدرک تحصیلی دانشگاهی یا گواهی سابقه کار ۳ ساله",
      category: "main_focus",
      target: "main",
      translationType: "sworn",
      hasApostille: true,
      estimatedDays: 7,
      status: "todo",
      expertNotes: "دانشنامه باید آپوستیل شود؛ یا سوابق بیمه و قراردادهای حداقل ۳ سال ارائه گردد."
    },
    {
      id: "doc_6",
      name: "Self employment certificate / proof of activity",
      persianName: "گواهی فریلنسری یا مجوز فعالیت اقتصادی (با آپوستیل)",
      category: "main_focus",
      target: "main",
      translationType: "sworn",
      hasApostille: true,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "مخصوص فریلنسرها؛ سابقه ثبت فعالیت اقتصادی بیش از ۳ ماه."
    },
    {
      id: "doc_7",
      name: "Certificate of no criminal record (Main applicant)",
      persianName: "گواهی عدم سوءپیشینه متقاضی اصلی (با آپوستیل)",
      category: "main_focus",
      target: "main",
      translationType: "sworn",
      hasApostille: true,
      estimatedDays: 30,
      status: "todo",
      expertNotes: "از تمامی کشورهایی که طی ۵ سال گذشته بیش از ۶ ماه در آنها زندگی کرده‌اید."
    },
    {
      id: "doc_8",
      name: "Certificate of no criminal record (Spouse/partner)",
      persianName: "گواهی عدم سوءپیشینه همسر (با آپوستیل)",
      category: "main_focus",
      target: "spouse",
      translationType: "sworn",
      hasApostille: true,
      estimatedDays: 30,
      status: "todo",
      expertNotes: "مخصوص کلیه همراهان بالای ۱۸ سال."
    },
    {
      id: "doc_9",
      name: "Bank statement (last 3 months)",
      persianName: "پرینت حساب بانکی ۳ ماه اخیر با هایلایت واریزی‌ها",
      category: "main_focus",
      target: "main",
      translationType: "self",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "واریزی‌های حقوق یا فریلنسری باید دقیقاً با ارقام قرارداد همخوانی داشته باشند."
    },
    {
      id: "doc_10",
      name: "Invoices or acts (last 3 months)",
      persianName: "فاکتورها و تسویه‌حساب‌های رسمی ۳ ماه گذشته",
      category: "main_focus",
      target: "main",
      translationType: "self",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "مخصوص افراد خوداشتغال و فریلنسرها."
    },
    {
      id: "doc_11",
      name: "Marriage certificate",
      persianName: "سند ازدواج رسمی (همراه با آپوستیل و ترجمه قسم‌خورده)",
      category: "main_focus",
      target: "spouse",
      translationType: "sworn",
      hasApostille: true,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "اثبات نسبت خانوادگی با متقاضی اصلی جهت دریافت اقامت همزمان."
    },

    // Application Forms (8 documents)
    {
      id: "doc_12",
      name: "Auto-fill official forms",
      persianName: "تکمیل خودکار هوشمند تمام فرم‌های دولتی اسپانیا",
      category: "application_forms",
      target: "main",
      translationType: "autofill",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "اطلاعات را یک‌بار وارد کنید تا تمام فرم‌های دولتی اسپانیا خودکار تولید شوند."
    },
    {
      id: "doc_13",
      name: "Forms MI T (MI F) - Main applicant",
      persianName: "فرم دولتی درخواست اقامت تله‌ورک (متقاضی اصلی)",
      category: "application_forms",
      target: "main",
      translationType: "autofill",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    },
    {
      id: "doc_14",
      name: "Forms MI T (MI F) - Spouse/partner",
      persianName: "فرم دولتی درخواست اقامت همراه (همسر)",
      category: "application_forms",
      target: "spouse",
      translationType: "autofill",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    },
    {
      id: "doc_15",
      name: "Declaration to register an Autonomo",
      persianName: "تعهدنامه رسمی ثبت‌نام در تامین اجتماعی (Autónomo)",
      category: "application_forms",
      target: "main",
      translationType: "autofill",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "تعهد به ثبت‌نام در سامانه سوسیال سکیوریتی پس از تایید پرونده."
    },
    {
      id: "doc_16",
      name: "Declaration of no criminal record (last 5 years) - Main",
      persianName: "اظهارنامه عدم سوءپیشینه ۵ سال اخیر (متقاضی اصلی)",
      category: "application_forms",
      target: "main",
      translationType: "autofill",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    },
    {
      id: "doc_17",
      name: "Declaration of no criminal record (last 5 years) - Spouse",
      persianName: "اظهارنامه عدم سوءپیشینه ۵ سال اخیر (همسر)",
      category: "application_forms",
      target: "spouse",
      translationType: "autofill",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    },
    {
      id: "doc_18",
      name: "Power of attorney for representative - Main applicant",
      persianName: "وکالتنامه رسمی جهت بارگذاری توسط وکیل (متقاضی)",
      category: "application_forms",
      target: "main",
      translationType: "autofill",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    },
    {
      id: "doc_19",
      name: "Power of attorney for representative - Spouse/partner",
      persianName: "وکالتنامه رسمی جهت بارگذاری توسط وکیل (همسر)",
      category: "application_forms",
      target: "spouse",
      translationType: "autofill",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    },

    // Can wait (5 documents)
    {
      id: "doc_20",
      name: "CV (Curriculum Vitae)",
      persianName: "رزومه حرفه‌ای کاری به زبان اسپانیایی",
      category: "can_wait",
      target: "main",
      translationType: "self",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "می‌تواند ترجمه مستقیم باشد و نیاز به ترجمه قسم‌خورده ندارد."
    },
    {
      id: "doc_21",
      name: "Passport (all pages with entry stamps) - Main",
      persianName: "اسکن رنگی کلیه صفحات گذرنامه با مهر ورود (متقاضی)",
      category: "can_wait",
      target: "main",
      translationType: "none",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo",
      expertNotes: "حداقل ۱ سال اعتبار و ۲ صفحه خالی."
    },
    {
      id: "doc_22",
      name: "Passport (all pages with entry stamps) - Spouse",
      persianName: "اسکن رنگی کلیه صفحات گذرنامه (همسر)",
      category: "can_wait",
      target: "spouse",
      translationType: "none",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    },
    {
      id: "doc_23",
      name: "Government fee paid (Tasa 790-038) - Main",
      persianName: "رسید پرداخت عوارض دولتی تله‌ورک (۷۳.۲۶ یورو متقاضی)",
      category: "can_wait",
      target: "main",
      translationType: "none",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    },
    {
      id: "doc_24",
      name: "Government fee paid (Tasa 790-038) - Spouse",
      persianName: "رسید پرداخت عوارض دولتی تله‌ورک (۷۳.۲۶ یورو همسر)",
      category: "can_wait",
      target: "spouse",
      translationType: "none",
      hasApostille: false,
      estimatedDays: 1,
      status: "todo"
    }
  ]);

  // Dynamic Income Calculations for 2026 SMI
  // SMI in 2026 is €17,094 / year (~€1,424.5 / mo for 12 payments, or calculated as €2,849 for 200%)
  const mainIncome = 2849; // 200% SMI
  const spouseIncome = includeSpouse ? 1068 : 0; // 75% SMI
  const childIncomePer = 356; // 25% SMI
  const totalChildrenIncome = childrenCount * childIncomePer;
  const calculatedTotalMonthlyIncome = mainIncome + spouseIncome + totalChildrenIncome;

  // Filtered Documents
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      // Category Tab
      if (docCategoryTab === "in_prep" && doc.status === "ready") return false;
      if (docCategoryTab === "ready" && doc.status !== "ready") return false;

      // Translation Filter
      if (translationFilter !== "all" && doc.translationType !== translationFilter) return false;

      // Family Member Filter
      if (familyFilter === "main" && doc.target === "spouse") return false;
      if (familyFilter === "spouse" && doc.target === "main") return false;

      // Apostille Toggle
      if (apostilleOnly && !doc.hasApostille) return false;

      // Unread / notes toggle
      if (unreadOnly && !doc.expertNotes) return false;

      return true;
    });
  }, [documents, docCategoryTab, translationFilter, familyFilter, apostilleOnly, unreadOnly]);

  // Counts
  const inPrepCount = documents.filter((d) => d.status !== "ready").length;
  const readyCount = documents.filter((d) => d.status === "ready").length;

  // Document status toggle handler
  const handleToggleDocStatus = (id: string) => {
    setDocuments((prev) =>
      prev.map((doc) => {
        if (doc.id === id) {
          const nextStatus = doc.status === "todo" ? "in_review" : doc.status === "in_review" ? "ready" : "todo";
          return { ...doc, status: nextStatus };
        }
        return doc;
      })
    );
    if (onPointsAdded) {
      onPointsAdded(15, "بروزرسانی وضعیت سند پرونده دیجیتال نومد");
    }
  };

  // Mock file upload simulation
  const handleSimulateUpload = (id: string) => {
    const doc = documents.find((d) => d.id === id);
    if (!doc) return;

    const mockFileName = `${doc.name.toLowerCase().replace(/\s+/g, "_")}_signed_2026.pdf`;
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          return {
            ...d,
            fileName: mockFileName,
            fileSize: "1.4 MB",
            fileUrl: "#",
            status: "in_review"
          };
        }
        return d;
      })
    );
    if (onPointsAdded) {
      onPointsAdded(25, `بارگذاری موفق سند ${doc.persianName}`);
    }
  };

  // Auto-fill forms submission
  const handleTriggerAutoFill = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAutoFillModalOpen(false);
    setGeneratedForms([
      "Formulario MI-T (Main Applicant) - Validated & Ready",
      "Declaración de carencia de antecedentes penales 5 años",
      "Compromiso de alta en el régimen especial de Autónomos",
      "Modelo Tasa 790 Código 038 (NRC Ready)"
    ]);

    // Mark forms as ready in doc list
    setDocuments((prev) =>
      prev.map((d) => {
        if (d.category === "application_forms") {
          return {
            ...d,
            status: "ready",
            fileName: `${d.name.replace(/\s+/g, "_")}_autofilled.pdf`,
            fileSize: "680 KB"
          };
        }
        return d;
      })
    );

    if (onPointsAdded) {
      onPointsAdded(50, "تکمیل خودکار کلیه فرم‌های رسمی اقامت نومد اسپانیا با هوش مصنوعی سامانه");
    }
  };

  // Step-by-step checklist steps with full in-depth guidance
  const stepsList = [
    {
      number: 1,
      title: "گواهی عدم سوءپیشینه و اظهارنامه ۵ ساله",
      englishTitle: "Step 1. Certificate of no criminal record & declaration within last 5 years",
      summary: "ارائه گواهی عدم سوءپیشینه با آپوستیل از کشورهایی که در ۵ سال گذشته بیش از ۶ ماه در آنها زندگی کرده‌اید + ترجمه خوارادو و امضای فرم اظهارنامه ۵ ساله.",
      image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?w=600&auto=format&fit=crop&q=80",
      details: [
        "Certificate of no criminal record should be with an apostille from the countries where you have lived for 6 months during the last five years and translated jurado.",
        "کلیه متقاضیان بالای ۱۸ سال ملزم به ارائه گواهی از کشور تابعیت یا کشورهایی هستند که در ۵ سال گذشته در آنها اقامت داشته‌اند.",
        "برای شهروندان ایالات متحده: گواهی باید منحصراً از FBI صادر شده باشد و مهر آپوستیل لاهه روی امضای گواهی درج گردد (گواهی‌های پلیس ایالتی یا محلی مورد قبول نیست).",
        "برای متقاضیان ایرانی: گواهی عدم سوءپیشینه از سامانه ثنا اخذ و پس از ترجمه رسمی، به تایید دادگستری/وزارت امور خارجه و سفارت اسپانیا در تهران می‌رسد."
      ],
      subsections: [
        {
          heading: "گواهی عدم سوءپیشینه (Certificate of no criminal record)",
          content: "All applicants over the age of 18 must submit a certificate of no criminal record from their country of citizenship or from the countries where they have lived in the last 5 years."
        },
        {
          heading: "اظهارنامه عدم سوءپیشینه ۵ سال اخیر (Declaration of no criminal record within the last five years)",
          content: "All you need to do is just fill the form and sign it. نیازی به آپوستیل ندارد و فقط کافیست فرم استاندارد را دانلود، تکمیل و امضا فرمایید."
        }
      ],
      linksAndForms: [
        { label: "دانلود نمونه اظهارنامه ۵ ساله (Example of declaration)", type: "download" },
        { label: "فهرست مترجمان تاییدشده (List of verified jurado translators)", type: "link" },
        { label: "درخواست بررسی استاندارد توسط کارشناس (Standard Assistance)", type: "consult" }
      ]
    },
    {
      number: 2,
      title: "قرارداد کاری معتبر، مجوز دورکاری و استعلام ثبت شرکت",
      englishTitle: "Step 2. Valid employment/service contract, remote work permit & company extract",
      summary: "قرارداد کاری با قدمت بیش از ۳ ماه، اجازه صریح کار از راه دور در اسپانیا، و استعلام ثبتی رسمی شرکت کارفرما با تاسیس بیش از ۱ سال گذشته.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80",
      details: [
        "قرارداد استخدام یا خدمات معتبر (Valid employment or service contract): باید بیش از ۳ ماه از تاریخ انعقاد آن گذشته باشد.",
        "شرایط زمانی (Terms): قرارداد باید بلندمدت (حداقل ۳ سال) یا نامحدود (Indefinite) باشد و صراحتاً اجازه دورکاری دهد.",
        "سمت شغلی (Role): عنوان شغلی دقیق و شرح وظایف و خدمات ارائه شده باید درج شود.",
        "میزان درآمد (Income): میزان دستمزد ماهانه باید قید گردد. در صورت نرخ ساعتی، تعداد ساعات کار تقریبی در هفته یا ماه باید مشخص باشد.",
        "استعلام ثبت کارفرما/مشتری: استعلام از اداره ثبت رسمی کشور متبوع کارفرما دال بر تاسیس شرکت بیش از ۱ سال گذشته (دارای آپوستیل و ترجمه قسم‌خورده خوارادو)."
      ],
      sampleLetter: `This letter is to certify that [Name Surname] is currently a service provider to/employee of [Company Name] (hereinafter "the Company") based on the indefinite contract No [XXX] as of [Date]. [Name Surname] is a provider of the following services: [Position/Services Title]. He/She is authorised to work remotely from Spain. [Name Surname]'s gross payment is [XXX] US Dollars per month ([XXX] EUR per month). If you have any questions regarding [Name Surname]’s services to the Company, please do not hesitate to contact the Company at hr@[company].com`,
      linksAndForms: [
        { label: "فهرست مترجمان تاییدشده خوارادو (List of verified jurado translators)", type: "link" },
        { label: "راهنمای استعلام ثبت شرکت در حوزه‌های قضایی مختلف", type: "download" }
      ]
    },
    {
      number: 3,
      title: "پرینت ۳ ماهه گردش حساب بانکی و فاکتورها",
      englishTitle: "Step 3. Get extract from your bank account for the last 3 months",
      summary: "ارائه پرینت رسمی گردش حساب بانکی ۳ ماه اخیر که واریزی‌های کارفرما یا مشتریان دقیقاً با ارقام قرارداد مطابقت داشته باشد.",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&auto=format&fit=crop&q=80",
      details: [
        "متقاضیان استخدامی (Employment cases): پرینت حساب بانکی ۳ ماه گذشته که واریزی‌های حقوق کارفرما دقیقاً با مبالغ قرارداد همخوانی داشته باشد. در صورت تراکنش‌های زیاد، واریزهای حقوق را با رنگ متمایز هایلایت کنید.",
        "فریلنسرها و خوداشتغال‌ها (Self-employment / Freelancers): علاوه بر پرینت بانکی، فاکتورها (Invoices) یا قبوض تسویه‌حساب ۳ ماه گذشته ارائه شود (پلتفرم‌های واسط مالی مانند DEEL نیز مورد قبول است)."
      ],
      subsections: [
        {
          heading: "الزامات اسناد مالی فریلنسری (The document should include):",
          content: "👉 The volume of completed work (حجم کار انجام‌شده)\n👉 Income for the specified period (درآمد دوره مشخص‌شده)\n👉 The number of hours worked if on an hourly basis (ساعات کاری)"
        }
      ],
      linksAndForms: [
        { label: "چک‌لیست تطبیق پرینت حساب با قرارداد", type: "download" }
      ]
    },
    {
      number: 4,
      title: "رزومه (CV) و اثبات سوابق حرفه‌ای یا دانشنامه",
      englishTitle: "Step 4. CV and confirmation of your professional experience",
      summary: "اثبات شایستگی تخصصی از طریق دانشنامه دانشگاهی با آپوستیل، یا مدارک معتبر ۳ سال سابقه کار حرفه‌ای در حوزه مربوطه.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&auto=format&fit=crop&q=80",
      details: [
        "دانشنامه دانشگاهی با آپوستیل (Diploma with an apostille): چنانچه مدرک تحصیلی مستقیماً با پوزیشن شغلی فعلی مرتبط باشد.",
        "اثبات سابقه کار ۳ ساله (Confirmation of 3-year experience): در صورت عدم ارائه دانشنامه، دفترچه سوابق بیمه یا قراردادهای قبلی، توصیه‌نامه‌های مشتریان قبلی با آپوستیل و گواهی ثبت شخصیت تجاری مورد نیاز است.",
        "حتی اگر بیش از ۳ سال در پوزیشن فعلی مشغول به کارید، ارائه مدارک اثبات سابقه کاری ۳ ساله پیشین کماکان الزامی است.",
        "رزومه کاری (CV): می‌تواند توسط شخص متقاضی تدوین و با دیپ‌ال یا گوگل ترنسلیت به اسپانیایی برگردانده شود؛ اما کلیه اسناد رسمی باید ترجمه خوارادو گردند."
      ],
      linksAndForms: [
        { label: "فهرست مترجمان رسمی قسم‌خورده (List of verified jurado translators)", type: "link" },
        { label: "قالب استاندارد رزومه اسپانیایی (Europass CV Template)", type: "download" }
      ]
    },
    {
      number: 5,
      title: "بیمه درمانی جامع اسپانیایی (Spanish health insurance)",
      englishTitle: "Step 5. Spanish comprehensive private health insurance",
      summary: "خرید بیمه درمانی معتبر سالانه در اسپانیا بدون فرانشیز (sin copago)، بدون دوره انتظار (sin carencia)، پوشش بستری و انتقال جسد (repatriación).",
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&auto=format&fit=crop&q=80",
      details: [
        "اعتبار یک‌ساله با تمدید خودکار (Valid for 1 year with automatic renewal).",
        "بدون پرداخت اضافی و فرانشیز (Sin copago) و بدون دوره انتظار (Sin carencia).",
        "پوشش کلیه اعضای خانواده متقاضی.",
        "شامل انتقال متوفی (Con repatriación) و پوشش بستری بیمارستانی (Con hospitalización).",
        "سقف پوشش مالی حداقل ۳۰,۰۰۰ یورو.",
        "میانگین هزینه بیمه در اسپانیا بین ۶۰۰ تا ۱۰۰۰ یورو به ازای هر نفر در سال است."
      ],
      companies: [
        {
          name: "Sanitas (سانیتاس)",
          highlight: "سریع‌ترین و مطمئن‌ترین صدور",
          details: "شعبه بارسلون ظرف ۱ روز قرارداد بیمه را حتی بدون داشتن حساب بانکی اسپانیایی و از طریق پرداخت نقدی در خودپرداز صادر می‌کند.",
          contact: "diana.bivol@sanitasexpat.com"
        },
        {
          name: "Asisa (آسیسا)",
          highlight: "امکان پرداخت نقدی اولیه",
          details: "پرداخت نقدی امکان‌پذیر است. برای تمدیدهای بعدی می‌توانید حساب بانکی دوستان یا اقوام را موقتاً معرفی کرده و پس از دریافت TIE آن را به حساب خود تغییر دهید."
        },
        {
          name: "DKV (دی‌کی‌وی)",
          highlight: "قیمت‌های اقتصادی و پوشش گسترده",
          details: "دارای تعرفه‌های بهینه و بدون دوره انتظار، اما به یک حساب بانکی اروپایی از قبل فعال نیاز دارد."
        }
      ],
      linksAndForms: [
        { label: "استعلام سریع قیمت و صدور بیمه Sanitas", type: "consult" }
      ]
    },
    {
      number: 6,
      title: "گواهی پوشش تامین اجتماعی یا تعهد آتونومو",
      englishTitle: "Step 6. Certificate of insurance coverage in Spain (social security)",
      summary: "اثبات تداوم پرداخت حق‌بیمه از طریق توافق دوجانبه برای کارمندان، یا امضای تعهدنامه رسمی ثبت‌نام در تامین اجتماعی (Autónomo) برای فریلنسرها.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80",
      details: [
        "برای کارمندان (Employees): اداره مهاجرت اسپانیا استمرار واریز حق‌بیمه را مطالبه می‌کند. در صورت عدم وجود توافق دوجانبه با کشور کارفرما، کارفرما باید شعبه در اسپانیا ثبت کند یا با تغییر قرارداد به فریلنسری و گذشت ۳ ماه اقدام شود.",
        "برای فریلنسرها (Self-employed): گواهی ثبت خوداشتغالی با سابقه بیش از ۳ ماه، یا نامه توضیحی مبنی بر مجاز بودن ارائه خدمات در کشور مشتری + امضای تعهدنامه ثبت‌نام در سامانه آتونومو پس از صدور مجوز.",
        "نکته در روسیه (🇷🇺 In Russia): اخذ گواهی از شعب صندوق بازنشستگی (SFR) محل ثبت کارفرما با تعیین وقت قبلی الزامی است.",
        "نکته در اتحادیه اروپا (🇪🇺 In EU countries): تقاضای فرم استاندارد A1 از کارفرما یا سازمان تامین اجتماعی کشور اروپایی (اعتبار ۱ ساله که مستقیماً بر طول مدت کارت اقامت اثرگذار است)."
      ],
      linksAndForms: [
        { label: "دانلود تعهدنامه ثبت‌نام آتونومو (Declaration to register an Autónomo)", type: "download" },
        { label: "فهرست مترجمان تاییدشده (List of verified jurado translators)", type: "link" }
      ]
    },
    {
      number: 7,
      title: "پرداخت عوارض دولتی و فرم‌های رسمی (Tasa 790-038)",
      englishTitle: "Step 7. Pay state fee and fill required forms",
      summary: "تکمیل و پرداخت فیش عوارض دولتی کد ۰۳۸ برای هر متقاضی (۷۳.۲۶ یورو) و راهنمای گام‌به‌گام پرداخت از خودپردازهای BBVA و CaixaBank بدون کارت اسپانیایی.",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&auto=format&fit=crop&q=80",
      details: [
        "فرم ۷۹۰ کد ۰۳۸ بخش ۲.۱ (مجوز اقامت موقت اولیه) باید برای هر متقاضی تکمیل و پرداخت گردد (مبلغ سال ۲۰۲۶ معادل ۷۳.۲۶ یورو).",
        "در صورت اقدام از طریق کنسولگری، عوارض ویزای کنسولی حدود ۸۰ یورو جداگانه پرداخت می‌شود.",
        "پرداخت تله‌ماتیک و آنلاین از طریق سامانه با تاییدیه رسید دیجیتال امکان‌پذیر است."
      ],
      atmInstructions: [
        {
          bank: "CaixaBank",
          method: "با کارت هر بانک خارجی/بین‌المللی (امکان انتخاب زبان انگلیسی)",
          path: "insert card ➔ payments ➔ without bar/QR code ➔ A.E.T.A",
          note: "نیازی به حساب داخلی نیست و رسید تراکنش فوراً چاپ می‌شود."
        },
        {
          bank: "BBVA",
          method: "با پول نقد دقیق بدون نیاز به هیچ کارتی (تا ساعت ۲۳ شب)",
          path: "transactions without card ➔ payments ➔ bills, taxes and utilities ➔ with payment document ➔ enter data manually ➔ by form",
          note: "اسکنر بارکد فیش ۷۹۰ را در محل خودپرداز اسکن نموده یا شناسه‌ها را دستی وارد کنید."
        }
      ],
      linksAndForms: [
        { label: "لینک مستقیم تولید فیش دولتی (Generate Tasa here)", type: "link" },
        { label: "تکمیل خودکار فرم‌های دولتی در سامانه (Autofill of documents)", type: "autofill" }
      ]
    },
    {
      number: 8,
      title: "اسکن کلیه صفحات پاسپورت و برگه اظهار ورود",
      englishTitle: "Step 8. Scanned pages of passport (all pages)",
      summary: "اسکن کامل رنگی تمامی صفحات گذرنامه، اعتبار بیش از ۱ سال و راهنمای اخذ اظهارنامه ورود قانونی (Declaración de entrada) ظرف ۷۲ ساعت در فرودگاه.",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=600&auto=format&fit=crop&q=80",
      details: [
        "پاسپورت باید حداقل ۱ سال اعتبار و دو صفحه خالی داشته باشد و بیش از ۱۰ سال از صدور آن نگذشته باشد.",
        "اصل و کپی تمامی صفحات از جمله صفحات حاوی داده‌های بیومتریک و مهرهای ورود لازم است.",
        "اظهارنامه ورود (Declaración de entrada): چنانچه از سایر کشورهای حوزه شنگن (فرانسه، آلمان و...) بدون مهر مرزی وارد اسپانیا شده‌اید، باید ظرف حداکثر ۷۲ ساعت در پلیس ملی ثبت شود."
      ],
      airportLocations: [
        {
          city: "فرودگاه بارسلون (Barcelona 🛫)",
          location: "ترمینال ۱ - محوطه خروجی پروازها (Departure Area)",
          instruction: "در گوشه سمت چپ بیرونی ساختمان، تلفنی کنار درب قرار دارد؛ عدد ۲ را شماره‌گیری کرده و بگویید: Declaración de entrada می‌خواهم. (یا در مرکز شهر: Passeig de Sant Joan, 189)."
        },
        {
          city: "فرودگاه مادرید (Madrid 🛫)",
          location: "ترمینال ۴ - محوطه خروجی پروازها پشت کانترهای چک‌این",
          instruction: "در گوشه انتهای سمت چپ، درست بعد از مک‌دونالد و داروخانه (Pharmacy)، دفتر پلیس ملی برای ثبت فوری اظهارنامه ورود قرار دارد."
        }
      ],
      linksAndForms: [
        { label: "فهرست دفاتر پلیس ملی (CNP) در سراسر اسپانیا", type: "link" },
        { label: "فهرست شعب ادارات مهاجرت (Extranjería)", type: "link" }
      ]
    },
    {
      number: 9,
      title: "گردآوری مدارک اعضای خانواده و اثبات تکفل",
      englishTitle: "Step 9. Collect all the necessary documents for your family",
      summary: "مدارک اثبات نسبت خانوادگی با ترجمه خوارادو، عدم سوءپیشینه متقاضیان بالای ۱۸ سال، بیمه و اثبات وابستگی مالی فرزندان بزرگسال و والدین.",
      image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&auto=format&fit=crop&q=80",
      details: [
        "کلیه مدارک نسبت خانوادگی باید با آپوستیل و ترجمه رسمی قسم‌خورده (Jurado) ارائه شوند.",
        "مدارک مازاد اعضای خانواده: اثبات نسبت، عدم سوءپیشینه بالای ۱۸ سال، اسکن پاسپورت، بیمه درمانی تمام‌کاور و گواهی سلامت پزشکی."
      ],
      familyProofTypes: [
        {
          relation: "همسر / پارتنر قانونی (Spouse/Partner)",
          documents: "سند ازدواج رسمی، گواهی ثبت ازدواج سفید (Pareja de hecho) یا اقرارنامه محضری (Acta de manifestaciones).",
          explanation: "باید حداکثر طی ۶ ماه قبل صادر و ترجمه رسمی خوارادو شده باشد."
        },
        {
          relation: "فرزندان زیر ۱۸ سال (Child under 18)",
          documents: "شناسنامه رسمی فرزند ممهور به آپوستیل و ترجمه قسم‌خورده.",
          explanation: "تنها ارائه ترجمه شناسنامه جهت اثبات نسبت کفایت می‌کند."
        },
        {
          relation: "فرزندان بالای ۱۸ سال (Child over 18)",
          documents: "اثبات وابستگی مالی، گواهی اشتغال به تحصیل، عدم درآمد شخصی و سکونت مشترک.",
          explanation: "باید اثبات شود فرزند تحت تکفل متقاضی اصلی بوده و توانایی زندگی اقتصادی مستقل را ندارد."
        },
        {
          relation: "والدین و اقوام سالخورده (Elderly Relative)",
          documents: "اثبات سکونت مشترک، ارسال مداوم مبالغ حمایتی، فاکتورهای دارویی و هزینه‌های پزشکی.",
          explanation: "نشان دادن عدم توانایی معیشتی و نیاز به مراقبت توسط متقاضی اصلی در اسپانیا الزامی است."
        }
      ],
      linksAndForms: [
        { label: "چک‌لیست مدارک الحاق خانواده سال ۲۰۲۶", type: "download" }
      ]
    },
    {
      number: 10,
      title: "ثبت سیستمی پرونده در پرتال مرکوریو با امضای دیجیتال",
      englishTitle: "Step 10. Apply for a residence via Mercurio with digital certificate",
      summary: "مراحل ۴ گانه ثبت در پرتال مرکوریو، وارد کردن کد ارجاع فیش عوارض (NRC)، و توصیه کارشناسی پیرامون بارگذاری توسط وکیل برای اجتناب از معطلی NIE.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
      details: [
        "برای ثبت سیستمی، داشتن گواهی امضای دیجیتال (Certificado Digital) الزامی است که منوط به داشتن شماره NIE می‌باشد.",
        "کد رهگیری عوارض (Número de referencia / NRC): پس از پرداخت فیش ۷۹۰-۰۳۸ روی رسید درج می‌گردد و برای اعتبارسنجی ثبت پرونده حیاتی است."
      ],
      mercurioSteps: [
        { step: "گام ۱ (1st step)", desc: "انتخاب گزینه Alta Solicitud در پرتال رسمی وزارت مهاجرت" },
        { step: "گام ۲ (2nd step)", desc: "احراز هویت امن با گواهی دیجیتال (Certificado Digital)" },
        { step: "گام ۳ (3rd step)", desc: "کلیک بر روی Solicitud (Inicial, Renovada o Prorrogada)" },
        { step: "گام ۴ (4th step)", desc: "تکمیل فیلدهای فرم دقیقاً مطابق مدل MI-T و الصاق ۲۴ سند پرونده" }
      ],
      subsections: [
        {
          heading: "💡 آیا ارزش دارد خودم از قبل برای گرفتن NIE اقدام کنم؟",
          content: "صادقانه بگوییم، خیر! اخذ نوبت NIE در اسپانیا مستلزم حضور در اداره پلیس و توجیه اداری دلایل است، در حالی که بلافاصله پس از ثبت سیستمی پرونده توسط وکیل، شماره NIE اختصاص داده می‌شود. توصیه می‌شود اسناد را با وکالت وکیل رسمی (با پکیج کامل همیاری ۵۳۰ یورویی) بارگذاری نمایید تا با هیچ تاخیری مواجه نشوید."
        }
      ],
      linksAndForms: [
        { label: "ورود به پرتال مرکوریو (Apply here)", type: "link" },
        { label: "ثبت تخصصی پرونده با بازبینی کامل وکیل (Apply with checkup for 530€)", type: "consult" }
      ]
    },
    {
      number: 11,
      title: "رزرو وقت انگشت‌نگاری پلیس و صدور کارت اقامت TIE",
      englishTitle: "Step 11. Police appointment & physical residence card (TIE)",
      summary: "پس از دریافت برگه تایید (CONCEDER)، رزرو نوبت Toma de Huella در اداره پلیس ملی، تکمیل فرم EX-17، پرداخت عوارض ۱۶.۰۸ یورویی و پیگیری پارت (Lote №).",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&auto=format&fit=crop&q=80",
      details: [
        "نوبت‌گیری در اداره پلیس منطقه‌ای که در آن گواهی سکونت شهرداری (Empadronado) دارید.",
        "هنگام رزرو نوبت، دسته TRÁMITES CUERPO NACIONAL DE POLICÍA و گزینه TOMA DE HUELLA, EXPEDICIÓN DE TARJETA را انتخاب فرمایید.",
        "مدارک لازم در روز انگشت‌نگاری: تاییدیه نوبت (Cita)، برگه موافقت اقامت (Resolución با عبارت CONCEDER)، دو نسخه فرم تکمیل‌شده EX-17، اصل پاسپورت و کپی صفحه اول، عکس پرسنلی ۳۲x۲۶ میلی‌متر، فیش پرداخت‌شده Tasa 790-012 به مبلغ ۱۶.۰۸ یورو و گواهی پادرون.",
        "پرداخت فیش عوارض: ساده‌ترین راه پرداخت نقدی در خودپرداز BBVA با اسکنر بارکد تا ساعت ۲۳ شب است.",
        "پیگیری آماده بودن کارت (Recogida de tarjeta): بررسی شماره پارت چاپ شده (Lote №) با پیگیری وضعیت اداره پلیس."
      ],
      bookingTips: [
        "۱. جستجوی نوبت‌های آزاد را از قبل و حین انتظار برای تاییدیه اقامت آغاز کنید (بررسی پرونده ممکن است بیش از ۲۰ روز کاری زمان ببرد).",
        "۲. ثبت‌نام در آدرس مسکن (Empadronamiento) را از قبل نهایی کنید؛ به قرارداد اجاره بلندمدت (حداقل ۳ تا ۶ ماه بسته به استان) نیاز است.",
        "۳. در صورت مواجهه با کمبود وقت در سامانه دولتی، از کانال‌ها و ربات‌های هشدار نوبت آزاد پلیس (TG Bot for booking in English & TG Channel) استفاده فرمایید."
      ],
      linksAndForms: [
        { label: "سامانه رزرو نوبت اداری پلیس (Website for appointments booking)", type: "link" },
        { label: "دانلود فرم رسمی EX-17 (EX17 questionnaire)", type: "download" },
        { label: "تولید فیش عوارض انگشت‌نگاری (Tasa 790-012 for fingerprints)", type: "download" }
      ]
    }
  ];

  // Helper to render the rich interactive content of any of the 11 steps
  const renderStepContent = (step: (typeof stepsList)[0], idx: number) => {
    const isStepDone = completedSteps.includes(idx);

    return (
      <div className="space-y-6">
        {/* Step Header info */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-150 pb-5">
          <div className="space-y-1">
            <span className="text-[10px] bg-indigo-50 text-indigo-700 font-mono font-black px-2 py-0.5 rounded">
              {step.englishTitle}
            </span>
            <h3 className="text-base md:text-lg font-black text-slate-900">
              {step.title}
            </h3>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">
              {step.summary}
            </p>
          </div>

          {/* Mark Complete Checkbox Button */}
          <button
            onClick={() => toggleStepCompleted(idx)}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 shrink-0 cursor-pointer ${
              isStepDone
                ? "bg-emerald-500 text-white shadow-emerald-100"
                : "bg-slate-100 hover:bg-slate-200 text-slate-800"
            }`}
          >
            <Check className="w-4 h-4" />
            <span>{isStepDone ? "این مرحله انجام شد ✓" : "علامت‌گذاری به عنوان تکمیل‌شده (Mark complete)"}</span>
          </button>
        </div>

        {/* Step Illustration */}
        <div className="relative rounded-2xl overflow-hidden h-48 md:h-56 border border-slate-200">
          <img
            src={step.image}
            alt={step.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
            <span className="text-xs text-white font-extrabold bg-slate-900/80 px-3 py-1 rounded-xl backdrop-blur-md">
              اسناد و ضوابط تاییدشده اداره مهاجرت اسپانیا (UGE-CE) سال ۲۰۲۶
            </span>
          </div>
        </div>

        {/* Detailed bullet guidelines */}
        <div className="space-y-3">
          <h4 className="font-extrabold text-sm text-slate-800 flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-600" />
            <span>دستورالعمل اجرایی و الزامات اسناد این مرحله:</span>
          </h4>

          <div className="space-y-2 text-xs font-semibold text-slate-600">
            {step.details.map((detail, dIdx) => (
              <div key={dIdx} className="flex items-start gap-2.5 bg-slate-50 p-3 rounded-xl border border-slate-150">
                <span className="text-emerald-600 font-bold mt-0.5">👉</span>
                <span className="leading-relaxed">{detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Subsections if present */}
        {step.subsections && step.subsections.length > 0 && (
          <div className="space-y-3 pt-2">
            {step.subsections.map((sub, sIdx) => (
              <div key={sIdx} className="bg-slate-50/80 p-4 rounded-2xl border border-slate-150 space-y-1.5">
                <h5 className="font-black text-xs text-slate-900">{sub.heading}</h5>
                <p className="text-[11px] text-slate-600 leading-relaxed font-semibold whitespace-pre-line">{sub.content}</p>
              </div>
            ))}
          </div>
        )}

        {/* Step 2: Sample Letter Showcase */}
        {step.sampleLetter && (
          <div className="bg-gradient-to-br from-indigo-950 to-slate-900 text-white p-5 rounded-2xl border border-indigo-500/30 space-y-3" dir="ltr">
            <div className="flex items-center justify-between border-b border-indigo-400/20 pb-2.5" dir="rtl">
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-amber-400" />
                <span className="font-black text-xs text-white">متن نمونه نامه رسمی کارفرما (The letter sample):</span>
              </div>
              <button
                onClick={() => handleCopySample(step.sampleLetter!)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-black px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedSample ? <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSample ? "کپی شد! ✓" : "کپی متن انگلیسی"}</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-200 font-mono leading-relaxed bg-black/30 p-3.5 rounded-xl border border-white/5 select-all">
              {step.sampleLetter}
            </p>
            <p className="text-[10px] text-slate-400 text-right" dir="rtl">
              💡 متن نامه باید روی سربرگ رسمی شرکت چاپ شده و به زبان اسپانیایی ترجمه خوارادو گردد.
            </p>
          </div>
        )}

        {/* Step 5: Insurance Companies */}
        {step.companies && step.companies.length > 0 && (
          <div className="space-y-3 pt-2">
            <h5 className="font-black text-xs text-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>شرکت‌های بیمه اسپانیایی مورد تایید سفارت و اداره مهاجرت (Popular Spanish insurance companies):</span>
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {step.companies.map((comp, cIdx) => (
                <div key={cIdx} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 space-y-2 flex flex-col justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <h6 className="font-black text-xs text-slate-900">{comp.name}</h6>
                      <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">
                        تاییدشده
                      </span>
                    </div>
                    <span className="text-[10px] text-indigo-700 font-bold block">{comp.highlight}</span>
                    <p className="text-[10px] text-slate-600 leading-relaxed font-semibold">{comp.details}</p>
                  </div>
                  {comp.contact && (
                    <a
                      href={`mailto:${comp.contact}?subject=Digital%20Nomad%20Spain%20Insurance%20Inquiry`}
                      className="bg-white hover:bg-slate-100 border border-slate-200 text-indigo-700 text-[10px] font-black py-1.5 px-2 rounded-xl text-center block"
                    >
                      ✉️ ایمیل صدور مستقیم: {comp.contact}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 7: ATM Instructions */}
        {step.atmInstructions && step.atmInstructions.length > 0 && (
          <div className="space-y-3 pt-2">
            <h5 className="font-black text-xs text-slate-800 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-red-600" />
              <span>راهنمای گام‌به‌گام پرداخت فیش در خودپردازهای اسپانیا (How to pay through an ATM):</span>
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {step.atmInstructions.map((atm, aIdx) => (
                <div key={aIdx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-xs text-slate-900 font-mono">👉 {atm.bank}</span>
                    <span className="text-[10px] text-slate-500 font-bold">{atm.method}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 text-[11px] font-mono text-indigo-700 font-bold text-left" dir="ltr">
                    {atm.path}
                  </div>
                  <p className="text-[10px] text-slate-500 font-semibold">{atm.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 8: Declaración de entrada locations */}
        {step.airportLocations && step.airportLocations.length > 0 && (
          <div className="space-y-3 pt-2">
            <h5 className="font-black text-xs text-slate-800 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>محل‌های دریافت اظهارنامه ورود (Declaración de entrada) ظرف ۷۲ ساعت پس از فرود:</span>
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {step.airportLocations.map((loc, lIdx) => (
                <div key={lIdx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1.5">
                  <h6 className="font-black text-xs text-slate-900">{loc.city}</h6>
                  <span className="text-[10px] text-indigo-700 font-bold block">{loc.location}</span>
                  <p className="text-[10px] text-slate-600 leading-relaxed font-semibold">{loc.instruction}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 9: Family Proof types */}
        {step.familyProofTypes && step.familyProofTypes.length > 0 && (
          <div className="space-y-3 pt-2">
            <h5 className="font-black text-xs text-slate-800 flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-600" />
              <span>انواع اثبات نسبت و شرایط همراهان (Proof of relation types):</span>
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {step.familyProofTypes.map((fam, fIdx) => (
                <div key={fIdx} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-1.5">
                  <h6 className="font-black text-xs text-slate-900">{fam.relation}</h6>
                  <p className="text-[10px] text-indigo-800 font-bold">{fam.documents}</p>
                  <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">{fam.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 10: Mercurio procedure */}
        {step.mercurioSteps && step.mercurioSteps.length > 0 && (
          <div className="space-y-3 pt-2">
            <h5 className="font-black text-xs text-slate-800 flex items-center gap-2">
              <Laptop className="w-4 h-4 text-indigo-600" />
              <span>مراحل بارگذاری آنلاین در سامانه وزارت مهاجرت (Mercurio Steps):</span>
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {step.mercurioSteps.map((mStep, mIdx) => (
                <div key={mIdx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-start gap-2">
                  <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                    {mIdx + 1}
                  </span>
                  <div>
                    <span className="font-black text-xs text-slate-900 block">{mStep.step}</span>
                    <span className="text-[10px] text-slate-600 font-semibold mt-0.5 block">{mStep.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 11: Fingerprints Booking Tips */}
        {step.bookingTips && step.bookingTips.length > 0 && (
          <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80 space-y-2">
            <h5 className="font-black text-xs text-amber-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>نکات و ترفندهای رزرو نوبت انگشت‌نگاری (Tips for appointment booking):</span>
            </h5>
            <div className="space-y-1.5 text-[11px] text-amber-950 font-semibold leading-relaxed">
              {step.bookingTips.map((tip, tIdx) => (
                <div key={tIdx} className="flex items-start gap-1.5">
                  <span>👉</span>
                  <span>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Useful links & Downloadable templates */}
        <div className="p-4 bg-slate-50/70 rounded-2xl border border-slate-150 space-y-3">
          <h5 className="font-black text-xs text-slate-800 flex items-center gap-1.5">
            <Download className="w-4 h-4 text-purple-600" />
            <span>فایل‌ها و پیوندهای کاربردی این مرحله (Links and forms):</span>
          </h5>

          <div className="flex flex-wrap gap-2 text-xs font-bold">
            {step.linksAndForms.map((link, lIdx) => (
              <button
                key={lIdx}
                onClick={() => {
                  if (link.type === "autofill") {
                    setIsAutoFillModalOpen(true);
                  } else if (link.type === "consult") {
                    setBookingExpert(caseManagers[0]);
                  } else {
                    alert(`عملیات: ${link.label} با موفقیت فراخوانی شد.`);
                  }
                }}
                className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 px-3.5 py-2 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer text-xs"
              >
                {link.type === "download" ? (
                  <Download className="w-3.5 h-3.5 text-indigo-600" />
                ) : link.type === "autofill" ? (
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                ) : link.type === "consult" ? (
                  <Calendar className="w-3.5 h-3.5 text-purple-600" />
                ) : (
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
                )}
                <span>{link.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#fcfdfd] rounded-[2.5rem] border border-slate-200/80 shadow-sm text-right overflow-hidden relative" dir="rtl">
      {/* Decorative Spanish Gradient Top Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-red-650 via-amber-400 to-red-650" />

      {/* --- TOP HEADER & ROLE SWITCHER --- */}
      <div className="p-6 md:p-8 bg-white border-b border-slate-100 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-750 border border-red-200/60 rounded-full text-xs font-black">
              <Sparkles className="w-3.5 h-3.5 text-red-600 animate-pulse" />
              <span>پرتال تخصصی پرونده ویزای دیجیتال نومد اسپانیا ۲۰۲۶ (Spain Digital Nomad Visa)</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span>پرونده مهاجرتی شما (Your Case)</span>
              <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200/70 px-2 py-0.5 rounded-lg font-black">
                آپدیت فوری ۲۰ فوریه ۲۰۲۶
              </span>
            </h2>
            <p className="text-xs text-slate-400 font-semibold leading-relaxed max-w-3xl">
              سامانه یکپارچه راهبری پرونده، مدیریت چک‌لیست ۲۴ سند، محاسبه حداقل درآمد طبق نرخ سال ۲۰۲۶، ترجمه قسم‌خورده و بارگذاری مستقیم در سامانه اداره مهاجرت تحت نظارت کارشناسان ارشد اسپانیایی.
            </p>
          </div>

          {/* User profile & Upgrade buttons matching Migrun top bar */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => {
                alert("پکیج همیاری VIP شامل نظارت وکیل، ترجمه قسم‌خورده و ثبت در پرتال مرکوریو برای شما فعال است.");
              }}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs font-black px-4 py-2.5 rounded-xl shadow-xs transition-all active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>ارتقای پکیج (Upgrade package)</span>
            </button>

            {/* Profile pill */}
            <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-2xl">
              <div className="w-7 h-7 rounded-full bg-blue-600 text-white text-[11px] font-black flex items-center justify-center">
                SM
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-slate-800 block leading-tight">saeed m.</span>
                <span className="text-[10px] text-slate-400 font-bold block">متقاضی اصلی</span>
              </div>
            </div>

            {/* Role Switcher (Applicant / Expert / Admin) as requested in Persian brief */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-black">
              <button
                onClick={() => setCurrentRole("applicant")}
                className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  currentRole === "applicant" ? "bg-white text-slate-900 shadow-xs" : "text-slate-500 hover:text-slate-850"
                }`}
                title="نمای متقاضی: بارگذاری مدارک و پیگیری مراحل"
              >
                متقاضی
              </button>
              <button
                onClick={() => setCurrentRole("expert")}
                className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  currentRole === "expert" ? "bg-white text-indigo-700 shadow-xs" : "text-slate-500 hover:text-slate-850"
                }`}
                title="نمای کارشناس: بررسی مدارک و یادداشت فنی"
              >
                کارشناس
              </button>
              <button
                onClick={() => setCurrentRole("admin")}
                className={`px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  currentRole === "admin" ? "bg-white text-red-700 shadow-xs" : "text-slate-500 hover:text-slate-850"
                }`}
                title="نمای مدیریت: آمار کامل پرونده‌ها و تنظیمات"
              >
                مدیر
              </button>
            </div>
          </div>
        </div>

        {/* --- VIEW TABS: Overview vs My steps (Matching screenshot 1 & 2 toggles) --- */}
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "overview"
                ? "bg-slate-900 text-white shadow-md shadow-slate-200"
                : "bg-slate-100 text-slate-600 hover:bg-slate-150"
            }`}
          >
            <Laptop className="w-4 h-4 text-amber-400" />
            <span>نمای کلی و مدارک (Overview)</span>
          </button>

          <button
            onClick={() => setActiveTab("steps")}
            className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "steps"
                ? "bg-slate-900 text-white shadow-md shadow-slate-200"
                : "bg-slate-100 text-slate-600 hover:bg-slate-150"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>مراحل گام‌به‌گام پرونده (My steps)</span>
            <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.2 rounded-full font-mono">11 گام</span>
          </button>

          <button
            onClick={() => setIsExportPdfModalOpen(true)}
            className="bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 shadow-xs cursor-pointer active:scale-95"
            title="خروجی PDF یا چاپ مستقیم چک‌لیست و وضعیت پرونده جهت وقت سفارت و کنسولگری"
          >
            <Printer className="w-4 h-4 text-amber-200" />
            <span>خروجی PDF مدارک برای سفارت (Export PDF)</span>
          </button>

          <button
            onClick={() => setIsAutoFillModalOpen(true)}
            className="mr-auto bg-gradient-to-r from-indigo-50 to-purple-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200/80 px-4 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>تکمیل خودکار فرم‌های رسمی (Auto-fill Forms)</span>
          </button>
        </div>
      </div>

      {/* --- ROLE BANNER IF NOT APPLICANT --- */}
      {currentRole !== "applicant" && (
        <div className="bg-amber-500/10 border-b border-amber-500/20 px-6 py-2.5 flex items-center justify-between text-xs font-black text-amber-900">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-600" />
            <span>
              {currentRole === "expert"
                ? "حالت کارشناس پرونده فعال است: می‌توانید مدارک بارگذاری‌شده را بررسی کرده، تایید کنید یا یادداشت اصلاحی ثبت نمایید."
                : "حالت مدیریت کل سامانه فعال است: دسترسی به پکیج‌ها، تخصیص کارشناس، گزارش‌های امنیتی و آمار متقاضیان."}
            </span>
          </div>
          <span className="text-[10px] bg-amber-200/60 text-amber-950 px-2 py-0.5 rounded font-mono">
            ROLE: {currentRole.toUpperCase()}
          </span>
        </div>
      )}

      {/* --- CONTENT AREA --- */}
      <div className="p-6 md:p-8 space-y-8">
        {/* ========================================================= */}
        {/* TAB 1: OVERVIEW & DOCUMENT MATRIX (MATCHING SCREENSHOT 1) */}
        {/* ========================================================= */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Requirements, Income Calculator, Dictionary, Guides */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Header Box (Matching screenshot top text) */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-slate-900 leading-snug">
                    Spain Digital Nomad Visa 2026: Requirements, Income & How to Apply
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    ویزای نومد دیجیتال و اقامت اسپانیا محبوب‌ترین مسیر مهاجرت برای کارکنان ریموت و فریلنسرهایی است که کارفرما یا مشتریان اصلی آنها خارج از اسپانیا هستند. در این پرونده، شما باید حداقل درآمد ناخالص ماهانه <strong className="text-slate-800 font-mono">€{calculatedTotalMonthlyIncome.toLocaleString()}</strong> را اثبات کنید.
                  </p>
                </div>

                <button
                  onClick={() => setActiveTab("steps")}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs py-3 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <span>مشاهده گام‌به‌گام مراحل و دستورالعمل‌ها (Go to my steps)</span>
                  <ArrowRight className="w-4 h-4 -scale-x-100" />
                </button>
              </div>

              {/* Dynamic Progress Bar Component inside Spain Digital Nomad Case Workspace */}
              <div className="bg-white p-5 rounded-3xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-xs font-black">
                      %
                    </span>
                    <div>
                      <h4 className="text-xs font-black text-slate-900">پیشرفت کل پرونده نومد</h4>
                      <p className="text-[10px] text-slate-400 font-bold">براساس مراحل انجام‌شده و مدارک آماده</p>
                    </div>
                  </div>
                  <span className="text-xs font-black font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-200/60">
                    {Math.round((completedSteps.length / 11) * 100)}% تکمیل
                  </span>
                </div>

                <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden p-0.5">
                  <div
                    className="h-full rounded-full transition-all duration-700 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600"
                    style={{ width: `${Math.max(5, (completedSteps.length / 11) * 100)}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                  <span>{completedSteps.length} از ۱۱ مرحله راهنما</span>
                  <button
                    onClick={() => {
                      setPdfExportMode("all");
                      setIsExportPdfModalOpen(true);
                    }}
                    className="text-rose-600 hover:text-rose-700 underline font-black flex items-center gap-1 cursor-pointer"
                  >
                    <Printer className="w-3 h-3" />
                    <span>خروجی PDF مدارک سفارت</span>
                  </button>
                </div>
              </div>

              {/* Main Requirements Checklist (Matching screenshot checklist) */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3">
                <h4 className="font-black text-xs text-slate-800 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>شرایط الزامی پرونده (Main requirements)</span>
                </h4>
                
                <div className="space-y-2 text-xs font-semibold text-slate-650">
                  <div className="flex items-start gap-2 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                    <span className="text-indigo-600 mt-0.5">✓</span>
                    <span>اثبات حداقل درآمد ماهانه ناخالص <strong className="font-mono text-slate-900">€{calculatedTotalMonthlyIncome.toLocaleString()}</strong> متناسب با تعداد افراد این پرونده.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                    <span className="text-indigo-600 mt-0.5">✓</span>
                    <span>سابقه دورکاری به مدت بیش از ۳ ماه برای شرکت خارجی یا مشتریان بین‌المللی.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                    <span className="text-indigo-600 mt-0.5">✓</span>
                    <span>شرکت کارفرما یا طرف قرارداد بیش از ۱ سال قبل به ثبت رسمی رسیده باشد.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                    <span className="text-indigo-600 mt-0.5">✓</span>
                    <span>مدرک دانشگاهی مرتبط یا حداقل ۳ سال سابقه کار حرفه‌ای مستند.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
                    <span className="text-indigo-600 mt-0.5">✓</span>
                    <span>پرداخت فیش عوارض دولتی Tasa 790-038 به ازای هر متقاضی (۷۳.۲۶ یورو).</span>
                  </div>
                </div>
              </div>

              {/* Warning Box: One mistake can cost months */}
              <div className="bg-gradient-to-br from-purple-50 via-indigo-50 to-pink-50 p-6 rounded-3xl border border-indigo-200/80 space-y-4">
                <div className="space-y-1">
                  <h4 className="font-black text-sm text-indigo-950 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-purple-600" />
                    <span>یک اشتباه کوچک می‌تواند ماه‌ها پرونده شما را معطل کند!</span>
                  </h4>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
                    یک کارشناس ارشد می‌تواند پیش از بارگذاری نهایی در اداره مهاجرت، تمامی قراردادها و استعلامات شما را ممیزی کرده و ریسک رد شدن را به صفر برساند.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    onClick={() => setBookingExpert(caseManagers[0])}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
                  >
                    انتخاب پکیج همیاری (Choose a package)
                  </button>
                  <button
                    onClick={() => setBookingExpert(caseManagers[1])}
                    className="bg-white hover:bg-slate-50 text-indigo-950 border border-indigo-200 text-xs font-black px-4 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    پرسش فوری از وکیل (Ask a question)
                  </button>
                </div>
              </div>

              {/* Visa at a glance (6 Mini Cards from Screenshot) */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3">
                <h4 className="font-black text-xs text-slate-800">
                  خلاصه ویزای نومد در یک نگاه (Visa at a glance)
                </h4>

                <div className="grid grid-cols-2 gap-3 text-right">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-150 space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-[10px] font-bold">زمان رسیدگی</span>
                    </div>
                    <span className="text-xs font-black text-slate-800 block">حدود ۲ تا ۲.۵ ماه</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-150 space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Euro className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-[10px] font-bold">هزینه‌های آماده‌سازی</span>
                    </div>
                    <span className="text-xs font-black text-slate-800 block">میانگین ۸۰۰ یورو</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-150 space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Calendar className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-[10px] font-bold">طول مدت مجوز اقامت</span>
                    </div>
                    <span className="text-xs font-black text-slate-800 block">تا ۳۶ ماه (۳ سال)</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-150 space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Laptop className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-[10px] font-bold">امکان اشتغال</span>
                    </div>
                    <span className="text-xs font-black text-slate-800 block">عمدتاً خارج از اسپانیا</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-150 space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Building className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-[10px] font-bold">اخذ پاسپورت اسپانیا</span>
                    </div>
                    <span className="text-xs font-black text-slate-800 block">پس از ۱۰ سال اقامت</span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-150 space-y-1">
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs">
                      <Users className="w-3.5 h-3.5 text-indigo-600" />
                      <span className="text-[10px] font-bold">الحاق خانواده</span>
                    </div>
                    <span className="text-xs font-black text-slate-800 block">اقدام همزمان مجاز است</span>
                  </div>
                </div>
              </div>

              {/* How to Apply (Option 1 vs Option 2 from Screenshot) */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
                <h4 className="font-black text-xs text-slate-800">
                  مسیرهای قانونی ثبت درخواست (How to apply?)
                </h4>

                {/* Option 1 */}
                <div className="border border-slate-150 rounded-2xl p-4 bg-slate-50/50 space-y-1.5">
                  <span className="text-[10px] bg-indigo-50 text-indigo-700 font-black px-2 py-0.5 rounded">
                    مسیر شماره ۱ (Option 1)
                  </span>
                  <h5 className="font-black text-xs text-slate-900">
                    اقدام از طریق کنسولگری اسپانیا در کشور محل اقامت
                  </h5>
                  <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                    در این حالت ویزای یک‌ساله به شما داده می‌شود که پس از ورود به اسپانیا می‌توانید آن را به کارت اقامت ۳ ساله تبدیل کنید.
                  </p>
                </div>

                {/* Option 2 */}
                <div className="border border-emerald-200/80 rounded-2xl p-4 bg-emerald-50/30 space-y-1.5">
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded">
                    مسیر شماره ۲ (Option 2 - توصیه شده و پرطرفدار)
                  </span>
                  <h5 className="font-black text-xs text-slate-900">
                    اقدام مستقیم از داخل خاک اسپانیا (حتی با ویزای توریستی شنگن)
                  </h5>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
                    در طول حضور قانونی در اسپانیا، می‌توانید مستقیماً برای کارت اقامت ۳ ساله بدون نیاز به خروج درخواست دهید که سپس برای ۲ سال دیگر نیز قابل تمدید است.
                  </p>
                </div>
              </div>

              {/* Income Requirements Calculator (Strictly following 2026 SMI formula) */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-xs text-slate-800 flex items-center gap-2">
                    <Euro className="w-4 h-4 text-emerald-600" />
                    <span>محاسبه‌گر دقیق درآمد نومد سال ۲۰۲۶ (Income requirements)</span>
                  </h4>
                  <span className="text-[10px] text-slate-400 font-mono">SMI 2026: €17,094/yr</span>
                </div>

                {/* Interactive member counters */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3">
                  {/* Main Applicant */}
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>متقاضی اصلی (۲۰۰٪ حداقل دستمزد اسپانیا):</span>
                    <span className="font-mono font-black text-slate-900">€2,849 / mo</span>
                  </div>

                  {/* Spouse Toggle */}
                  <div className="flex items-center justify-between text-xs font-semibold pt-2 border-t border-slate-200">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeSpouse}
                        onChange={(e) => setIncludeSpouse(e.target.checked)}
                        className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                      />
                      <span>همسر / پارتنر قانونی (+۷۵٪ حداقل دستمزد):</span>
                    </label>
                    <span className="font-mono font-black text-slate-900">
                      {includeSpouse ? "€1,068 / mo" : "€0"}
                    </span>
                  </div>

                  {/* Children Counter */}
                  <div className="flex items-center justify-between text-xs font-semibold pt-2 border-t border-slate-200">
                    <span>فرزندان زیر ۱۸ سال (+۲۵٪ حداقل دستمزد به ازای هر فرزند):</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setChildrenCount(Math.max(0, childrenCount - 1))}
                        className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-black cursor-pointer hover:bg-slate-100"
                      >
                        -
                      </button>
                      <span className="font-mono font-black text-slate-900 w-4 text-center">{childrenCount}</span>
                      <button
                        onClick={() => setChildrenCount(childrenCount + 1)}
                        className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-black cursor-pointer hover:bg-slate-100"
                      >
                        +
                      </button>
                      <span className="font-mono font-black text-slate-900 mr-2">
                        €{(childrenCount * childIncomePer).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Total Result */}
                  <div className="bg-slate-900 text-white p-3.5 rounded-xl flex items-center justify-between mt-2">
                    <span className="text-xs font-black">حداقل درآمد ناخالص موردنیاز پرونده شما:</span>
                    <span className="font-mono text-base font-black text-amber-400">
                      €{calculatedTotalMonthlyIncome.toLocaleString()} / mo
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 space-y-1 leading-relaxed font-semibold">
                  <p>
                    📌 برای هر متقاضی پرداخت فیش <strong>Tasa 790-038</strong> به ارزش <strong>€73.26</strong> الزامی است.
                  </p>
                  <p className="text-slate-400">
                    نمی‌دانید درآمد فریلنسری یا مالیاتی شما چگونه محاسبه خواهد شد؟ با کارشناسان ما مشورت نمایید.
                  </p>
                </div>
              </div>

              {/* Digital Nomad Dictionary (Collapsible from Screenshot) */}
              <div className="bg-white p-6 rounded-3xl border border-slate-200 space-y-3">
                <h4 className="font-black text-xs text-slate-800">
                  دیکشنری اصطلاحات کلیدی ویزای نومد (Digital Nomad dictionary)
                </h4>

                <div className="space-y-2 text-xs">
                  {[
                    {
                      id: "apostille",
                      term: "Apostille (آپوستیل لاهه)",
                      desc: "مهر رسمی تایید اصالت اسناد دولتی طبق کنوانسیون لاهه که برای مدارک عدم سوءپیشینه، مدارک تحصیلی و استعلام ثبتی شرکت الزامی است."
                    },
                    {
                      id: "jurado",
                      term: "Jurado translation (ترجمه قسم‌خورده)",
                      desc: "ترجمه رسمی توسط مترجمان رسمی مورد تایید وزارت امور خارجه اسپانیا (Traductor Jurado) که نیازی به تاییدیه مجدد ندارد."
                    },
                    {
                      id: "nie",
                      term: "NIE (شماره شناسایی اتباع خارجی)",
                      desc: "شماره منحصر‌به‌فرد مالیاتی و شناسایی که برای هر متقاضی خارجی صادر می‌شود و پیش‌نیاز امضای دیجیتال و دریافت خدمات در اسپانیا است."
                    },
                    {
                      id: "tie",
                      term: "TIE (کارت فیزیکی اقامت بیومتریک)",
                      desc: "کارت پلاستیکی تراشه‌دار عکس‌دار که پس از انگشت‌نگاری در اداره پلیس ملی اسپانیا به متقاضی اعطا می‌شود."
                    },
                    {
                      id: "tasa",
                      term: "Tasa 790-038 (فیش عوارض اداری)",
                      desc: "عوارض دولتی بررسی اولیه پرونده مهاجرتی که برای هر فرد ۷۳.۲۶ یورو بوده و باید قبل از ثبت سیستمی پرداخت شود."
                    },
                    {
                      id: "mercurio",
                      term: "Mercurio (پرتال تله‌ماتیک)",
                      desc: "سامانه بارگذاری آنلاین وزارت مهاجرت اسپانیا که وکلا و متقاضیان با گواهی دیجیتال اسناد را در آن ثبت می‌کنند."
                    }
                  ].map((item) => (
                    <div key={item.id} className="border border-slate-150 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setOpenDictItem(openDictItem === item.id ? null : item.id)}
                        className="w-full p-2.5 bg-slate-50 text-right flex items-center justify-between font-extrabold text-slate-850 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <span>{item.term}</span>
                        <span className="text-slate-400 text-xs">
                          {openDictItem === item.id ? "▲" : "▼"}
                        </span>
                      </button>
                      {openDictItem === item.id && (
                        <div className="p-3 bg-white text-[11px] text-slate-600 font-semibold leading-relaxed border-t border-slate-100">
                          {item.desc}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: 24 Documents Matrix (Matching Screenshot 1 & 2 Right Side) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Header Filter Tabs (In preparation vs Ready to apply) */}
              <div className="bg-white p-4.5 rounded-3xl border border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setDocCategoryTab("in_prep")}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        docCategoryTab === "in_prep"
                          ? "bg-slate-900 text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      <span>در حال آماده‌سازی (In preparation)</span>
                      <span className="mr-1.5 font-mono text-[11px] bg-white/20 text-white px-2 py-0.5 rounded-full">
                        {inPrepCount}
                      </span>
                    </button>

                    <button
                      onClick={() => setDocCategoryTab("ready")}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        docCategoryTab === "ready"
                          ? "bg-emerald-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      <span>آماده بارگذاری نهایی (Ready to apply)</span>
                      <span className="mr-1.5 font-mono text-[11px] bg-white/20 text-white px-2 py-0.5 rounded-full">
                        {readyCount}
                      </span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setPdfExportMode("all");
                        setIsExportPdfModalOpen(true);
                      }}
                      className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/80 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer"
                      title="دانلود چک‌لیست رسمی ۲۴ سند برای ارائه در روز مصاحبه سفارت"
                    >
                      <Download className="w-3.5 h-3.5 text-rose-600" />
                      <span>دانلود PDF مدارک سفارت</span>
                    </button>

                    <span className="text-[11px] text-slate-400 font-bold hidden sm:inline">
                      مجموع مدارک ثبت‌شده: ۲۴ سند
                    </span>
                  </div>
                </div>

                {/* Second Filter Bar (Translations, Family Members, Apostille, Unread) */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600">
                  {/* Translation dropdown */}
                  <select
                    value={translationFilter}
                    onChange={(e) => setTranslationFilter(e.target.value)}
                    className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-[11px] font-bold focus:outline-none cursor-pointer"
                  >
                    <option value="all">همه ترجمه‌ها (All translations)</option>
                    <option value="sworn">فقط ترجمه قسم‌خورده (Sworn)</option>
                    <option value="self">ترجمه ساده (Self-translated)</option>
                    <option value="autofill">تکمیل فرم (Auto-fill)</option>
                  </select>

                  {/* Family member dropdown */}
                  <select
                    value={familyFilter}
                    onChange={(e) => setFamilyFilter(e.target.value)}
                    className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-[11px] font-bold focus:outline-none cursor-pointer"
                  >
                    <option value="all">همه اعضای خانواده (All family members)</option>
                    <option value="main">متقاضی اصلی (Main applicant)</option>
                    <option value="spouse">همسر / پارتنر (Spouse/partner)</option>
                  </select>

                  {/* Apostille Toggle */}
                  <button
                    onClick={() => setApostilleOnly(!apostilleOnly)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer ${
                      apostilleOnly
                        ? "bg-amber-500 text-white border-amber-600"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    نیاز به آپوستیل (Apostille)
                  </button>

                  {/* Unread comments toggle */}
                  <button
                    onClick={() => setUnreadOnly(!unreadOnly)}
                    className={`px-3 py-1.5 rounded-xl border text-[11px] font-black transition-all cursor-pointer ${
                      unreadOnly
                        ? "bg-purple-600 text-white border-purple-700"
                        : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    دارای یادداشت کارشناس
                  </button>
                </div>
              </div>

              {/* Document Groups */}
              {["main_focus", "application_forms", "can_wait"].map((categoryKey) => {
                const groupDocs = filteredDocuments.filter((d) => d.category === categoryKey);
                if (groupDocs.length === 0) return null;

                const categoryLabels: Record<string, { fa: string; en: string; count: number }> = {
                  main_focus: { fa: "تمرکز و اولویت اصلی", en: "Main focus", count: 11 },
                  application_forms: { fa: "فرم‌های دولتی و اظهارنامه‌ها", en: "Application forms", count: 8 },
                  can_wait: { fa: "مدارک اولویت ثانویه", en: "Can wait", count: 5 }
                };

                const currentGroupInfo = categoryLabels[categoryKey];

                return (
                  <div key={categoryKey} className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-black text-slate-800">
                      <h4 className="flex items-center gap-2">
                        <span>{currentGroupInfo.fa}</span>
                        <span className="text-slate-400 font-mono text-[10px]">({currentGroupInfo.en})</span>
                      </h4>
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-mono text-[10px]">
                        {groupDocs.length} مورد
                      </span>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {groupDocs.map((doc) => (
                        <div
                          key={doc.id}
                          className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-sm transition-all space-y-3 flex flex-col justify-between"
                        >
                          {/* Card Top: Name & To-do badge */}
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h5 className="font-black text-xs text-slate-900 leading-snug">
                                  {doc.name}
                                </h5>
                                <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                                  {doc.persianName}
                                </p>
                              </div>

                              <button
                                onClick={() => handleToggleDocStatus(doc.id)}
                                className={`text-[10px] font-black px-2 py-1 rounded-lg shrink-0 cursor-pointer transition-all ${
                                  doc.status === "ready"
                                    ? "bg-emerald-500 text-white shadow-xs"
                                    : doc.status === "in_review"
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                }`}
                                title="کلیک برای تغییر وضعیت"
                              >
                                {doc.status === "ready" ? "تایید نهایی" : doc.status === "in_review" ? "در حال بررسی" : "To do"}
                              </button>
                            </div>

                            {/* Tags Bar (Member, Translation badge, Estimated days) */}
                            <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                              {/* Member Tag */}
                              <span className="inline-flex items-center gap-1 text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-black">
                                <Users className="w-2.5 h-2.5" />
                                <span>{doc.target === "main" ? "متقاضی اصلی" : "همسر/همراه"}</span>
                              </span>

                              {/* Apostille Tag */}
                              {doc.hasApostille && (
                                <span className="inline-flex items-center gap-1 text-[9px] bg-amber-50 text-amber-800 border border-amber-200/50 px-2 py-0.5 rounded font-black">
                                  <span>آپوستیل</span>
                                </span>
                              )}

                              {/* Translation Badge */}
                              <span className="inline-flex items-center gap-1 text-[9px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-black">
                                <span>
                                  {doc.translationType === "sworn"
                                    ? "ترجمه خوارادو"
                                    : doc.translationType === "self"
                                    ? "ترجمه ساده"
                                    : doc.translationType === "autofill"
                                    ? "فرم خودکار"
                                    : "بدون ترجمه"}
                                </span>
                              </span>

                              {/* Time badge */}
                              <span className="text-[9px] text-slate-400 font-mono font-bold">
                                {doc.estimatedDays} روز
                              </span>
                            </div>
                          </div>

                          {/* Card Bottom: File attachment, translation arrow & Upload Action */}
                          <div className="pt-2.5 border-t border-slate-100 space-y-2">
                            {/* File Status */}
                            {doc.fileName ? (
                              <div className="flex items-center justify-between text-[10px] bg-slate-50 p-2 rounded-xl border border-slate-150">
                                <div className="flex items-center gap-1.5 truncate">
                                  <FileCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span className="font-mono text-slate-700 font-bold truncate">
                                    {doc.fileName}
                                  </span>
                                </div>
                                <span className="text-slate-400 font-mono text-[9px] shrink-0">
                                  {doc.fileSize}
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                                <span className="flex items-center gap-1">
                                  <span>📎 ۰ پیوست</span>
                                </span>
                                <span className="font-mono text-[9px]">
                                  {doc.translationType === "sworn"
                                    ? "Original ➔ Sworn"
                                    : doc.translationType === "self"
                                    ? "Original ➔ Translation"
                                    : "Original"}
                                </span>
                              </div>
                            )}

                            {/* Expert Notes if present */}
                            {doc.expertNotes && (
                              <div className="bg-purple-50/60 p-2 rounded-lg border border-purple-100/80 text-[10px] text-purple-900 leading-relaxed font-semibold">
                                <span className="font-black text-purple-700 block">نکته کارشناس:</span>
                                {doc.expertNotes}
                              </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex items-center gap-2">
                              {doc.translationType === "autofill" ? (
                                <button
                                  onClick={() => setIsAutoFillModalOpen(true)}
                                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black text-[11px] py-1.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                                  <span>تکمیل هوشمند (Fill out)</span>
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleSimulateUpload(doc.id)}
                                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-[10px] py-1.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                                >
                                  <Upload className="w-3.5 h-3.5 text-slate-500" />
                                  <span>{doc.fileName ? "جایگزینی مدرک" : "بارگذاری فایل"}</span>
                                </button>
                              )}

                              {currentRole === "expert" && (
                                <button
                                  onClick={() => {
                                    const note = prompt("یادداشت یا دستور اصلاح به متقاضی:", doc.expertNotes || "");
                                    if (note !== null) {
                                      setDocuments((prev) =>
                                        prev.map((d) => (d.id === doc.id ? { ...d, expertNotes: note } : d))
                                      );
                                    }
                                  }}
                                  className="p-1.5 bg-purple-100 hover:bg-purple-200 text-purple-800 rounded-xl cursor-pointer"
                                  title="ثبت نظر کارشناس پرونده"
                                >
                                  <MessageSquare className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: MY STEPS & STEP-BY-STEP WORKFLOW (SCREENSHOT 2)    */}
        {/* ========================================================= */}
        {activeTab === "steps" && (
          <div className="space-y-8">
            {/* Top Document Preparation Header & Progress (Exact prompt layout) */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/90 shadow-xs space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-50 text-red-700 border border-red-200/60 rounded-full text-xs font-black">
                    <Sparkles className="w-3.5 h-3.5 text-red-600 animate-pulse" />
                    <span>فرایند ۱۱ مرحله‌ای مهاجرت به اسپانیا (Digital Nomad 2026)</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                    <span>Document preparation</span>
                    <span className="text-slate-400 font-normal text-sm md:text-base">/ آماده‌سازی مدارک پرونده</span>
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 font-semibold leading-relaxed">
                    Open a step to see the instructions, examples and links. Mark it complete when you finish it.
                  </p>
                  <p className="text-xs text-slate-400 font-semibold" dir="rtl">
                    برای مشاهده راهنما، نمونه مدارک و لینک‌های مرتبط هر مرحله را باز کنید و پس از انجام آن را تایید نمایید.
                  </p>
                </div>

                {/* Counter & View Switcher */}
                <div className="flex flex-col sm:items-end gap-3 shrink-0">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setPdfExportMode("all");
                        setIsExportPdfModalOpen(true);
                      }}
                      className="px-3 py-2 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white rounded-2xl text-xs font-black shadow-xs transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
                      title="خروجی PDF با قالب رسمی برای وقت سفارت یا مصاحبه کنسولگری"
                    >
                      <Printer className="w-3.5 h-3.5 text-amber-200" />
                      <span>خروجی PDF وقت سفارت</span>
                    </button>

                    <div className="inline-flex items-center gap-2.5 px-4 py-2 bg-slate-900 text-white rounded-2xl font-mono text-sm font-black shadow-xs">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>{completedSteps.length} of 11 completed</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-black border border-slate-200/70">
                    <button
                      onClick={() => setStepsViewMode("accordion")}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        stepsViewMode === "accordion"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      نمای بازشونده (Accordion)
                    </button>
                    <button
                      onClick={() => setStepsViewMode("focused")}
                      className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                        stepsViewMode === "focused"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      نمای سایدبار (Focused)
                    </button>
                  </div>
                </div>
              </div>

              {/* Dynamic Visual Progress Bar */}
              <div className="space-y-2.5 pt-2 bg-slate-50/80 p-4 rounded-2xl border border-slate-150">
                <div className="flex items-center justify-between text-xs font-black">
                  <span className="text-slate-700 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" />
                    <span>پیشرفت مراحل پرونده دیجیتال نومد:</span>
                  </span>
                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-slate-500 text-[11px]">({completedSteps.length} از ۱۱ مرحله تکمیل شده)</span>
                    <span className={`px-2 py-0.5 rounded-lg font-black text-xs ${
                      completedSteps.length === 11 
                        ? "bg-emerald-500 text-white shadow-xs"
                        : completedSteps.length > 5
                        ? "bg-indigo-600 text-white"
                        : "bg-amber-500 text-white"
                    }`}>
                      {Math.round((completedSteps.length / 11) * 100)}% تکمیل
                    </span>
                  </div>
                </div>

                <div className="w-full bg-slate-200/80 rounded-full h-3.5 p-0.5 overflow-hidden shadow-inner">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out shadow-xs ${
                      completedSteps.length === 11
                        ? "bg-gradient-to-r from-emerald-500 via-teal-400 to-green-500"
                        : completedSteps.length > 5
                        ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500"
                        : "bg-gradient-to-r from-amber-400 via-orange-500 to-red-500"
                    }`}
                    style={{ width: `${Math.max(4, (completedSteps.length / 11) * 100)}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] font-bold text-slate-500 font-mono">
                  <span>گام ۱: سوءپیشینه و قرارداد</span>
                  <span className="text-slate-600 font-bold hidden sm:inline">
                    {completedSteps.length === 11 
                      ? "🎉 تمام مراحل تکمیل شد! آماده وقت مصاحبه کنسولگری"
                      : `${11 - completedSteps.length} مرحله باقی‌مانده تا تکمیل پرونده`}
                  </span>
                  <span>گام ۱۱: کارت فیزیکی TIE</span>
                </div>
              </div>
            </div>

            {/* ACCORDION VIEW: All 11 steps expandable in place */}
            {stepsViewMode === "accordion" && (
              <div className="space-y-4">
                {stepsList.map((st, idx) => {
                  const isExpanded = expandedStepIndexes.includes(idx);
                  const isDone = completedSteps.includes(idx);

                  return (
                    <div
                      key={idx}
                      className={`bg-white rounded-3xl border transition-all overflow-hidden ${
                        isExpanded
                          ? "border-indigo-300 shadow-md ring-1 ring-indigo-200/60"
                          : isDone
                          ? "border-emerald-200/80 bg-emerald-50/20"
                          : "border-slate-200 hover:border-slate-300 shadow-xs"
                      }`}
                    >
                      {/* Accordion Step Header */}
                      <div
                        onClick={() => toggleStepExpand(idx)}
                        className="p-5 md:p-6 flex items-center justify-between gap-4 cursor-pointer select-none bg-white hover:bg-slate-50/50 transition-colors"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {/* Checkbox */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleStepCompleted(idx);
                            }}
                            className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                              isDone
                                ? "bg-emerald-500 text-white shadow-xs"
                                : "border-2 border-slate-300 hover:border-emerald-500 text-transparent"
                            }`}
                            title={isDone ? "لغو تکمیل" : "علامت‌گذاری به عنوان تکمیل‌شده"}
                          >
                            <Check className="w-4 h-4 stroke-[3]" />
                          </button>

                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono font-black text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded">
                                Step {idx + 1}
                              </span>
                              {isDone && (
                                <span className="text-[10px] font-black text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded">
                                  تکمیل شد ✓
                                </span>
                              )}
                            </div>
                            <h4 className="text-sm md:text-base font-black text-slate-900 truncate mt-1">
                              {st.englishTitle}
                            </h4>
                            <p className="text-xs text-slate-500 font-semibold truncate mt-0.5">
                              {st.title}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
                            {isExpanded ? "بستن راهنما" : "مشاهده راهنما و مدارک"}
                          </span>
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${
                              isExpanded ? "bg-slate-900 text-white rotate-180" : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </div>
                        </div>
                      </div>

                      {/* Accordion Expanded Body */}
                      {isExpanded && (
                        <div className="p-6 md:p-8 border-t border-slate-150 bg-slate-50/40">
                          {renderStepContent(st, idx)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* FOCUSED SPLIT VIEW: Left Navigation + Right Detail Card */}
            {stepsViewMode === "focused" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Steps Navigation Sidebar */}
                <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-slate-200 space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] bg-red-50 text-red-700 font-black px-2 py-0.5 rounded">
                      فهرست مراحل
                    </span>
                    <h3 className="text-base font-black text-slate-900">
                      راهنمای گام‌به‌گام (Step-by-step guide)
                    </h3>
                    <p className="text-[11px] text-slate-400 font-bold">
                      تکمیل‌شده: {completedSteps.length} از ۱۱ مرحله
                    </p>
                  </div>

                  {/* Step items vertical list */}
                  <div className="space-y-1.5 pt-2">
                    {stepsList.map((st, idx) => {
                      const isCurrent = selectedStepIndex === idx;
                      const isDone = completedSteps.includes(idx);

                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedStepIndex(idx)}
                          className={`w-full p-3 rounded-2xl text-right transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                            isCurrent
                              ? "bg-slate-900 text-white shadow-md shadow-slate-200"
                              : isDone
                              ? "bg-emerald-50/60 text-slate-800 hover:bg-emerald-100/50"
                              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          <div className="flex items-center gap-2 truncate">
                            <span
                              className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${
                                isCurrent
                                  ? "bg-amber-400 text-slate-950"
                                  : isDone
                                  ? "bg-emerald-500 text-white"
                                  : "bg-slate-200 text-slate-600"
                              }`}
                            >
                              {isDone ? "✓" : idx + 1}
                            </span>
                            <span className="text-xs font-black truncate">{st.title}</span>
                          </div>
                          <span
                            className={`text-[10px] font-mono shrink-0 ${
                              isCurrent ? "text-amber-300" : "text-slate-400"
                            }`}
                          >
                            گام {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Verified Attorneys Banner */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-2 mt-4 text-center">
                    <span className="text-[10px] text-amber-500 block">★★★★★ ۵/۵ رضایت متقاضیان</span>
                    <p className="text-[11px] font-extrabold text-slate-800">
                      بانک اطلاعات کارشناسان و وکلای تاییدشده اسپانیا
                    </p>
                    <button
                      onClick={() => setBookingExpert(caseManagers[0])}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-black py-2 rounded-xl transition-all cursor-pointer"
                    >
                      گفتگو درباره پرونده با کارشناس
                    </button>
                  </div>
                </div>

                {/* Right Detailed Step Content View */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 space-y-6">
                    {renderStepContent(stepsList[selectedStepIndex], selectedStepIndex)}

                    {/* Step Navigation Controls */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                      <button
                        onClick={() => setSelectedStepIndex(Math.max(0, selectedStepIndex - 1))}
                        disabled={selectedStepIndex === 0}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          selectedStepIndex === 0
                            ? "opacity-30 cursor-not-allowed text-slate-400"
                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                        }`}
                      >
                        گام قبلی
                      </button>

                      <span className="text-xs font-black text-slate-400 font-mono">
                        {selectedStepIndex + 1} / {stepsList.length}
                      </span>

                      <button
                        onClick={() => setSelectedStepIndex(Math.min(stepsList.length - 1, selectedStepIndex + 1))}
                        disabled={selectedStepIndex === stepsList.length - 1}
                        className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                          selectedStepIndex === stepsList.length - 1
                            ? "opacity-30 cursor-not-allowed text-slate-400"
                            : "bg-slate-900 text-white hover:bg-slate-800"
                        }`}
                      >
                        گام بعدی
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Case Managers Team Section (Matching Screenshot Profiles) */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] bg-red-50 text-red-700 font-black px-2 py-0.5 rounded">
                    تیم حقوقی و راهبران بین‌المللی
                  </span>
                  <h3 className="text-base font-black text-slate-900">
                    مدیران و کارشناسان ارشد پرونده (Verified Spanish Case Managers)
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-bold">
                  بیش از ۱,۲۰۰ پرونده موفق ثبت‌شده
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {caseManagers.map((mgr) => (
                  <div
                    key={mgr.id}
                    className="bg-slate-50/70 hover:bg-slate-50 p-4.5 rounded-2xl border border-slate-200/80 transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={mgr.avatar}
                          alt={mgr.name}
                          className="w-13 h-13 rounded-full object-cover border-2 border-white shadow-xs"
                        />
                        <div>
                          <h4 className="font-black text-sm text-slate-900 flex items-center gap-1.5">
                            <span>{mgr.name}</span>
                            <span>{mgr.flag}</span>
                          </h4>
                          <span className="text-[11px] text-indigo-600 font-bold block">
                            {mgr.title}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold block">
                            {mgr.country}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
                        {mgr.bio}
                      </p>

                      <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 pt-1 border-t border-slate-150">
                        <span>تسلط: {mgr.languages.join("، ")}</span>
                        <span className="text-emerald-700 font-mono font-black">{mgr.successRate} موفقیت</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setBookingExpert(mgr)}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                    >
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      <span>رزرو مشاوره ۳۰ دقیقه‌ای با {mgr.name.split(" ")[0]}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* MODAL 1: CONSULTATION BOOKING MODAL                      */}
      {/* ========================================================= */}
      <AnimatePresence>
        {bookingExpert && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 md:p-8 text-right space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={bookingExpert.avatar}
                    alt={bookingExpert.name}
                    className="w-10 h-10 rounded-full object-cover border"
                  />
                  <div>
                    <h4 className="font-black text-sm text-slate-900">
                      رزرو جلسه تخصصی با {bookingExpert.name} {bookingExpert.flag}
                    </h4>
                    <span className="text-[11px] text-slate-400 font-bold">{bookingExpert.title}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setBookingExpert(null);
                    setBookingSuccess(false);
                  }}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {bookingSuccess ? (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-xl">
                    ✓
                  </div>
                  <h4 className="font-black text-base text-slate-900">جلسه مشاوره با موفقیت ثبت شد!</h4>
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                    لینک ورود به جلسه گوگل میت در تاریخ {bookingDate} ساعت {bookingTime} به ایمیل متقاضی (iranianaustria@gmail.com) ارسال گردید.
                  </p>
                  <button
                    onClick={() => {
                      setBookingExpert(null);
                      setBookingSuccess(false);
                    }}
                    className="bg-slate-900 text-white text-xs font-black px-6 py-2.5 rounded-xl cursor-pointer"
                  >
                    بستن پنجره
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                    در این جلسه اختصاصی ۳۰ دقیقه‌ای، مدارک شغلی، سوابق قراردادهای دورکاری و میزان دقیق مالیات اسپانیا متناسب با پرونده شما به طور جامع بازبینی خواهد شد.
                  </p>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-750 block">انتخاب روز جلسه:</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full text-xs font-bold p-3 rounded-xl border border-slate-200 bg-slate-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-750 block">انتخاب ساعت مشاوره (به وقت اسپانیا):</label>
                    <div className="grid grid-cols-3 gap-2 text-xs font-mono font-bold">
                      {["10:00 CEST", "11:30 CEST", "15:00 CEST", "16:30 CEST", "18:00 CEST"].map((tm) => (
                        <button
                          key={tm}
                          onClick={() => setBookingTime(tm)}
                          className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                            bookingTime === tm
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          {tm}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setBookingSuccess(true);
                      if (onPointsAdded) {
                        onPointsAdded(40, "رزرو موفق جلسه مشاوره پرونده نومد دیجیتال");
                      }
                    }}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs py-3 rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    تایید نهایی و ثبت جلسه مشاوره
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* MODAL 2: AUTO-FILL OFFICIAL FORMS ENGINE                 */}
      {/* ========================================================= */}
      <AnimatePresence>
        {isAutoFillModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 md:p-8 text-right space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-black">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>موتور هوشمند تولید اسناد رسمی اسپانیا</span>
                  </div>
                  <h3 className="text-base md:text-lg font-black text-slate-900">
                    تکمیل خودکار فرم‌های دولتی (Auto-fill official forms)
                  </h3>
                </div>

                <button
                  onClick={() => setIsAutoFillModalOpen(false)}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                مشخصات شغلی و هویتی خود را یک‌بار در فرم زیر درج فرمایید. سیستم هوشمند پورتال بلافاصله فرم‌های رسمی <strong>MI-T</strong>، <strong>اظهارنامه عدم سوءپیشینه ۵ ساله</strong> و <strong>تعهدنامه بیمه Autónomo</strong> را با رعایت اصول اداری مادرید صادر و آماده چاپ می‌نماید.
              </p>

              <form onSubmit={handleTriggerAutoFill} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-extrabold text-slate-600 block">نام و نام خانوادگی به لاتین:</label>
                    <input
                      type="text"
                      value={autoFillData.fullName}
                      onChange={(e) => setAutoFillData({ ...autoFillData, fullName: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-extrabold text-slate-600 block">شماره گذرنامه (Passport):</label>
                    <input
                      type="text"
                      value={autoFillData.passportNumber}
                      onChange={(e) => setAutoFillData({ ...autoFillData, passportNumber: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-extrabold text-slate-600 block">نام شرکت کارفرما یا مشتری اصلی:</label>
                    <input
                      type="text"
                      value={autoFillData.employerName}
                      onChange={(e) => setAutoFillData({ ...autoFillData, employerName: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-extrabold text-slate-600 block">کشور محل ثبت شرکت کارفرما:</label>
                    <input
                      type="text"
                      value={autoFillData.employerCountry}
                      onChange={(e) => setAutoFillData({ ...autoFillData, employerCountry: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-extrabold text-slate-600 block">عنوان شغلی دورکاری:</label>
                    <input
                      type="text"
                      value={autoFillData.jobTitle}
                      onChange={(e) => setAutoFillData({ ...autoFillData, jobTitle: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-extrabold text-slate-600 block">دستمزد ناخالص ماهانه به یورو (€):</label>
                    <input
                      type="number"
                      value={autoFillData.monthlySalary}
                      onChange={(e) => setAutoFillData({ ...autoFillData, monthlySalary: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold font-mono"
                    />
                  </div>
                </div>

                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200/60 text-[11px] text-amber-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>کلیه اطلاعات طبق الزامات ماده ۴۵ قانون استارتاپ‌های اسپانیا (Ley de Startups 28/2022) اعتبارسنجی می‌شوند.</span>
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAutoFillModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs px-6 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Printer className="w-4 h-4" />
                    <span>تولید و اعتبارسنجی تمام فرم‌های دولتی</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {/* --- PDF EXPORT MODAL & CONSULATE PRINT PREVIEW --- */}
        {isExportPdfModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden my-6 text-right"
              dir="rtl"
            >
              {/* Modal Top Banner (Screen display) */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-800">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 text-[11px] font-black border border-red-500/30">
                    <Printer className="w-3.5 h-3.5 text-red-400" />
                    <span>نسخه چاپی و خروجی رسمی PDF جهت ارائه به سفارت / کنسولگری اسپانیا</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white">
                    چک‌لیست مدارک تاییدشده پرونده ویزای دیجیتال نومد ۲۰۲۶ (Document Checklist Export)
                  </h3>
                  <p className="text-xs text-slate-400 font-semibold">
                    این سند به عنوان برگه پیش‌بررسی مدارک رسمی (Dossier Checklist) در روز مصاحبه کنسولگری یا الصاق به پرونده UGE-CE کاربرد دارد.
                  </p>
                </div>

                <button
                  onClick={() => setIsExportPdfModalOpen(false)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="بستن پنجره"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Controls bar: Filter selection & Print trigger */}
              <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-600">دامنه خروجی مدارک:</span>
                  <button
                    onClick={() => setPdfExportMode("all")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      pdfExportMode === "all"
                        ? "bg-slate-900 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    همه مدارک و ۱۱ مرحله (۲۴ سند)
                  </button>
                  <button
                    onClick={() => setPdfExportMode("completed_only")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      pdfExportMode === "completed_only"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    فقط مراحل تکمیل‌شده ({completedSteps.length} مرحله)
                  </button>
                  <button
                    onClick={() => setPdfExportMode("ready_docs")}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      pdfExportMode === "ready_docs"
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    فقط اسناد آماده بارگذاری ({readyCount} مدرک)
                  </button>
                </div>

                <div className="flex items-center gap-2 mr-auto">
                  <button
                    onClick={() => {
                      const printContents = document.getElementById("consulate-pdf-printable-area")?.innerHTML;
                      if (!printContents) return;
                      const printWindow = window.open("", "_blank");
                      if (printWindow) {
                        printWindow.document.write(`
                          <!DOCTYPE html>
                          <html dir="rtl" lang="fa">
                            <head>
                              <title>Spain Digital Nomad Visa 2026 - Official Consulate Document Checklist</title>
                              <meta charset="utf-8" />
                              <style>
                                body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 20px; color: #0f172a; line-height: 1.5; }
                                table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 11px; }
                                th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: right; }
                                th { background-color: #f1f5f9; font-weight: bold; }
                                .badge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: bold; }
                                .badge-success { background: #dcfce7; color: #166534; }
                                .badge-warning { background: #fef3c7; color: #92400e; }
                                .badge-info { background: #e0e7ff; color: #3730a3; }
                                .header { border-bottom: 2px solid #dc2626; padding-bottom: 15px; margin-bottom: 15px; }
                                .meta-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; font-size: 11px; margin-bottom: 15px; background: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0; }
                                .text-left { text-align: left; }
                                .footer { margin-top: 25px; border-top: 1px solid #e2e8f0; padding-top: 10px; font-size: 10px; color: #64748b; display: flex; justify-content: space-between; }
                                @media print {
                                  @page { margin: 15mm; size: A4; }
                                  body { margin: 0; }
                                }
                              </style>
                            </head>
                            <body>
                              ${printContents}
                              <script>
                                window.onload = function() {
                                  window.print();
                                }
                              </script>
                            </body>
                          </html>
                        `);
                        printWindow.document.close();
                      }
                    }}
                    className="bg-red-650 hover:bg-red-700 text-white font-black text-xs px-5 py-2.5 rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    <Printer className="w-4 h-4" />
                    <span>چاپ یا ذخیره PDF (Print / Save as PDF)</span>
                  </button>

                  <button
                    onClick={() => {
                      // Text / CSV data download alternative
                      const checklistLines = [
                        "Spain Digital Nomad Visa 2026 - Document Checklist",
                        `Applicant: ${pdfApplicantName} | Passport: ${pdfPassportNo}`,
                        `Generated: ${new Date().toLocaleDateString('fa-IR')} | Status: ${completedSteps.length} of 11 steps completed (${Math.round((completedSteps.length / 11) * 100)}%)`,
                        "--------------------------------------------------",
                        ...documents.map((d, i) => `${i + 1}. [${d.status === 'ready' ? 'READY' : 'TODO'}] ${d.persianName} (${d.name}) - Translation: ${d.translationType} - Apostille: ${d.hasApostille ? 'YES' : 'NO'}`)
                      ].join("\n");
                      const blob = new Blob([checklistLines], { type: "text/plain;charset=utf-8" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = `spain-nomad-checklist-${pdfPassportNo}.txt`;
                      a.click();
                    }}
                    className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                    title="دانلود فایل خلاصه متنی"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>فایل متنی</span>
                  </button>
                </div>
              </div>

              {/* Editable Applicant Dossier Metadata Fields */}
              <div className="p-4 sm:p-5 bg-white border-b border-slate-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-right">
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold text-slate-500">نام کامل متقاضی (Applicant Name):</label>
                  <input
                    type="text"
                    value={pdfApplicantName}
                    onChange={(e) => setPdfApplicantName(e.target.value)}
                    className="w-full text-xs font-bold p-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold text-slate-500">شماره گذرنامه (Passport No):</label>
                  <input
                    type="text"
                    value={pdfPassportNo}
                    onChange={(e) => setPdfPassportNo(e.target.value)}
                    className="w-full text-xs font-mono font-bold p-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold text-slate-500">کنسولگری / مرجع هدف:</label>
                  <input
                    type="text"
                    value={pdfTargetConsulate}
                    onChange={(e) => setPdfTargetConsulate(e.target.value)}
                    className="w-full text-xs font-bold p-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-extrabold text-slate-500">تاریخ وقت مصاحبه یا ارسال:</label>
                  <input
                    type="date"
                    value={pdfAppointmentDate}
                    onChange={(e) => setPdfAppointmentDate(e.target.value)}
                    className="w-full text-xs font-mono font-bold p-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              {/* Printable Dossier Preview Section */}
              <div className="p-6 max-h-[55vh] overflow-y-auto bg-slate-100/60" id="consulate-pdf-container">
                <div
                  id="consulate-pdf-printable-area"
                  className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm max-w-3xl mx-auto space-y-6 text-slate-900"
                >
                  {/* Formal Printable Header with Spanish Coat of Arms colors */}
                  <div className="header border-b-2 border-red-600 pb-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1 text-right">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">🇪🇸</span>
                          <span className="text-xs font-black tracking-widest text-red-650 uppercase font-mono">
                            Kingdom of Spain / Reino de España
                          </span>
                        </div>
                        <h2 className="text-lg font-black text-slate-900">
                          پرونده مهاجرتی ویزای اقامت دورکاری (Ley 28/2022 de Startups)
                        </h2>
                        <p className="text-xs text-slate-500 font-bold">
                          چک‌لیست رسمی و تطبیق اسناد جهت مصاحبه سفارت و بارگذاری در سامانه UGE-CE سال ۲۰۲۶
                        </p>
                      </div>

                      <div className="text-left font-mono shrink-0 space-y-1">
                        <span className="inline-block px-2.5 py-1 bg-red-100 text-red-800 rounded font-black text-xs">
                          DOSSIER #DNV-2026-ES
                        </span>
                        <div className="text-[10px] text-slate-400 font-bold">
                          Date: {new Date().toLocaleDateString('en-GB')}
                        </div>
                      </div>
                    </div>

                    {/* Applicant & Case Metadata Table */}
                    <div className="meta-grid grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block font-bold">نام متقاضی:</span>
                        <strong className="text-slate-900">{pdfApplicantName}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-bold">شماره پاسپورت:</span>
                        <strong className="font-mono text-slate-900">{pdfPassportNo}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-bold">حداقل درآمد ناخالص اثبات‌شده:</span>
                        <strong className="font-mono text-emerald-700">€{calculatedTotalMonthlyIncome.toLocaleString()} / ماه</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block font-bold">کنسولگری هدف:</span>
                        <strong className="text-slate-800 text-[11px] truncate block">{pdfTargetConsulate}</strong>
                      </div>
                    </div>

                    {/* Progress summary bar in print */}
                    <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-center justify-between text-xs font-bold text-indigo-950">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>وضعیت کلی پرونده: {completedSteps.length} از ۱۱ مرحله تکمیل شده</span>
                      </div>
                      <span className="font-mono font-black text-indigo-700">
                        پیشرفت: {Math.round((completedSteps.length / 11) * 100)}%
                      </span>
                    </div>
                  </div>

                  {/* Section 1: Eleven Steps Execution State */}
                  {(pdfExportMode === "all" || pdfExportMode === "completed_only") && (
                    <div className="space-y-3">
                      <h3 className="font-black text-xs text-slate-900 uppercase tracking-wide border-r-2 border-red-600 pr-2">
                        ۱. وضعیت مراحل ۱۱ گانه قانونی (11 Legal Steps Progress):
                      </h3>
                      <table className="w-full border-collapse border border-slate-200 text-xs text-right">
                        <thead>
                          <tr className="bg-slate-100 text-slate-700 font-black text-[11px]">
                            <th className="border border-slate-200 p-2 text-center w-12">#</th>
                            <th className="border border-slate-200 p-2">عنوان مرحله</th>
                            <th className="border border-slate-200 p-2">دستورالعمل و الزامات کلیدی</th>
                            <th className="border border-slate-200 p-2 text-center w-28">وضعیت</th>
                          </tr>
                        </thead>
                        <tbody>
                          {stepsList
                            .filter((_, idx) => pdfExportMode === "all" || completedSteps.includes(idx))
                            .map((st) => {
                              const stepIdx = st.number - 1;
                              const isDone = completedSteps.includes(stepIdx);
                              return (
                                <tr key={st.number} className={isDone ? "bg-emerald-50/20" : "bg-white"}>
                                  <td className="border border-slate-200 p-2 text-center font-mono font-black text-slate-600">
                                    {st.number}
                                  </td>
                                  <td className="border border-slate-200 p-2">
                                    <div className="font-black text-slate-900 text-[11px]">{st.title}</div>
                                    <div className="font-mono text-[9px] text-slate-400 font-semibold">{st.englishTitle}</div>
                                  </td>
                                  <td className="border border-slate-200 p-2 text-[10px] text-slate-600 leading-relaxed font-semibold">
                                    {st.summary}
                                  </td>
                                  <td className="border border-slate-200 p-2 text-center">
                                    {isDone ? (
                                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800">
                                        تکمیل شده ✓
                                      </span>
                                    ) : (
                                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                                        در دست اقدام
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Section 2: Complete 24 Documents Matrix */}
                  <div className="space-y-3 pt-2">
                    <h3 className="font-black text-xs text-slate-900 uppercase tracking-wide border-r-2 border-indigo-600 pr-2">
                      ۲. چک‌لیست ۲۴ سند رسمی پرونده (Official 24 Documents Checklist):
                    </h3>
                    <table className="w-full border-collapse border border-slate-200 text-xs text-right">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-black text-[11px]">
                          <th className="border border-slate-200 p-2 text-center w-10">ردیف</th>
                          <th className="border border-slate-200 p-2">نام سند (انگلیسی / فارسی)</th>
                          <th className="border border-slate-200 p-2 text-center w-24">نوع ترجمه</th>
                          <th className="border border-slate-200 p-2 text-center w-20">آپوستیل</th>
                          <th className="border border-slate-200 p-2 text-center w-24">وضعیت</th>
                        </tr>
                      </thead>
                      <tbody>
                        {documents
                          .filter((d) => pdfExportMode !== "ready_docs" || d.status === "ready")
                          .map((doc, idx) => {
                            const isReady = doc.status === "ready";
                            const transLabel = 
                              doc.translationType === "sworn" ? "قسم‌خورده (Jurado)" :
                              doc.translationType === "self" ? "ساده / انگلیسی" :
                              doc.translationType === "autofill" ? "فرم رسمی" : "بدون نیاز";

                            return (
                              <tr key={doc.id} className={isReady ? "bg-emerald-50/30" : "bg-white"}>
                                <td className="border border-slate-200 p-2 text-center font-mono text-[10px] text-slate-500">
                                  {idx + 1}
                                </td>
                                <td className="border border-slate-200 p-2">
                                  <div className="font-black text-slate-800 text-[11px]">{doc.persianName}</div>
                                  <div className="font-mono text-[9px] text-slate-400 font-bold">{doc.name}</div>
                                  {doc.expertNotes && (
                                    <div className="text-[9px] text-purple-700 font-semibold mt-0.5">
                                      * {doc.expertNotes}
                                    </div>
                                  )}
                                </td>
                                <td className="border border-slate-200 p-2 text-center text-[10px] font-bold text-slate-600">
                                  {transLabel}
                                </td>
                                <td className="border border-slate-200 p-2 text-center text-[10px] font-bold">
                                  {doc.hasApostille ? (
                                    <span className="text-amber-700 font-black">الزامی (Apostille)</span>
                                  ) : (
                                    <span className="text-slate-400">-</span>
                                  )}
                                </td>
                                <td className="border border-slate-200 p-2 text-center">
                                  {isReady ? (
                                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-black bg-emerald-100 text-emerald-800">
                                      آماده بارگذاری ✓
                                    </span>
                                  ) : (
                                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                                      در حال تهیه
                                    </span>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                      </tbody>
                    </table>
                  </div>

                  {/* Official Footer Verification */}
                  <div className="border-t border-slate-200 pt-4 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-400 font-semibold gap-2">
                    <div>
                      <span>سامانه مستقل راهبری پرونده مهاجرتی اسپانیانشین ۲۰۲۶</span>
                      <span className="mx-2">|</span>
                      <span>مطابق با ضوابط بخشنامه رسمی وزارت مهاجرت و تامین اجتماعی اسپانیا (MISSM)</span>
                    </div>
                    <div className="font-mono text-left" dir="ltr">
                      Digital Verification Code: ES-{Math.random().toString(36).substring(2, 9).toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsExportPdfModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  بستن
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const printContents = document.getElementById("consulate-pdf-printable-area")?.innerHTML;
                    if (!printContents) return;
                    const printWindow = window.open("", "_blank");
                    if (printWindow) {
                      printWindow.document.write(`
                        <!DOCTYPE html>
                        <html dir="rtl" lang="fa">
                          <head>
                            <title>Spain Digital Nomad Visa 2026 - Official Consulate Document Checklist</title>
                            <meta charset="utf-8" />
                            <style>
                              body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; margin: 20px; color: #0f172a; line-height: 1.5; }
                              table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 11px; }
                              th, td { border: 1px solid #cbd5e1; padding: 7px 9px; text-align: right; }
                              th { background-color: #f1f5f9; font-weight: bold; }
                              .header { border-bottom: 2px solid #dc2626; padding-bottom: 15px; margin-bottom: 15px; }
                              .meta-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; font-size: 11px; margin-bottom: 15px; background: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0; }
                              .text-left { text-align: left; }
                              @media print {
                                @page { margin: 15mm; size: A4; }
                                body { margin: 0; }
                              }
                            </style>
                          </head>
                          <body>
                            ${printContents}
                            <script>
                              window.onload = function() {
                                window.print();
                              }
                            </script>
                          </body>
                        </html>
                      `);
                      printWindow.document.close();
                    }
                  }}
                  className="bg-red-650 hover:bg-red-700 text-white font-black text-xs px-6 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>تولید و دانلود نهایی فایل PDF وقت سفارت</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
