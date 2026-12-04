import aboutCopperWorkmanshipImg from '../assets/images/about_copper_workmanship_1796407698862.jpg';
import aboutTeamVanImg from '../assets/images/about_team_van_1796407698414.jpg';
import { ResilientImage } from '../components/ResilientImage';
import type { NavigationHandler } from '../types';

interface AboutPageProps {
  onNavigate: NavigationHandler;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main id="top" className="flex-1 pb-20 md:pb-0">
      {/* Page Header / Business Introduction */}
      <section className="bg-surface-card border-b border-outline-subtle">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg py-section-mobile md:py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-secondary-soft text-on-secondary-soft">
                <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
                  home_work
                </span>
                <span className="font-label text-label-sm">Local Plumbing &amp; Heating Specialists</span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
                About LPE Plumbing &amp; Heating
              </h1>

              <p className="font-body text-body-lg text-on-surface max-w-prose text-pretty">
                Serving homeowners and property owners in Leckhampton, Cheltenham, and surrounding Gloucestershire villages with dependable plumbing and central heating care.
              </p>

              <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
                We focus on straightforward advice, tidy workmanship, and clear communication from your first enquiry through to job completion. Whether it is a leaking tap, radiator balancing, or a boiler enquiry, you deal directly with a local team accountable to its neighbours.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-outline-subtle bg-surface-subtle">
                <ResilientImage
                  src={aboutTeamVanImg}
                  alt="LPE Plumbing & Heating local service van on a residential street in Leckhampton, Cheltenham"
                  className="w-full h-72 sm:h-80 lg:h-[380px] object-cover"
                  fallbackIcon="local_shipping"
                  fallbackTitle="Leckhampton & Cheltenham Service"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Qualifications */}
      <section className="py-section-mobile md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="max-w-prose mb-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
              Experience &amp; Qualifications
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Every visit is backed by practical domestic plumbing and heating experience, verified trade credentials, and full respect for your property.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="h-full bg-surface-card border border-outline-subtle rounded-md p-gutter-lg shadow-sm flex flex-col gap-3">
              <header className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-secondary-soft text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    verified_user
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-primary">Verified Credentials</h3>
              </header>
              <p className="font-body text-body-md text-on-surface text-pretty">
                Qualified domestic plumbing and heating engineers. Relevant registration numbers and boiler-work confirmations are provided transparently prior to appointment confirmation.
              </p>
            </article>

            <article className="h-full bg-surface-card border border-outline-subtle rounded-md p-gutter-lg shadow-sm flex flex-col gap-3">
              <header className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-primary-soft text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    shield
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-primary">Insured Workmanship</h3>
              </header>
              <p className="font-body text-body-md text-on-surface text-pretty">
                Comprehensive public liability cover and clean, careful working practices inside occupied family homes and rental properties across Cheltenham.
              </p>
            </article>

            <article className="h-full bg-surface-card border border-outline-subtle rounded-md p-gutter-lg shadow-sm flex flex-col gap-3">
              <header className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[8px] bg-secondary-soft text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    engineering
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-primary">Local Property Knowledge</h3>
              </header>
              <p className="font-body text-body-md text-on-surface text-pretty">
                Experienced with Cheltenham&apos;s mix of period townhouses, 1930s semis, and modern Leckhampton homes, from older pipework to modern heating controls.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Our Team & Standards Split */}
      <section className="bg-surface-card border-y border-outline-subtle py-section-mobile md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-outline-subtle bg-surface-subtle">
                <ResilientImage
                  src={aboutCopperWorkmanshipImg}
                  alt="Precision-fitted copper pipework and brass isolation valves in a Cheltenham home"
                  className="w-full h-72 sm:h-80 lg:h-[360px] object-cover"
                  fallbackIcon="handyman"
                  fallbackTitle="Precision Copper Pipework"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                Our Team &amp; Standards
              </h2>
              <p className="font-body text-body-md text-on-surface text-pretty max-w-prose">
                LPE Plumbing &amp; Heating is built around personal accountability. Rather than passing your job through a national call centre, our local engineers handle your enquiry, inspect the issue, and complete the repair cleanly.
              </p>

              <ul className="flex flex-col gap-3 pt-2">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-[22px] shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    <strong>Plain-English explanations:</strong> We explain what needs fixing and why, before any work begins.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-[22px] shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    <strong>Clean home guarantee:</strong> Protective dust sheets, tidy pipework, and full clean-up after every visit.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-secondary text-[22px] shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-body text-body-md text-on-surface">
                    <strong>Dependable scheduling:</strong> Clear arrival windows and prompt updates if a previous job runs over.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA Band */}
      <section className="py-section-mobile md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="bg-primary text-on-primary rounded-lg p-gutter-xl md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-lg">
            <div className="max-w-prose flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                Need a Trusted Local Plumber in Cheltenham?
              </h2>
              <p className="font-body text-body-lg text-primary-soft text-pretty">
                Request a quote online or call us directly to speak with our team.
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
