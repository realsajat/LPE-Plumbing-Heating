export type PageRoute = 'home' | 'about' | 'contact' | 'quote';

export type ServiceCategory = 'Plumbing' | 'Central Heating' | 'Boiler Services';

export type LegalDocType = 'privacy' | 'cookies' | 'terms' | null;

export interface QuotePrefill {
  serviceCategory?: ServiceCategory;
  postcodeHint?: string;
}

export interface NavigationHandler {
  (route: PageRoute, options?: { hash?: string; prefill?: QuotePrefill }): void;
}
