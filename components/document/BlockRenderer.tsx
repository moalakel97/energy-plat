import Link from "next/link";
import type { Block, Locale } from "@/lib/types";
import { t } from "@/lib/i18n";
import { Icon } from "@/components/common/Icon";
import { StatusBadge } from "./StatusBadge";
import { getPage } from "@/lib/content";
import { ScreenGallery } from "@/components/mockups/ScreenGallery";

const calloutIcon: Record<string, string> = {
  info: "bell",
  success: "check",
  warning: "bolt",
  danger: "shield",
  assumption: "sparkles",
  tbd: "compass",
  decision: "compass",
};

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^\w؀-ۿ]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mxClass(v: string): { cls: string; sym: string } {
  switch (v) {
    case "full":
      return { cls: "mx-full", sym: "●" };
    case "partial":
      return { cls: "mx-partial", sym: "◐" };
    case "none":
      return { cls: "mx-none", sym: "○" };
    case "yes":
      return { cls: "mx-yes", sym: "✓" };
    case "no":
      return { cls: "mx-no", sym: "—" };
    default:
      return { cls: "", sym: v };
  }
}

export function BlockRenderer({
  block,
  locale,
}: {
  block: Block;
  locale: Locale;
}) {
  switch (block.type) {
    case "lead":
      return <p className="lead">{t(block.text, locale)}</p>;

    case "heading": {
      const id = block.id ?? slugify(block.text.en || block.text.ar);
      if (block.level === 3) return <h3 id={id} className="blk">{t(block.text, locale)}</h3>;
      return <h2 id={id} className="blk">{t(block.text, locale)}</h2>;
    }

    case "paragraph":
      return <p className="blk">{t(block.text, locale)}</p>;

    case "list": {
      const items = block.items.map((it, i) => <li key={i}>{t(it, locale)}</li>);
      return block.ordered ? (
        <ol className="blk">{items}</ol>
      ) : (
        <ul className="blk">{items}</ul>
      );
    }

    case "callout":
      return (
        <div className={`callout ${block.variant}`}>
          <span className="c-ic">
            <Icon name={calloutIcon[block.variant] ?? "bell"} size={20} />
          </span>
          <div className="c-body">
            {block.title && <div className="c-title">{t(block.title, locale)}</div>}
            <div className="c-text">{t(block.text, locale)}</div>
          </div>
        </div>
      );

    case "table":
      return (
        <>
          <div className="table-wrap">
            <table className={`blk ${block.dense ? "dense" : ""}`}>
              <thead>
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i}>{t(h, locale)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>{t(cell, locale)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && <div className="caption">{t(block.caption, locale)}</div>}
        </>
      );

    case "cards":
      return (
        <div className={`cards c${block.columns ?? 3}`}>
          {block.items.map((it, i) => (
            <div className="card" key={i}>
              {it.icon && (
                <div className="card-ic">
                  <Icon name={it.icon} size={21} />
                </div>
              )}
              <div className="card-title">
                {t(it.title, locale)}
                {it.badge && (
                  <StatusBadge
                    status={it.badge.status}
                    label={it.badge.label}
                    locale={locale}
                  />
                )}
              </div>
              <div className="card-text">{t(it.text, locale)}</div>
            </div>
          ))}
        </div>
      );

    case "kpiGrid":
      return (
        <div className="kpi-grid">
          {block.items.map((it, i) => (
            <div className="kpi" key={i}>
              <div className="kpi-label">{t(it.label, locale)}</div>
              {it.value && <div className="kpi-value">{t(it.value, locale)}</div>}
              {it.target && <div className="kpi-target">{t(it.target, locale)}</div>}
            </div>
          ))}
        </div>
      );

    case "badges":
      return (
        <div className="badges-row">
          {block.title && <span className="bl-title">{t(block.title, locale)}</span>}
          {block.items.map((b, i) => (
            <StatusBadge key={i} status={b.status} label={b.label} locale={locale} />
          ))}
        </div>
      );

    case "checklist":
      return (
        <div className="checklist-wrap">
          {block.title && <div className="cl-title">{t(block.title, locale)}</div>}
          <ul className="checklist">
            {block.items.map((it, i) => (
              <li key={i}>
                <span className="cl-check">
                  <Icon name="check" size={13} />
                </span>
                <span>{t(it, locale)}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "flow":
      return (
        <>
          <div className={`flow ${block.orientation ?? "horizontal"}`}>
            {block.steps.map((s, i) => (
              <div className="flow-step" key={i}>
                <div className="fs-n">{i + 1}</div>
                <div className="fs-title">{t(s.title, locale)}</div>
                {s.text && <div className="fs-text">{t(s.text, locale)}</div>}
                {s.actor && <span className="fs-actor">{t(s.actor, locale)}</span>}
              </div>
            ))}
          </div>
          {block.caption && <div className="caption">{t(block.caption, locale)}</div>}
        </>
      );

    case "architecture":
      return (
        <>
          <div className="arch">
            {block.layers.map((layer, i) => (
              <div className="arch-layer" key={i}>
                <div className="al-head">
                  <span className="al-name">{t(layer.name, locale)}</span>
                  {layer.description && (
                    <span className="al-desc">{t(layer.description, locale)}</span>
                  )}
                </div>
                <div className="arch-comps">
                  {layer.components.map((c, ci) => (
                    <div className="arch-comp" key={ci}>
                      {t(c.name, locale)}
                      {c.note && <span className="ac-note">{t(c.note, locale)}</span>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {block.caption && <div className="caption">{t(block.caption, locale)}</div>}
        </>
      );

    case "erd":
      return (
        <div className="erd">
          <div className="erd-grid">
            {block.entities.map((e, i) => (
              <div className="erd-entity" key={i}>
                <div className="ee-head">
                  <span>{e.name}</span>
                  {e.code && <span className="ee-code">{e.code}</span>}
                </div>
                {e.fields.map((f, fi) => (
                  <div className="erd-field" key={fi}>
                    {f.key ? <span className={`ef-key ${f.key}`}>{f.key}</span> : null}
                    <span className="ef-name">{f.name}</span>
                    {f.type && <span className="ef-type">{f.type}</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>
          {block.relationships.length > 0 && (
            <div className="erd-rels">
              <div className="er-title">
                {locale === "ar" ? "العلاقات" : "Relationships"}
              </div>
              {block.relationships.map((r, i) => (
                <span className="erd-rel" key={i}>
                  <span className="er-ent">{r.from}</span>
                  {r.cardinality && <span className="er-card">{r.cardinality}</span>}
                  <span>{t(r.label, locale)}</span>
                  <span className="er-ent">{r.to}</span>
                </span>
              ))}
            </div>
          )}
          {block.caption && <div className="caption">{t(block.caption, locale)}</div>}
        </div>
      );

    case "timeline":
      return (
        <>
          <div className="timeline">
            {block.items.map((it, i) => (
              <div className="tl-item" key={i}>
                <div className="tl-card">
                  <div className="tl-head">
                    <span className="tl-phase">{t(it.phase, locale)}</span>
                    <span className="tl-dur">{t(it.duration, locale)}</span>
                    {it.badge && (
                      <StatusBadge
                        status={it.badge.status}
                        label={it.badge.label}
                        locale={locale}
                      />
                    )}
                  </div>
                  <div className="tl-detail">{t(it.detail, locale)}</div>
                </div>
              </div>
            ))}
          </div>
          {block.caption && <div className="caption">{t(block.caption, locale)}</div>}
        </>
      );

    case "matrix":
      return (
        <>
          <div className="matrix-wrap">
            <table className="matrix">
              <thead>
                <tr>
                  <th>{t(block.rowHeader, locale)}</th>
                  {block.columns.map((c, i) => (
                    <th key={i}>{t(c, locale)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, ri) => (
                  <tr key={ri}>
                    <td>{t(r.label, locale)}</td>
                    {r.cells.map((cell, ci) => {
                      const { cls, sym } = mxClass(cell);
                      return (
                        <td key={ci}>
                          <span className={`mx-cell ${cls}`}>{sym}</span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.legend && (
            <div className="mx-legend">
              {block.legend.map((l, i) => (
                <span key={i}>
                  <strong>{l.symbol}</strong> {t(l.meaning, locale)}
                </span>
              ))}
            </div>
          )}
          {block.caption && <div className="caption">{t(block.caption, locale)}</div>}
        </>
      );

    case "screens":
      return <ScreenGallery kind={block.kind} locale={locale} />;

    case "divider":
      return <hr className="blk-divider" />;

    case "related": {
      const links = block.links.map((slug) => getPage(slug)).filter(Boolean);
      return (
        <div className="related">
          <div className="rel-title">
            {block.title ? t(block.title, locale) : locale === "ar" ? "صفحات ذات صلة" : "Related pages"}
          </div>
          <div className="related-links">
            {links.map((p) => (
              <Link key={p!.slug} href={`/docs/${p!.slug}`}>
                <Icon name={p!.icon} size={15} />
                {t(p!.title, locale)}
              </Link>
            ))}
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
