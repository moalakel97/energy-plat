import type { Locale, LangText } from "@/lib/types";

import { AppAuth } from "./app/AppAuth";
import { AppHome } from "./app/AppHome";
import { AppCatalog } from "./app/AppCatalog";
import { AppProduct } from "./app/AppProduct";
import { AppCart } from "./app/AppCart";
import { AppCheckout } from "./app/AppCheckout";
import { AppTracking } from "./app/AppTracking";
import { AppIoT } from "./app/AppIoT";

import { AdminDashboard } from "./admin/AdminDashboard";
import { AdminProducts } from "./admin/AdminProducts";
import { AdminOrders } from "./admin/AdminOrders";
import { AdminInventory } from "./admin/AdminInventory";
import { AdminLogistics } from "./admin/AdminLogistics";
import { AdminIoT } from "./admin/AdminIoT";

export interface ScreenDef {
  n: string;
  key: string;
  Comp: (props: { locale: Locale }) => React.ReactNode;
  title: LangText;
  desc: LangText;
}

export const APP_SCREENS: ScreenDef[] = [
  {
    n: "A1",
    key: "auth",
    Comp: AppAuth,
    title: { ar: "الدخول والتحقق (OTP)", en: "Login & OTP Verification" },
    desc: { ar: "تسجيل الدخول برقم الجوال ورمز التحقق.", en: "Sign in with mobile number and one-time code." },
  },
  {
    n: "A2",
    key: "home",
    Comp: AppHome,
    title: { ar: "الرئيسية", en: "Home" },
    desc: { ar: "البانرات والأقسام والأكثر مبيعاً.", en: "Banners, categories, and best sellers." },
  },
  {
    n: "A3",
    key: "catalog",
    Comp: AppCatalog,
    title: { ar: "الكتالوج والتصفية", en: "Catalog & Filters" },
    desc: { ar: "التصفّح والبحث والفرز حسب المواصفات.", en: "Browse, search, and filter by specs." },
  },
  {
    n: "A4",
    key: "product",
    Comp: AppProduct,
    title: { ar: "تفاصيل المنتج", en: "Product Detail" },
    desc: { ar: "الصور والمواصفات والتوفّر والإضافة للسلة.", en: "Images, specs, availability, add to cart." },
  },
  {
    n: "A5",
    key: "cart",
    Comp: AppCart,
    title: { ar: "السلة", en: "Cart" },
    desc: { ar: "الكميات والكوبون وملخّص التكلفة.", en: "Quantities, coupon, and cost summary." },
  },
  {
    n: "A6",
    key: "checkout",
    Comp: AppCheckout,
    title: { ar: "إتمام الطلب", en: "Checkout" },
    desc: { ar: "العنوان وطريقة الدفع وتأكيد الطلب.", en: "Address, payment method, and confirmation." },
  },
  {
    n: "A7",
    key: "tracking",
    Comp: AppTracking,
    title: { ar: "تتبّع الطلب", en: "Order Tracking" },
    desc: { ar: "الخط الزمني للطلب من التأكيد للتسليم.", en: "Order timeline from confirmed to delivered." },
  },
  {
    n: "A8",
    key: "iot",
    Comp: AppIoT,
    title: { ar: "لوحة إنترنت الأشياء", en: "IoT Dashboard" },
    desc: { ar: "قراءات الطاقة وحالة الأجهزة والتنبيهات.", en: "Energy readings, device status, and alerts." },
  },
];

export const ADMIN_SCREENS: ScreenDef[] = [
  {
    n: "B1",
    key: "dashboard",
    Comp: AdminDashboard,
    title: { ar: "لوحة تحكم العمليات", en: "Operations Dashboard" },
    desc: { ar: "مؤشرات المبيعات والطلبات والتوصيل وإنترنت الأشياء.", en: "Sales, orders, delivery, and IoT KPIs." },
  },
  {
    n: "B2",
    key: "products",
    Comp: AdminProducts,
    title: { ar: "إدارة المنتجات", en: "Product Management" },
    desc: { ar: "الكتالوج والأسعار والمتغيرات وحالة المخزون.", en: "Catalog, pricing, variants, and stock status." },
  },
  {
    n: "B3",
    key: "orders",
    Comp: AdminOrders,
    title: { ar: "إدارة الطلبات", en: "Order Management" },
    desc: { ar: "تفاصيل الطلب وسير الحالة والإجراءات.", en: "Order detail, status flow, and actions." },
  },
  {
    n: "B4",
    key: "inventory",
    Comp: AdminInventory,
    title: { ar: "إدارة المخزون", en: "Inventory Management" },
    desc: { ar: "المخزون والحركات وتنبيهات النقص والأرقام التسلسلية.", en: "Stock, movements, low-stock alerts, serials." },
  },
  {
    n: "B5",
    key: "logistics",
    Comp: AdminLogistics,
    title: { ar: "إدارة التوصيل", en: "Logistics Management" },
    desc: { ar: "إسناد المندوبين وتتبّع الحالة وإثبات التسليم.", en: "Assign couriers, track status, proof of delivery." },
  },
  {
    n: "B6",
    key: "iot",
    Comp: AdminIoT,
    title: { ar: "إدارة أجهزة إنترنت الأشياء", en: "IoT Device Management" },
    desc: { ar: "سجل الأجهزة والقياسات وقواعد التنبيه.", en: "Device registry, telemetry, and alert rules." },
  },
];
