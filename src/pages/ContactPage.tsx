import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import {
  validateContactForm,
  type ContactFormPayload,
  type ValidationErrors,
} from '../utils/validation';

export function ContactPage() {
  useDocumentMeta(
    'Contact Us — Code Crafters Services',
    'Get in touch with Code Crafters Services in Kolhapur, Maharashtra. Email info@code-crafter.in, call 9518396964 / 9175376964, or submit a project enquiry.'
  );

  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';

  const [form, setForm] = useState<ContactFormPayload>({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceInterest: SERVICES[0].name,
    subject: initialSubject,
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<ContactFormPayload>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    name: string;
  } | null>(null);

  useEffect(() => {
    if (initialSubject) {
      setForm((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const updateField = <K extends keyof ContactFormPayload>(
    key: K,
    value: ContactFormPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateContactForm(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.sanitized),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(data.error || 'Could not send your enquiry. Please try again.');
        }
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        name: data.name,
      });
    } catch {
      setServerError(
        'Network error while sending your enquiry. Please email info@code-crafter.in directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* High-Contrast Split Contact Experience */}
      <section className="bg-[#0B1F33] pt-14 pb-20 text-white lg:pt-20 lg:pb-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Direct Contact Architecture */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-[13px] font-semibold text-[#38CFFF]">
                  Contact {COMPANY.legalName}
                </p>
                <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-[52px]">
                  Let&apos;s Discuss Your Projects.
                </h1>
                <p className="mt-5 text-[16px] leading-[1.72] text-white/76">
                  We pride ourselves on clear communication and dependable delivery. Share your
                  project requirements, ERP needs, or training questions and our Kolhapur team will
                  respond directly.
                </p>

                <div className="mt-10 space-y-6 border-t border-white/12 pt-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#38CFFF]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[12px] font-medium text-white/55">Official Email</p>
                      <a
                        href={`mailto:${COMPANY.contact.email}`}
                        className="mt-0.5 block font-display text-[17px] font-bold text-white transition-colors hover:text-[#38CFFF]"
                      >
                        {COMPANY.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#38CFFF]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[12px] font-medium text-white/55">Direct Phone</p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-[17px] font-bold tabular-nums text-white">
                        <a
                          href={`tel:+91${COMPANY.contact.phones[0]}`}
                          className="transition-colors hover:text-[#38CFFF]"
                        >
                          +91 {COMPANY.contact.phones[0]}
                        </a>
                        <span aria-hidden="true" className="text-white/30">
                          /
                        </span>
                        <a
                          href={`tel:+91${COMPANY.contact.phones[1]}`}
                          className="transition-colors hover:text-[#38CFFF]"
                        >
                          +91 {COMPANY.contact.phones[1]}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#38CFFF]">
                      <Globe className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[12px] font-medium text-white/55">Official Website</p>
                      <a
                        href={COMPANY.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-flex items-center gap-1.5 font-display text-[17px] font-bold text-white transition-colors hover:text-[#38CFFF]"
                      >
                        <span>{COMPANY.websiteDisplay}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#4FB8E8]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[12px] font-medium text-white/55">Verified Office Address</p>
                      <p className="mt-0.5 text-[15px] leading-relaxed text-white/88">
                        {COMPANY.contact.fullAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Elevated Crisp Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white p-7 text-[#0B1F33] sm:p-10">
                {receipt ? (
                  <div role="status" aria-live="polite" className="py-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E8FD0] text-white">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h2 className="mt-5 font-display text-[28px] font-extrabold text-[#0B1F33]">
                      Enquiry Received
                    </h2>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#0B1F33]/76">
                      Thank you for reaching out, <strong className="text-[#0B1F33]">{receipt.name}</strong>.
                      Our team has recorded your message and will respond to you as soon as possible.
                    </p>
                    <div className="mt-6 rounded-xl border border-[#0B1F33]/10 bg-[#F4F8FB] p-4 text-[13px]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#0B1F33]/65">Reference ID</span>
                        <span className="font-mono font-semibold text-[#1E8FD0]">
                          {receipt.referenceId}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setForm({
                          name: '',
                          email: '',
                          phone: '',
                          company: '',
                          serviceInterest: SERVICES[0].name,
                          subject: '',
                          message: '',
                        });
                      }}
                      className="mt-7 inline-flex h-11 items-center rounded-lg bg-[#0B1F33] px-5 text-[14px] font-semibold text-white hover:bg-[#1E8FD0]"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="border-b border-[#0B1F33]/10 pb-5">
                      <p className="text-[12px] font-semibold text-[#1E8FD0]">Project Enquiry</p>
                      <h2 className="mt-1 font-display text-[24px] font-extrabold text-[#0B1F33]">
                        Tell us what you want to build.
                      </h2>
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                      {serverError && (
                        <div
                          role="alert"
                          className="flex items-start gap-3 rounded-xl border border-[#4FB8E8] bg-[#4FB8E8]/10 p-4 text-[14px] text-[#0B1F33]"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#D13A24]"
                            aria-hidden="true"
                          />
                          <span>{serverError}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-[13px] font-semibold text-[#0B1F33]"
                          >
                            Full Name *
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => updateField('name', e.target.value)}
                            placeholder="Your full name"
                            className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/55 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                          />
                          {errors.name && (
                            <p className="mt-1 text-[12px] font-medium text-[#C93622]">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-[13px] font-semibold text-[#0B1F33]"
                          >
                            Email Address *
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => updateField('email', e.target.value)}
                            placeholder="you@company.com"
                            className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/55 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                          />
                          {errors.email && (
                            <p className="mt-1 text-[12px] font-medium text-[#C93622]">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-[13px] font-semibold text-[#0B1F33]"
                          >
                            Phone Number (Optional)
                          </label>
                          <input
                            id="contact-phone"
                            type="tel"
                            value={form.phone || ''}
                            onChange={(e) => updateField('phone', e.target.value)}
                            placeholder="10-digit phone number"
                            className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/55 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                          />
                          {errors.phone && (
                            <p className="mt-1 text-[12px] font-medium text-[#C93622]">
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-service"
                            className="block text-[13px] font-semibold text-[#0B1F33]"
                          >
                            Area of Interest
                          </label>
                          <select
                            id="contact-service"
                            value={form.serviceInterest || SERVICES[0].name}
                            onChange={(e) => updateField('serviceInterest', e.target.value)}
                            className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/55 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                          >
                            {SERVICES.map((s) => (
                              <option key={s.id} value={s.name}>
                                {s.name}
                              </option>
                            ))}
                            <option value="Internship / Training Enquiry">
                              Internship / Training Enquiry
                            </option>
                            <option value="General Business Enquiry">
                              General Business Enquiry
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block text-[13px] font-semibold text-[#0B1F33]"
                        >
                          Subject *
                        </label>
                        <input
                          id="contact-subject"
                          type="text"
                          required
                          value={form.subject}
                          onChange={(e) => updateField('subject', e.target.value)}
                          placeholder="e.g., Custom ERP system for our operations"
                          className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/55 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                        />
                        {errors.subject && (
                          <p className="mt-1 text-[12px] font-medium text-[#C93622]">
                            {errors.subject}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-[13px] font-semibold text-[#0B1F33]"
                        >
                          Project Details or Message *
                        </label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          required
                          value={form.message}
                          onChange={(e) => updateField('message', e.target.value)}
                          placeholder="Share your goals, key workflows, or timeline so we can prepare a helpful reply."
                          className="mt-1.5 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/55 p-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                        />
                        {errors.message && (
                          <p className="mt-1 text-[12px] font-medium text-[#C93622]">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1E8FD0] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#0B1F33] disabled:opacity-60 sm:w-auto"
                      >
                        <span>{submitting ? 'Sending Enquiry...' : 'Send Project Enquiry'}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Kolhapur Office Location Map */}
      <section className="bg-[#F4F8FB] py-16 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-semibold text-[#1E8FD0]">Visit Our Office</p>
              <h2 className="mt-2 font-display text-[28px] font-extrabold text-[#0B1F33] sm:text-[36px]">
                Shahupuri, Rajaram Road &middot; Kolhapur
              </h2>
              <p className="mt-2 text-[15px] text-[#0B1F33]/72">
                {COMPANY.contact.addressLine1}, {COMPANY.contact.addressLine2},{' '}
                {COMPANY.contact.cityStatePin}
              </p>
            </div>
            <a
              href={COMPANY.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-[#0B1F33]/18 bg-white px-5 text-[14px] font-semibold text-[#0B1F33] transition-colors hover:border-[#1E8FD0] hover:text-[#1E8FD0] sm:self-auto"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#0B1F33]/12 bg-white">
            <iframe
              title="Code Crafters Services Kolhapur Office Map — Mark-1034, Rajaram Rd, Shahupuri"
              src={COMPANY.contact.mapEmbedUrl}
              loading="lazy"
              className="h-[380px] w-full border-0 sm:h-[440px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}