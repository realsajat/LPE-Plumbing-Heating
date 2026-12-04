import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal } from './components/LegalModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { QuotePage } from './pages/QuotePage';
import type { LegalDocType, NavigationHandler, PageRoute, QuotePrefill } from './types';

function parseRouteFromLocation(): PageRoute {
  const path = window.location.pathname.toLowerCase();
  if (path === '/about' || path.startsWith('/about/')) return 'about';
  if (path === '/contact' || path.startsWith('/contact/')) return 'contact';
  if (path === '/quote' || path.startsWith('/quote/')) return 'quote';
  return 'home';
}

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'LPE Plumbing & Heating | Plumber in Leckhampton & Cheltenham',
  about: 'About Us | LPE Plumbing & Heating — Leckhampton & Cheltenham',
  contact: 'Contact Us | LPE Plumbing & Heating — Cheltenham & Leckhampton',
  quote: 'Request a Quote & Book | LPE Plumbing & Heating — Cheltenham',
};

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  about: '/about',
  contact: '/contact',
  quote: '/quote',
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>(parseRouteFromLocation);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | undefined>(undefined);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate: NavigationHandler = useCallback((nextRoute, options) => {
    const targetPath = ROUTE_PATHS[nextRoute] + (options?.hash ? `#${options.hash}` : '');
    if (window.location.pathname + window.location.hash !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }

    if (options?.prefill) {
      setQuotePrefill(options.prefill);
    } else if (nextRoute === 'quote') {
      setQuotePrefill(undefined);
    }

    setRoute(nextRoute);

    window.requestAnimationFrame(() => {
      if (options?.hash && options.hash !== 'top') {
        const el = document.getElementById(options.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const handleMobileSecondary = () => {
    if (route === 'contact') {
      const el = document.getElementById('contact-form-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('quote');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header currentRoute={route} onNavigate={navigate} />

      {route === 'home' && <HomePage onNavigate={navigate} />}
      {route === 'about' && <AboutPage onNavigate={navigate} />}
      {route === 'contact' && <ContactPage />}
      {route === 'quote' && <QuotePage onNavigate={navigate} prefill={quotePrefill} />}

      {route !== 'quote' && (
        <MobileStickyBar
          secondaryLabel={route === 'contact' ? 'Send Enquiry' : 'Request Quote'}
          onSecondaryAction={handleMobileSecondary}
        />
      )}

      <Footer
        onNavigate={navigate}
        onOpenLegal={(doc) => setLegalDoc(doc)}
        hasStickyMobileBar={route !== 'quote'}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
