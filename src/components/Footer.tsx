import type { LegalDocType, NavigationHandler } from '../types';

interface FooterProps {
  onNavigate: NavigationHandler;
  onOpenLegal: (doc: Exclude<LegalDocType, null>) => void;
  hasStickyMobileBar?: boolean;
}

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function Footer({ onNavigate, onOpenLegal, hasStickyMobileBar = true }: FooterProps) {
  return (
    <footer
      id="contact"
      className={`bg-primary text-on-primary pt-section-mobile md:pt-section ${
        hasStickyMobileBar ? 'pb-24 md:pb-12' : 'pb-12'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-10 border-b border-outline/40">
          {/* Brand & Contact */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-accent text-[24px] shrink-0" aria-hidden="true">
                water_drop
              </span>
              <span className="font-headline text-title-md text-on-primary">LPE Plumbing &amp; Heating</span>
            </div>
            <p className="font-body text-body-sm text-primary-soft">
              Local plumbing and central heating services for homeowners in Leckhampton and Cheltenham.
            </p>
            <a
              href="tel:01242000000"
              className="inline-flex items-center gap-2 font-label text-label-lg text-accent hover:underline tabular-nums self-start"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                call
              </span>
              <span>01242 000 000</span>
            </a>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-2.5">
            <h3 className="font-title text-title-md text-on-primary">Services</h3>
            <a
              href={`${BASE}#service-plumbing`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', { hash: 'service-plumbing' });
              }}
              className="font-body text-body-sm text-primary-soft hover:text-on-primary self-start"
            >
              Plumbing Repairs
            </a>
            <a
              href={`${BASE}#service-heating`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', { hash: 'service-heating' });
              }}
              className="font-body text-body-sm text-primary-soft hover:text-on-primary self-start"
            >
              Central Heating
            </a>
            <a
              href={`${BASE}#service-boilers`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', { hash: 'service-boilers' });
              }}
              className="font-body text-body-sm text-primary-soft hover:text-on-primary self-start"
            >
              Boiler Services
            </a>
            <a
              href={`${BASE}quote`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('quote');
              }}
              className="font-body text-body-sm text-primary-soft hover:text-on-primary self-start"
            >
              Request a Quote
            </a>
          </div>

          {/* Service Areas */}
          <div className="flex flex-col gap-2.5">
            <h3 className="font-title text-title-md text-on-primary">Service Areas</h3>
            <span className="font-body text-body-sm text-primary-soft">Leckhampton (GL53)</span>
            <span className="font-body text-body-sm text-primary-soft">Cheltenham (GL50–GL52)</span>
            <span className="font-body text-body-sm text-primary-soft">Charlton Kings</span>
            <span className="font-body text-body-sm text-primary-soft">Prestbury &amp; Up Hatherley</span>
          </div>

          {/* Opening Hours */}
          <div className="flex flex-col gap-2.5">
            <h3 className="font-title text-title-md text-on-primary">Opening Hours</h3>
            <p className="font-body text-body-sm text-primary-soft tabular-nums">Mon – Fri: 08:00 – 18:00</p>
            <p className="font-body text-body-sm text-primary-soft tabular-nums">Saturday: 09:00 – 14:00</p>
            <p className="font-body text-body-sm text-primary-soft">Sunday: Closed (Enquiries online)</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-primary-soft">© 2026 LPE Plumbing &amp; Heating. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="font-body text-body-sm text-primary-soft hover:text-on-primary cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="font-body text-body-sm text-primary-soft hover:text-on-primary cursor-pointer"
            >
              Cookie Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="font-body text-body-sm text-primary-soft hover:text-on-primary cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
