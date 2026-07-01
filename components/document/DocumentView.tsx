"use client";

import Link from "next/link";
import type { DocPage } from "@/lib/types";
import { useApp } from "@/components/providers";
import { ui, t } from "@/lib/i18n";
import { Icon } from "@/components/common/Icon";
import { BlockRenderer } from "./BlockRenderer";
import { neighbors } from "@/lib/content";

export function DocumentView({ page }: { page: DocPage }) {
  const { locale } = useApp();
  const { prev, next } = neighbors(page.slug);

  return (
    <main className="content">
      <article className="content-inner">
        <div className="page-crumb">
          {t(ui.docSet, locale)} · {t(ui.categories[page.category], locale)}
        </div>
        <header className="page-head">
          <span className="page-eyebrow">
            <Icon name={page.icon} size={14} />
            {Number.isInteger(page.order) && page.order >= 1 && page.order <= 17
              ? `${page.code} · ${t(ui.page, locale)} ${page.order} ${t(ui.of, locale)} 17`
              : `${page.code} · ${t(ui.categories[page.category], locale)}`}
          </span>
          <h1 className="page-title">{t(page.title, locale)}</h1>
          {page.subtitle && (
            <p className="page-subtitle">{t(page.subtitle, locale)}</p>
          )}
        </header>

        {page.blocks.map((block, i) => (
          <BlockRenderer key={i} block={block} locale={locale} />
        ))}

        <nav className="pager">
          {prev ? (
            <Link href={`/docs/${prev.slug}`} className="prev-a">
              <div className="pg-dir">← {t(ui.prev, locale)}</div>
              <div className="pg-title">{t(prev.title, locale)}</div>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/docs/${next.slug}`} className="next-a">
              <div className="pg-dir">{t(ui.next, locale)} →</div>
              <div className="pg-title">{t(next.title, locale)}</div>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </main>
  );
}
