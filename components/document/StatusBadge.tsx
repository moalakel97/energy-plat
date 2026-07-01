import type { Locale, Status } from "@/lib/types";
import { ui, t } from "@/lib/i18n";

export function StatusBadge({
  status,
  label,
  locale,
}: {
  status: Status;
  label?: { ar: string; en: string };
  locale: Locale;
}) {
  const text = label ? t(label, locale) : t(ui.statusLabels[status], locale);
  return <span className={`badge ${status}`}>{text}</span>;
}
