import type { Locale, LangText } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, StatusBar, BottomNav } from "../frames";

const items: {
  e: string;
  brand: string;
  name: LangText;
  spec: LangText;
  qty: string;
  price: string;
}[] = [
  {
    e: "☀️",
    brand: "SunMax",
    name: { ar: "لوح شمسي 550 واط", en: "550W Solar Panel" },
    spec: { ar: "أحادي البلورة · SM-550M", en: "Monocrystalline · SM-550M" },
    qty: "4",
    price: "2,996",
  },
  {
    e: "🔋",
    brand: "VoltCore",
    name: { ar: "بطارية ليثيوم 5 ك.و.س", en: "5kWh Lithium Battery" },
    spec: { ar: "LiFePO4 · 51.2V · VC-5000", en: "LiFePO4 · 51.2V · VC-5000" },
    qty: "1",
    price: "4,200",
  },
  {
    e: "🛠️",
    brand: "MountPro",
    name: { ar: "طقم تثبيت الألواح", en: "Mounting Kit" },
    spec: { ar: "ألمنيوم · للأسطح · MK-04", en: "Aluminum · Rooftop · MK-04" },
    qty: "2",
    price: "760",
  },
];

export function AppCart({ locale }: { locale: Locale }) {
  return (
    <>
      <StatusBar locale={locale} />
      <div className="mk-body">
        <div className="mk-scroll">
          <div className="mk-appbar">
            <span className="mk-round">
              <Icon name="chevronLeft" size={17} />
            </span>
            <div style={{ flex: 1 }}>
              <div className="mk-ab-title">
                {L({ ar: "سلة التسوّق", en: "Shopping Cart" }, locale)}
              </div>
              <div className="mk-ab-sub">
                {L({ ar: "3 منتجات · 7 قطع", en: "3 items · 7 units" }, locale)}
              </div>
            </div>
            <span className="mk-round">
              <Icon name="trash" size={17} />
            </span>
          </div>

          {items.map((it) => (
            <div className="mk-lrow" key={it.brand}>
              <span className="mk-thumb">{it.e}</span>
              <div className="mk-lmain">
                <div className="mk-lt">{L(it.name, locale)}</div>
                <div className="mk-ld">{L(it.spec, locale)}</div>
                <div
                  className="mk-prow"
                  style={{ marginTop: 7 }}
                >
                  <span className="mk-qty">
                    <span className="mk-qbtn">
                      <Icon name="minus" size={12} />
                    </span>
                    <span className="mk-qn">{it.qty}</span>
                    <span className="mk-qbtn">
                      <Icon name="plus" size={12} />
                    </span>
                  </span>
                  <span className="mk-price">
                    {it.price}{" "}
                    <span className="mk-cur">
                      {L({ ar: "ر.س", en: "SAR" }, locale)}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          ))}

          <div
            className="mk-input"
            style={{ marginTop: 14, justifyContent: "space-between" }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
              <Icon name="coins" size={15} />
              <span className="ph">
                {L({ ar: "أدخل رمز الخصم", en: "Enter coupon code" }, locale)}
              </span>
            </span>
            <span
              className="mk-btn ghost"
              style={{ padding: "6px 14px", fontSize: 12, borderRadius: 9 }}
            >
              {L({ ar: "تطبيق", en: "Apply" }, locale)}
            </span>
          </div>

          <div className="mk-summary">
            <div className="mk-srow">
              <span>{L({ ar: "المجموع الفرعي", en: "Subtotal" }, locale)}</span>
              <span>
                7,956 {L({ ar: "ر.س", en: "SAR" }, locale)}
              </span>
            </div>
            <div className="mk-srow">
              <span>{L({ ar: "التوصيل", en: "Shipping" }, locale)}</span>
              <span>
                1,300 {L({ ar: "ر.س", en: "SAR" }, locale)}
              </span>
            </div>
            <div className="mk-srow">
              <span>
                {L(
                  {
                    ar: "ضريبة القيمة المضافة 15%",
                    en: "VAT 15%",
                  },
                  locale
                )}
              </span>
              <span>
                1,388 {L({ ar: "ر.س", en: "SAR" }, locale)}
              </span>
            </div>
            <div className="mk-srow" style={{ color: "var(--success)", fontWeight: 700 }}>
              <span>{L({ ar: "خصم SUN15", en: "Discount SUN15" }, locale)}</span>
              <span>− 1,193 {L({ ar: "ر.س", en: "SAR" }, locale)}</span>
            </div>
            <div className="mk-srow total">
              <span>{L({ ar: "الإجمالي", en: "Total" }, locale)}</span>
              <span>
                10,637 {L({ ar: "ر.س", en: "SAR" }, locale)}
              </span>
            </div>
          </div>

          <div className="mk-btn primary block" style={{ marginTop: 14 }}>
            {L({ ar: "متابعة الدفع", en: "Proceed to checkout" }, locale)}
            <Icon name="arrowRight" size={16} />
          </div>
        </div>
      </div>
      <BottomNav active="cart" locale={locale} cartCount={3} />
    </>
  );
}
