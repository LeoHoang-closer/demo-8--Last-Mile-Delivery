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
  const copy = loadPageCopy(locale, FIXED_LP_ID);
  
  if (!copy || !copy.seo) {
    return {
      title: "Fahrly – Last Mile Delivery Software",
    };
  }

  const { title, description, keywords, ogLocale } = copy.seo;
  
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `https://fahrly.de/${locale}`,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://fahrly.de/${locale}`,
      locale: ogLocale,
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
    "description": "Fahrly is the Last Mile Delivery Software that gives delivery fleet operators real-time visibility into route profitability, driver performance, and dispatch efficiency. Replace WhatsApp and Excel with one Last Mile Fleet Software dashboard.",
    "keywords": "Last Mile Delivery Software, Dispatch Software, Fleet Management Software, Driver Management Software, Last Mile Fleet Software, Delivery Route Management Software, Last Mile Logistik Software, Lieferflotte Software, Dispositionssoftware, Fahrerverwaltung Software"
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

