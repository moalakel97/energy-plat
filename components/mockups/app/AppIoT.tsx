import type { CSSProperties } from "react";
import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, StatusBar, BottomNav } from "../frames";

const tiles = [
  {
    ar: "القدرة الآن",
    en: "Power now",
    icon: "bolt",
    value: "3.2",
    unit: "kW",
    spark: [40, 55, 48, 70, 62, 84, 78, 100],
  },
  { ar: "الجهد", en: "Voltage", icon: "chart", value: "48.6", unit: "V" },
  {
    ar: "إنتاج اليوم",
    en: "Today's energy",
    icon: "sun",
    value: "22.4",
    unit: "kWh",
    trend: { up: true, label: "+8%" },
  },
  { ar: "الحرارة", en: "Temp", icon: "gear", value: "41", unit: "°C" },
];

export function AppIoT({ locale }: { locale: Locale }) {
  return (
    <>
      <StatusBar locale={locale} />
      <div className="mk-body">
        <div className="mk-scroll">
          <div className="mk-appbar">
            <div style={{ flex: 1 }}>
              <div className="mk-ab-title">
                {L({ ar: "أجهزتي", en: "My Devices" }, locale)}
              </div>
              <div className="mk-ab-sub">
                {L({ ar: "مراقبة مباشرة للطاقة", en: "Live energy monitoring" }, locale)}
              </div>
            </div>
            <span className="mk-round brand">
              <Icon name="plus" size={17} />
            </span>
          </div>

          {/* Device selector — selected */}
          <div
            className="mk-lrow"
            style={{
              border: "1px solid var(--brand)",
              borderRadius: 14,
              padding: 11,
              background: "var(--brand-soft)",
              boxShadow: "0 0 0 3px var(--brand-soft)",
            }}
          >
            <span className="mk-thumb" style={{ background: "var(--surface)" }}>
              ⚡
            </span>
            <div className="mk-lmain">
              <div className="mk-lt">
                {L({ ar: "عاكس شمسي — المنزل", en: "Solar Inverter — Home" }, locale)}
              </div>
              <div className="mk-ld mk-mono" style={{ direction: "ltr" }}>
                SN: SG-8K-4471-2213
              </div>
            </div>
            <span className="mk-chip ok">
              <Icon name="check" size={11} />
              {L({ ar: "متصل", en: "Online" }, locale)}
            </span>
          </div>

          {/* Battery state of charge gauge */}
          <div className="mk-gauge-wrap" style={{ marginTop: 12 }}>
            <div className="mk-gauge" style={{ "--pct": "78%" } as CSSProperties}>
              <div className="mk-gauge-in">78%</div>
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800 }}>
                {L({ ar: "حالة شحن البطارية", en: "Battery state of charge" }, locale)}
              </div>
              <div
                style={{
                  fontSize: 10.5,
                  color: "var(--text-muted)",
                  marginTop: 3,
                  lineHeight: 1.4,
                }}
              >
                {L(
                  {
                    ar: "٩.٤ ك.و.س متبقية · يكفي حتى الفجر",
                    en: "9.4 kWh remaining · lasts until dawn",
                  },
                  locale,
                )}
              </div>
              <div className="mk-chip ok" style={{ marginTop: 6 }}>
                <Icon name="bolt" size={11} />
                {L({ ar: "قيد الشحن", en: "Charging" }, locale)}
              </div>
            </div>
          </div>

          {/* Live readings grid */}
          <div className="mk-sec">
            <span className="mk-sec-t">
              {L({ ar: "قراءات مباشرة", en: "Live readings" }, locale)}
            </span>
            <span className="mk-sec-a">
              {L({ ar: "آخر تحديث الآن", en: "Updated now" }, locale)}
            </span>
          </div>
          <div className="mk-iot-grid">
            {tiles.map((tile) => (
              <div className="mk-iot-tile" key={tile.en}>
                <div className="mk-it-l">
                  <Icon name={tile.icon} size={13} />
                  {L(tile, locale)}
                </div>
                <div className="mk-it-v">
                  {tile.value} <small>{tile.unit}</small>
                </div>
                {tile.trend && (
                  <div className={`mk-it-trend ${tile.trend.up ? "mk-up" : "mk-down"}`}>
                    {tile.trend.label} {L({ ar: "عن الأمس", en: "vs yesterday" }, locale)}
                  </div>
                )}
                {tile.spark && (
                  <div className="mk-spark">
                    {tile.spark.map((h, i) => (
                      <i key={i} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Alerts */}
          <div className="mk-sec">
            <span className="mk-sec-t">{L({ ar: "التنبيهات", en: "Alerts" }, locale)}</span>
            <span className="mk-sec-a">{L({ ar: "الكل", en: "See all" }, locale)}</span>
          </div>

          <div className="mk-alert ok">
            <span className="mk-al-ic">
              <Icon name="check" size={16} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="mk-al-t">
                {L({ ar: "الأداء طبيعي", en: "Performance normal" }, locale)}
              </div>
              <div className="mk-al-d">
                {L(
                  {
                    ar: "جميع القراءات ضمن النطاق الآمن · ٩:٤٠ ص",
                    en: "All readings within safe range · 9:40 AM",
                  },
                  locale,
                )}
              </div>
            </div>
          </div>

          <div className="mk-alert warn">
            <span className="mk-al-ic">
              <Icon name="bolt" size={16} />
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="mk-al-t">
                {L({ ar: "ارتفاع حرارة العاكس", en: "Inverter temperature high" }, locale)}
              </div>
              <div className="mk-al-d">
                {L(
                  {
                    ar: "41°C — يُنصح بتحسين التهوية · قبل ٥ دقائق",
                    en: "41°C — improve ventilation advised · 5 min ago",
                  },
                  locale,
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <BottomNav active="home" locale={locale} cartCount={3} />
    </>
  );
}
