import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, AdminChrome } from "../frames";

const products = [
  {
    e: "☀️",
    ar: "لوح شمسي أحادي 550 واط",
    en: "550W Mono Solar Panel",
    sku: "SP-550M-JKR",
    cat: { ar: "ألواح شمسية", en: "Solar Panels" },
    price: "749",
    stock: "482",
    chip: "ok",
    chipL: { ar: "متوفر", en: "In stock" },
    pill: "green",
    st: { ar: "منشور", en: "Published" },
  },
  {
    e: "🔋",
    ar: "بطارية ليثيوم 5 ك.و.س",
    en: "5kWh Lithium Battery",
    sku: "BT-LFP-5000",
    cat: { ar: "البطاريات", en: "Batteries" },
    price: "4,200",
    stock: "36",
    chip: "ok",
    chipL: { ar: "متوفر", en: "In stock" },
    pill: "green",
    st: { ar: "منشور", en: "Published" },
  },
  {
    e: "⚡",
    ar: "عاكس هجين 5 ك.و",
    en: "5kW Hybrid Inverter",
    sku: "INV-HYB-5K",
    cat: { ar: "العاكسات", en: "Inverters" },
    price: "3,480",
    stock: "8",
    chip: "low",
    chipL: { ar: "مخزون منخفض", en: "Low stock" },
    pill: "green",
    st: { ar: "منشور", en: "Published" },
  },
  {
    e: "🛢️",
    ar: "مولد ديزل 8 ك.و.أ",
    en: "8kVA Diesel Generator",
    sku: "GEN-DSL-8K",
    cat: { ar: "المولدات", en: "Generators" },
    price: "6,750",
    stock: "0",
    chip: "out",
    chipL: { ar: "نفد المخزون", en: "Out of stock" },
    pill: "gray",
    st: { ar: "مسودة", en: "Draft" },
  },
  {
    e: "📟",
    ar: "عداد طاقة ذكي",
    en: "Smart Energy Meter",
    sku: "MTR-SMART-01",
    cat: { ar: "العدادات الذكية", en: "Smart Meters" },
    price: "520",
    stock: "154",
    chip: "ok",
    chipL: { ar: "متوفر", en: "In stock" },
    pill: "green",
    st: { ar: "منشور", en: "Published" },
  },
  {
    e: "🔌",
    ar: "شاحن مركبات كهربائية 22 ك.و",
    en: "EV Charger 22kW",
    sku: "EVC-22KW-T2",
    cat: { ar: "شواحن المركبات", en: "EV Chargers" },
    price: "5,900",
    stock: "21",
    chip: "ok",
    chipL: { ar: "متوفر", en: "In stock" },
    pill: "gray",
    st: { ar: "مسودة", en: "Draft" },
  },
];

const actionBtn = {
  width: 27,
  height: 27,
  borderRadius: 8,
  display: "grid",
  placeItems: "center",
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  color: "var(--text-muted)",
} as const;

export function AdminProducts({ locale }: { locale: Locale }) {
  return (
    <AdminChrome
      active="products"
      locale={locale}
      title={{ ar: "المنتجات", en: "Products" }}
      subtitle={{ ar: "إدارة الكتالوج والأسعار والمخزون", en: "Manage catalog, pricing & stock" }}
    >
      <div className="mk-toolbar">
        <span className="mk-tbtn">
          <Icon name="search" size={13} />
          {L({ ar: "بحث في المنتجات", en: "Search products" }, locale)}
        </span>
        <span className="mk-tbtn">
          <Icon name="filter" size={13} />
          {L({ ar: "التصنيف", en: "Category" }, locale)}
        </span>
        <span className="mk-tbtn">
          <Icon name="list" size={13} />
          {L({ ar: "الحالة", en: "Status" }, locale)}
        </span>
        <span className="mk-tbtn primary" style={{ marginInlineStart: "auto" }}>
          <Icon name="plus" size={13} />
          {L({ ar: "إضافة منتج", en: "Add product" }, locale)}
        </span>
      </div>

      <div className="mk-apanel">
        <div className="mk-ap-body" style={{ padding: "4px 8px" }}>
          <table className="mk-atable">
            <thead>
              <tr>
                <th>{L({ ar: "المنتج", en: "Product" }, locale)}</th>
                <th>{L({ ar: "التصنيف", en: "Category" }, locale)}</th>
                <th>{L({ ar: "السعر", en: "Price" }, locale)}</th>
                <th>{L({ ar: "المخزون", en: "Stock" }, locale)}</th>
                <th>{L({ ar: "الحالة", en: "Status" }, locale)}</th>
                <th style={{ textAlign: "end" }}>{L({ ar: "إجراءات", en: "Actions" }, locale)}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.sku}>
                  <td>
                    <div className="mk-prodcell">
                      <span className="mk-tt">{p.e}</span>
                      <span>
                        <div className="mk-strong">{L(p, locale)}</div>
                        <div className="mk-mono">{p.sku}</div>
                      </span>
                    </div>
                  </td>
                  <td className="mk-mut">{L(p.cat, locale)}</td>
                  <td className="mk-strong">
                    {p.price} <span className="mk-mut">{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
                  </td>
                  <td>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                      <span className="mk-strong">{p.stock}</span>
                      <span className={`mk-chip ${p.chip}`}>{L(p.chipL, locale)}</span>
                    </span>
                  </td>
                  <td>
                    <span className={`mk-pill ${p.pill}`}>{L(p.st, locale)}</span>
                  </td>
                  <td>
                    <span style={{ display: "inline-flex", gap: 6, justifyContent: "flex-end", width: "100%" }}>
                      <span style={actionBtn}>
                        <Icon name="edit" size={13} />
                      </span>
                      <span style={actionBtn}>
                        <Icon name="eye" size={13} />
                      </span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminChrome>
  );
}
