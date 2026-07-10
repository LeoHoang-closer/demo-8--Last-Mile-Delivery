'use client';

import React from 'react';
import Link from 'next/link';

export function Testimonials({ locale = 'en' }: { locale?: 'en' | 'de' }) {
  const content = locale === 'en' ? {
    eyebrow: "Trusted by 500+ Last-Mile Logistics Operators",
    headline: "What delivery fleet operators say after the first month",
    testimonials: [
      {
        name: "Marcus Schmidt",
        company: "Berlin Courier GmbH",
        role: "Operations Manager",
        quote: "We cut failed deliveries by 30% in the first month. Finally have visibility into which routes are actually profitable.",
        metrics: ["30% fewer failed deliveries", "Full route margin visibility"],
        modules: ["Dispatch Software"]
      },
      {
        name: "Sarah Weber",
        company: "Rhein Last Mile Logistics",
        role: "Fleet Manager",
        quote: "Our dispatchers used to run everything on WhatsApp. Now the whole team works off one dashboard and our on-time rate is up significantly.",
        metrics: ["Higher on-time delivery rate", "Replaced WhatsApp chaos"],
        modules: ["Delivery Route Management Software"]
      },
      {
        name: "Thomas Koch",
        company: "Nordkurier Delivery Fleet",
        role: "CEO",
        quote: "Driver management used to be guesswork. Now we have real data on every courier and our retention has improved.",
        metrics: ["Improved courier retention", "Data-driven performance"],
        modules: ["Last Mile Fleet Software"]
      }
    ],
    google: {
      text: "5.0 / 5.0 on Google Reviews",
      link: "Read all reviews →",
      url: "https://share.google/jnQQp0UIEti8scgY7"
    },
    logoStrip: {
      heading: "Delivery fleet operators who trust Fahrly",
      companies: ["Berlin Courier GmbH", "Rhein Logistics", "Nordkurier", "Alster Delivery", "9PM GmbH"]
    }
  } : {
    eyebrow: "Vertraut von 500+ Last-Mile-Logistikunternehmen",
    headline: "Was Lieferflotten-Betreiber nach dem ersten Monat sagen",
    testimonials: [
      {
        name: "Marcus Schmidt",
        company: "Berlin Courier GmbH",
        role: "Operations Manager",
        quote: "Wir konnten fehlgeschlagene Zustellungen im ersten Monat um 30 % reduzieren. Endlich haben wir Sichtbarkeit darüber, welche Routen wirklich profitabel sind.",
        metrics: ["30 % weniger Fehlzustellungen", "Volle Routenmarge-Sichtbarkeit"],
        modules: ["Dispositionssoftware"]
      },
      {
        name: "Sarah Weber",
        company: "Rhein Last Mile Logistik",
        role: "Fleet Manager",
        quote: "Unsere Disponenten haben früher alles über WhatsApp erledigt. Jetzt arbeitet das gesamte Team über ein Dashboard und unsere Pünktlichkeitsrate ist deutlich gestiegen.",
        metrics: ["Höhere Pünktlichkeitsrate", "WhatsApp durch Dashboard ersetzt"],
        modules: ["Liefer-Routenmanagement Software"]
      },
      {
        name: "Thomas Koch",
        company: "Nordkurier Lieferflotte",
        role: "CEO",
        quote: "Das Fahrermanagement war früher reine Schätzung. Jetzt haben wir echte Daten zu jedem Kurier und unsere Fluktuation hat sich verbessert.",
        metrics: ["Bessere Kurier-Bindung", "Datenbasiertes Management"],
        modules: ["Last Mile Flotten-Software"]
      }
    ],
    google: {
      text: "5.0 / 5.0 bei Google Rezensionen",
      link: "Alle Bewertungen lesen →",
      url: "https://share.google/jnQQp0UIEti8scgY7"
    },
    logoStrip: {
      heading: "Lieferflotten, die Fahrly vertrauen",
      companies: ["Berlin Courier GmbH", "Rhein Logistik", "Nordkurier", "Alster Delivery", "9PM GmbH"]
    }
  };

  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-[#0A0A0F] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-blue-500 text-xs font-bold tracking-widest uppercase mb-4 block">
            {content.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-8">
            {content.headline}
          </h2>
          
          {/* Google Badge */}
          <Link 
            href={content.google.url}
            target="_blank"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-yellow-500/30 bg-yellow-400/5 hover:bg-yellow-400/10 transition-colors group"
          >
            <span className="text-yellow-600 dark:text-yellow-400 font-bold tracking-tighter">⭐⭐⭐⭐⭐</span>
            <span className="text-gray-600 dark:text-gray-300 text-sm font-medium">{content.google.text}</span>
            <span className="text-yellow-600 dark:text-yellow-400 text-sm font-bold group-hover:translate-x-1 transition-transform">{content.google.link}</span>
          </Link>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {content.testimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="bg-gray-50 dark:bg-[#111827] border border-gray-100 dark:border-white/10 rounded-2xl p-8 flex flex-col h-full hover:border-blue-500/30 transition-all group shadow-sm dark:shadow-none"
            >
              <blockquote className="flex-grow mb-8">
                <p className="text-gray-700 dark:text-gray-300 italic text-lg leading-relaxed">
                  &quot;{t.quote}&quot;
                </p>
              </blockquote>
              
              <div className="space-y-6">
                {/* Metrics */}
                <div className="flex flex-wrap gap-2">
                  {t.metrics.map((m, i) => (
                    <span key={i} className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full px-3 py-1 text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1.5 font-medium">
                      <div className="w-1 h-1 rounded-full bg-blue-500" />
                      {m}
                    </span>
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-white/5 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold">
                    {t.company.charAt(0)}
                  </div>
                  <div>
                    {t.name && <p className="text-gray-900 dark:text-white font-bold">{t.name}</p>}
                    <p className="text-gray-900 dark:text-white font-semibold text-sm">{t.company}</p>
                    <p className="text-gray-600 dark:text-gray-500 text-sm">{t.role}</p>
                  </div>
                </div>

                {/* Modules */}
                <div className="pt-6 border-t border-gray-100 dark:border-white/5">
                  <p className="text-[10px] uppercase tracking-widest text-gray-600 font-bold mb-2">Modules</p>
                  <div className="flex flex-wrap gap-2">
                    {t.modules.map((mod, i) => (
                      <span key={i} className="text-[10px] font-bold text-blue-500/80 bg-blue-500/5 px-2 py-0.5 rounded border border-blue-500/10">
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logo Strip */}
        <div className="pt-20 border-t border-gray-100 dark:border-white/5 text-center">
          <p className="text-gray-400 dark:text-gray-600 text-sm font-bold uppercase tracking-[0.2em] mb-12">
            {content.logoStrip.heading}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 px-4 opacity-70 dark:opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {content.logoStrip.companies.map((name, i) => (
              <span key={i} className="text-gray-900 dark:text-white font-bold text-xl tracking-tighter whitespace-nowrap">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
