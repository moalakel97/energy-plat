import type { Locale } from "@/lib/types";
import { L, PhoneFrame, BrowserFrame } from "./frames";
import { APP_SCREENS, ADMIN_SCREENS, type ScreenDef } from "./registry";

function Caption({ s, locale }: { s: ScreenDef; locale: Locale }) {
  return (
    <div className="mk-cap">
      <span className="mk-cap-n">{s.n}</span>
      <div className="mk-cap-t">{L(s.title, locale)}</div>
      <div className="mk-cap-d">{L(s.desc, locale)}</div>
    </div>
  );
}

export function ScreenGallery({
  kind,
  locale,
}: {
  kind: "app" | "admin";
  locale: Locale;
}) {
  if (kind === "app") {
    return (
      <div className="mk-gallery mk-phone-grid">
        {APP_SCREENS.map((s) => (
          <div className="mk-item" key={s.key}>
            <PhoneFrame>
              <s.Comp locale={locale} />
            </PhoneFrame>
            <Caption s={s} locale={locale} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="mk-gallery mk-admin-stack">
      {ADMIN_SCREENS.map((s) => (
        <div className="mk-item" key={s.key}>
          <Caption s={s} locale={locale} />
          <BrowserFrame url={`admin.energyshop.sa/${s.key}`}>
            <s.Comp locale={locale} />
          </BrowserFrame>
        </div>
      ))}
    </div>
  );
}
