import { useEffect, useRef, useState } from 'react';
import type { NavigationHandler, PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: NavigationHandler;
}

const BASE = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (route: PageRoute, hash?: string) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route, { hash });
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-card border-b border-outline-subtle">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'top');
          }}
          className="flex items-center gap-3 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-[8px]"
        >
          <div className="w-10 h-10 rounded-[8px] bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              water_drop
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-primary leading-tight whitespace-nowrap">
              LPE Plumbing &amp; Heating
            </span>
            <span className="font-body text-label-sm text-on-surface-muted whitespace-nowrap">
              Leckhampton &amp; Cheltenham
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
          <a
            href={BASE}
            aria-current={currentRoute === 'home' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'top');
            }}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change ${
              currentRoute === 'home' ? 'text-primary' : 'text-on-surface hover:text-secondary'
            }`}
          >
            Home
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="services-dropdown-menu"
              onClick={(e) => {
                e.stopPropagation();
                setDropdownOpen((prev) => !prev);
              }}
              className="inline-flex items-center gap-1 font-label text-label-lg text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Services</span>
              <span
                className={`material-symbols-outlined text-[18px] transition-transform duration-state-change ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {dropdownOpen && (
              <div
                id="services-dropdown-menu"
                className="absolute left-0 top-full mt-3 w-64 bg-surface-card border border-outline-subtle rounded-md shadow-lg p-2 z-50"
              >
                <a
                  href={`${BASE}#services`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('home', 'services');
                  }}
                  className="block px-3 py-2.5 rounded-[8px] hover:bg-surface-subtle font-body text-body-sm text-primary"
                >
                  All Services Overview
                </a>
                <a
                  href={`${BASE}#service-plumbing`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('home', 'service-plumbing');
                  }}
                  className="block px-3 py-2.5 rounded-[8px] hover:bg-surface-subtle font-body text-body-sm text-on-surface"
                >
                  Plumbing Repairs &amp; Installations
                </a>
                <a
                  href={`${BASE}#service-heating`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('home', 'service-heating');
                  }}
                  className="block px-3 py-2.5 rounded-[8px] hover:bg-surface-subtle font-body text-body-sm text-on-surface"
                >
                  Central Heating
                </a>
                <a
                  href={`${BASE}#service-boilers`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('home', 'service-boilers');
                  }}
                  className="block px-3 py-2.5 rounded-[8px] hover:bg-surface-subtle font-body text-body-sm text-on-surface"
                >
                  Boiler Services
                </a>
              </div>
            )}
          </div>

          <a
            href={`${BASE}about`}
            aria-current={currentRoute === 'about' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change ${
              currentRoute === 'about' ? 'text-primary' : 'text-on-surface hover:text-secondary'
            }`}
          >
            About
          </a>

          <a
            href={`${BASE}#reviews`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'reviews');
            }}
            className="font-label text-label-lg text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            Reviews
          </a>

          <a
            href={`${BASE}#areas`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'areas');
            }}
            className="font-label text-label-lg text-on-surface hover:text-secondary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            Areas
          </a>

          <a
            href={`${BASE}contact`}
            aria-current={currentRoute === 'contact' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change ${
              currentRoute === 'contact' ? 'text-primary' : 'text-on-surface hover:text-secondary'
            }`}
          >
            Contact
          </a>
        </nav>

        {/* Desktop Header Actions */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <a
            href="tel:01242000000"
            className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-secondary transition-colors duration-state-change ease-state-change tabular-nums whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
              call
            </span>
            <span>01242 000 000</span>
          </a>

          <button
            type="button"
            onClick={() => handleLinkClick('quote')}
            className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          id="mobile-menu-btn"
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[8px] border border-outline-subtle bg-surface-card text-primary hover:bg-surface-subtle cursor-pointer"
        >
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-outline-subtle bg-surface-card px-gutter-md py-gutter-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <a
              href={BASE}
              aria-current={currentRoute === 'home' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'top');
              }}
              className={`px-3 py-2.5 rounded-[8px] font-label text-label-lg ${
                currentRoute === 'home'
                  ? 'text-primary bg-surface-subtle'
                  : 'text-on-surface hover:bg-surface-subtle'
              }`}
            >
              Home
            </a>
            <a
              href={`${BASE}#services`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'services');
              }}
              className="px-3 py-2.5 rounded-[8px] font-label text-label-lg text-on-surface hover:bg-surface-subtle"
            >
              Services
            </a>
            <a
              href={`${BASE}about`}
              aria-current={currentRoute === 'about' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('about');
              }}
              className={`px-3 py-2.5 rounded-[8px] font-label text-label-lg ${
                currentRoute === 'about'
                  ? 'text-primary bg-surface-subtle'
                  : 'text-on-surface hover:bg-surface-subtle'
              }`}
            >
              About LPE
            </a>
            <a
              href={`${BASE}#reviews`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'reviews');
              }}
              className="px-3 py-2.5 rounded-[8px] font-label text-label-lg text-on-surface hover:bg-surface-subtle"
            >
              Reviews
            </a>
            <a
              href={`${BASE}#areas`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'areas');
              }}
              className="px-3 py-2.5 rounded-[8px] font-label text-label-lg text-on-surface hover:bg-surface-subtle"
            >
              Service Areas
            </a>
            <a
              href={`${BASE}contact`}
              aria-current={currentRoute === 'contact' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className={`px-3 py-2.5 rounded-[8px] font-label text-label-lg ${
                currentRoute === 'contact'
                  ? 'text-primary bg-surface-subtle'
                  : 'text-on-surface hover:bg-surface-subtle'
              }`}
            >
              Contact
            </a>
            <div className="pt-3 mt-2 border-t border-outline-subtle flex flex-col gap-2">
              <a
                href="tel:01242000000"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[8px] bg-secondary text-on-secondary font-label text-label-lg"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call
                </span>
                <span>Call 01242 000 000</span>
              </a>
              <button
                type="button"
                onClick={() => handleLinkClick('quote')}
                className="inline-flex items-center justify-center px-4 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg cursor-pointer"
              >
                Request a Quote
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
