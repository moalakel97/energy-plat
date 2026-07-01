import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, AdminChrome } from "../frames";

const kpis = [
  { icon: "cpu", ar: "أجهزة نشطة", en: "Active", v: "126", d: { ar: "متصلة الآن", en: "Online now" }, tone: "mk-up" },
  { icon: "bolt", ar: "غير متصلة", en: "Offline", v: "4", d: { ar: "آخر اتصال قبل ساعة", en: "Last seen 1h ago" }, tone: "mk-down" },
  { icon: "shield", ar: "تنبيهات حرجة", en: "Critical alerts", v: "3", d: { ar: "تحتاج تدخلاً فورياً", en: "Needs action" }, tone: "mk-down" },
  { icon: "coins", ar: "اشتراكات", en: "Subscriptions", v: "58", d: { ar: "مراقبة نشطة", en: "Active monitoring" }, tone: "mk-up" },
];

const devices = [
  {
    e: "⚡",
    model: "Deye SUN-5K Hybrid",
    serial: "SN-INV-5K-0293",
    cust: { ar: "أحمد العتيبي", en: "A. Alotaibi" },
    type: { ar: "عاكس", en: "Inverter" },
    reading: "3.2 kW",
    status: "green",
    st: { ar: "متصل", en: "Online" },
  },
  {
    e: "🔋",
    model: "Pylontech US5000",
    serial: "SN-BAT-5K-1187",
    cust: { ar: "شركة نور للطاقة", en: "Noor Energy Co." },
    type: { ar: "بطارية", en: "Battery" },
    reading: "82 %",
    status: "green",
    st: { ar: "متصل", en: "Online" },
  },
  {
    e: "📟",
    model: "Schneider EM6400",
    serial: "SN-MTR-3P-0451",
    cust: { ar: "مزرعة الواحة", en: "Oasis Farm" },
    type: { ar: "عداد ذكي", en: "Smart meter" },
    reading: "0.0 kW",
    status: "amber",
    st: { ar: "غير متصل", en: "Offline" },
  },
  {
    e: "🔌",
    model: "Wallbox Pulsar 22",
    serial: "SN-EVC-22K-0078",
    cust: { ar: "خالد الشمري", en: "K. Alshamri" },
    type: { ar: "شاحن مركبات", en: "EV charger" },
    reading: "7.4 kW",
    status: "green",
    st: { ar: "متصل", en: "Online" },
  },
  {
    e: "🛢️",
    model: "FG Wilson P88-5",
    serial: "SN-GEN-8K-0342",
    cust: { ar: "مستودعات الخليج", en: "Gulf Warehouses" },
    type: { ar: "مولد", en: "Generator" },
    reading: "6.1 kVA",
    status: "red",
    st: { ar: "تنبيه", en: "Alert" },
  },
];

export function AdminIoT({ locale }: { locale: Locale }) {
  return (
    <AdminChrome
      active="iot"
      locale={locale}
      title={{ ar: "أجهزة إنترنت الأشياء", en: "IoT Devices" }}
      subtitle={{ ar: "سجل الأجهزة والقياسات والتنبيهات", en: "Registry, telemetry & alerts" }}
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
            <div className={`mk-ak-d ${k.tone}`}>{L(k.d, locale)}</div>
          </div>
        ))}
      </div>

      <div className="mk-acols">
        <div className="mk-apanel">
          <div className="mk-ap-head">
            <span className="mk-ap-t">{L({ ar: "الأجهزة المسجّلة", en: "Registered devices" }, locale)}</span>
            <span className="mk-ap-a">{L({ ar: "عرض الكل", en: "View all" }, locale)}</span>
          </div>
          <div className="mk-ap-body" style={{ padding: "4px 6px" }}>
            <table className="mk-atable">
              <thead>
                <tr>
                  <th>{L({ ar: "الجهاز", en: "Device" }, locale)}</th>
                  <th>{L({ ar: "العميل", en: "Customer" }, locale)}</th>
                  <th>{L({ ar: "النوع", en: "Type" }, locale)}</th>
                  <th>{L({ ar: "آخر قراءة", en: "Last reading" }, locale)}</th>
                  <th>{L({ ar: "الحالة", en: "Status" }, locale)}</th>
                </tr>
              </thead>
              <tbody>
                {devices.map((d) => (
                  <tr key={d.serial}>
                    <td>
                      <div className="mk-prodcell">
                        <span className="mk-tt">{d.e}</span>
                        <span>
                          <div className="mk-strong">{d.model}</div>
                          <div className="mk-mono">{d.serial}</div>
                        </span>
                      </div>
                    </td>
                    <td className="mk-mut">{L(d.cust, locale)}</td>
                    <td className="mk-mut">{L(d.type, locale)}</td>
                    <td className="mk-strong">
                      <span className="mk-mono">{d.reading}</span>
                    </td>
                    <td>
                      <span className={`mk-pill ${d.status}`}>{L(d.st, locale)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mk-apanel">
          <div className="mk-ap-head">
            <span className="mk-ap-t">{L({ ar: "أحدث القياسات", en: "Latest telemetry" }, locale)}</span>
            <span className="mk-ap-a mk-mono">SN-INV-5K-0293</span>
          </div>
          <div className="mk-ap-body">
            <div style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
              <Icon name="sun" size={13} style={{ color: "var(--energy)" }} />
              {L({ ar: "إنتاج اليوم — Deye SUN-5K", en: "Today's output — Deye SUN-5K" }, locale)}
            </div>
            <div className="mk-barchart" style={{ height: 108 }}>
              {[
                { h: 14, ar: "٦ص", en: "6a" },
                { h: 38, ar: "٩ص", en: "9a" },
                { h: 72, ar: "١٢م", en: "12p" },
                { h: 96, ar: "١م", en: "1p" },
                { h: 64, ar: "٣م", en: "3p" },
                { h: 34, ar: "٥م", en: "5p" },
                { h: 10, ar: "٧م", en: "7p" },
              ].map((b, i) => (
                <div className="mk-bcol" key={i}>
                  <div className="mk-bar" style={{ height: `${b.h}%` }} />
                  <span className="mk-blabel">{L({ ar: b.ar, en: b.en }, locale)}</span>
                </div>
              ))}
            </div>
            <div className="mk-legend2" style={{ marginBottom: 12 }}>
              <span>
                <i style={{ background: "var(--brand)" }} />
                {L({ ar: "الذروة 4.8 kW", en: "Peak 4.8 kW" }, locale)}
              </span>
              <span>
                <i style={{ background: "var(--surface-3)" }} />
                {L({ ar: "الإجمالي 27.4 kWh", en: "Total 27.4 kWh" }, locale)}
              </span>
            </div>

            <div className="mk-alert crit">
              <span className="mk-al-ic">
                <Icon name="shield" size={16} />
              </span>
              <span>
                <div className="mk-al-t">{L({ ar: "انقطاع الشبكة", en: "Grid fault" }, locale)}</div>
                <div className="mk-al-d">{L({ ar: "تحوّل إلى البطارية · قبل ٤ دقائق", en: "Switched to battery · 4 min ago" }, locale)}</div>
              </span>
            </div>
            <div className="mk-alert warn">
              <span className="mk-al-ic">
                <Icon name="bolt" size={16} />
              </span>
              <span>
                <div className="mk-al-t">{L({ ar: "ارتفاع الحرارة", en: "High temperature" }, locale)}</div>
                <div className="mk-al-d">{L({ ar: "58° بالوحدة · قبل ١٢ دقيقة", en: "58° at unit · 12 min ago" }, locale)}</div>
              </span>
            </div>
          </div>
        </div>
      </div>
    </AdminChrome>
  );
}
