import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, CheckCircle2, ChevronDown, AlertCircle } from 'lucide-react';
import { COMPANY, INTERNSHIP } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ResilientImage } from '../components/ResilientImage';
import {
  validateInternshipForm,
  type InternshipFormPayload,
  type ValidationErrors,
} from '../utils/validation';

const TRACK_OPTIONS = [
  'Common Supporting Technologies (C, C++, Web Dev, Angular, React)',
  'Elective — Java (JDBC, Hibernate, Spring Boot, Microservices)',
  'Elective — Python & AI',
  'Elective — DevOps',
  'Elective — Angular / Frontend',
  'Elective — Google Dialogflow Console',
  'Upgraded Services (ML, NLP, Copilot Studio, Bot Making)',
];

export function InternshipPage() {
  useDocumentMeta(
    'Internship Program — Code Crafters Services',
    'Hands-on offline IT internship programs in Kolhapur (1, 3, 6, and 11 months) featuring live coding sessions, industry tools, mini and major projects, and placement assistance.'
  );

  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  const [selectedDuration, setSelectedDuration] = useState(INTERNSHIP.durations[2].value);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [form, setForm] = useState<InternshipFormPayload>({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    duration: INTERNSHIP.durations[2].value,
    track: TRACK_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<InternshipFormPayload>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    fullName: string;
    duration: string;
    track: string;
  } | null>(null);

  const activeDurationObj =
    INTERNSHIP.durations.find((d) => d.value === selectedDuration) ?? INTERNSHIP.durations[0];

  const handleDurationPick = (durationVal: string) => {
    setSelectedDuration(durationVal);
    setForm((prev) => ({ ...prev, duration: durationVal }));
    if (errors.duration) {
      setErrors((prev) => ({ ...prev, duration: undefined }));
    }
  };

  const updateField = <K extends keyof InternshipFormPayload>(
    key: K,
    value: InternshipFormPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateInternshipForm(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setSubmitting(true);
    setServerError(null);

    try {
      const response = await fetch('/api/internship', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(check.sanitized),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setServerError(data.error || 'Could not submit your application. Please try again.');
        }
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        fullName: data.fullName,
        duration: data.duration,
        track: data.track,
      });
    } catch {
      setServerError(
        'Network error while sending your enquiry. You can also email info@code-crafter.in directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={pageRef}>
      {/* Energetic Editorial Internship Hero */}
      <section className="relative overflow-hidden bg-[#E6F3FB] pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-65" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold text-[#1E8FD0]">
                IT Internship &amp; Training &middot; Offline in Kolhapur
              </p>
              <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0B1F33] sm:text-[54px]">
                {INTERNSHIP.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.72] text-[#0B1F33]/78 sm:text-[17px]">
                {INTERNSHIP.intro}
              </p>

              {/* Clean Unboxed Highlight Bar */}
              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] font-semibold text-[#0B1F33]">
                {INTERNSHIP.highlights.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < INTERNSHIP.highlights.length - 1 && (
                      <span aria-hidden="true" className="text-[#0B6BA8]">
                        &middot;
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#internship-apply"
                  className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E8FD0] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B1F33]"
                >
                  <span>Apply for Internship</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#training-tracks"
                  className="inline-flex h-12 items-center whitespace-nowrap rounded-lg border border-[#0B1F33]/18 bg-white px-6 text-[14px] font-semibold text-[#0B1F33] transition-colors hover:border-[#1E8FD0] hover:text-[#1E8FD0]"
                >
                  Inspect Curriculum Tracks
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0B1F33]/10 bg-white">
                <ResilientImage
                  src={COMPANY.studioAssets.internshipLab}
                  alt="Students collaborating on live software engineering projects at modern workstations"
                  loading="eager"
                  fallbackTitle="Practical IT Training"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="bg-[#0B1F33] p-5 text-white">
                  <p className="font-display text-[15px] font-bold text-[#4FB8E8]">
                    {INTERNSHIP.quote}
                  </p>
                  <p className="mt-1 text-[13px] text-white/75">
                    Daily hands-on sessions at Mark-1034, Rajaram Rd, Shahupuri, Kolhapur.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Duration Explorer + 4 Core Pillars */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Duration Picker */}
            <div data-reveal className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#4FB8E8]">Flexible Schedules</p>
              <h2 className="mt-3 font-display text-[30px] leading-[1.14] font-extrabold text-[#0B1F33] sm:text-[36px]">
                Choose a duration that matches your semester and depth.
              </h2>

              <div
                role="tablist"
                aria-label="Internship durations"
                className="mt-7 grid grid-cols-2 gap-2.5"
              >
                {INTERNSHIP.durations.map((dur) => {
                  const active = dur.value === selectedDuration;
                  return (
                    <button
                      key={dur.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleDurationPick(dur.value)}
                      className={`h-12 rounded-xl border font-display text-[15px] font-bold transition-colors ${
                        active
                          ? 'border-[#1E8FD0] bg-[#1E8FD0] text-white'
                          : 'border-[#0B1F33]/12 bg-[#F4F8FB] text-[#0B1F33] hover:border-[#1E8FD0] hover:text-[#1E8FD0]'
                      }`}
                    >
                      {dur.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-[#0B1F33]/10 bg-[#F4F8FB] p-5">
                <p className="font-mono text-[12px] font-semibold text-[#1E8FD0]">
                  Selected: {activeDurationObj.label}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#0B1F33]/80">
                  {activeDurationObj.summary}
                </p>
              </div>
            </div>

            {/* 4 Practical Learning Pillars */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {INTERNSHIP.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  data-reveal
                  className="rounded-2xl border border-[#0B1F33]/10 bg-[#F4F8FB]/65 p-7"
                >
                  <span
                    className="font-mono text-[13px] font-semibold"
                    style={{
                      color: pillar.accent === '#38CFFF' ? '#1E8FD0' : pillar.accent,
                    }}
                  >
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 font-display text-[20px] font-bold text-[#0B1F33]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#0B1F33]/74">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Training Tracks (Deep Navy High-Contrast Showcase) */}
      <section id="training-tracks" className="scroll-mt-24 bg-[#0B1F33] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#38CFFF]">Verified Training Domains</p>
            <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold sm:text-[42px]">
              Three structured tracks covering core engineering through applied AI.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {INTERNSHIP.tracks.map((track) => (
              <div
                key={track.id}
                data-reveal
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0B1F33] p-8"
              >
                <div>
                  <div className="flex items-center justify-between text-[12px]">
                    <span
                      className="font-mono font-semibold"
                      style={{ color: track.accent === '#1E8FD0' ? '#38CFFF' : track.accent }}
                    >
                      Track {track.number}
                    </span>
                    <span className="text-white/60">{track.durations}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[22px] leading-[1.2] font-bold text-white">
                    {track.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/74">{track.summary}</p>

                  <div className="mt-6 border-t border-white/12 pt-5">
                    <p className="text-[12px] font-medium text-white/55">Technologies Covered</p>
                    <ul className="mt-3 space-y-2 text-[14px] text-white/90">
                      {track.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor:
                                track.accent === '#1E8FD0' ? '#38CFFF' : track.accent,
                            }}
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-white/10 pt-4 text-[12px] text-white/60">
                  {track.mode}
                </div>
              </div>
            ))}
          </div>

          {/* 4-Step Training Process Strip */}
          <div className="mt-16 border-t border-white/12 pt-12">
            <p className="text-[13px] font-semibold text-[#4FB8E8]">Training Process</p>
            <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {INTERNSHIP.processSteps.map((step) => (
                <div key={step.step}>
                  <p className="font-mono text-[13px] font-semibold text-[#38CFFF]">{step.step}</p>
                  <h3 className="mt-2 font-display text-[18px] font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/70">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Workshop & College Visit Photos */}
      <section className="bg-[#F4F8FB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#1E8FD0]">Real Campus Moments</p>
            <h2 className="mt-3 font-display text-[30px] leading-[1.14] font-extrabold text-[#0B1F33] sm:text-[38px]">
              Hands-on workshops and college visits across Kolhapur.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {[COMPANY.verifiedPhotos.workshop, COMPANY.verifiedPhotos.collegeVisit].map((photo) => (
              <figure
                key={photo.title}
                data-reveal
                className="overflow-hidden rounded-2xl border border-[#0B1F33]/10 bg-white"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    fallbackTitle={photo.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="p-6">
                  <p className="text-[12px] font-semibold text-[#1E8FD0]">{photo.location}</p>
                  <h3 className="mt-1 font-display text-[19px] font-bold text-[#0B1F33]">
                    {photo.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#0B1F33]/72">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Student Enquiry Form + FAQ Accordion */}
      <section id="internship-apply" className="scroll-mt-24 border-t border-[#0B1F33]/8 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Student Application Form */}
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold text-[#4FB8E8]">Student Enquiry Form</p>
              <h2 className="mt-2 font-display text-[30px] leading-[1.14] font-extrabold text-[#0B1F33] sm:text-[38px]">
                Apply for an upcoming internship batch.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#0B1F33]/72">
                Fill out your academic details and preferred track below. Our Kolhapur coordinators
                will follow up with batch schedules and orientation steps.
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
                    Internship Enquiry Recorded
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#0B1F33]/78">
                    Thank you, <strong className="text-[#0B1F33]">{receipt.fullName}</strong>. Your
                    enquiry for the <strong>{receipt.duration}</strong> program ({receipt.track})
                    has been received by our team.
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
                        college: '',
                        duration: selectedDuration,
                        track: TRACK_OPTIONS[0],
                        notes: '',
                      });
                    }}
                    className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#0B1F33] px-5 text-[14px] font-semibold text-white hover:bg-[#1E8FD0]"
                  >
                    Submit Another Student Enquiry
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
                      <label htmlFor="int-name" className="block text-[13px] font-semibold text-[#0B1F33]">
                        Full Name *
                      </label>
                      <input
                        id="int-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g., Rohan Deshmukh"
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] transition-colors focus:border-[#1E8FD0] focus:bg-white"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="int-email" className="block text-[13px] font-semibold text-[#0B1F33]">
                        Email Address *
                      </label>
                      <input
                        id="int-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] transition-colors focus:border-[#1E8FD0] focus:bg-white"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="int-phone" className="block text-[13px] font-semibold text-[#0B1F33]">
                        Phone Number *
                      </label>
                      <input
                        id="int-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] transition-colors focus:border-[#1E8FD0] focus:bg-white"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="int-college" className="block text-[13px] font-semibold text-[#0B1F33]">
                        College / Institution *
                      </label>
                      <input
                        id="int-college"
                        type="text"
                        required
                        value={form.college}
                        onChange={(e) => updateField('college', e.target.value)}
                        placeholder="College & course (e.g., BCA, MCA, B.Tech)"
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] transition-colors focus:border-[#1E8FD0] focus:bg-white"
                      />
                      {errors.college && (
                        <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.college}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="int-duration" className="block text-[13px] font-semibold text-[#0B1F33]">
                        Preferred Duration *
                      </label>
                      <select
                        id="int-duration"
                        value={form.duration}
                        onChange={(e) => updateField('duration', e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                      >
                        {INTERNSHIP.durations.map((dur) => (
                          <option key={dur.value} value={dur.value}>
                            {dur.label}
                          </option>
                        ))}
                      </select>
                      {errors.duration && (
                        <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.duration}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="int-track" className="block text-[13px] font-semibold text-[#0B1F33]">
                        Preferred Training Track *
                      </label>
                      <select
                        id="int-track"
                        value={form.track}
                        onChange={(e) => updateField('track', e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 px-3.5 text-[15px] text-[#0B1F33] focus:border-[#1E8FD0] focus:bg-white"
                      >
                        {TRACK_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.track && (
                        <p className="mt-1 text-[12px] font-medium text-[#C93622]">{errors.track}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="int-notes" className="block text-[13px] font-semibold text-[#0B1F33]">
                      Learning Goals or Questions (Optional)
                    </label>
                    <textarea
                      id="int-notes"
                      rows={4}
                      value={form.notes || ''}
                      onChange={(e) => updateField('notes', e.target.value)}
                      placeholder="Share your current semester, preferred batch timing, or skills you want to focus on."
                      className="mt-1.5 w-full rounded-lg border border-[#0B1F33]/18 bg-[#F4F8FB]/50 p-3.5 text-[15px] text-[#0B1F33] transition-colors focus:border-[#1E8FD0] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E8FD0] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B1F33] disabled:opacity-60"
                  >
                    <span>{submitting ? 'Submitting Application...' : 'Submit Internship Enquiry'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            {/* Internship FAQs */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#1E8FD0]">Common Questions</p>
              <h2 className="mt-2 font-display text-[26px] font-extrabold text-[#0B1F33]">
                Program Details &amp; FAQs
              </h2>

              <div className="mt-6 divide-y divide-[#0B1F33]/12 border-y border-[#0B1F33]/12">
                {INTERNSHIP.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-start justify-between gap-4 text-left font-display text-[16px] font-bold text-[#0B1F33] transition-colors hover:text-[#1E8FD0]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`mt-1 h-4 w-4 shrink-0 text-[#1E8FD0] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 text-[14px] leading-[1.7] text-[#0B1F33]/74">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}