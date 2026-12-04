import { useEffect } from 'react';
import type { LegalDocType } from '../types';

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<
  Exclude<LegalDocType, null>,
  { title: string; updated: string; sections: { heading: string; body: string }[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last updated: January 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you submit a contact enquiry or request a quotation, we collect your name, phone number, email address, Cheltenham postcode, street address, and job details solely to respond to your enquiry and arrange engineer visits.',
      },
      {
        heading: 'How We Use Your Details',
        body: 'Your information is used strictly for scheduling appointments, preparing estimates, and communicating updates about your plumbing or central heating work. We do not sell or share personal details with third-party marketers.',
      },
      {
        heading: 'Data Retention & Enquiries',
        body: 'You may request access to or deletion of your enquiry records at any time by emailing enquiries@lpeplumbingandheating.co.uk or calling 01242 000 000.',
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'Last updated: January 2026',
    sections: [
      {
        heading: 'Essential Browser Storage',
        body: 'This website uses only essential browser storage required to preserve your multi-step quote request progress while navigating between sections during your session.',
      },
      {
        heading: 'Third-Party Tracking',
        body: 'We do not deploy invasive advertising trackers. Any future embedded Google Reviews feed will operate in line with standard Google Business Profile terms.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Last updated: January 2026',
    sections: [
      {
        heading: 'Quotations & Appointments',
        body: 'All online booking and quotation submissions generate a reference number and remain pending business confirmation until engineer availability and job scope are verified by our Cheltenham team.',
      },
      {
        heading: 'Boiler & Gas Work',
        body: 'Boiler servicing, fault diagnostics, and replacement enquiries are subject to formal qualification checks and business confirmation prior to attendance.',
      },
      {
        heading: 'Coverage Area',
        body: 'Standard callouts cover Leckhampton (GL53), Cheltenham (GL50–GL52), Charlton Kings, Prestbury, and Up Hatherley during stated opening hours.',
      },
    ],
  },
};

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const content = LEGAL_CONTENT[docType];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/50"
      onClick={onClose}
    >
      <div
        className="bg-surface-card border border-outline-subtle rounded-md shadow-xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-lg py-gutter-md border-b border-outline-subtle flex items-center justify-between gap-4">
          <div>
            <h2 id="legal-modal-title" className="font-headline text-headline-md text-primary">
              {content.title}
            </h2>
            <p className="font-body text-body-sm text-on-surface-muted">{content.updated}</p>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] border border-outline-subtle text-primary hover:bg-surface-subtle cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <div className="p-gutter-lg overflow-y-auto flex flex-col gap-4">
          {content.sections.map((section) => (
            <div key={section.heading} className="flex flex-col gap-1">
              <h3 className="font-title text-title-md text-primary">{section.heading}</h3>
              <p className="font-body text-body-sm text-on-surface leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>
        <div className="px-gutter-lg py-gutter-md border-t border-outline-subtle bg-surface flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
