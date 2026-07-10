'use client';

import React, { useState } from 'react';

export function FAQ({ locale = 'en' }: { locale?: 'en' | 'de' }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const content = locale === 'en' ? {
    eyebrow: "Common Questions",
    headline: "Everything you need to know before you start",
    items: [
      {
        q: "Does Fahrly work with my existing delivery management system?",
        a: "Fahrly connects with most last-mile delivery platforms and can import courier and vehicle data via CSV or API. You don't need to replace your existing tools — Fahrly sits alongside them and fills the visibility gaps in route profitability."
      },
      {
        q: "How long does setup take for a courier fleet?",
        a: "Most delivery fleets are up and running within 10–15 minutes. You connect your data sources, enter your cost parameters (courier rates, fuel, vehicle lease), and Fahrly begins calculating route profitability immediately."
      },
      {
        q: "Do I need to replace my current last-mile dispatch tools?",
        a: "No. Fahrly works alongside your existing last-mile delivery dispatch tools. It pulls in your route data and courier records to give you profitability and performance visibility — without disrupting your current operations."
      },
      {
        q: "Can Fahrly handle multiple delivery vehicle types?",
        a: "Yes. Fahrly tracks profitability and utilization per vehicle regardless of type — vans, cargo bikes, or trucks. You can compare cost-per-drop and earnings across your entire delivery fleet."
      },
      {
        q: "Is there a free trial for delivery operators?",
        a: "Yes. Every plan starts with a 14-day free trial. No credit card required. You can explore all features relevant to your delivery fleet before committing to a paid plan."
      },
      {
        q: "Are there long-term contracts?",
        a: "No. Fahrly is billed month-to-month. You can cancel or change your plan at any time to match your seasonal delivery volume. The Enterprise plan is custom and discussed on a call."
      },
      {
        q: "How is profitability calculated for last-mile delivery?",
        a: "Fahrly takes your gross delivery revenue and subtracts courier labor costs including overtime, fuel consumption, and vehicle costs. What remains is your true profit per route and per drop — not just volume."
      },
      {
        q: "Is my delivery and driver data secure?",
        a: "Yes. Fahrly is GDPR compliant and all data is encrypted. Courier personal data is handled in accordance with European data protection laws (GDPR) to ensure total compliance for your delivery fleet."
      }
    ]
  } : {
    eyebrow: "Häufige Fragen",
    headline: "Alles, was Sie vor dem Start wissen müssen",
    items: [
      {
        q: "Funktioniert Fahrly mit meinem Delivery Management System?",
        a: "Ja. Fahrly verbindet sich mit gängigen Last-Mile-Systemen, um Routendaten, Umsätze und Kurier-Performance zu importieren. Ein manueller Export ist nicht nötig."
      },
      {
        q: "Wie lange dauert die Einrichtung für eine Lieferflotte?",
        a: "Die meisten Betreiber sind in 10–15 Minuten startklar. Datenquellen verknüpfen, Kostenparameter wie Kurierlöhne und Kraftstoff eingeben, und Fahrly berechnet sofort die Profitabilität."
      },
      {
        q: "Muss ich meine aktuelle Dispositionssoftware ersetzen?",
        a: "Nein. Fahrly arbeitet ergänzend zu Ihren Last-Mile-Tools. Es bündelt Daten aus Ihrem System und Ihrer Lohnabrechnung in einer Ansicht. Sie behalten, was funktioniert."
      },
      {
        q: "Werden verschiedene Fahrzeugtypen unterstützt?",
        a: "Ja. Fahrly trackt die Profitabilität für Transporter, Lastenräder oder LKWs gleichermaßen. Sie können die Kosten pro Stopp und die Auslastung über die gesamte Lieferflotte vergleichen."
      },
      {
        q: "Gibt es einen kostenlosen Testzeitraum?",
        a: "Ja. Jedes Paket startet mit einem 14-tägigen Testzeitraum. Keine Kreditkarte erforderlich. Testen Sie Core und Operations ohne Risiko für Ihre Lieferflotte."
      },
      {
        q: "Gibt es langfristige Verträge?",
        a: "Nein. Fahrly wird monatlich abgerechnet. Sie können jederzeit kündigen oder Ihr Paket anpassen – ideal für saisonale Schwankungen im Liefervolumen."
      },
      {
        q: "Wie wird die Profitabilität im Last-Mile-Bereich berechnet?",
        a: "Fahrly zieht vom Bruttoumsatz die Kurierkosten (inkl. Überstunden), Kraftstoff und Fahrzeugleasing ab. Übrig bleibt Ihr echter Gewinn pro Route und pro Stopp."
      },
      {
        q: "Ist die Datensicherheit gewährleistet?",
        a: "Ja. Fahrly ist DSGVO-konform. Alle Daten sind verschlüsselt. Kurierdaten werden gemäß BDSG und EU-DSGVO sicher für Ihr Logistikunternehmen verarbeitet."
      }
    ]
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": content.items.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  };

  return (
    <section id="faq" className="py-24 bg-white dark:bg-[#0A0A0F] scroll-mt-20 lg:scroll-mt-[80px] transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-4 block">
            {content.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            {content.headline}
          </h2>
        </div>

        <div className="space-y-4">
          {content.items.map((item, idx) => {
            const isOpen = activeIndex === idx;
            const itemId = `faq-answer-${idx}`;
            return (
              <div key={idx} className="border-b border-gray-100 dark:border-white/10">
                <button
                  onClick={() => setActiveIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center py-6 text-left group focus-visible:ring-2 ring-blue-500 outline-none rounded"
                  aria-expanded={isOpen}
                  aria-controls={itemId}
                >
                  <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'}`}>
                    {item.q}
                  </span>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-400' : ''}`} 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div 
                  id={itemId}
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-height-initial opacity-100 pb-6' : 'max-h-0 opacity-0'
                  }`}
                  style={{ maxHeight: isOpen ? '500px' : '0' }}
                  role="region"
                >
                  <p className="text-gray-600 dark:text-gray-400 text-base leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
