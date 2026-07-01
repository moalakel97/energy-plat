"use client";

import Link from "next/link";
import { pages, categoryOrder, pagesByCategory } from "@/lib/content";
import { useApp } from "@/components/providers";
import { ui, t } from "@/lib/i18n";
import { Icon } from "@/components/common/Icon";

const catBlurb = {
  commercial: {
    ar: "العرض الفني والمالي وجدول الدفعات ونطاق التسليم.",
    en: "The technical & financial proposal, payment plan, and delivery scope.",
  },
  business: {
    ar: "الأساس التجاري: الأهداف، النطاق، والمتطلبات.",
    en: "Business foundation: goals, scope, and requirements.",
  },
  product: {
    ar: "تعريف المنتج: الخصائص، الأدوار، والرحلات.",
    en: "Product definition: features, roles, and journeys.",
  },
  technical: {
    ar: "الأساس الهندسي: المعمارية، البيانات، والأمان.",
    en: "Engineering base: architecture, data, and security.",
  },
  delivery: {
    ar: "خطة التنفيذ: الجدول، الاختبار، والدعم.",
    en: "Execution plan: schedule, testing, and support.",
  },
  design: {
    ar: "الهوية والتجربة: العلامة ودليل الواجهة.",
    en: "Identity & experience: brand and UI guide.",
  },
};

export default function HomePage() {
  const { locale } = useApp();
  const byCat = pagesByCategory();

  return (
    <main className="content">
      <div className="content-inner">
        <section className="hero">
          <span className="h-kicker">
            <Icon name="bolt" size={14} />
            {t(ui.heroKicker, locale)}
          </span>
          <h1 className="h-title">{t(ui.heroTitle, locale)}</h1>
          <p className="h-lede">{t(ui.heroLede, locale)}</p>
          <div className="h-cta">
            <Link href="/docs/proposal" className="h-btn primary">
              <Icon name="receipt" size={17} />
              {t(ui.heroCtaExplore, locale)}
            </Link>
            <Link href="/docs/brd" className="h-btn ghost">
              <Icon name="arrowRight" size={17} />
              {t(ui.heroCtaDocs, locale)}
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hs-num">17</div>
              <div className="hs-lbl">
                {locale === "ar" ? "وثيقة أساسية" : "Core documents"}
              </div>
            </div>
            <div className="hero-stat">
              <div className="hs-num">2</div>
              <div className="hs-lbl">
                {locale === "ar" ? "لغتان: عربي · إنجليزي" : "Languages: AR · EN"}
              </div>
            </div>
            <div className="hero-stat">
              <div className="hs-num">8</div>
              <div className="hs-lbl">
                {locale === "ar" ? "أدوار مستخدمين" : "User roles"}
              </div>
            </div>
            <div className="hero-stat">
              <div className="hs-num">5</div>
              <div className="hs-lbl">
                {locale === "ar" ? "مراحل تسليم" : "Delivery phases"}
              </div>
            </div>
          </div>
        </section>

        <p className="section-sub" style={{ marginTop: 4 }}>
          {t(ui.preparedFor, locale)}
        </p>

        <h2 className="section-title">{t(ui.exploreDocs, locale)}</h2>
        <p className="section-sub">
          {locale === "ar"
            ? "حزمة توثيق كاملة من ١٧ صفحة تغطي الأعمال والمنتج والتقنية والتسليم والتصميم."
            : "A complete 17-page package covering business, product, technical, delivery, and design."}
        </p>

        {categoryOrder.map((cat) => {
          const items = byCat[cat];
          if (!items.length) return null;
          return (
            <section key={cat} style={{ marginBottom: 8 }}>
              <h3
                className="blk"
                style={{ fontSize: 16, marginTop: 26, marginBottom: 4 }}
              >
                {t(ui.categories[cat], locale)}
                <span
                  style={{
                    fontWeight: 500,
                    color: "var(--text-muted)",
                    fontSize: 13.5,
                    marginInlineStart: 10,
                  }}
                >
                  {t(catBlurb[cat], locale)}
                </span>
              </h3>
              <div className="doc-grid">
                {items.map((p) => (
                  <Link key={p.slug} href={`/docs/${p.slug}`} className="doc-card">
                    <div className="dc-top">
                      <span className="dc-ic">
                        <Icon name={p.icon} size={22} />
                      </span>
                      <span className="dc-code">{p.code}</span>
                    </div>
                    <div className="dc-title">{t(p.title, locale)}</div>
                    <div className="dc-sum">{t(p.summary, locale)}</div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
