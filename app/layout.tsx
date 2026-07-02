import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./mockups.css";
import { Providers } from "@/components/providers";
import { Shell } from "@/components/layout/Shell";

export const metadata: Metadata = {
  title: {
    default: "منصة متجر الطاقة | Energy Shop Platform — Project Documentation",
    template: "%s · Energy Shop Docs",
  },
  description:
    "توثيق مشروع منصة متجر الطاقة: تطبيق جوال ولوحة تحكم لتجارة منتجات الطاقة وخدمات إنترنت الأشياء. Bilingual (Arabic-first) enterprise documentation.",
};

// Ensures mobile browsers render at device width (not a shrunk 980px desktop).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Runs before hydration to apply the persisted theme/locale and avoid a flash.
const noFlash = `(function(){try{
  var l=localStorage.getItem('es-locale');if(l!=='ar'&&l!=='en')l='ar';
  var t=localStorage.getItem('es-theme');if(t!=='light'&&t!=='dark')t='light';
  var e=document.documentElement;e.lang=l;e.dir=(l==='ar'?'rtl':'ltr');
  e.setAttribute('data-theme',t);
}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: noFlash }} />
      </head>
      <body>
        <Providers>
          <Shell>{children}</Shell>
        </Providers>
      </body>
    </html>
  );
}
