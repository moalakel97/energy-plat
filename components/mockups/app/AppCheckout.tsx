import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, StatusBar } from "../frames";

const payments = [
  { key: "mada", e: "💳", ar: "مدى", en: "mada", d: { ar: "بطاقة تنتهي بـ 4821", en: "Card ending 4821" }, on: true },
  { key: "visa", e: "🏦", ar: "Visa / Mastercard", en: "Visa / Mastercard", d: { ar: "بطاقة ائتمانية", en: "Credit card" }, on: false },
  { key: "applepay", e: "", ar: "Apple Pay", en: "Apple Pay", d: { ar: "دفع سريع وآمن", en: "Fast & secure" }, on: false },
  { key: "cod", e: "🚚", ar: "الدفع عند الاستلام", en: "Cash on delivery", d: { ar: "رسوم إضافية 15 ر.س", en: "Extra fee SAR 15" }, on: false },
];

export function AppCheckout({ locale }: { locale: Locale }) {
  return (
    <>
      <StatusBar locale={locale} />
      <div className="mk-body">
        <div className="mk-scroll">
          <div className="mk-appbar">
            <span className="mk-round">
              <Icon name="chevronRight" size={17} style={locale === "ar" ? undefined : { transform: "scaleX(-1)" }} />
            </span>
            <div className="mk-ab-title">{L({ ar: "إتمام الطلب", en: "Checkout" }, locale)}</div>
          </div>

          {/* Delivery address */}
          <div className="mk-sec">
            <span className="mk-sec-t">{L({ ar: "عنوان التوصيل", en: "Delivery address" }, locale)}</span>
            <span className="mk-sec-a">{L({ ar: "تغيير", en: "Change" }, locale)}</span>
          </div>
          <div
            style={{
              border: "1px solid var(--brand)",
              borderRadius: 13,
              padding: "11px 12px",
              background: "var(--brand-soft)",
            }}
          >
            <div className="mk-lrow" style={{ padding: 0, border: "none", alignItems: "flex-start" }}>
              <span
                className="mk-round"
                style={{ background: "var(--brand)", color: "#fff", width: 34, height: 34 }}
              >
                <Icon name="mapPin" size={17} />
              </span>
              <div className="mk-lmain">
                <div className="mk-lt">{L({ ar: "المنزل — الرياض، حي النخيل", en: "Home — Riyadh, Al Nakheel" }, locale)}</div>
                <div className="mk-ld">
                  {L({ ar: "طريق الأمير تركي، مبنى 3، شقة 12", en: "Prince Turki Rd, Bldg 3, Apt 12" }, locale)}
                </div>
                <div className="mk-ld" style={{ direction: "ltr", textAlign: locale === "ar" ? "right" : "left" }}>
                  +966 55 123 4567
                </div>
              </div>
              <span className="mk-round" style={{ width: 28, height: 28 }}>
                <Icon name="edit" size={14} />
              </span>
            </div>
          </div>

          <div className="mk-seg" style={{ marginTop: 12 }}>
            <span className="mk-sg on">{L({ ar: "توصيل", en: "Delivery" }, locale)}</span>
            <span className="mk-sg">{L({ ar: "استلام", en: "Pickup" }, locale)}</span>
          </div>

          {/* Payment method */}
          <div className="mk-sec" style={{ marginTop: 6 }}>
            <span className="mk-sec-t">{L({ ar: "طريقة الدفع", en: "Payment method" }, locale)}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
            {payments.map((p) => (
              <div
                key={p.key}
                className="mk-lrow"
                style={{
                  padding: "10px 12px",
                  border: `1px solid ${p.on ? "var(--brand)" : "var(--border)"}`,
                  borderRadius: 12,
                  background: p.on ? "var(--brand-soft)" : "var(--surface)",
                }}
              >
                <span className="mk-thumb" style={{ width: 38, height: 38, fontSize: 18, borderRadius: 10 }}>
                  {p.key === "applepay" ? <Icon name="phone" size={18} /> : p.e}
                </span>
                <div className="mk-lmain">
                  <div className="mk-lt">{L({ ar: p.ar, en: p.en }, locale)}</div>
                  <div className="mk-ld">{L(p.d, locale)}</div>
                </div>
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    border: `2px solid ${p.on ? "var(--brand)" : "var(--border-strong)"}`,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  {p.on && (
                    <span style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--brand)" }} />
                  )}
                </span>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="mk-summary">
            <div className="mk-srow">
              <span>{L({ ar: "المجموع الفرعي (3 عناصر)", en: "Subtotal (3 items)" }, locale)}</span>
              <span>
                3,180 <span>{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
              </span>
            </div>
            <div className="mk-srow">
              <span>{L({ ar: "رسوم التوصيل", en: "Delivery fee" }, locale)}</span>
              <span style={{ color: "var(--success)", fontWeight: 700 }}>
                {L({ ar: "مجاني", en: "Free" }, locale)}
              </span>
            </div>
            <div className="mk-srow">
              <span>{L({ ar: "ضريبة القيمة المضافة 15%", en: "VAT 15%" }, locale)}</span>
              <span>
                423 <span>{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
              </span>
            </div>
            <div className="mk-srow">
              <span>{L({ ar: "خصم SOLAR15", en: "Discount SOLAR15" }, locale)}</span>
              <span style={{ color: "var(--danger)" }}>
                −358 <span>{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
              </span>
            </div>
            <div className="mk-srow total">
              <span>{L({ ar: "الإجمالي شامل الضريبة", en: "Total incl. VAT" }, locale)}</span>
              <span>
                3,245 <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)" }}>{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mk-actionbar">
        <div className="mk-ab-price">
          <span className="l">{L({ ar: "المبلغ الإجمالي", en: "Total" }, locale)}</span>
          <span className="v">
            3,245 <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)" }}>{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
          </span>
        </div>
        <span className="mk-btn primary" style={{ flex: 1 }}>
          <Icon name="check" size={16} />
          {L({ ar: "تأكيد الطلب", en: "Place order" }, locale)}
        </span>
      </div>
    </>
  );
}
