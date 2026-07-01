import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, StatusBar } from "../frames";

const specs = [
  { k: { ar: "القدرة", en: "Power" }, v: "5kW" },
  { k: { ar: "الجهد", en: "Voltage" }, v: "48V" },
  { k: { ar: "الكفاءة", en: "Efficiency" }, v: "97.5%" },
  { k: { ar: "الضمان", en: "Warranty" }, v: { ar: "5 سنوات", en: "5 years" } },
  { k: { ar: "التوافق", en: "Compatibility" }, v: { ar: "شمسي + بطارية", en: "PV + Battery" } },
];

const accessories = [
  { e: "🛠️", ar: "طقم تركيب حائطي", en: "Wall Mounting Kit", price: "180" },
  { e: "🔋", ar: "بطارية ليثيوم 5 ك.و.س", en: "5kWh Lithium Battery", price: "4,200" },
];

export function AppProduct({ locale }: { locale: Locale }) {
  return (
    <>
      <StatusBar locale={locale} />
      <div className="mk-body">
        <div className="mk-scroll pad0">
          <div className="mk-detail-img">
            ⚡
            <span className="mk-round mk-di-back">
              <Icon name={locale === "ar" ? "chevronRight" : "chevronLeft"} size={17} />
            </span>
            <span className="mk-round mk-di-fav">
              <Icon name="heart" size={17} />
            </span>
            <span className="mk-dots">
              <i className="on" />
              <i />
              <i />
            </span>
          </div>

          <div style={{ padding: 12 }}>
            <div className="mk-pbrand" style={{ fontSize: 10.5 }}>VoltCore</div>
            <div style={{ fontSize: 16, fontWeight: 800, margin: "3px 0 7px", lineHeight: 1.3 }}>
              {L({ ar: "عاكس شمسي هجين 5 كيلوواط", en: "5kW Hybrid Solar Inverter" }, locale)}
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <span className="mk-rating">
                <Icon name="star" size={11} /> 4.9 · 212
              </span>
              <span className="mk-chip ok">
                <Icon name="check" size={11} />
                {L({ ar: "متوفر", en: "In stock" }, locale)}
              </span>
              <span className="mk-pbrand" style={{ marginInlineStart: "auto" }}>SKU: VC-INV-5K48</span>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
              <span className="mk-price" style={{ fontSize: 22 }}>
                3,480 <span className="mk-cur">{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
              </span>
              <span className="mk-old" style={{ fontSize: 13 }}>3,990</span>
              <span className="mk-chip sale" style={{ marginInlineStart: 6 }}>
                {L({ ar: "توفير 510", en: "Save 510" }, locale)}
              </span>
            </div>

            <div className="mk-seg">
              <span className="mk-sg on">{L({ ar: "نظرة عامة", en: "Overview" }, locale)}</span>
              <span className="mk-sg">{L({ ar: "المواصفات", en: "Specs" }, locale)}</span>
              <span className="mk-sg">{L({ ar: "التقييمات", en: "Reviews" }, locale)}</span>
            </div>

            <div style={{ fontSize: 11.5, color: "var(--text-muted)", lineHeight: 1.6, marginBottom: 6 }}>
              {L(
                {
                  ar: "عاكس هجين ذكي يدير الطاقة الشمسية والبطارية والشبكة في وحدة واحدة، مع مراقبة عبر التطبيق.",
                  en: "Smart hybrid inverter managing solar, battery and grid in one unit, with in-app monitoring.",
                },
                locale
              )}
            </div>

            {specs.map((s) => (
              <div className="mk-spec" key={s.k.en}>
                <span className="k">{L(s.k, locale)}</span>
                <span className="v">{typeof s.v === "string" ? s.v : L(s.v, locale)}</span>
              </div>
            ))}

            <div className="mk-sec" style={{ margin: "16px 0 4px" }}>
              <span className="mk-sec-t">{L({ ar: "أضف الملحقات", en: "Add accessories" }, locale)}</span>
              <span className="mk-sec-a">{L({ ar: "الكل", en: "See all" }, locale)}</span>
            </div>
            {accessories.map((a) => (
              <div className="mk-mini" key={a.en}>
                <span className="mk-mi-ic">{a.e}</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <div className="mk-mi-t">{L(a, locale)}</div>
                  <div className="mk-mi-d">
                    {a.price} {L({ ar: "ر.س", en: "SAR" }, locale)}
                  </div>
                </span>
                <span className="mk-addbtn">
                  <Icon name="plus" size={15} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mk-actionbar">
        <div className="mk-ab-price">
          <span className="l">{L({ ar: "الإجمالي", en: "Total" }, locale)}</span>
          <span className="v">
            3,480 {L({ ar: "ر.س", en: "SAR" }, locale)}
          </span>
        </div>
        <span className="mk-btn primary block" style={{ flex: 1 }}>
          <Icon name="cart" size={16} />
          {L({ ar: "أضف إلى السلة", en: "Add to cart" }, locale)}
        </span>
      </div>
    </>
  );
}
