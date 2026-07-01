"use client";

import Link from "next/link";
import { useApp } from "@/components/providers";
import { ui, t } from "@/lib/i18n";
import { Icon } from "@/components/common/Icon";

export default function NotFound() {
  const { locale } = useApp();
  return (
    <main className="content">
      <div className="content-inner" style={{ textAlign: "center", paddingTop: 60 }}>
        <div style={{ fontSize: 64, fontWeight: 800, color: "var(--brand)" }}>404</div>
        <h1 className="page-title" style={{ marginTop: 8 }}>
          {locale === "ar" ? "الصفحة غير موجودة" : "Page not found"}
        </h1>
        <p className="page-subtitle" style={{ marginBottom: 24 }}>
          {locale === "ar"
            ? "الصفحة المطلوبة غير متوفرة ضمن حزمة التوثيق."
            : "The requested page is not part of the documentation set."}
        </p>
        <Link href="/" className="h-btn primary" style={{ background: "var(--brand)", color: "#fff", display: "inline-flex", padding: "12px 22px", borderRadius: 12, gap: 9 }}>
          <Icon name="home" size={17} />
          {t(ui.home, locale)}
        </Link>
      </div>
    </main>
  );
}
