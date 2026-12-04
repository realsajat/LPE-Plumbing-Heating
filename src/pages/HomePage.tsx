import { useState } from 'react';
import heatingDetailImg from '../assets/images/heating_detail_1796407698544.jpg';
import heroEngineerImg from '../assets/images/hero_engineer_1796407697678.jpg';
import { ResilientImage } from '../components/ResilientImage';
import type { NavigationHandler, ServiceCategory } from '../types';

interface HomePageProps {
  onNavigate: NavigationHandler;
}

const REVIEW_SLIDES = [
  {
    id: 'leckhampton',
    location: 'Leckhampton (GL53)',
    body: 'Genuine customer reviews from Leckhampton homeowners will be displayed here directly from Google Business Profile.',
    status: 'Awaiting live Google Review sync',
  },
  {
    id: 'cheltenham',
    location: 'Cheltenham (GL50 / GL51)',
    body: 'Verified feedback on central heating and radiator work in Cheltenham will appear in this slot without fabricated quotes.',
    status: 'Awaiting live Google Review sync',
  },
  {
    id: 'charlton-kings',
    location: 'Charlton Kings & Nearby',
    body: 'Completed plumbing and boiler service reviews from local Gloucestershire customers will populate here automatically.',
    status: 'Awaiting live Google Review sync',
  },
];

const FAQ_ITEMS = [
  {
    id: 'coverage',
    question: 'Do you cover Leckhampton and surrounding Cheltenham postcodes?',
    answer:
      'Yes. We serve homeowners and landlords across Leckhampton, Cheltenham town centre, Charlton Kings, Prestbury, and Up Hatherley.',
  },
  {
    id: 'booking',
    question: 'How does the online booking and quotation request work?',
    answer:
      'Choose your service, enter your contact details and postcode, and pick a preferred visit window. You receive an instant reference number while we confirm your appointment.',
  },
  {
    id: 'photos',
    question: 'Can I include photos of a leak or boiler issue with my enquiry?',
    answer:
      'Yes. Step 3 of our quote form lets you attach photos of pipework, radiators, or your boiler model so we can prepare parts and give a more accurate estimate.',
  },
  {
    id: 'boilers',
    question: 'Are boiler installations and servicing available?',
    answer:
      'Boiler servicing, diagnostics, and installation enquiries can be requested online and are confirmed subject to business availability and qualification checks.',
  },
];

const SERVICE_CARDS: {
  id: string;
  category: ServiceCategory;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
}[] = [
  {
    id: 'service-plumbing',
    category: 'Plumbing',
    icon: 'plumbing',
    title: 'Plumbing',
    subtitle: 'Repairs & installations',
    description:
      'Leak detection, tap and valve replacements, toilet repairs, pipework upgrades, and general domestic plumbing.',
    ctaLabel: 'Enquire About Plumbing',
  },
  {
    id: 'service-heating',
    category: 'Central Heating',
    icon: 'thermostat',
    title: 'Central Heating',
    subtitle: 'Repairs & maintenance',
    description:
      'Radiator installations, thermostatic valves, pump and zone valve replacements, and system balancing for even warmth.',
    ctaLabel: 'Enquire About Heating',
  },
  {
    id: 'service-boilers',
    category: 'Boiler Services',
    icon: 'local_fire_department',
    title: 'Boiler Services',
    subtitle: 'Subject to business confirmation',
    description:
      'Boiler servicing, fault diagnostics, and replacement enquiries for domestic properties, subject to business confirmation.',
    ctaLabel: 'Request Boiler Enquiry',
  },
];

const AREA_CARDS = [
  {
    name: 'Leckhampton',
    detail: 'GL53 — Primary local base',
    postcodeHint: 'GL53',
  },
  {
    name: 'Cheltenham Town',
    detail: 'GL50 & GL51 — Full coverage',
    postcodeHint: 'GL50',
  },
  {
    name: 'Charlton Kings',
    detail: 'GL52 & GL53 — Domestic heating & plumbing',
    postcodeHint: 'GL52',
  },
  {
    name: 'Prestbury & Up Hatherley',
    detail: 'Surrounding Cheltenham villages',
    postcodeHint: 'GL52',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>('coverage');

  const handlePrevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + REVIEW_SLIDES.length) % REVIEW_SLIDES.length);
  };

  const handleNextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % REVIEW_SLIDES.length);
  };

  return (
    <main id="top" className="flex-1 pb-20 md:pb-0">
      {/* Hero Section */}
      <section className="bg-surface-card border-b border-outline-subtle">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg py-section-mobile md:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-secondary-soft text-on-secondary-soft">
                <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
                  location_on
                </span>
                <span className="font-label text-label-sm">
                  Serving Leckhampton, Cheltenham &amp; Surrounding Areas
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                Reliable Plumbing &amp; Heating Services in Cheltenham.
              </h1>

              <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
                Professional local plumbing and heating support for your home.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap"
                >
                  Request a Quote
                </button>

                <a
                  href="tel:01242000000"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] bg-secondary text-on-secondary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    call
                  </span>
                  <span>Call Now</span>
                </a>
              </div>

              {/* Trust Indicators Strip */}
              <div className="pt-4 border-t border-outline-subtle grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
                    home_work
                  </span>
                  <span className="font-body text-body-sm text-on-surface">Leckhampton &amp; Cheltenham</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
                    verified_user
                  </span>
                  <span className="font-body text-body-sm text-on-surface">Tidy, Insured Workmanship</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
                    schedule
                  </span>
                  <span className="font-body text-body-sm text-on-surface">Clear Quotes &amp; Scheduling</span>
                </div>
              </div>
            </div>

            {/* Hero Photograph */}
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-outline-subtle bg-surface-subtle">
                <ResilientImage
                  src={heroEngineerImg}
                  alt="LPE Plumbing & Heating engineer inspecting a modern domestic combi boiler in a Cheltenham home"
                  className="w-full h-72 sm:h-96 lg:h-[420px] object-cover"
                  fallbackIcon="engineering"
                  fallbackTitle="Local Cheltenham Engineer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-section-mobile md:py-section scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-gutter-xl">
            <div className="max-w-prose">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
                Core Plumbing &amp; Heating Services
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Dependable maintenance, repairs, and installations for homeowners and property owners across Cheltenham.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quote')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-secondary hover:text-primary shrink-0 cursor-pointer self-start md:self-auto"
            >
              <span>Request a Service Quote</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {SERVICE_CARDS.map((card) => (
              <article
                key={card.id}
                id={card.id}
                className="h-full bg-surface-card border border-outline-subtle rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-5 scroll-mt-24"
              >
                <div className="flex flex-col gap-3">
                  <header className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-[8px] bg-primary-soft text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                        {card.icon}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-title text-title-lg text-primary">{card.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-muted">{card.subtitle}</p>
                    </div>
                  </header>
                  <div>
                    <p className="font-body text-body-md text-on-surface text-pretty">{card.description}</p>
                  </div>
                </div>
                <footer className="pt-3 border-t border-outline-subtle">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('quote', { prefill: { serviceCategory: card.category } })
                    }
                    className="inline-flex items-center gap-1.5 font-label text-label-lg text-secondary hover:text-primary transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span>{card.ctaLabel}</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose LPE Section */}
      <section
        id="why-lpe"
        className="bg-surface-card border-y border-outline-subtle py-section-mobile md:py-section scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-outline-subtle bg-surface-subtle">
                <ResilientImage
                  src={heatingDetailImg}
                  alt="Modern white column radiator and brushed chrome valve installed neatly in a Cheltenham home"
                  className="w-full h-72 sm:h-80 lg:h-[380px] object-cover"
                  fallbackIcon="thermostat"
                  fallbackTitle="Precision Heating Installation"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
                  Why Choose LPE Plumbing &amp; Heating
                </h2>
                <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
                  Built around straightforward local service in Leckhampton and Cheltenham, with respect for your home and clear communication.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <article className="bg-surface border border-outline-subtle rounded-md p-gutter-md flex flex-col gap-2">
                  <header className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-secondary text-[22px]" aria-hidden="true">
                      verified
                    </span>
                    <h3 className="font-title text-title-md text-primary">Verified Qualifications</h3>
                  </header>
                  <p className="font-body text-body-sm text-on-surface">
                    Work carried out by experienced, insured local engineers with credentials confirmed prior to booking.
                  </p>
                </article>

                <article className="bg-surface border border-outline-subtle rounded-md p-gutter-md flex flex-col gap-2">
                  <header className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-secondary text-[22px]" aria-hidden="true">
                      handyman
                    </span>
                    <h3 className="font-title text-title-md text-primary">Tidy Workmanship</h3>
                  </header>
                  <p className="font-body text-body-sm text-on-surface">
                    Dust sheets, clean pipework, and thorough post-job testing so your home is left spotless.
                  </p>
                </article>

                <article className="bg-surface border border-outline-subtle rounded-md p-gutter-md flex flex-col gap-2">
                  <header className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-secondary text-[22px]" aria-hidden="true">
                      forum
                    </span>
                    <h3 className="font-title text-title-md text-primary">Clear Communication</h3>
                  </header>
                  <p className="font-body text-body-sm text-on-surface">
                    Honest explanations of the issue, transparent quotation steps, and prompt arrival updates.
                  </p>
                </article>

                <article className="bg-surface border border-outline-subtle rounded-md p-gutter-md flex flex-col gap-2">
                  <header className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-secondary text-[22px]" aria-hidden="true">
                      support_agent
                    </span>
                    <h3 className="font-title text-title-md text-primary">Customer-First Service</h3>
                  </header>
                  <p className="font-body text-body-sm text-on-surface">
                    Local accountability for homeowners and landlords across Leckhampton and Cheltenham.
                  </p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-section-mobile md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="max-w-prose mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
              How It Works
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Requesting a visit or quotation takes under two minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            <div className="bg-surface-card border border-outline-subtle rounded-md p-gutter-lg flex flex-col gap-3">
              <div className="w-11 h-11 rounded-full bg-secondary-soft text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  checklist
                </span>
              </div>
              <h3 className="font-title text-title-lg text-primary">Choose Service</h3>
              <p className="font-body text-body-md text-on-surface">
                Select Plumbing, Central Heating, or Boiler Services and tell us briefly what you need.
              </p>
            </div>

            <div className="bg-surface-card border border-outline-subtle rounded-md p-gutter-lg flex flex-col gap-3">
              <div className="w-11 h-11 rounded-full bg-secondary-soft text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  edit_calendar
                </span>
              </div>
              <h3 className="font-title text-title-lg text-primary">Request a Quote</h3>
              <p className="font-body text-body-md text-on-surface">
                Enter your Cheltenham postcode, preferred visit date, and optional photos of the issue.
              </p>
            </div>

            <div className="bg-surface-card border border-outline-subtle rounded-md p-gutter-lg flex flex-col gap-3">
              <div className="w-11 h-11 rounded-full bg-secondary-soft text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  task_alt
                </span>
              </div>
              <h3 className="font-title text-title-lg text-primary">Confirm Your Appointment</h3>
              <p className="font-body text-body-md text-on-surface">
                Receive a reference number immediately while our team confirms engineer availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Carousel Section */}
      <section
        id="reviews"
        className="bg-surface-card border-y border-outline-subtle py-section-mobile md:py-section scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-gutter-xl">
            <div className="max-w-prose">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
                Customer Reviews
              </h2>
              <p className="font-body text-body-md text-on-surface-muted">
                Verified homeowner testimonials and Google Reviews will appear here once connected to the live business profile.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label="Previous review"
                onClick={handlePrevReview}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-subtle bg-surface-card text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={handleNextReview}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-subtle bg-surface-card text-primary transition-colors duration-state-change ease-state-change hover:bg-surface-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {REVIEW_SLIDES.map((slide, idx) => {
              const isActive = idx === activeReviewIndex;
              return (
                <article
                  key={slide.id}
                  onClick={() => setActiveReviewIndex(idx)}
                  className={`bg-surface rounded-md p-gutter-lg flex flex-col justify-between gap-4 transition-colors duration-state-change cursor-pointer ${
                    isActive
                      ? 'border-2 border-secondary'
                      : 'border border-outline-subtle hover:border-outline'
                  }`}
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-sm text-secondary bg-secondary-soft px-2.5 py-1 rounded-full">
                        Google Reviews Feed
                      </span>
                      <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">
                        verified
                      </span>
                    </div>
                    <p className="font-body text-body-md text-on-surface">{slide.body}</p>
                  </div>
                  <footer className="pt-3 border-t border-outline-subtle">
                    <p className="font-title text-title-md text-primary">{slide.location}</p>
                    <p className="font-body text-body-sm text-on-surface-muted">{slide.status}</p>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section id="areas" className="py-section-mobile md:py-section scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                Local Coverage Across Cheltenham
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Based for rapid local callouts in Leckhampton and Cheltenham, covering surrounding residential neighbourhoods.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('quote')}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-secondary hover:text-primary cursor-pointer"
                >
                  <span>Check Availability for Your Postcode</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {AREA_CARDS.map((area) => (
                <button
                  key={area.name}
                  type="button"
                  onClick={() =>
                    onNavigate('quote', { prefill: { postcodeHint: area.postcodeHint } })
                  }
                  className="text-left bg-surface-card border border-outline-subtle rounded-md p-gutter-md flex items-start justify-between gap-3 hover:border-secondary transition-colors duration-state-change ease-state-change cursor-pointer"
                >
                  <div>
                    <h3 className="font-title text-title-md text-primary">{area.name}</h3>
                    <p className="font-body text-body-sm text-on-surface-muted">{area.detail}</p>
                  </div>
                  <span className="material-symbols-outlined text-secondary text-[20px] shrink-0" aria-hidden="true">
                    location_on
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section
        id="faq"
        className="bg-surface-card border-y border-outline-subtle py-section-mobile md:py-section scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="max-w-prose mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
              Frequently Asked Questions
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              Answers to common questions about quotes, bookings, and local coverage.
            </p>
          </div>

          <div className="max-w-3xl flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-surface border border-outline-subtle rounded-md overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full text-left flex items-center justify-between gap-4 px-gutter-lg py-gutter-md font-title text-title-md text-primary hover:bg-surface-subtle transition-colors duration-state-change ease-state-change cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <span
                      className={`material-symbols-outlined text-secondary text-[22px] transition-transform duration-surface-enter shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-gutter-lg pb-gutter-md pt-2 border-t border-outline-subtle">
                      <p className="font-body text-body-md text-on-surface">{item.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Booking CTA Band */}
      <section id="book" className="py-section-mobile md:py-section scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="bg-primary text-on-primary rounded-lg p-gutter-xl md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="max-w-prose flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Need a Plumber or Heating Engineer in Cheltenham?
              </h2>
              <p className="font-body text-body-lg text-primary-soft text-pretty">
                Request a quote online in four quick steps or call us directly to discuss your job.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap"
              >
                Request a Quote
              </button>
              <a
                href="tel:01242000000"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[8px] border border-on-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  call
                </span>
                <span>Call 01242 000 000</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
