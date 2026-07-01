import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, AdminChrome } from "../frames";

const kpis: {
  icon: string;
  ar: string;
  en: string;
  v: string;
  u: { ar: string; en: string } | null;
  d: string | { ar: string; en: string };
  up: boolean;
}[] = [
  { icon: "coins", ar: "مبيعات اليوم", en: "Today's Sales", v: "18,420", u: { ar: "ر.س", en: "SAR" }, d: "+12.4%", up: true },
  { icon: "cart", ar: "طلبات جديدة", en: "New Orders", v: "34", u: null, d: { ar: "8 بانتظار المعالجة", en: "8 pending" }, up: true },
  { icon: "truck", ar: "قيد التوصيل", en: "Out for Delivery", v: "11", u: null, d: { ar: "2 متأخرة", en: "2 delayed" }, up: false },
  { icon: "cpu", ar: "أجهزة نشطة", en: "Active Devices", v: "126", u: null, d: { ar: "3 تنبيهات حرجة", en: "3 critical alerts" }, up: false },
];

const orders = [
  { id: "#ES-20481", e: "☀️", ar: "لوح شمسي 550 واط ×4", en: "550W Solar Panel ×4", cust: { ar: "أحمد العتيبي", en: "A. Alotaibi" }, total: "2,996", status: "green", st: { ar: "تم التوصيل", en: "Delivered" } },
  { id: "#ES-20480", e: "🔋", ar: "بطارية ليثيوم 5 ك.و.س", en: "5kWh Lithium Battery", cust: { ar: "شركة نور", en: "Noor Co." }, total: "4,200", status: "amber", st: { ar: "قيد التجهيز", en: "Packing" } },
  { id: "#ES-20479", e: "⚡", ar: "عاكس هجين 5 ك.و", en: "5kW Hybrid Inverter", cust: { ar: "خالد الشمري", en: "K. Alshamri" }, total: "3,480", status: "blue", st: { ar: "قيد التوصيل", en: "Out for delivery" } },
  { id: "#ES-20478", e: "🛢️", ar: "مولد ديزل 8 ك.و.أ", en: "8kVA Diesel Generator", cust: { ar: "مزرعة الواحة", en: "Oasis Farm" }, total: "6,750", status: "red", st: { ar: "بانتظار الدفع", en: "Awaiting payment" } },
];

export function AdminDashboard({ locale }: { locale: Locale }) {
  return (
    <AdminChrome
      active="dashboard"
      locale={locale}
      title={{ ar: "لوحة التحكم", en: "Dashboard" }}
      subtitle={{ ar: "نظرة عامة على عمليات اليوم", en: "Today's operations overview" }}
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
            <div className="mk-ak-v">
              {k.v}
              {k.u && <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 700 }}> {L(k.u, locale)}</span>}
            </div>
            <div className={`mk-ak-d ${k.up ? "mk-up" : "mk-down"}`}>
              {typeof k.d === "string" ? k.d : L(k.d, locale)}
            </div>
          </div>
        ))}
      </div>

      <div className="mk-acols">
        <div className="mk-apanel">
          <div className="mk-ap-head">
            <span className="mk-ap-t">{L({ ar: "أحدث الطلبات", en: "Recent Orders" }, locale)}</span>
            <span className="mk-ap-a">{L({ ar: "عرض الكل", en: "View all" }, locale)}</span>
          </div>
          <div className="mk-ap-body" style={{ padding: "4px 6px" }}>
            <table className="mk-atable">
              <thead>
                <tr>
                  <th>{L({ ar: "الطلب", en: "Order" }, locale)}</th>
                  <th>{L({ ar: "العميل", en: "Customer" }, locale)}</th>
                  <th>{L({ ar: "الإجمالي", en: "Total" }, locale)}</th>
                  <th>{L({ ar: "الحالة", en: "Status" }, locale)}</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td>
                      <div className="mk-prodcell">
                        <span className="mk-tt">{o.e}</span>
                        <span>
                          <div className="mk-strong">{L(o, locale)}</div>
                          <div className="mk-mono">{o.id}</div>
                        </span>
                      </div>
                    </td>
                    <td className="mk-mut">{L(o.cust, locale)}</td>
                    <td className="mk-strong">
                      {o.total} <span className="mk-mut">{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
                    </td>
                    <td>
                      <span className={`mk-pill ${o.status}`}>{L(o.st, locale)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mk-apanel">
          <div className="mk-ap-head">
            <span className="mk-ap-t">{L({ ar: "المبيعات الأسبوعية", en: "Weekly Sales" }, locale)}</span>
            <span className="mk-ap-a">{L({ ar: "7 أيام", en: "7 days" }, locale)}</span>
          </div>
          <div className="mk-ap-body">
            <div className="mk-barchart">
              {[52, 68, 40, 82, 60, 94, 74].map((h, i) => (
                <div className="mk-bcol" key={i}>
                  <div className="mk-bar" style={{ height: `${h}%` }} />
                  <span className="mk-blabel">
                    {L(
                      {
                        ar: ["سبت", "أحد", "إثن", "ثلا", "أرب", "خمس", "جمع"][i],
                        en: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"][i],
                      },
                      locale,
                    )}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14 }}>
              <div className="mk-mini">
                <span className="mk-mi-ic">📦</span>
                <span>
                  <div className="mk-mi-t">{L({ ar: "نقص في المخزون", en: "Low stock items" }, locale)}</div>
                  <div className="mk-mi-d">{L({ ar: "يحتاج إعادة طلب", en: "Needs reorder" }, locale)}</div>
                </span>
                <span className="mk-mi-v" style={{ color: "var(--warning)" }}>7</span>
              </div>
              <div className="mk-mini">
                <span className="mk-mi-ic">🎫</span>
                <span>
                  <div className="mk-mi-t">{L({ ar: "تذاكر دعم مفتوحة", en: "Open support tickets" }, locale)}</div>
                  <div className="mk-mi-d">{L({ ar: "2 عالية الأولوية", en: "2 high priority" }, locale)}</div>
                </span>
                <span className="mk-mi-v" style={{ color: "var(--tech)" }}>9</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminChrome>
  );
}
