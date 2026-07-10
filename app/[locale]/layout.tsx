import type { Metadata } from "next";
import "../globals.css";
import { DEFAULT_THEME } from "../../lp-system/config/preferences";
import { LOCALES } from "../../lp-system/config/preferences";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({
    locale,
  }));
}

// Using system font stack for maximum build stability and performance
const fontStack = "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'";

export const metadata: Metadata = {
  title: "Fahrly – Last Mile Delivery Software & Dispatch Tools",
  description: "Fahrly is the Last Mile Delivery Software that gives delivery fleet operators real-time visibility into route profitability, driver performance, and dispatch efficiency.",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const theme = DEFAULT_THEME;
  const htmlClassName = theme === 'dark' ? 'dark' : '';

  return (
    <html lang={locale} className={htmlClassName} data-theme={theme} style={{ scrollBehavior: 'smooth', fontFamily: fontStack }}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "Fahrly",
              "operatingSystem": "Web",
              "applicationCategory": "BusinessApplication",
              "offers": {
                "@type": "Offer",
                "price": "50.00",
                "priceCurrency": "EUR"
              }
            })
          }}
        />
      </head>
      <body className="bg-bg-default text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
