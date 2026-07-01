import type { Locale, LangText } from "@/lib/types";
import { t } from "@/lib/i18n";
import { Icon } from "@/components/common/Icon";

// Convenience: pick localized string.
export const L = (text: LangText, locale: Locale) => t(text, locale);

/* ------------------------------------------------------------- Phone frame */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mk-phone">
      <div className="mk-notch" />
      <div className="mk-phone-screen">{children}</div>
    </div>
  );
}

export function StatusBar({ locale, dark }: { locale: Locale; dark?: boolean }) {
  return (
    <div className="mk-status" style={dark ? { color: "#fff" } : undefined}>
      <span>{locale === "ar" ? "٩:٤١" : "9:41"}</span>
      <span className="mk-status-r">
        <Icon name="heartbeat" size={13} />
        <Icon name="chart" size={13} />
        <Icon name="bolt" size={13} />
      </span>
    </div>
  );
}

const NAV_TABS: { key: string; icon: string; label: LangText }[] = [
  { key: "home", icon: "home", label: { ar: "الرئيسية", en: "Home" } },
  { key: "categories", icon: "grid", label: { ar: "الأقسام", en: "Shop" } },
  { key: "cart", icon: "cart", label: { ar: "السلة", en: "Cart" } },
  { key: "orders", icon: "box", label: { ar: "طلباتي", en: "Orders" } },
  { key: "account", icon: "user", label: { ar: "حسابي", en: "Account" } },
];

export function BottomNav({
  active,
  locale,
  cartCount,
}: {
  active: string;
  locale: Locale;
  cartCount?: number;
}) {
  return (
    <div className="mk-bnav">
      {NAV_TABS.map((tab) => (
        <span key={tab.key} className={`mk-tab ${active === tab.key ? "on" : ""}`}>
          <span className="mk-tab-ic">
            <Icon name={tab.icon} size={19} />
            {tab.key === "cart" && cartCount ? (
              <span className="mk-cart-badge">{locale === "ar" ? toAr(cartCount) : cartCount}</span>
            ) : null}
          </span>
          <span>{L(tab.label, locale)}</span>
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------ Browser frame */
export function BrowserFrame({
  url = "admin.energyshop.sa",
  children,
}: {
  url?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mk-browser">
      <div className="mk-bbar">
        <span className="mk-dots3">
          <i /> <i /> <i />
        </span>
        <span className="mk-url">{url}</span>
      </div>
      {children}
    </div>
  );
}

const ADMIN_NAV: { key: string; icon: string; label: LangText; group: string }[] = [
  { key: "dashboard", icon: "grid", label: { ar: "لوحة التحكم", en: "Dashboard" }, group: "main" },
  { key: "products", icon: "box", label: { ar: "المنتجات", en: "Products" }, group: "ops" },
  { key: "orders", icon: "cart", label: { ar: "الطلبات", en: "Orders" }, group: "ops" },
  { key: "inventory", icon: "layers", label: { ar: "المخزون", en: "Inventory" }, group: "ops" },
  { key: "logistics", icon: "truck", label: { ar: "التوصيل", en: "Logistics" }, group: "ops" },
  { key: "iot", icon: "cpu", label: { ar: "إنترنت الأشياء", en: "IoT Devices" }, group: "ops" },
  { key: "customers", icon: "users", label: { ar: "العملاء", en: "Customers" }, group: "manage" },
  { key: "reports", icon: "chart", label: { ar: "التقارير", en: "Reports" }, group: "manage" },
];

const GROUP_LABELS: Record<string, LangText> = {
  main: { ar: "عام", en: "Overview" },
  ops: { ar: "العمليات", en: "Operations" },
  manage: { ar: "الإدارة", en: "Management" },
};

export function AdminChrome({
  active,
  locale,
  title,
  subtitle,
  children,
}: {
  active: string;
  locale: Locale;
  title: LangText;
  subtitle?: LangText;
  children: React.ReactNode;
}) {
  let lastGroup = "";
  return (
    <div className="mk-admin">
      <aside className="mk-aside">
        <div className="mk-alogo">
          <span className="mk-alogo-ic">
            <Icon name="bolt" size={17} />
          </span>
          <span>
            <div className="mk-alogo-t">{locale === "ar" ? "متجر الطاقة" : "Energy Shop"}</div>
            <div className="mk-alogo-s">{locale === "ar" ? "لوحة التحكم" : "Admin Panel"}</div>
          </span>
        </div>
        {ADMIN_NAV.map((item) => {
          const showGroup = item.group !== lastGroup;
          lastGroup = item.group;
          return (
            <div key={item.key}>
              {showGroup && (
                <div className="mk-agroup">{L(GROUP_LABELS[item.group], locale)}</div>
              )}
              <div className={`mk-anav ${active === item.key ? "on" : ""}`}>
                <Icon name={item.icon} size={15} />
                <span>{L(item.label, locale)}</span>
              </div>
            </div>
          );
        })}
      </aside>
      <div className="mk-amain">
        <div className="mk-atop">
          <div>
            <div className="mk-atitle">{L(title, locale)}</div>
            {subtitle && <div className="mk-asub">{L(subtitle, locale)}</div>}
          </div>
          <span className="mk-asearch">
            <Icon name="search" size={14} />
            {locale === "ar" ? "بحث…" : "Search…"}
          </span>
          <span className="mk-round" style={{ width: 32, height: 32 }}>
            <Icon name="bell" size={16} />
            <span className="mk-dot-badge">3</span>
          </span>
          <span className="mk-aavatar">{locale === "ar" ? "م" : "A"}</span>
        </div>
        <div className="mk-acontent">{children}</div>
      </div>
    </div>
  );
}

// Convert integer to Arabic-Indic digits for small UI counters.
export function toAr(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}

export function num(n: number | string, locale: Locale): string {
  return locale === "ar" ? toAr(n) : String(n);
}
