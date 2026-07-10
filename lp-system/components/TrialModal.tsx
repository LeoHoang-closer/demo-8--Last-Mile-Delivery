'use client';

import React, { useState, useEffect } from 'react';

type TrialModalProps = {
  isOpen: boolean;
  onClose: () => void;
  locale: 'en' | 'de';
  selectedPlan?: string;
};

export function TrialModal({ isOpen, onClose, locale, selectedPlan }: TrialModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    plan: selectedPlan || 'Not specified',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Sync plan when it changes (e.g. user clicks a different plan button)
  useEffect(() => {
    if (selectedPlan) {
      setFormData(prev => ({ ...prev, plan: selectedPlan }));
    }
  }, [selectedPlan]);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSubmissionStatus('idle'); // Reset status when opening
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const labels = locale === 'en' ? {
    title: "Start your 14-day free trial",
    subtitle: "Get full access to Fahrly's operational dashboard. No credit card required.",
    name: "Full Name",
    company: "Company Name",
    email: "Business Email",
    phone: "Phone Number",
    submit: "Apply for Trial",
    successTitle: "You're in!",
    successMsg: "We'll be in touch within 24 hours.",
    errorTitle: "Something went wrong",
    errorMsg: "Please email us at hello@fahrly.com",
    close: "Close"
  } : {
    title: "Starten Sie Ihren 14-tägigen Test",
    subtitle: "Vollständiger Zugriff auf das Fahrly-Dashboard. Keine Kreditkarte erforderlich.",
    name: "Vollständiger Name",
    company: "Firma / Unternehmensname",
    email: "Geschäftliche E-Mail",
    phone: "Telefonnummer",
    submit: "Testzugang anfordern",
    successTitle: "Fast geschafft!",
    successMsg: "Wir werden uns innerhalb der nächsten 24 Stunden bei Ihnen melden.",
    errorTitle: "Etwas ist schiefgelaufen",
    errorMsg: "Bitte senden Sie uns eine E-Mail an hello@fahrly.com",
    close: "Schließen"
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionStatus('idle');
    
    try {
      await fetch('https://script.google.com/macros/s/AKfycbxV99iTvMJAs8maR9p2wr9P7cB3oAvQprK5rLKy1KWf_-yxGCCYKdV50Zj_uxYOM1pV/exec', {
        method: 'POST',
        mode: 'no-cors', // Standard for Google Apps Script to avoid CORS preflight issues
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // Since mode is 'no-cors', we won't get a readable response but it will resolve if it reached the server
      // If we used a CORS-enabled endpoint, we'd check response.ok
      
      // Synthetic delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmissionStatus('success');
    } catch (error) {
      console.error('Submission error:', error);
      setSubmissionStatus('error'); 
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#0A0A0F]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-lg bg-white dark:bg-[#111827] border border-gray-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600" />
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 dark:text-gray-500 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 ring-blue-500 rounded-full p-1"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-8 sm:p-10">
          {submissionStatus === 'idle' ? (
            <>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                {labels.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-8">
                {labels.subtitle}
                {selectedPlan && (
                  <span className="block mt-1 font-bold text-blue-600 dark:text-blue-400">
                    Plan: {selectedPlan}
                  </span>
                )}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{labels.name}</label>
                  <input 
                    required
                    type="text"
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 ring-blue-500 transition-all"
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{labels.company}</label>
                  <input 
                    required
                    type="text"
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 ring-blue-500 transition-all"
                    placeholder="Acme Inc."
                    value={formData.company}
                    onChange={e => setFormData({...formData, company: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{labels.email}</label>
                  <input 
                    required
                    type="email"
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 ring-blue-500 transition-all"
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">{labels.phone}</label>
                  <input 
                    required
                    type="tel"
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white focus:outline-none focus:ring-2 ring-blue-500 transition-all"
                    placeholder="+49 123 4567890"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <button 
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full mt-6 py-4 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-600/50 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : labels.submit}
                </button>
              </form>
            </>
          ) : submissionStatus === 'success' ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mx-auto border border-green-500/20">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{labels.successTitle}</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                {labels.successMsg}
              </p>
              <button 
                onClick={onClose}
                className="px-8 py-3 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-900 dark:text-white font-bold rounded-xl transition-all"
              >
                {labels.close}
              </button>
            </div>
          ) : (
            <div className="py-12 text-center space-y-6">
              <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mx-auto border border-red-500/20">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{labels.errorTitle}</h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                {labels.errorMsg}
              </p>
              <button 
                onClick={() => setSubmissionStatus('idle')}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
