import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, StatusBar, BottomNav } from "../frames";

const filters = [
  { ar: "الكل", en: "All", on: true },
  { ar: "ألواح", en: "Panels" },
  { ar: "عاكسات", en: "Inverters" },
  { ar: "بطاريات", en: "Batteries" },
];

const products = [
  {
    e: "☀️",
    brand: "Jinko Solar",
    ar: "لوح شمسي أحادي 550 واط",
    en: "550W Mono PERC Panel",
    price: "749",
    old: "890",
    rating: "4.8",
    chip: "sale",
  },
  {
    e: "☀️",
    brand: "Canadian Solar",
    ar: "لوح شمسي ثنائي الوجه 605 واط",
    en: "605W Bifacial Panel",
    price: "1,090",
    rating: "4.9",
    chip: "new",
  },
  {
    e: "⚡",
    brand: "Growatt",
    ar: "عاكس هجين 5 ك.و.أ",
    en: "5kVA Hybrid Inverter",
    price: "3,450",
    old: "3,990",
    rating: "4.7",
    chip: "sale",
  },
  {
    e: "🔋",
    brand: "Pylontech",
    ar: "بطارية ليثيوم 5.12 ك.و.س",
    en: "5.12kWh Lithium Battery",
    price: "4,200",
    rating: "4.9",
  },
  {
    e: "🔌",
    brand: "Victron",
    ar: "منظم شحن MPPT 100/50",
    en: "MPPT 100/50 Charge Controller",
    price: "1,320",
    rating: "4.8",
  },
  {
    e: "🛠️",
    brand: "SunMax Pro",
    ar: "قاعدة تثبيت ألواح على السطح",
    en: "Rooftop Mounting Kit",
    price: "289",
    old: "349",
    rating: "4.6",
    chip: "sale",
  },
];

export function AppCatalog({ locale }: { locale: Locale }) {
  return (
    <>
      <StatusBar locale={locale} />
      <div className="mk-body">
        <div className="mk-scroll">
          <div className="mk-appbar">
            <span className="mk-round">
              <Icon name="chevronRight" size={17} />
            </span>
            <div style={{ flex: 1 }}>
              <div className="mk-ab-title" style={{ fontSize: 15 }}>
                {L({ ar: "الطاقة الشمسية", en: "Solar Energy" }, locale)}
              </div>
              <div className="mk-ab-sub">
                {L({ ar: "ألواح · عاكسات · بطاريات", en: "Panels · Inverters · Batteries" }, locale)}
              </div>
            </div>
            <span className="mk-round">
              <Icon name="search" size={17} />
            </span>
          </div>

          <div className="mk-searchbar">
            <Icon name="search" size={15} />
            {L({ ar: "ابحث في الطاقة الشمسية…", en: "Search solar energy…" }, locale)}
            <span className="mk-filter">
              <Icon name="filter" size={15} />
            </span>
          </div>

          <div className="mk-chips" style={{ marginTop: 12 }}>
            {filters.map((f) => (
              <span className={`mk-fchip ${f.on ? "on" : ""}`} key={f.en}>
                {L(f, locale)}
              </span>
            ))}
            <span className="mk-fchip">
              {L({ ar: "الترتيب", en: "Sort" }, locale)}
            </span>
          </div>

          <div
            className="mk-sec"
            style={{ marginTop: 12, marginBottom: 8 }}
          >
            <span className="mk-ab-sub" style={{ fontSize: 11.5, fontWeight: 700 }}>
              {L({ ar: "١٢٨ منتج", en: "128 products" }, locale)}
            </span>
            <span
              className="mk-sec-a"
              style={{ display: "flex", alignItems: "center", gap: 4 }}
            >
              <Icon name="filter" size={12} />
              {L({ ar: "الأحدث", en: "Newest" }, locale)}
            </span>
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
                    <span
                      className={`mk-chip ${p.chip}`}
                      style={{ position: "absolute", top: 6, insetInlineStart: 6 }}
                    >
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
                        {p.price}{" "}
                        <span className="mk-cur">
                          {L({ ar: "ر.س", en: "SAR" }, locale)}
                        </span>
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
      <BottomNav active="categories" locale={locale} cartCount={3} />
    </>
  );
}
