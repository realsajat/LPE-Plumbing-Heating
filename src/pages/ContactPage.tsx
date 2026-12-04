import { type FormEvent, useState } from 'react';

interface ContactErrors {
  name?: boolean;
  phone?: boolean;
  email?: boolean;
  message?: boolean;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [postcode, setPostcode] = useState('');
  const [service, setService] = useState('plumbing');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: ContactErrors = {
      name: !name.trim(),
      phone: phone.trim().length < 7,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()),
      message: !message.trim(),
    };

    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.phone || nextErrors.email || nextErrors.message) {
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setReference(`LPE-ENQ-${randomNum}`);
      setIsSubmitting(false);
    }, 350);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setPostcode('');
    setService('plumbing');
    setMessage('');
    setErrors({});
    setReference(null);
  };

  return (
    <main id="top" className="flex-1 pb-20 md:pb-0">
      {/* Page Header */}
      <section className="bg-surface-card border-b border-outline-subtle">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg py-section-mobile md:py-12">
          <div className="max-w-2xl flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-secondary-soft text-on-secondary-soft">
              <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-sm">Leckhampton &amp; Cheltenham Local Support</span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              Contact LPE Plumbing &amp; Heating
            </h1>
            <p className="font-body text-body-lg text-on-surface-muted text-pretty">
              Call us directly, send an email, or complete the enquiry form below. We respond promptly to homeowners and landlords across Leckhampton and Cheltenham.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section id="contact-form-section" className="py-section-mobile md:py-section scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Column: Direct Channels & Hours */}
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              {/* Phone Card */}
              <article className="bg-surface-card border border-outline-subtle rounded-md p-gutter-lg shadow-sm flex flex-col gap-3">
                <header className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[8px] bg-secondary-soft text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      call
                    </span>
                  </div>
                  <div>
                    <h2 className="font-title text-title-md text-primary">Call Us Directly</h2>
                    <p className="font-body text-body-sm text-on-surface-muted">Speak with our Cheltenham team</p>
                  </div>
                </header>
                <a
                  href="tel:01242000000"
                  className="font-headline text-headline-md text-secondary hover:text-primary transition-colors duration-state-change ease-state-change tabular-nums self-start"
                >
                  01242 000 000
                </a>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Tap to call on mobile during opening hours.
                </p>
              </article>

              {/* Email & WhatsApp Card */}
              <article className="bg-surface-card border border-outline-subtle rounded-md p-gutter-lg shadow-sm flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[8px] bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      mail
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <h2 className="font-title text-title-md text-primary">Email Enquiries</h2>
                    <a
                      href="mailto:enquiries@lpeplumbingandheating.co.uk"
                      className="font-body text-body-sm text-secondary hover:text-primary break-all"
                    >
                      enquiries@lpeplumbingandheating.co.uk
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-subtle flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[8px] bg-secondary-soft text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      chat
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-title text-title-md text-primary">WhatsApp Messaging</h2>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      Available for quick photo enquiries once enabled by the business.
                    </p>
                  </div>
                </div>
              </article>

              {/* Business Hours Card */}
              <article className="bg-surface-card border border-outline-subtle rounded-md p-gutter-lg shadow-sm flex flex-col gap-3">
                <header className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[8px] bg-primary-soft text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      schedule
                    </span>
                  </div>
                  <div>
                    <h2 className="font-title text-title-md text-primary">Business Hours</h2>
                    <p className="font-body text-body-sm text-on-surface-muted">Standard local operating times</p>
                  </div>
                </header>
                <dl className="flex flex-col gap-2 pt-1">
                  <div className="flex items-center justify-between gap-4 py-1.5 border-b border-outline-subtle">
                    <dt className="font-body text-body-sm text-on-surface">Monday – Friday</dt>
                    <dd className="font-label text-label-sm text-primary tabular-nums">08:00 – 18:00</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-1.5 border-b border-outline-subtle">
                    <dt className="font-body text-body-sm text-on-surface">Saturday</dt>
                    <dd className="font-label text-label-sm text-primary tabular-nums">09:00 – 14:00</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-1.5">
                    <dt className="font-body text-body-sm text-on-surface">Sunday</dt>
                    <dd className="font-label text-label-sm text-on-surface-muted">Closed (Online enquiries)</dd>
                  </div>
                </dl>
              </article>

              {/* Coverage Note */}
              <div className="bg-surface-subtle border border-outline-subtle rounded-md p-gutter-md flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5" aria-hidden="true">
                  map
                </span>
                <p className="font-body text-body-sm text-on-surface">
                  Covering <strong>Leckhampton (GL53)</strong>, <strong>Cheltenham (GL50–GL52)</strong>, Charlton Kings, Prestbury, and Up Hatherley.
                </p>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-surface-card border border-outline-subtle rounded-md p-gutter-lg md:p-gutter-xl shadow-sm">
                <div className="mb-gutter-lg">
                  <h2 className="font-headline text-headline-md text-primary mb-1">Send Us a Message</h2>
                  <p className="font-body text-body-md text-on-surface-muted">
                    Tell us how we can help and we will get back to you to discuss your plumbing or heating enquiry.
                  </p>
                </div>

                {reference ? (
                  <div
                    className="bg-secondary-soft border border-secondary rounded-md p-gutter-lg flex flex-col gap-3"
                    role="status"
                  >
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">
                        task_alt
                      </span>
                      <div>
                        <h3 className="font-title text-title-lg text-on-secondary-soft">Enquiry Received</h3>
                        <p className="font-mono text-mono-sm text-secondary">Reference: {reference}</p>
                      </div>
                    </div>
                    <p className="font-body text-body-md text-on-secondary-soft">
                      Thank you for contacting LPE Plumbing &amp; Heating. Your enquiry is pending business confirmation and a member of our Cheltenham team will reply during opening hours.
                    </p>
                    <div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 font-label text-label-lg text-secondary hover:text-primary cursor-pointer"
                      >
                        <span>Send Another Message</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form id="contact-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-name" className="font-label text-label-sm text-primary">
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                          }}
                          placeholder="e.g. Alex Taylor"
                          className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                        />
                        {errors.name && (
                          <span className="font-body text-body-sm text-error" role="alert">
                            Please enter your name.
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-phone" className="font-label text-label-sm text-primary">
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: false }));
                          }}
                          placeholder="e.g. 07700 900000"
                          className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                        />
                        {errors.phone && (
                          <span className="font-body text-body-sm text-error" role="alert">
                            Please enter a valid UK phone number.
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-email" className="font-label text-label-sm text-primary">
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: false }));
                          }}
                          placeholder="you@example.co.uk"
                          className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                        />
                        {errors.email && (
                          <span className="font-body text-body-sm text-error" role="alert">
                            Please enter a valid email address.
                          </span>
                        )}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="contact-postcode" className="font-label text-label-sm text-primary">
                          Postcode / Area
                        </label>
                        <input
                          id="contact-postcode"
                          name="postcode"
                          type="text"
                          autoComplete="postal-code"
                          value={postcode}
                          onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                          placeholder="e.g. GL53 0AA"
                          className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 uppercase"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-service" className="font-label text-label-sm text-primary">
                        How Can We Help?
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      >
                        <option value="plumbing">Plumbing Repair or Installation</option>
                        <option value="heating">Central Heating &amp; Radiators</option>
                        <option value="boilers">Boiler Service or Enquiry (Subject to confirmation)</option>
                        <option value="quote">General Quotation / Callback Request</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-message" className="font-label text-label-sm text-primary">
                        Enquiry Details *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message) setErrors((prev) => ({ ...prev, message: false }));
                        }}
                        placeholder="Briefly describe the plumbing or heating issue and your preferred time to be contacted."
                        className="w-full rounded-[8px] border border-outline bg-surface-card text-on-surface font-body text-body-md px-3.5 py-2.5 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      />
                      {errors.message && (
                        <span className="font-body text-body-sm text-error" role="alert">
                          Please add a brief description of your enquiry.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center px-6 py-3 rounded-[8px] bg-accent text-on-accent font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-60 cursor-pointer whitespace-nowrap"
                      >
                        {isSubmitting ? 'Sending Enquiry...' : 'Send Enquiry'}
                      </button>

                      <p className="font-body text-body-sm text-on-surface-muted">
                        Your details are only used to respond to your enquiry.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
