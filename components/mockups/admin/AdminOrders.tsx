import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, AdminChrome } from "../frames";

const kpis = [
  { icon: "cart", ar: "طلبات اليوم", en: "Today", v: "34", d: { ar: "+6 عن أمس", en: "+6 vs yesterday" }, up: true },
  { icon: "clock", ar: "بانتظار المعالجة", en: "Pending", v: "8", d: { ar: "2 عاجلة", en: "2 urgent" }, up: false },
  { icon: "check", ar: "تم التوصيل", en: "Delivered", v: "21", d: { ar: "معدل 96%", en: "96% on-time" }, up: true },
  { icon: "box", ar: "مرتجعات", en: "Returns", v: "2", d: { ar: "قيد الفحص", en: "Under review" }, up: false },
];

const orders = [
  { id: "#ES-20481", cust: { ar: "أحمد العتيبي", en: "A. Alotaibi" }, total: "2,996", status: "amber", st: { ar: "بانتظار المعالجة", en: "Pending" }, sel: true },
  { id: "#ES-20480", cust: { ar: "شركة نور للطاقة", en: "Noor Energy Co." }, total: "4,200", status: "blue", st: { ar: "قيد التجهيز", en: "Packing" } },
  { id: "#ES-20479", cust: { ar: "خالد الشمري", en: "K. Alshamri" }, total: "3,480", status: "blue", st: { ar: "قيد التوصيل", en: "Out for delivery" } },
  { id: "#ES-20478", cust: { ar: "مزرعة الواحة", en: "Oasis Farm" }, total: "6,750", status: "red", st: { ar: "بانتظار الدفع", en: "Awaiting payment" } },
  { id: "#ES-20477", cust: { ar: "سعد القحطاني", en: "S. Alqahtani" }, total: "1,150", status: "green", st: { ar: "تم التوصيل", en: "Delivered" } },
  { id: "#ES-20476", cust: { ar: "مؤسسة الرياض التقنية", en: "Riyadh Tech Est." }, total: "8,940", status: "green", st: { ar: "تم التوصيل", en: "Delivered" } },
];

const lineItems = [
  { e: "☀️", ar: "لوح شمسي أحادي 550 واط", en: "550W Mono Solar Panel", sku: "SP-550M", qty: 4, price: "2,196" },
  { e: "🔌", ar: "منظم شحن MPPT 60A", en: "MPPT Charge Controller 60A", sku: "CC-60A", qty: 1, price: "540" },
  { e: "🛠️", ar: "طقم تركيب وكوابل", en: "Mounting & Cable Kit", sku: "KIT-MC", qty: 1, price: "260" },
];

const steps = [
  { icon: "receipt", ar: "تم الطلب", en: "Placed", d: { ar: "09:12 ص", en: "09:12 AM" }, state: "done" },
  { icon: "coins", ar: "تم الدفع", en: "Paid", d: { ar: "09:14 ص", en: "09:14 AM" }, state: "done" },
  { icon: "box", ar: "قيد التجهيز", en: "Packing", d: { ar: "الحالة الحالية", en: "Current step" }, state: "now" },
  { icon: "truck", ar: "التوصيل", en: "Delivery", d: { ar: "بانتظار الإسناد", en: "Awaiting assign" }, state: "" },
];

export function AdminOrders({ locale }: { locale: Locale }) {
  return (
    <AdminChrome
      active="orders"
      locale={locale}
      title={{ ar: "الطلبات", en: "Orders" }}
      subtitle={{ ar: "متابعة وتحديث حالات الطلبات", en: "Track & update order statuses" }}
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
            <div className="mk-ak-v">{k.v}</div>
            <div className={`mk-ak-d ${k.up ? "mk-up" : "mk-down"}`}>{L(k.d, locale)}</div>
          </div>
        ))}
      </div>

      <div className="mk-acols">
        {/* LEFT — order list */}
        <div className="mk-apanel">
          <div className="mk-ap-head">
            <span className="mk-ap-t">{L({ ar: "قائمة الطلبات", en: "Order list" }, locale)}</span>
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
                  <tr
                    key={o.id}
                    style={o.sel ? { background: "var(--brand-soft)" } : undefined}
                  >
                    <td className="mk-mono">{o.id}</td>
                    <td className="mk-mut">{L(o.cust, locale)}</td>
                    <td className="mk-strong">
                      {o.total}{" "}
                      <span className="mk-mut">{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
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

        {/* RIGHT — order detail */}
        <div className="mk-apanel">
          <div className="mk-ap-head">
            <span className="mk-ap-t">
              {L({ ar: "تفاصيل الطلب", en: "Order detail" }, locale)}{" "}
              <span className="mk-mono" style={{ color: "var(--brand-strong)" }}>#ES-20481</span>
            </span>
            <span className={`mk-pill amber`} style={{ marginInlineStart: "auto" }}>
              {L({ ar: "بانتظار المعالجة", en: "Pending" }, locale)}
            </span>
          </div>
          <div className="mk-ap-body">
            {/* customer mini */}
            <div className="mk-mini">
              <span className="mk-aavatar" style={{ width: 30, height: 30, fontSize: 12 }}>
                {locale === "ar" ? "أ" : "A"}
              </span>
              <span>
                <div className="mk-mi-t">{L({ ar: "أحمد العتيبي", en: "Ahmed Alotaibi" }, locale)}</div>
                <div className="mk-mi-d">
                  {L({ ar: "الرياض · حي الملقا", en: "Riyadh · Al Malqa" }, locale)}
                </div>
              </span>
              <span className="mk-mi-v" style={{ color: "var(--text-muted)", fontSize: 11 }}>
                +966 5X XXX
              </span>
            </div>

            {/* line items */}
            {lineItems.map((li) => (
              <div className="mk-mini" key={li.sku}>
                <span className="mk-mi-ic">{li.e}</span>
                <span>
                  <div className="mk-mi-t">{L({ ar: li.ar, en: li.en }, locale)}</div>
                  <div className="mk-mi-d">
                    <span className="mk-mono">{li.sku}</span>
                    {" · "}
                    {L({ ar: "الكمية", en: "Qty" }, locale)} {li.qty}
                  </div>
                </span>
                <span className="mk-mi-v">
                  {li.price}{" "}
                  <span style={{ color: "var(--text-muted)", fontSize: 9.5, fontWeight: 700 }}>
                    {L({ ar: "ر.س", en: "SAR" }, locale)}
                  </span>
                </span>
              </div>
            ))}

            {/* total */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 0 4px",
                fontWeight: 800,
                fontSize: 13,
              }}
            >
              <span>{L({ ar: "الإجمالي (شامل الضريبة)", en: "Total (incl. VAT)" }, locale)}</span>
              <span>
                2,996 <span style={{ color: "var(--text-muted)", fontSize: 10 }}>{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
              </span>
            </div>

            {/* status stepper */}
            <div
              style={{
                fontSize: 10,
                fontWeight: 800,
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: ".03em",
                margin: "12px 0 8px",
              }}
            >
              {L({ ar: "مسار الطلب", en: "Order progress" }, locale)}
            </div>
            <div className="mk-track">
              {steps.map((s, i) => (
                <div
                  className={`mk-tstep ${s.state}`}
                  key={s.en}
                  style={i === steps.length - 1 ? { paddingBottom: 0 } : undefined}
                >
                  <span className="mk-tdot">
                    {s.state === "done" ? <Icon name="check" size={11} /> : null}
                  </span>
                  <span className="mk-tinfo">
                    <div className="mk-tt">{L({ ar: s.ar, en: s.en }, locale)}</div>
                    <div className="mk-td">{L(s.d, locale)}</div>
                  </span>
                </div>
              ))}
            </div>

            {/* actions */}
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <span className="mk-btn primary" style={{ flex: 1, padding: "10px 12px" }}>
                <Icon name="check" size={16} />
                {L({ ar: "تأكيد وتجهيز", en: "Confirm & pack" }, locale)}
              </span>
              <span className="mk-btn ghost" style={{ flex: 1, padding: "10px 12px" }}>
                <Icon name="truck" size={16} />
                {L({ ar: "إسناد التوصيل", en: "Assign delivery" }, locale)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </AdminChrome>
  );
}
