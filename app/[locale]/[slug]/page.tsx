import { loadPageCopy } from '../../../lp-system/locales';
import { LOCALES } from '../../../lp-system/config/preferences';
import Link from 'next/link';

export function generateStaticParams() {
  // We can pre-render some known legal slugs
  const slugs = ['privacy', 'terms', 'imprint', 'amazon-dsp', 'last-mile', 'courier'];
  const params: { locale: string; slug: string }[] = [];
  
  LOCALES.forEach(locale => {
    slugs.forEach(slug => {
      params.push({ locale, slug });
    });
  });
  
  return params;
}

export default async function LegalSlugPage({ 
  params 
}: { 
  params: Promise<{ locale: string; slug: string }> 
}) {
  const { locale, slug } = await params;
  const isEn = locale === 'en';
  
  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0A0F] pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link 
          href={`/${locale}`}
          className="text-blue-500 hover:text-blue-400 font-bold mb-8 inline-block"
        >
          ← {isEn ? 'Back to Home' : 'Zurück zur Startseite'}
        </Link>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white capitalize mb-8">
          {slug.replace(/-/g, ' ')}
        </h1>
        <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-400 space-y-6">
          <p>
            {isEn 
              ? "This page is currently under construction. Please check back later for the full content of our " 
              : "Diese Seite befindet sich zurzeit im Aufbau. Bitte schauen Sie später wieder vorbei, um den vollständigen Inhalt unserer "}
            <strong>{slug}</strong> {isEn ? "page." : "Seite zu sehen."}
          </p>
          <p>
            {isEn
              ? "For immediate assistance, please contact us at support@fahrly.de"
              : "Für sofortige Hilfe kontaktieren Sie uns bitte unter support@fahrly.de"}
          </p>
        </div>
      </div>
    </div>
  );
}
