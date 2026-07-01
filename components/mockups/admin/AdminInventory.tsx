import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, AdminChrome } from "../frames";

const kpis = [
  {
    icon: "coins",
    ar: "قيمة المخزون",
    en: "Stock value",
    v: "1.24M",
    u: { ar: "ر.س", en: "SAR" },
    tone: "var(--text)",
  },
  {
    icon: "bolt",
    ar: "أصناف منخفضة",
    en: "Low stock",
    v: "7",
    d: { ar: "تحتاج إعادة طلب", en: "Needs reorder" },
    tone: "var(--warning)",
  },
  {
    icon: "box",
    ar: "نفدت",
    en: "Out of stock",
    v: "2",
    d: { ar: "غير متاحة للبيع", en: "Unavailable" },
    tone: "var(--danger)",
  },
  {
    icon: "layers",
    ar: "إجمالي SKU",
    en: "Total SKUs",
    v: "486",
    d: { ar: "عبر 3 مستودعات", en: "Across 3 warehouses" },
    tone: "var(--text)",
  },
];

const rows = [
  {
    e: "☀️",
    ar: "لوح شمسي أحادي 550 واط",
    en: "Mono Solar Panel 550W",
    sku: "SKU-SP550-M",
    serial: null,
    wh: { ar: "الرياض – الرئيسي", en: "Riyadh – Main" },
    onhand: "312",
    reserved: "48",
    status: "ok",
    st: { ar: "متوفر", en: "In stock" },
  },
  {
    e: "🔋",
    ar: "بطارية ليثيوم 5 ك.و.س",
    en: "5kWh Lithium Battery",
    sku: "SKU-BAT-5KWH",
    serial: "SN-LFP-4471-A",
    wh: { ar: "الرياض – الرئيسي", en: "Riyadh – Main" },
    onhand: "9",
    reserved: "6",
    status: "low",
    st: { ar: "منخفض", en: "Low" },
  },
  {
    e: "⚡",
    ar: "عاكس هجين 5 ك.و",
    en: "5kW Hybrid Inverter",
    sku: "SKU-INV-5KH",
    serial: "SN-HYB-9032-C",
    wh: { ar: "جدة – الفرع", en: "Jeddah – Branch" },
    onhand: "27",
    reserved: "4",
    status: "ok",
    st: { ar: "متوفر", en: "In stock" },
  },
  {
    e: "🛢️",
    ar: "مولد ديزل 8 ك.و.أ",
    en: "8kVA Diesel Generator",
    sku: "SKU-GEN-8KVA",
    serial: "SN-DSL-2205-D",
    wh: { ar: "الدمام – المستودع", en: "Dammam – Depot" },
    onhand: "0",
    reserved: "0",
    status: "out",
    st: { ar: "نفد", en: "Out of stock" },
  },
  {
    e: "📟",
    ar: "عداد ذكي ثلاثي الأطوار",
    en: "3-Phase Smart Meter",
    sku: "SKU-MTR-3PH",
    serial: null,
    wh: { ar: "الرياض – الرئيسي", en: "Riyadh – Main" },
    onhand: "144",
    reserved: "12",
    status: "ok",
    st: { ar: "متوفر", en: "In stock" },
  },
  {
    e: "🔌",
    ar: "شاحن سيارة كهربائية 22 ك.و",
    en: "22kW EV Charger",
    sku: "SKU-EVC-22K",
    serial: "SN-EVC-6618-B",
    wh: { ar: "جدة – الفرع", en: "Jeddah – Branch" },
    onhand: "18",
    reserved: "3",
    status: "ok",
    st: { ar: "متوفر", en: "In stock" },
  },
];

export function AdminInventory({ locale }: { locale: Locale }) {
  return (
    <AdminChrome
      active="inventory"
      locale={locale}
      title={{ ar: "المخزون", en: "Inventory" }}
      subtitle={{ ar: "المخزون والحركات وتنبيهات النقص", en: "Stock, movements & low-stock" }}
    >
      <div className="mk-kpirow">
        {kpis.map((k) => (
          <div className="mk-akpi" key={k.en}>
            <div className="mk-ak-l">
              {L({ ar: k.ar, en: k.en }, locale)}
              <span className="mk-ak-ic">
                <Icon name={k.icon} size={14} />
              </span>
            </div>
            <div className="mk-ak-v" style={{ color: k.tone }}>
              {k.v}
              {k.u && (
                <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 700 }}> {L(k.u, locale)}</span>
              )}
            </div>
            {k.d && <div className="mk-ak-d" style={{ color: "var(--text-muted)" }}>{L(k.d, locale)}</div>}
          </div>
        ))}
      </div>

      <div className="mk-toolbar">
        <span
          className="mk-tbtn"
          style={{ flex: 1, minWidth: 180, color: "var(--text-faint)", justifyContent: "flex-start" }}
        >
          <Icon name="search" size={13} />
          {L({ ar: "بحث بالاسم أو SKU أو الرقم التسلسلي…", en: "Search name, SKU or serial…" }, locale)}
        </span>
        <span className="mk-tbtn">
          <Icon name="layers" size={13} />
          {L({ ar: "كل المستودعات", en: "All warehouses" }, locale)}
          <Icon name="chevronRight" size={13} />
        </span>
        <span className="mk-tbtn">
          <Icon name="filter" size={13} />
          {L({ ar: "الحالة", en: "Status" }, locale)}
        </span>
        <span className="mk-tbtn primary">
          <Icon name="plus" size={13} />
          {L({ ar: "حركة مخزون", en: "Stock movement" }, locale)}
        </span>
      </div>

      <div className="mk-apanel">
        <div className="mk-ap-head">
          <span className="mk-ap-t">{L({ ar: "أرصدة المخزون", en: "Stock levels" }, locale)}</span>
          <span className="mk-ap-a">{L({ ar: "تصدير CSV", en: "Export CSV" }, locale)}</span>
        </div>
        <div className="mk-ap-body" style={{ padding: "4px 6px" }}>
          <table className="mk-atable">
            <thead>
              <tr>
                <th>{L({ ar: "المنتج", en: "Product" }, locale)}</th>
                <th>{L({ ar: "المستودع", en: "Warehouse" }, locale)}</th>
                <th style={{ textAlign: "center" }}>{L({ ar: "المتاح", en: "On hand" }, locale)}</th>
                <th style={{ textAlign: "center" }}>{L({ ar: "المحجوز", en: "Reserved" }, locale)}</th>
                <th>{L({ ar: "الحالة", en: "Status" }, locale)}</th>
                <th style={{ textAlign: "end" }}></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const needsReorder = r.status === "low" || r.status === "out";
                return (
                  <tr key={r.sku}>
                    <td>
                      <div className="mk-prodcell">
                        <span className="mk-tt">{r.e}</span>
                        <span>
                          <div className="mk-strong">{L({ ar: r.ar, en: r.en }, locale)}</div>
                          <div className="mk-mono">
                            {r.sku}
                            {r.serial && <span style={{ color: "var(--text-faint)" }}> · {r.serial}</span>}
                          </div>
                        </span>
                      </div>
                    </td>
                    <td className="mk-mut">{L(r.wh, locale)}</td>
                    <td
                      className="mk-strong"
                      style={{
                        textAlign: "center",
                        color:
                          r.status === "out"
                            ? "var(--danger)"
                            : r.status === "low"
                              ? "var(--warning)"
                              : "var(--text)",
                      }}
                    >
                      {r.onhand}
                    </td>
                    <td className="mk-mut" style={{ textAlign: "center" }}>
                      {r.reserved}
                    </td>
                    <td>
                      <span className={`mk-chip ${r.status}`}>{L(r.st, locale)}</span>
                    </td>
                    <td style={{ textAlign: "end" }}>
                      <span
                        className="mk-tbtn"
                        style={
                          needsReorder
                            ? {
                                background: "var(--brand)",
                                color: "#fff",
                                borderColor: "var(--brand)",
                                fontWeight: 800,
                              }
                            : { opacity: 0.55 }
                        }
                      >
                        <Icon name="rocket" size={12} />
                        {L({ ar: "إعادة الطلب", en: "Reorder" }, locale)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminChrome>
  );
}
