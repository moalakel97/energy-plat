import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, StatusBar, BottomNav } from "../frames";

const steps = [
  { state: "done", ar: "تم الطلب", en: "Order placed", tAr: "١٠:٠٥ ص", tEn: "10:05 AM" },
  { state: "done", ar: "تم التأكيد", en: "Confirmed", tAr: "١٠:١٨ ص", tEn: "10:18 AM" },
  { state: "done", ar: "تم التجهيز", en: "Packed", tAr: "١١:٤٠ ص", tEn: "11:40 AM" },
  { state: "now", ar: "قيد التوصيل", en: "Out for delivery", tAr: "٢:١٥ م", tEn: "2:15 PM" },
  { state: "", ar: "تم التسليم", en: "Delivered", tAr: "متوقع ٤:٣٠ م", tEn: "Est. 4:30 PM" },
];

export function AppTracking({ locale }: { locale: Locale }) {
  return (
    <>
      <StatusBar locale={locale} />
      <div className="mk-body">
        <div className="mk-scroll">
          <div className="mk-appbar">
            <span className="mk-round">
              <Icon name={locale === "ar" ? "chevronRight" : "chevronLeft"} size={17} />
            </span>
            <div style={{ flex: 1 }}>
              <div className="mk-ab-title">{L({ ar: "تتبّع الطلب", en: "Track Order" }, locale)}</div>
              <div className="mk-ab-sub mk-mono">#ES-20481</div>
            </div>
            <span className="mk-round">
              <Icon name="headset" size={17} />
            </span>
          </div>

          <div className="mk-banner" style={{ marginTop: 2 }}>
            <span className="mk-bn-tag">{L({ ar: "شحنة نشطة", en: "Active shipment" }, locale)}</span>
            <div className="mk-bn-title">{L({ ar: "قيد التوصيل", en: "Out for delivery" }, locale)}</div>
            <div className="mk-bn-sub" style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <Icon name="clock" size={13} />
              {L({ ar: "الوصول المتوقع 4:30 م", en: "ETA 4:30 PM" }, locale)}
            </div>
            <span className="mk-bn-emoji">🚚</span>
          </div>

          <div className="mk-sec">
            <span className="mk-sec-t">{L({ ar: "مراحل الشحنة", en: "Shipment progress" }, locale)}</span>
            <span className="mk-sec-a">{L({ ar: "٤ من ٥", en: "4 of 5" }, locale)}</span>
          </div>

          <div className="mk-track">
            {steps.map((s) => (
              <div className={`mk-tstep ${s.state}`} key={s.en}>
                <span className="mk-tdot">
                  {s.state === "done" && <Icon name="check" size={11} />}
                </span>
                <div className="mk-tinfo">
                  <div className="mk-tt">{L(s, locale)}</div>
                  <div className="mk-td">{L({ ar: s.tAr, en: s.tEn }, locale)}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mk-sec">
            <span className="mk-sec-t">{L({ ar: "مندوب التوصيل", en: "Your courier" }, locale)}</span>
          </div>
          <div className="mk-lrow" style={{ borderBlockEnd: "none" }}>
            <span className="mk-thumb">🚚</span>
            <div className="mk-lmain">
              <div className="mk-lt">{L({ ar: "المندوب: سعد الغامدي", en: "Courier: Saad Al-Ghamdi" }, locale)}</div>
              <div className="mk-ld">
                {L({ ar: "تويوتا هايلكس • ", en: "Toyota Hilux • " }, locale)}
                <span className="mk-mono">RUH 4821</span>
              </div>
            </div>
            <span className="mk-round brand">
              <Icon name="phone" size={17} />
            </span>
          </div>

          <div className="mk-sec">
            <span className="mk-sec-t">{L({ ar: "محتويات الطلب", en: "Order items" }, locale)}</span>
            <span className="mk-sec-a">{L({ ar: "التفاصيل", en: "Details" }, locale)}</span>
          </div>
          <div>
            <div className="mk-mini">
              <span className="mk-mi-ic">☀️</span>
              <div>
                <div className="mk-mi-t">{L({ ar: "لوح شمسي 550 واط", en: "550W Solar Panel" }, locale)}</div>
                <div className="mk-mi-d">SunMax • SKU SP-550M</div>
              </div>
              <span className="mk-mi-v">×4</span>
            </div>
            <div className="mk-mini">
              <span className="mk-mi-ic">⚡</span>
              <div>
                <div className="mk-mi-t">{L({ ar: "عاكس هجين 5 ك.و", en: "5kW Hybrid Inverter" }, locale)}</div>
                <div className="mk-mi-d">VoltCore • SKU INV-5KH</div>
              </div>
              <span className="mk-mi-v">×1</span>
            </div>
          </div>
        </div>
      </div>
      <BottomNav active="orders" locale={locale} cartCount={3} />
    </>
  );
}
