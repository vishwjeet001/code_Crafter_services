import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ArrowUpRight, CheckCircle2, FileText } from 'lucide-react';
import { CAREERS_CULTURE, COMPANY } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ResilientImage } from '../components/ResilientImage';
import {
  validateCareersForm,
  type CareersFormPayload,
  type ValidationErrors,
} from '../utils/validation';

export function CareersPage() {
  useDocumentMeta(
    'Careers — Code Crafters Services',
    'Explore engineering culture, working principles, general talent applications, and student internship pathways at Code Crafters Services in Kolhapur.'
  );

  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  const [form, setForm] = useState<CareersFormPayload>({
    fullName: '',
    email: '',
    phone: '',
    roleFocus: CAREERS_CULTURE.roleAreas[0],
    portfolioUrl: '',
    resumeFileName: '',
    introduction: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<CareersFormPayload>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    fullName: string;
    roleFocus: string;
  } | null>(null);

  const updateField = <K extends keyof CareersFormPayload>(
    key: K,
    value: CareersFormPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    updateField('resumeFileName', file ? file.name : '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateCareersForm(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/careers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.sanitized),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(data.error || 'Unable to submit your application right now.');
        }
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        fullName: data.fullName,
        roleFocus: data.roleFocus,
      });
    } catch {
      setServerError(
        'Network error submitting your profile. You can also send your resume to info@code-crafter.in.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef}>
      {/* Wide Editorial Employer Brand Hero */}
      <section className="bg-[#F4F8FB] pt-14 pb-20 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-[#1E8FD0]">
              Careers at {COMPANY.legalName} &middot; Kolhapur
            </p>
            <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0B1F33] sm:text-[54px]">
              Build meaningful business software alongside engineers who care about craft.
            </h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.72] text-[#0B1F33]/75 sm:text-[17px]">
              We value thoughtful problem-solvers, clear communicators, and builders who enjoy
              seeing their code simplify real business operations—and mentoring emerging developers
              along the way.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-[#0B1F33]/10 bg-white">
            <ResilientImage
              src={COMPANY.studioAssets.careersLounge}
              alt="Sunlit modern engineering lounge representing open collaboration and focused craft"
              loading="eager"
              fallbackTitle="Code Crafters Culture"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Engineering Culture & Working Principles */}
      <section className="border-y border-[#0B1F33]/8 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-semibold text-[#0B6BA8]">Company Culture</p>
              <h2 className="mt-3 font-display text-[30px] leading-[1.14] font-extrabold text-[#0B1F33] sm:text-[36px]">
                Why engineers and trainers thrive with us.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#0B1F33]/72">
                Our Kolhapur studio blends practical client delivery with hands-on mentorship—giving
                teammates direct ownership rather than anonymous ticket queues.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
              {CAREERS_CULTURE.values.map((val) => (
                <div key={val.number} className="border-t border-[#0B1F33]/14 pt-5">
                  <span className="font-mono text-[12px] font-semibold text-[#1E8FD0]">
                    {val.number}
                  </span>
                  <h3 className="mt-2 font-display text-[20px] font-bold text-[#0B1F33]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#0B1F33]/74">
                    {val.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Honest Current Openings Notice + Student Pathway */}
      <section className="bg-[#0B1F33] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div
              data-reveal
              className="rounded-2xl border border-white/14 bg-[#0B1F33] p-8 sm:p-10 lg:col-span-7"
            >
              <p className="font-mono text-[12px] font-semibold text-[#38CFFF]">
                Current Hiring Status
              </p>
              <h2 className="mt-3 font-display text-[26px] leading-[1.18] font-bold sm:text-[32px]">
                General Talent Enquiries &amp; Proactive Applications
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-white/76">
                We do not list placeholder or unverified job openings. While no fixed public
                vacancies are posted right now, we actively welcome introductions from strong
                software engineers, frontend/backend developers, UI/UX designers, and technical
                trainers based in or relocating to Kolhapur.
              </p>

              <div className="mt-7 border-t border-white/12 pt-6">
                <p className="text-[12px] font-semibold text-white/60">
                  Disciplines We Regularly Collaborate Across
                </p>
                <p className="mt-2.5 text-[14px] leading-[1.85] text-white/88">
                  {CAREERS_CULTURE.roleAreas.join(' · ')}
                </p>
              </div>
            </div>

            <div
              data-reveal
              className="flex flex-col justify-between rounded-2xl bg-[#E6F3FB] p-8 text-[#0B1F33] sm:p-10 lg:col-span-5"
            >
              <div>
                <p className="text-[12px] font-semibold text-[#0B6BA8]">
                  Students &amp; Fresh Graduates
                </p>
                <h2 className="mt-3 font-display text-[26px] leading-[1.18] font-extrabold">
                  Starting your software engineering career?
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#0B1F33]/75">
                  Build production habits, work with GitHub, APIs, and databases, and complete live
                  capstone projects through our structured offline Internship Program.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  to="/internship"
                  className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F33] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E8FD0]"
                >
                  <span>Explore Internship Program</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume & General Talent Submission Form */}
      <section className="bg-[#F4F8FB] py-20 lg:py-28">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <div className="rounded-2xl border border-[#0B1F33]/10 bg-white p-8 sm:p-12">
            <p className="text-[13px] font-semibold text-[#1E8FD0]">Introduce Yourself</p>
            <h2 className="mt-2 font-display text-[30px] leading-[1.14] font-extrabold text-[#0B1F33] sm:text-[38px]">
              Submit your profile and resume to our team.
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#0B1F33]/72">
              Share your discipline, links to code or design work, and resume reference. Every
              submission is reviewed directly by our engineering team, and you may also email your
              full CV directly to{' '}
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="font-semibold text-[#1E8FD0] hover:underline"
              >
                {COMPANY.contact.email}
              </a>
              .
            </p>

            {receipt ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 rounded-2xl border border-[#1E8FD0]/25 bg-[#E6F3FB] p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E8FD0] text-white">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-[24px] font-bold text-[#0B1F33]">
                  Profile Submitted Successfully
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#0B1F33]/78">
                  Thank you, <strong className="text-[#0B1F33]">{receipt.fullName}</strong>. Your
                  profile for <strong>{receipt.roleFocus}</strong> has been recorded with Code
                  Crafters Services.
                </p>
                <div className="mt-6 rounded-xl border border-[#0B1F33]/10 bg-white p-4 text-[13px]">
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
                      fullName: '',
                      email: '',
                      phone: '',
                      roleFocus: CAREERS_CULTURE.roleAreas[0],
                      portfolioUrl: '',
                      resumeFileName: '',
                      introduction: '',
                    });
                  }}
                  className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#0B1F33] px-5 text-[14px] font-semibold text-white hover:bg-[#1E8FD0]"
                >
                  Submit Another Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                {serverError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-[#4FB8E8] bg-[#4FB8E8]/10 p-4 text-[14px] text-[#0B1F33]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D13A24]" aria-hidden="true" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-name" className="block text-[13px] font-semibold text-[#0B1F33]">
                      Full Name *
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="car-email" className="block text-[13px] font-semibold text-[#0B1F33]">
                      Email Address *
                    </label>
                    <input
                      id="car-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-phone" className="block text-[13px] font-semibold text-[#0B1F33]">
                      Phone Number *
                    </label>
                    <input
                      id="car-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="car-role" className="block text-[13px] font-semibold text-[#0B1F33]">
                      Primary Discipline *
                    </label>
                    <select
                      id="car-role"
                      value={form.roleFocus}
                      onChange={(e) => updateField('roleFocus', e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                    >
                      {CAREERS_CULTURE.roleAreas.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                    {errors.roleFocus && (
                      <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.roleFocus}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-portfolio" className="block text-[13px] font-semibold text-[#0B1F33]">
                      GitHub / Portfolio URL (Optional)
                    </label>
                    <input
                      id="car-portfolio"
                      type="url"
                      value={form.portfolioUrl || ''}
                      onChange={(e) => updateField('portfolioUrl', e.target.value)}
                      placeholder="https://github.com/username"
                      className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                    />
                    {errors.portfolioUrl && (
                      <p className="mt-1 text-[12px] font-medium text-[#C93622]">
                        {errors.portfolioUrl}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="car-resume" className="block text-[13px] font-semibold text-[#0B1F33]">
                      Attach Resume File Reference (PDF / DOCX)
                    </label>
                    <div className="mt-1.5 flex h-11 items-center gap-2 rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3">
                      <FileText className="h-4 w-4 shrink-0 text-[#1E8FD0]" aria-hidden="true" />
                      <input
                        id="car-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResumeChange}
                        className="w-full text-[13px] text-[#0B1F33] file:mr-2 file:rounded file:border-0 file:bg-[#0B1F33] file:px-2.5 file:py-1 file:text-[12px] file:font-semibold file:text-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="car-intro" className="block text-[13px] font-semibold text-[#0B1F33]">
                    Brief Introduction &amp; Experience *
                  </label>
                  <textarea
                    id="car-intro"
                    rows={4}
                    required
                    value={form.introduction}
                    onChange={(e) => updateField('introduction', e.target.value)}
                    placeholder="Tell us about projects you have engineered, technologies you enjoy working with, and what kind of role excites you."
                    className="mt-1.5 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 p-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                  />
                  {errors.introduction && (
                    <p className="mt-1 text-[12px] font-medium text-[#C93622]">
                      {errors.introduction}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F33] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E8FD0] disabled:opacity-60"
                >
                  <span>{submitting ? 'Submitting Profile...' : 'Submit Talent Application'}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}