"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages, categoryOrder, pagesByCategory } from "@/lib/content";
import { useApp } from "@/components/providers";
import { ui, t } from "@/lib/i18n";
import { Icon } from "@/components/common/Icon";

export function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { locale } = useApp();
  const pathname = usePathname();
  const byCat = pagesByCategory();
  const homeActive = pathname === "/";

  return (
    <aside className={`sidebar ${open ? "open" : ""}`} aria-label="Documentation navigation">
      <div className="sidebar-brand">
        <span className="sidebar-logo">
          <Icon name="bolt" size={22} />
        </span>
        <span>
          <div className="b-title">{t(ui.brand, locale)}</div>
          <div className="b-sub">{t(ui.brandSub, locale)}</div>
        </span>
      </div>

      <nav>
        <div className="nav-group">
          <Link
            href="/"
            className={`nav-item nav-home ${homeActive ? "active" : ""}`}
            onClick={onClose}
          >
            <span className="nav-ic">
              <Icon name="home" size={16} />
            </span>
            <span>{t(ui.home, locale)}</span>
          </Link>
        </div>

        {categoryOrder.map((cat) => {
          const items = byCat[cat];
          if (!items.length) return null;
          return (
            <div className="nav-group" key={cat}>
              <div className="nav-group-label">
                {t(ui.categories[cat], locale)}
              </div>
              {items.map((p) => {
                const active = pathname === `/docs/${p.slug}`;
                return (
                  <Link
                    key={p.slug}
                    href={`/docs/${p.slug}`}
                    className={`nav-item ${active ? "active" : ""}`}
                    onClick={onClose}
                  >
                    <span className="nav-ic">
                      <Icon name={p.icon} size={16} />
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: "block" }}>{t(p.title, locale)}</span>
                    </span>
                    <span className="nav-code">{p.code}</span>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
