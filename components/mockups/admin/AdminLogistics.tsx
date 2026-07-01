import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, AdminChrome } from "../frames";

const kpis = [
  { icon: "box", ar: "بانتظار الإرسال", en: "Awaiting dispatch", v: "9", d: { ar: "3 جاهزة للتحميل", en: "3 ready to load" }, up: true },
  { icon: "truck", ar: "قيد التوصيل", en: "Active", v: "11", d: { ar: "5 مناطق", en: "5 zones" }, up: true },
  { icon: "check", ar: "تم اليوم", en: "Delivered today", v: "27", d: "+18%", up: true },
  { icon: "bolt", ar: "فشل التسليم", en: "Failed", v: "1", d: { ar: "يحتاج إعادة جدولة", en: "Needs reschedule" }, up: false },
];

const deliveries = [
  { id: "#ES-20487", ar: "الرياض — حي الملقا", en: "Riyadh — Al Malqa", courier: { ar: "فهد الدوسري", en: "F. Aldosari" }, status: "blue", st: { ar: "قيد التوصيل", en: "Out for delivery" }, eta: { ar: "خلال ٤٠ د", en: "in 40 min" } },
  { id: "#ES-20485", ar: "جدة — حي الروضة", en: "Jeddah — Al Rawdah", courier: { ar: "سعود القحطاني", en: "S. Alqahtani" }, status: "amber", st: { ar: "قيد التجهيز", en: "Preparing" }, eta: { ar: "اليوم ٤:٣٠ م", en: "Today 4:30 PM" } },
  { id: "#ES-20483", ar: "الدمام — حي الشاطئ", en: "Dammam — Al Shatea", courier: { ar: "ماجد العنزي", en: "M. Alanazi" }, status: "blue", st: { ar: "قيد التوصيل", en: "Out for delivery" }, eta: { ar: "خلال ١ س ١٥ د", en: "in 1h 15m" } },
  { id: "#ES-20481", ar: "الرياض — حي النرجس", en: "Riyadh — Al Narjis", courier: { ar: "تركي المطيري", en: "T. Almutairi" }, status: "green", st: { ar: "تم التسليم", en: "Delivered" }, eta: { ar: "١:٠٥ م", en: "1:05 PM" } },
  { id: "#ES-20479", ar: "مكة — حي العزيزية", en: "Makkah — Al Aziziyah", courier: { ar: "بندر الشهري", en: "B. Alshehri" }, status: "amber", st: { ar: "قيد التجهيز", en: "Preparing" }, eta: { ar: "اليوم ٦:٠٠ م", en: "Today 6:00 PM" } },
];

const couriers = [
  { emoji: "🛵", ar: "فهد الدوسري", en: "F. Aldosari", z: { ar: "الرياض", en: "Riyadh" } },
  { emoji: "🚚", ar: "سعود القحطاني", en: "S. Alqahtani", z: { ar: "جدة", en: "Jeddah" } },
  { emoji: "🛵", ar: "ماجد العنزي", en: "M. Alanazi", z: { ar: "الدمام", en: "Dammam" } },
];

export function AdminLogistics({ locale }: { locale: Locale }) {
  return (
    <AdminChrome
      active="logistics"
      locale={locale}
      title={{ ar: "التوصيل", en: "Logistics" }}
      subtitle={{ ar: "إسناد المندوبين وتتبّع التسليم", en: "Assign couriers & track delivery" }}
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
            <div className={`mk-ak-d ${k.up ? "mk-up" : "mk-down"}`}>
              {typeof k.d === "string" ? k.d : L(k.d, locale)}
            </div>
          </div>
        ))}
      </div>

      <div className="mk-acols">
        <div className="mk-apanel">
          <div className="mk-ap-head">
            <span className="mk-ap-t">{L({ ar: "الشحنات النشطة", en: "Active deliveries" }, locale)}</span>
            <span className="mk-ap-a">{L({ ar: "عرض الكل", en: "View all" }, locale)}</span>
          </div>
          <div className="mk-ap-body" style={{ padding: "4px 6px" }}>
            <table className="mk-atable">
              <thead>
                <tr>
                  <th>{L({ ar: "الطلب", en: "Order" }, locale)}</th>
                  <th>{L({ ar: "الوجهة", en: "Destination" }, locale)}</th>
                  <th>{L({ ar: "المندوب", en: "Courier" }, locale)}</th>
                  <th>{L({ ar: "الحالة", en: "Status" }, locale)}</th>
                  <th>{L({ ar: "الوصول", en: "ETA" }, locale)}</th>
                </tr>
              </thead>
              <tbody>
                {deliveries.map((d) => (
                  <tr key={d.id}>
                    <td className="mk-mono">{d.id}</td>
                    <td className="mk-strong">{L({ ar: d.ar, en: d.en }, locale)}</td>
                    <td className="mk-mut">{L(d.courier, locale)}</td>
                    <td>
                      <span className={`mk-pill ${d.status}`}>{L(d.st, locale)}</span>
                    </td>
                    <td className="mk-mut">{L(d.eta, locale)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mk-apanel">
          <div className="mk-ap-head">
            <span className="mk-ap-t">{L({ ar: "المندوبون", en: "Couriers" }, locale)}</span>
            <span className="mk-ap-a">{L({ ar: "خريطة مباشرة", en: "Live map" }, locale)}</span>
          </div>
          <div className="mk-ap-body">
            <div
              style={{
                position: "relative",
                height: 120,
                borderRadius: 12,
                overflow: "hidden",
                border: "1px solid var(--border)",
                background: "linear-gradient(135deg, var(--surface-2), var(--surface-3))",
              }}
            >
              <span style={{ position: "absolute", top: 26, insetInlineStart: 34, color: "var(--brand-strong)" }}>
                <Icon name="mapPin" size={22} />
              </span>
              <span style={{ position: "absolute", top: 60, insetInlineStart: 118, color: "var(--danger)" }}>
                <Icon name="mapPin" size={20} />
              </span>
              <span style={{ position: "absolute", top: 40, insetInlineEnd: 40, color: "var(--tech)" }}>
                <Icon name="mapPin" size={20} />
              </span>
              <span
                style={{
                  position: "absolute",
                  bottom: 8,
                  insetInlineEnd: 10,
                  fontSize: 9.5,
                  fontWeight: 700,
                  color: "var(--text-muted)",
                  background: "var(--surface)",
                  borderRadius: 999,
                  padding: "2px 8px",
                }}
              >
                {L({ ar: "٣ مناطق نشطة", en: "3 live zones" }, locale)}
              </span>
            </div>

            <div style={{ marginTop: 12 }}>
              {couriers.map((c) => (
                <div className="mk-mini" key={c.en}>
                  <span className="mk-mi-ic">{c.emoji}</span>
                  <span>
                    <div className="mk-mi-t">{L({ ar: c.ar, en: c.en }, locale)}</div>
                    <div className="mk-mi-d">
                      {L({ ar: "٣ طلبات نشطة", en: "3 active" }, locale)} · {L(c.z, locale)}
                    </div>
                  </span>
                  <span className="mk-mi-v" style={{ marginInlineStart: "auto" }}>
                    <span className="mk-pill green">{L({ ar: "متاح", en: "Available" }, locale)}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminChrome>
  );
}
