import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY, WHY_PILLARS } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ResilientImage } from '../components/ResilientImage';

const APPROACH_PHASES = [
  {
    step: '01',
    title: 'Listen & Map Operations',
    summary: 'Every engagement begins by understanding how your team works today—not pushing a generic template.',
    points: [
      'Direct conversations with stakeholders and daily software users',
      'Clear written scope covering screens, roles, and operational edge cases',
      'Honest timelines and cost-effective milestone planning',
    ],
  },
  {
    step: '02',
    title: 'Design the Architecture & Interface',
    summary: 'We pair clean data architecture with calm, readable interfaces that teams adopt without confusion.',
    points: [
      'Logical screen hierarchy designed for desktop, tablet, and mobile',
      'Structured backend models aligned with your existing systems',
      'Interactive walkthroughs before full-scale engineering begins',
    ],
  },
  {
    step: '03',
    title: 'Engineer in Visible Milestones',
    summary: 'You see working software progressively rather than waiting until the final week for surprises.',
    points: [
      'Clean, maintainable code built across modern web and enterprise stacks',
      'Regular milestone reviews anchored by transparent communication',
      'Thorough validation across real forms, permissions, and edge cases',
    ],
  },
  {
    step: '04',
    title: 'Launch & Stand Behind the Work',
    summary: 'Delivery is only complete when your team runs smoothly on the software every day.',
    points: [
      'Guided onboarding and practical walkthroughs for internal staff',
      'Reliable web hosting setup and smooth production transitions',
      'Dedicated post-launch assistance from the team that built your system',
    ],
  },
];

export function AboutPage() {
  useDocumentMeta(
    'About Us — Code Crafters Services',
    'Discover the story, vision, mission, core principles, and collaborative engineering approach of Code Crafters Services in Kolhapur.'
  );

  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  const [activePhase, setActivePhase] = useState(0);
  const currentPhase = APPROACH_PHASES[activePhase];

  return (
    <div ref={pageRef}>
      {/* Editorial Story Opener on Warm Off-White */}
      <section className="relative overflow-hidden bg-[#F4F8FB] pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="text-[13px] font-semibold text-[#1E8FD0]">
              About {COMPANY.legalName} &middot; Kolhapur, Maharashtra
            </p>
            <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0B1F33] sm:text-[54px] lg:text-[62px]">
              Technology crafted through mutual understanding and disciplined engineering.
            </h1>
            <p className="mt-6 max-w-2xl text-[17px] leading-[1.72] text-[#0B1F33]/75">
              {COMPANY.legalName} is a software development and IT training studio in Shahupuri,
              Kolhapur. Guided by our motto — <strong className="font-semibold text-[#0B1F33]">{COMPANY.tagline}</strong> — we build
              custom web applications, business software, and ERP systems while mentoring aspiring
              developers through practical, hands-on internships.
            </p>
          </div>

          {/* Editorial Asymmetric Spread */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-[#0B1F33]/10 bg-white lg:col-span-8">
              <ResilientImage
                src={COMPANY.studioAssets.aboutStudio}
                alt="Editorial daylight software studio interior reflecting focus and craft"
                loading="eager"
                fallbackTitle="Code Crafters Studio"
                className="h-full max-h-[460px] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#0B1F33] p-8 text-white lg:col-span-4">
              <div>
                <p className="font-mono text-[12px] text-[#38CFFF]">Our Foundation</p>
                <h2 className="mt-3 font-display text-[24px] leading-[1.2] font-bold">
                  Built on direct collaboration, not layers of bureaucracy.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.7] text-white/75">
                  Our success in collaborating with clients is determined by effective
                  communication, mutual understanding, and a shared commitment to achieving goals.
                </p>
              </div>

              <div className="mt-8 border-t border-white/12 pt-5 text-[13px] text-white/70">
                <p className="font-semibold text-white">Studio Location</p>
                <p className="mt-1 leading-relaxed">
                  {COMPANY.contact.addressLine1}, {COMPANY.contact.addressLine2},{' '}
                  {COMPANY.contact.cityStatePin}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission High-Contrast Diptych */}
      <section className="bg-[#0B1F33] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div data-reveal className="border-t border-[#38CFFF]/50 pt-6 lg:col-span-6">
              <p className="font-mono text-[12px] text-[#38CFFF]">01. Vision</p>
              <h2 className="mt-3 font-display text-[28px] leading-[1.18] font-bold sm:text-[34px]">
                Dependable digital craftsmanship accessible to every ambitious business.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-white/74">
                We envision businesses running smoothly on clear, tailored software rather than
                fighting disjointed spreadsheets—supported by regional engineering talent trained
                with real-world habits from day one.
              </p>
            </div>

            <div data-reveal className="border-t border-[#4FB8E8]/55 pt-6 lg:col-span-6">
              <p className="font-mono text-[12px] text-[#4FB8E8]">02. Mission</p>
              <h2 className="mt-3 font-display text-[28px] leading-[1.18] font-bold sm:text-[34px]">
                Delivering purposeful software and practical IT skill development.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-white/74">
                We combine custom software engineering, web application delivery, tailored ERP
                workflows, and hands-on student mentorship to create lasting technical value for
                clients and learners alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Working Approach Timeline */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#1E8FD0]">Working Approach</p>
            <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0B1F33] sm:text-[42px]">
              How ideas move from first conversation to dependable software.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div role="tablist" aria-label="Working approach steps" className="space-y-3 lg:col-span-5">
              {APPROACH_PHASES.map((phase, idx) => {
                const selected = idx === activePhase;
                return (
                  <button
                    key={phase.step}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActivePhase(idx)}
                    className={`w-full rounded-xl border p-5 text-left transition-colors duration-150 ${
                      selected
                        ? 'border-[#1E8FD0] bg-[#E6F3FB] text-[#0B1F33]'
                        : 'border-[#0B1F33]/10 bg-[#F4F8FB]/60 text-[#0B1F33] hover:border-[#1E8FD0]/35 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[13px] font-semibold text-[#1E8FD0]">
                        {phase.step}
                      </span>
                      <span className="font-display text-[17px] font-bold">{phase.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="flex flex-col justify-between rounded-2xl border border-[#0B1F33]/10 bg-[#F4F8FB] p-8 sm:p-10 lg:col-span-7"
            >
              <div>
                <p className="font-mono text-[13px] font-semibold text-[#0B6BA8]">
                  Phase {currentPhase.step}
                </p>
                <h3 className="mt-3 font-display text-[26px] leading-[1.18] font-extrabold text-[#0B1F33] sm:text-[32px]">
                  {currentPhase.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.7] text-[#0B1F33]/75">
                  {currentPhase.summary}
                </p>

                <ul className="mt-7 space-y-3.5 border-t border-[#0B1F33]/10 pt-6">
                  {currentPhase.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[#0B1F33]/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E8FD0]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#1E8FD0] hover:underline"
                >
                  <span>Explore our full engineering services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values & 6 Verified Pillars */}
      <section className="border-y border-[#0B1F33]/8 bg-[#F4F8FB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-semibold text-[#0B6BA8]">Core Values</p>
              <h2 className="mt-2 font-display text-[30px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#0B1F33] sm:text-[38px]">
                What clients experience working with us.
              </h2>
            </div>
            <p className="text-[14px] text-[#0B1F33]/65">Six verified operating pillars</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                data-reveal
                className="rounded-2xl border border-[#0B1F33]/10 bg-white p-7"
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span
                    className="font-mono font-semibold"
                    style={{ color: pillar.accent === '#38CFFF' ? '#1E8FD0' : pillar.accent }}
                  >
                    {pillar.number}
                  </span>
                  <span className="text-[#0B1F33]/55">{pillar.focusLabel}</span>
                </div>
                <h3 className="mt-4 font-display text-[20px] font-bold text-[#0B1F33]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#0B1F33]/72">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Community & Academic Footprint (Real Kolhapur Photos) */}
      <section className="bg-[#E6F3FB] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#1E8FD0]">
              Community &amp; Academic Engagement
            </p>
            <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#0B1F33] sm:text-[40px]">
              Rooted in Kolhapur&apos;s engineering and student community.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#0B1F33]/75">
              Beyond client delivery, we actively host hands-on workshops and welcome college
              industrial visits to bridge academic learning with modern software engineering.
            </p>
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
                  <h3 className="mt-1.5 font-display text-[20px] font-bold text-[#0B1F33]">
                    {photo.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#0B1F33]/72">
                    {photo.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Closing About CTA */}
          <div
            data-reveal
            className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0B1F33] p-8 text-white sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <h2 className="font-display text-[24px] font-bold sm:text-[30px]">
                Ready to collaborate with our team?
              </h2>
              <p className="mt-2 text-[15px] text-white/75">
                Discuss a software build or connect regarding our Kolhapur internship tracks.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E8FD0] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#38CFFF] hover:text-[#0B1F33]"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}