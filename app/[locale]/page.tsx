import { Metadata } from 'next';
import { loadPageCopy } from '../../lp-system/locales';
import { LandingPageTemplate } from '../../lp-system/templates/LandingPage';
import { DEFAULT_THEME, LOCALES } from '../../lp-system/config/preferences';
import { DEFAULT_LP_ID } from '../../lp-system/config/lp-config';

const FIXED_LP_ID = DEFAULT_LP_ID;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({
    locale,
  }));
}

type Props = {
  params: Promise<{ locale: 'en' | 'de' }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  
  const isEn = locale === 'en';
  const title = isEn 
    ? "Fahrly – Private Hire Software & Dispatch Tools" 
    : "Fahrly – Private Hire Software & Mietwagen Dispositionssoftware";
  
  const description = isEn 
    ? "Fahrly gives private hire and transport company owners real-time visibility into booking profitability, overtime costs, and driver performance. Replace WhatsApp and Excel with one Private Hire Software dashboard." 
    : "Fahrly gives private hire and Mietwagenunternehmen owners real-time visibility into booking profitability, overtime costs, and driver performance. Replace WhatsApp and Excel with one Mietwagen Software dashboard.";

  const keywords = isEn 
    ? "Private Hire Software, Dispatch Software, Fleet Management Software, Driver Management Software, Minicab Fleet Management, private hire dispatch software" 
    : "Private Hire Software, Mietwagen Software, Dispatch Software, Fleet Management Software, Driver Management Software, Mietwagen Dispositionssoftware, Minicab Fleet Management, private hire dispatch software, Mietwagenunternehmen Verwaltung";

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `https://fahrly.de/${locale}/mietwagen`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://fahrly.de/${locale}/mietwagen`,
      locale: isEn ? 'en_GB' : 'de_DE',
      siteName: 'Fahrly',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export default async function LocalePage({ params }: Props) {
  const { locale } = await params;
  const isEn = locale === 'en';
  const copy = loadPageCopy(locale, FIXED_LP_ID);
  
  if (!copy) {
    throw new Error(`Copy not found for LP ID: ${FIXED_LP_ID} and locale: ${locale}`);
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Fahrly",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "50.00",
      "priceCurrency": "EUR"
    },
    "description": isEn 
      ? "Fahrly is Private Hire Software and Dispatching Tools that give private hire companies real-time visibility into booking profitability, driver performance, and overtime costs." 
      : "Fahrly is Private Hire Software and Mietwagen Dispositionssoftware that gives Mietwagenunternehmen real-time visibility into booking profitability, driver performance, and overtime costs.",
    "keywords": isEn 
      ? "Private Hire Software, Dispatch Software, Fleet Management" 
      : "Private Hire Software, Mietwagen Software, Dispatch Software, Mietwagen Dispositionssoftware"
  };

  // For static export, use default theme (theme switching will be handled client-side)
  const theme = DEFAULT_THEME;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingPageTemplate 
        theme={theme} 
        copy={copy} 
        locale={locale}
        lpId={FIXED_LP_ID}
      />
    </>
  );
}

