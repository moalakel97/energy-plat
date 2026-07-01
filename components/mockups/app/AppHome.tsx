import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, StatusBar, BottomNav } from "../frames";

const cats = [
  { e: "☀️", ar: "طاقة شمسية", en: "Solar" },
  { e: "🔋", ar: "بطاريات", en: "Batteries" },
  { e: "⚡", ar: "عاكسات", en: "Inverters" },
  { e: "🛢️", ar: "مولدات", en: "Generators" },
  { e: "📟", ar: "عدّادات ذكية", en: "Smart Meters" },
  { e: "🛠️", ar: "خدمات", en: "Services" },
];

const products = [
  { e: "☀️", brand: "SunMax", ar: "لوح شمسي 550 واط", en: "550W Solar Panel", price: "749", old: "890", rating: "4.8", chip: "sale" },
  { e: "🔋", brand: "VoltCore", ar: "بطارية ليثيوم 5 ك.و.س", en: "5kWh Lithium Battery", price: "4,200", old: "", rating: "4.9", chip: "new" },
];

export function AppHome({ locale }: { locale: Locale }) {
  return (
    <>
      <StatusBar locale={locale} />
      <div className="mk-body">
        <div className="mk-scroll">
          <div className="mk-appbar">
            <span className="mk-round brand">
              <Icon name="bolt" size={17} />
            </span>
            <div style={{ flex: 1 }}>
              <div className="mk-ab-sub">{L({ ar: "التوصيل إلى", en: "Deliver to" }, locale)}</div>
              <div className="mk-ab-title" style={{ fontSize: 13.5, display: "flex", alignItems: "center", gap: 4 }}>
                <Icon name="mapPin" size={13} />
                {L({ ar: "الرياض، حي النخيل", en: "Riyadh, Al Nakheel" }, locale)}
              </div>
            </div>
            <span className="mk-round">
              <Icon name="bell" size={17} />
              <span className="mk-dot-badge">2</span>
            </span>
          </div>

          <div className="mk-searchbar">
            <Icon name="search" size={15} />
            {L({ ar: "ابحث عن ألواح، بطاريات، عاكسات…", en: "Search panels, batteries, inverters…" }, locale)}
            <span className="mk-filter">
              <Icon name="filter" size={15} />
            </span>
          </div>

          <div className="mk-banner" style={{ marginTop: 12 }}>
            <span className="mk-bn-tag">{L({ ar: "عرض الطاقة الشمسية", en: "Solar Offer" }, locale)}</span>
            <div className="mk-bn-title">{L({ ar: "خصم 15% على أنظمة الطاقة", en: "15% off energy systems" }, locale)}</div>
            <div className="mk-bn-sub">{L({ ar: "ألواح + بطاريات + تركيب", en: "Panels + batteries + installation" }, locale)}</div>
            <span className="mk-bn-btn">{L({ ar: "تسوّق الآن", en: "Shop now" }, locale)}</span>
            <span className="mk-bn-emoji">☀️</span>
          </div>

          <div className="mk-sec">
            <span className="mk-sec-t">{L({ ar: "الأقسام", en: "Categories" }, locale)}</span>
            <span className="mk-sec-a">{L({ ar: "الكل", en: "See all" }, locale)}</span>
          </div>
          <div className="mk-cats">
            {cats.map((c) => (
              <div className="mk-cat" key={c.en}>
                <span className="mk-cat-ic">{c.e}</span>
                <span className="mk-cat-l">{L(c, locale)}</span>
              </div>
            ))}
          </div>

          <div className="mk-sec">
            <span className="mk-sec-t">{L({ ar: "الأكثر مبيعاً", en: "Best Sellers" }, locale)}</span>
            <span className="mk-sec-a">{L({ ar: "الكل", en: "See all" }, locale)}</span>
          </div>
          <div className="mk-pgrid">
            {products.map((p) => (
              <div className="mk-pcard" key={p.en}>
                <div className="mk-pimg">
                  {p.e}
                  <span className="mk-pfav">
                    <Icon name="heart" size={13} />
                  </span>
                  {p.chip && (
                    <span className={`mk-chip ${p.chip}`} style={{ position: "absolute", top: 6, insetInlineStart: 6 }}>
                      {p.chip === "sale"
                        ? L({ ar: "خصم", en: "Sale" }, locale)
                        : L({ ar: "جديد", en: "New" }, locale)}
                    </span>
                  )}
                </div>
                <div className="mk-pbody">
                  <div className="mk-pbrand">{p.brand}</div>
                  <div className="mk-pname">{L(p, locale)}</div>
                  <div className="mk-prow">
                    <div>
                      <span className="mk-price">
                        {p.price} <span className="mk-cur">{L({ ar: "ر.س", en: "SAR" }, locale)}</span>
                      </span>
                      {p.old && <span className="mk-old">{p.old}</span>}
                    </div>
                    <span className="mk-addbtn">
                      <Icon name="plus" size={15} />
                    </span>
                  </div>
                  <div className="mk-rating" style={{ marginTop: 4 }}>
                    <Icon name="star" size={11} /> {p.rating}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="home" locale={locale} cartCount={3} />
    </>
  );
}
