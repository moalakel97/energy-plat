import type { Locale } from "@/lib/types";
import { Icon } from "@/components/common/Icon";
import { L, StatusBar } from "../frames";

export function AppAuth({ locale }: { locale: Locale }) {
  return (
    <>
      <StatusBar locale={locale} />
      <div className="mk-body">
        <div className="mk-scroll" style={{ paddingTop: 44, textAlign: "center" }}>
          <div style={{ textAlign: "center" }}>
            <span
              className="mk-round brand"
              style={{
                width: 62,
                height: 62,
                borderRadius: 20,
                margin: "0 auto 16px",
                display: "inline-grid",
              }}
            >
              <Icon name="bolt" size={30} />
            </span>
            <div style={{ fontSize: 20, fontWeight: 800 }}>
              {L({ ar: "مرحباً بك في متجر الطاقة", en: "Welcome to Energy Shop" }, locale)}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "var(--text-muted)",
                marginTop: 6,
                lineHeight: 1.5,
                padding: "0 8px",
              }}
            >
              {L(
                {
                  ar: "سجّل الدخول برقم جوالك لتصفّح الألواح والبطاريات وإدارة طلباتك",
                  en: "Sign in with your mobile number to browse panels, batteries and manage your orders",
                },
                locale,
              )}
            </div>
          </div>

          <div style={{ textAlign: "start", marginTop: 26 }}>
            <div className="mk-field">
              <label className="mk-flabel">
                {L({ ar: "رقم الجوال", en: "Mobile number" }, locale)}
              </label>
              <div className="mk-input focus">
                <Icon name="phone" size={15} />
                <span style={{ fontSize: 13, fontWeight: 700, direction: "ltr" }}>🇸🇦 +966</span>
                <span style={{ direction: "ltr", fontWeight: 700 }}>5X XXX 4210</span>
              </div>
            </div>

            <label
              className="mk-flabel"
              style={{ marginTop: 16, marginBottom: 6, textAlign: "center", display: "block" }}
            >
              {L({ ar: "أدخل رمز التحقّق", en: "Enter the verification code" }, locale)}
            </label>
            <div className="mk-otp">
              <span className="mk-otpbox on">4</span>
              <span className="mk-otpbox on">1</span>
              <span className="mk-otpbox on">8</span>
              <span className="mk-otpbox" />
            </div>
          </div>

          <div className="mk-btn primary block">
            <span>{L({ ar: "تحقّق ومتابعة", en: "Verify & continue" }, locale)}</span>
            <Icon name="arrowRight" size={16} />
          </div>

          <div
            style={{
              fontSize: 11.5,
              color: "var(--text-muted)",
              fontWeight: 600,
              marginTop: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 5,
            }}
          >
            <Icon name="clock" size={13} style={{ color: "var(--text-faint)" }} />
            {L({ ar: "إعادة إرسال الرمز خلال 0:45", en: "Resend code in 0:45" }, locale)}
          </div>

          <div
            style={{
              fontSize: 10,
              color: "var(--text-faint)",
              lineHeight: 1.5,
              marginTop: 28,
              padding: "0 6px",
            }}
          >
            {L(
              {
                ar: "بمتابعتك فإنك توافق على شروط الاستخدام وسياسة الخصوصية الخاصة بمتجر الطاقة.",
                en: "By continuing you agree to Energy Shop's Terms of Use and Privacy Policy.",
              },
              locale,
            )}
          </div>
        </div>
      </div>
    </>
  );
}
