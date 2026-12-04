import { type ChangeEvent, type FormEvent, useEffect, useState } from 'react';
import type { NavigationHandler, QuotePrefill, ServiceCategory } from '../types';

interface QuotePageProps {
  onNavigate: NavigationHandler;
  prefill?: QuotePrefill;
}

interface UploadedPhoto {
  id: string;
  name: string;
  previewUrl: string;
}

const SERVICE_OPTIONS: {
  value: ServiceCategory;
  icon: string;
  title: string;
  subtitle: string;
  defaultJob: string;
}[] = [
  {
    value: 'Plumbing',
    icon: 'plumbing',
    title: 'Plumbing',
    subtitle: 'Leaks, taps, toilets, pipework',
    defaultJob: 'Leak Repair / Pipework',
  },
  {
    value: 'Central Heating',
    icon: 'thermostat',
    title: 'Central Heating',
    subtitle: 'Radiators, valves, pumps',
    defaultJob: 'Radiator Installation or Balancing',
  },
  {
    value: 'Boiler Services',
    icon: 'local_fire_department',
    title: 'Boiler Services',
    subtitle: 'Subject to business confirmation',
    defaultJob: 'Annual Boiler Service (Pending Confirmation)',
  },
];

const JOB_TYPES = [
  'Leak Repair / Pipework',
  'Tap, Valve or Toilet Repair',
  'Radiator Installation or Balancing',
  'Annual Boiler Service (Pending Confirmation)',
  'New Installation / Quotation',
];

const TIME_WINDOWS = [
  'Morning (08:00 – 12:00)',
  'Afternoon (12:00 – 16:00)',
  'Late Afternoon (16:00 – 18:00)',
];

const STEPS = [
  { num: 1, desktopLabel: 'Service', mobileLabel: '1. Job' },
  { num: 2, desktopLabel: 'Your Details', mobileLabel: '2. Info' },
  { num: 3, desktopLabel: 'Date & Photos', mobileLabel: '3. Date' },
  { num: 4, desktopLabel: 'Review', mobileLabel: '4. Send' },
];

export function QuotePage({ onNavigate, prefill }: QuotePageProps) {
  const [step, setStep] = useState<number>(1);
  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>(
    prefill?.serviceCategory ?? 'Plumbing'
  );
  const [jobType, setJobType] = useState<string>(() => {
    const match = SERVICE_OPTIONS.find((opt) => opt.value === prefill?.serviceCategory);
    return match ? match.defaultJob : 'Leak Repair / Pipework';
  });

  // Step 2
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState(prefill?.postcodeHint ? `${prefill.postcodeHint} ` : '');
  const [address, setAddress] = useState('');
  const [step2Errors, setStep2Errors] = useState<{
    name?: boolean;
    phone?: boolean;
    email?: boolean;
    postcode?: boolean;
    address?: boolean;
  }>({});

  // Step 3
  const [issue, setIssue] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [step3Errors, setStep3Errors] = useState<{ issue?: boolean; date?: boolean }>({});

  // Submission
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  useEffect(() => {
    if (prefill?.serviceCategory) {
      setServiceCategory(prefill.serviceCategory);
      const match = SERVICE_OPTIONS.find((opt) => opt.value === prefill.serviceCategory);
      if (match) setJobType(match.defaultJob);
    }
    if (prefill?.postcodeHint) {
      setPostcode((prev) => (prev.trim() ? prev : `${prefill.postcodeHint} `));
    }
  }, [prefill]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleCategoryChange = (value: ServiceCategory) => {
    setServiceCategory(value);
    const match = SERVICE_OPTIONS.find((opt) => opt.value === value);
    if (match) {
      setJobType(match.defaultJob);
    }
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const added: UploadedPhoto[] = Array.from(files).map((file, idx) => ({
      id: `${Date.now()}-${idx}-${file.name}`,
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...prev, ...added].slice(0, 6));
    e.target.value = '';
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleNext = (targetStep: number) => {
    if (targetStep === 3) {
      const nextErrors = {
        name: !fullName.trim(),
        phone: phone.trim().length < 7,
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
        postcode: !postcode.trim(),
        address: !address.trim(),
      };
      setStep2Errors(nextErrors);
      if (
        nextErrors.name ||
        nextErrors.phone ||
        nextErrors.email ||
        nextErrors.postcode ||
        nextErrors.address
      ) {
        return;
      }
    }

    if (targetStep === 4) {
      const nextErrors = {
        issue: !issue.trim(),
        date: !preferredDate,
      };
      setStep3Errors(nextErrors);
      if (nextErrors.issue || nextErrors.date) {
        return;
      }
    }

    setStep(targetStep);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    window.setTimeout(() => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setReference(`LPE-REQ-${randomNum}`);
      setIsSubmitting(false);
    }, 350);
  };

  const handleReset = () => {
    photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    setPhotos([]);
    setServiceCategory('Plumbing');
    setJobType('Leak Repair / Pipework');
    setFullName('');
    setPhone('');
    setEmail('');
    setPostcode('');
    setAddress('');
    setIssue('');
    setPreferredDate('');
    setTimeWindow(TIME_WINDOWS[0]);
    setStep2Errors({});
    setStep3Errors({});
    setReference(null);
    setStep(1);
  };

  return (
    <main className="flex-1 py-section-mobile md:py-12 pb-16">
      <div className="max-w-[920px] mx-auto px-gutter-md md:px-gutter-lg">
        {/* Page Heading */}
        <div className="mb-gutter-xl flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-secondary-soft text-on-secondary-soft">
            <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
              event_available
            </span>
            <span className="font-label text-label-sm">4-Step Quote &amp; Visit Request</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary">
            Request a Quote
          </h1>
          <p className="font-body text-body-lg text-on-surface-muted">
            Tell us about the job, pick a preferred visit window, and receive an instant reference number.
          </p>
        </div>

        {/* Stepper Progress */}
        <nav aria-label="Booking progress" className="mb-gutter-lg">
          <ol className="grid grid-cols-4 gap-1.5 sm:gap-3">
            {STEPS.map((s) => {
              const isActiveOrComplete = !reference ? s.num <= step : true;
              return (
                <li
                  key={s.num}
                  className={`rounded-md px-2 sm:px-4 py-2 sm:py-3 flex items-center justify-center sm:justify-start gap-2.5 border transition-colors duration-state-change ${
                    isActiveOrComplete
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-card text-on-surface-muted border-outline-subtle'
                  }`}
                >
                  <span className="hidden sm:inline font-mono text-mono-sm">{s.num}</span>
                  <span className="hidden sm:inline font-label text-label-sm whitespace-nowrap">
                    {s.desktopLabel}
                  </span>
                  <span className="sm:hidden font-label text-label-sm whitespace-nowrap">
                    {s.mobileLabel}
                  </span>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Wizard Card */}
        <section
          id="booking-wizard"
          className="bg-surface-card border border-outline-subtle rounded-md p-gutter-md sm:p-gutter-lg md:p-gutter-xl shadow-sm"
        >
          {reference ? (
            <div className="flex flex-col gap-4 py-4" role="status">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary-soft text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[28px]" aria-hidden="true">
                    task_alt
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-headline-md text-primary">Request Submitted</h2>
                  <p className="font-mono text-mono-sm text-secondary">Reference: {reference}</p>
                </div>
              </div>
              <p className="font-body text-body-md text-on-surface">
                Thank you. Your appointment and quotation request is{' '}
                <strong>pending business confirmation</strong>. Our Cheltenham team will review your preferred visit window and contact you shortly to confirm.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('home', { hash: 'top' })}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-[8px] bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors cursor-pointer"
                >
                  Return to Home
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-5 py-3 rounded-[8px] border border-outline-subtle text-primary font-label text-label-lg hover:bg-surface-subtle transition-colors cursor-pointer"
                >
                  Start Another Request
                </button>
              </div>
            </div>
          ) : (
            <form id="quote-form" onSubmit={handleSubmit} noValidate>
              {/* STEP 1: Service & Job Type */}
              {step === 1 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div>
                    <h2 className="font-headline text-headline-md text-primary mb-1">
                      1. Select Service &amp; Job Type
                    </h2>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Choose the category that best matches what you need help with.
                    </p>
                  </div>

                  <div
                    className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md"
                    role="radiogroup"
                    aria-label="Service category"
                  >
                    {SERVICE_OPTIONS.map((option) => {
                      const isSelected = serviceCategory === option.value;
                      return (
                        <label
                          key={option.value}
                          className={`cursor-pointer bg-surface rounded-md p-gutter-md flex flex-col gap-2 transition-colors duration-state-change ${
                            isSelected
                              ? 'border-2 border-secondary'
                              : 'border border-outline-subtle hover:border-outline'
                          }`}
                        >
                          <input
                            type="radio"
                            name="serviceCategory"
                            value={option.value}
                            checked={isSelected}
                            onChange={() => handleCategoryChange(option.value)}
                            className="sr-only"
                          />
                          <div className="flex items-center justify-between">
                            <span
                              className={`material-symbols-outlined text-[24px] ${
                                isSelected ? 'text-secondary' : 'text-primary'
                              }`}
                              aria-hidden="true"
                            >
                              {option.icon}
                            </span>
                            <span
                              className={`material-symbols-outlined text-[20px] ${
                                isSelected ? 'text-secondary' : 'text-outline'
                              }`}
                              aria-hidden="true"
                            >
                              {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                            </span>
                          </div>
                          <span className="font-title text-title-md text-primary">{option.title}</span>
                          <span className="font-body text-body-sm text-on-surface-muted">
                            {option.subtitle}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="job-type" className="font-label text-label-sm text-primary">
                      Specific Job Type *
                    </label>
                    <select
                      id="job-type"
                      name="jobType"
                      value={jobType}
                      onChange={(e) => setJobType(e.target.value)}
                      className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    >
                      {JOB_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => handleNext(2)}
                      className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 cursor-pointer"
                    >
                      Continue to Details
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Contact & Address */}
              {step === 2 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div>
                    <h2 className="font-headline text-headline-md text-primary mb-1">
                      2. Your Contact Details &amp; Address
                    </h2>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Used to confirm your appointment and verify local Cheltenham coverage.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="q-name" className="font-label text-label-sm text-primary">
                        Full Name *
                      </label>
                      <input
                        id="q-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (step2Errors.name) setStep2Errors((prev) => ({ ...prev, name: false }));
                        }}
                        placeholder="e.g. Jordan Patel"
                        className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      />
                      {step2Errors.name && (
                        <span className="font-body text-body-sm text-error" role="alert">
                          Please enter your full name.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="q-phone" className="font-label text-label-sm text-primary">
                        Phone Number *
                      </label>
                      <input
                        id="q-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (step2Errors.phone) setStep2Errors((prev) => ({ ...prev, phone: false }));
                        }}
                        placeholder="e.g. 07700 900123"
                        className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      />
                      {step2Errors.phone && (
                        <span className="font-body text-body-sm text-error" role="alert">
                          Please enter a valid UK phone number.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="q-email" className="font-label text-label-sm text-primary">
                        Email Address *
                      </label>
                      <input
                        id="q-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (step2Errors.email) setStep2Errors((prev) => ({ ...prev, email: false }));
                        }}
                        placeholder="you@example.co.uk"
                        className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      />
                      {step2Errors.email && (
                        <span className="font-body text-body-sm text-error" role="alert">
                          Please enter a valid email address.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="q-postcode" className="font-label text-label-sm text-primary">
                        UK Postcode *
                      </label>
                      <input
                        id="q-postcode"
                        type="text"
                        required
                        autoComplete="postal-code"
                        value={postcode}
                        onChange={(e) => {
                          setPostcode(e.target.value.toUpperCase());
                          if (step2Errors.postcode) {
                            setStep2Errors((prev) => ({ ...prev, postcode: false }));
                          }
                        }}
                        placeholder="e.g. GL53 0AA"
                        className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 uppercase"
                      />
                      {step2Errors.postcode && (
                        <span className="font-body text-body-sm text-error" role="alert">
                          Please enter your UK postcode.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="q-address" className="font-label text-label-sm text-primary">
                      Street Address *
                    </label>
                    <input
                      id="q-address"
                      type="text"
                      required
                      autoComplete="street-address"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (step2Errors.address) setStep2Errors((prev) => ({ ...prev, address: false }));
                      }}
                      placeholder="House number and street name, Leckhampton / Cheltenham"
                      className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    />
                    {step2Errors.address && (
                      <span className="font-body text-body-sm text-error" role="alert">
                        Please enter your street address.
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-3 rounded-[8px] border border-outline-subtle bg-surface-card text-primary font-label text-label-lg hover:bg-surface-subtle cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNext(3)}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 cursor-pointer"
                    >
                      Continue to Schedule
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Issue Description, Date/Time & Photos */}
              {step === 3 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div>
                    <h2 className="font-headline text-headline-md text-primary mb-1">
                      3. Issue Details, Preferred Date &amp; Photos
                    </h2>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Choose your preferred visit slot and optionally attach photos of the issue.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="q-issue" className="font-label text-label-sm text-primary">
                      Describe the Issue *
                    </label>
                    <textarea
                      id="q-issue"
                      rows={3}
                      required
                      value={issue}
                      onChange={(e) => {
                        setIssue(e.target.value);
                        if (step3Errors.issue) setStep3Errors((prev) => ({ ...prev, issue: false }));
                      }}
                      placeholder="e.g. Dripping isolation valve under kitchen sink, or two upstairs radiators staying cold."
                      className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                    />
                    {step3Errors.issue && (
                      <span className="font-body text-body-sm text-error" role="alert">
                        Please describe the issue.
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="q-date" className="font-label text-label-sm text-primary">
                        Preferred Visit Date *
                      </label>
                      <input
                        id="q-date"
                        type="date"
                        min={todayIso}
                        required
                        value={preferredDate}
                        onChange={(e) => {
                          setPreferredDate(e.target.value);
                          if (step3Errors.date) setStep3Errors((prev) => ({ ...prev, date: false }));
                        }}
                        className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      />
                      {step3Errors.date && (
                        <span className="font-body text-body-sm text-error" role="alert">
                          Please select a preferred date.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="q-time" className="font-label text-label-sm text-primary">
                        Preferred Time Window
                      </label>
                      <select
                        id="q-time"
                        value={timeWindow}
                        onChange={(e) => setTimeWindow(e.target.value)}
                        className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      >
                        {TIME_WINDOWS.map((win) => (
                          <option key={win} value={win}>
                            {win}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="q-photos" className="font-label text-label-sm text-primary">
                      Optional Photos (Pipework, Radiator, or Boiler Label)
                    </label>
                    <label
                      htmlFor="q-photos"
                      className="cursor-pointer border-2 border-dashed border-outline rounded-md p-gutter-md bg-surface flex items-center gap-3 hover:border-secondary transition-colors"
                    >
                      <span className="material-symbols-outlined text-secondary text-[24px]" aria-hidden="true">
                        add_a_photo
                      </span>
                      <div className="flex flex-col">
                        <span className="font-label text-label-sm text-primary">
                          Tap to attach photos (JPG, PNG)
                        </span>
                        <span className="font-body text-body-sm text-on-surface-muted">
                          {photos.length > 0
                            ? `${photos.length} photo${photos.length > 1 ? 's' : ''} attached`
                            : 'No files selected'}
                        </span>
                      </div>
                      <input
                        id="q-photos"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePhotoChange}
                        className="sr-only"
                      />
                    </label>

                    {photos.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-1">
                        {photos.map((photo) => (
                          <div
                            key={photo.id}
                            className="relative rounded-[8px] overflow-hidden border border-outline-subtle bg-surface-subtle aspect-square group"
                          >
                            <img
                              src={photo.previewUrl}
                              alt={photo.name}
                              className="w-full h-full object-cover"
                            />
                            <button
                              type="button"
                              aria-label={`Remove ${photo.name}`}
                              onClick={() => handleRemovePhoto(photo.id)}
                              className="absolute top-1 right-1 w-6 h-6 rounded-full bg-primary/85 text-on-primary flex items-center justify-center hover:bg-error transition-colors cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                                close
                              </span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-3 rounded-[8px] border border-outline-subtle bg-surface-card text-primary font-label text-label-lg hover:bg-surface-subtle cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNext(4)}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 cursor-pointer"
                    >
                      Review Request
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Review & Submit */}
              {step === 4 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div>
                    <h2 className="font-headline text-headline-md text-primary mb-1">
                      4. Review &amp; Submit Request
                    </h2>
                    <p className="font-body text-body-md text-on-surface-muted">
                      Check your details below. Appointments are confirmed once our team verifies engineer availability.
                    </p>
                  </div>

                  <dl className="bg-surface border border-outline-subtle rounded-md p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <dt className="font-label text-label-sm text-on-surface-muted">Service &amp; Job</dt>
                      <dd className="font-body text-body-md text-primary font-medium">
                        {serviceCategory} — {jobType}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-sm text-on-surface-muted">Preferred Visit</dt>
                      <dd className="font-body text-body-md text-primary font-medium tabular-nums">
                        {preferredDate} ({timeWindow})
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-sm text-on-surface-muted">Contact</dt>
                      <dd className="font-body text-body-md text-primary">
                        {fullName} • {phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-sm text-on-surface-muted">Address &amp; Postcode</dt>
                      <dd className="font-body text-body-md text-primary">
                        {address}, {postcode.trim().toUpperCase()}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="font-label text-label-sm text-on-surface-muted">Issue Summary</dt>
                      <dd className="font-body text-body-md text-on-surface">{issue}</dd>
                    </div>
                    {photos.length > 0 && (
                      <div className="sm:col-span-2">
                        <dt className="font-label text-label-sm text-on-surface-muted">Attached Photos</dt>
                        <dd className="font-body text-body-sm text-on-surface">
                          {photos.length} image{photos.length > 1 ? 's' : ''} ({photos.map((p) => p.name).join(', ')})
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex items-center justify-between gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-5 py-3 rounded-[8px] border border-outline-subtle bg-surface-card text-primary font-label text-label-lg hover:bg-surface-subtle cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? 'Submitting Request...' : 'Submit Quote Request'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
