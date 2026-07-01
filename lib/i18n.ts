import type { Locale, LangText } from "./types";

export const DEFAULT_LOCALE: Locale = "ar";
export const LOCALES: Locale[] = ["ar", "en"];

export function dirFor(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function t(text: LangText | undefined, locale: Locale): string {
  if (!text) return "";
  return text[locale] ?? text.ar ?? text.en ?? "";
}

// UI chrome strings (navigation, controls, labels) kept separate from content.
export const ui = {
  brand: { ar: "منصة متجر الطاقة", en: "Energy Shop Platform" },
  brandSub: {
    ar: "توثيق المشروع للعميل",
    en: "Client Project Documentation",
  },
  tagline: {
    ar: "تطبيق جوال ولوحة تحكم لتجارة منتجات الطاقة وخدمات إنترنت الأشياء",
    en: "Mobile app & admin panel for energy commerce and IoT services",
  },
  home: { ar: "الرئيسية", en: "Home" },
  search: { ar: "بحث في التوثيق…", en: "Search documentation…" },
  searchEmpty: { ar: "لا توجد نتائج مطابقة", en: "No matching results" },
  toggleLang: { ar: "English", en: "العربية" },
  themeLight: { ar: "الوضع الفاتح", en: "Light mode" },
  themeDark: { ar: "الوضع الداكن", en: "Dark mode" },
  print: { ar: "طباعة / PDF", en: "Print / PDF" },
  onThisPage: { ar: "في هذه الصفحة", en: "On this page" },
  relatedPages: { ar: "صفحات ذات صلة", en: "Related pages" },
  prev: { ar: "السابق", en: "Previous" },
  next: { ar: "التالي", en: "Next" },
  menu: { ar: "القائمة", en: "Menu" },
  close: { ar: "إغلاق", en: "Close" },
  docSet: { ar: "حزمة التوثيق", en: "Documentation Set" },
  page: { ar: "صفحة", en: "Page" },
  of: { ar: "من", en: "of" },
  categories: {
    commercial: { ar: "العرض التجاري", en: "Commercial" },
    business: { ar: "الأعمال", en: "Business" },
    product: { ar: "المنتج", en: "Product" },
    technical: { ar: "التقني", en: "Technical" },
    delivery: { ar: "التسليم", en: "Delivery" },
    design: { ar: "التصميم", en: "Design" },
  },
  statusLabels: {
    confirmed: { ar: "مؤكد", en: "Confirmed" },
    assumption: { ar: "افتراض", en: "Assumption" },
    tbd: { ar: "قيد التحديد", en: "TBD" },
    risk: { ar: "مخاطرة عالية", en: "High Risk" },
    decision: { ar: "قرار مطلوب", en: "Decision Needed" },
    mvp: { ar: "الحد الأدنى", en: "MVP" },
    phase2: { ar: "المرحلة 2", en: "Phase 2" },
    phase3: { ar: "المرحلة 3", en: "Phase 3" },
    future: { ar: "مستقبلي", en: "Future" },
  },
  heroKicker: {
    ar: "وثيقة مشروع شاملة · الإصدار 1.0",
    en: "Comprehensive Project Document · v1.0",
  },
  heroTitle: {
    ar: "منصة متجر الطاقة: تطبيق الجوال ولوحة التحكم",
    en: "Energy Shop: Mobile App & Admin Panel Platform",
  },
  heroLede: {
    ar: "منصة تجارة وتشغيل لمنتجات الطاقة المتجددة وغير المتجددة، مدعومة بتتبّع الطلبات، وإدارة المخزون، وتنسيق التوصيل، وخدمات المراقبة عبر إنترنت الأشياء.",
    en: "A commerce and operations platform for renewable and non-renewable energy products, supported by order tracking, inventory visibility, logistics coordination, and IoT monitoring.",
  },
  heroCtaExplore: { ar: "اطّلع على العرض", en: "View the proposal" },
  heroCtaDocs: { ar: "تصفّح التوثيق", en: "Browse the docs" },
  heroCtaTraceability: { ar: "مصفوفة التتبّع", en: "Traceability matrix" },
  commercialLabel: { ar: "عرض تجاري", en: "Commercial Proposal" },
  exploreDocs: { ar: "استكشف حزمة التوثيق", en: "Explore the documentation set" },
  footerNote: {
    ar: "وثيقة تعريفية للعميل قبل بدء التطوير. العناصر غير المؤكدة موسومة بـ افتراض أو قيد التحديد.",
    en: "Client-facing pre-development document. Unconfirmed items are tagged Assumption or TBD.",
  },
  preparedFor: {
    ar: "أُعدّت لصاحب متجر طاقة يرغب في تطبيق جوال مخصص لبيع منتجات الطاقة المتجددة وغير المتجددة وتقديم خدمات إنترنت الأشياء.",
    en: "Prepared for an energy shop owner seeking a dedicated mobile app to sell renewable and non-renewable energy products and provide IoT-related energy services.",
  },
};

export type UiDict = typeof ui;
