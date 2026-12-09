import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Layers, Monitor, Smartphone, Code2 } from 'lucide-react';
import { COMPANY } from '../data/company';
import { MagneticLink } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

type HeroPreviewKey = 'erp' | 'web' | 'mobile';

const PREVIEW_STATES: Record<
  HeroPreviewKey,
  {
    label: string;
    heading: string;
    subtitle: string;
    accent: string;
    rows: { title: string; scope: string; stage: string }[];
    stackLine: string;
  }
> = {
  erp: {
    label: 'ERP Architecture',
    heading: 'Operations & Inventory Matrix',
    subtitle: 'Modular enterprise workflows aligned with internal departments',
    accent: '#315BFF',
    rows: [
      { title: 'Procurement & Dispatch Sync', scope: 'ERP Core', stage: 'Structured' },
      { title: 'Role-Based Approval Ledger', scope: 'Management', stage: 'Configured' },
      { title: 'Multi-Branch Stock Register', scope: 'Operations', stage: 'Connected' },
    ],
    stackLine: 'Java · Spring Boot · Hibernate · REST APIs',
  },
  web: {
    label: 'Web Platforms',
    heading: 'Interactive Client Web Portal',
    subtitle: 'Fast responsive interfaces engineered for everyday reliability',
    accent: '#38CFFF',
    rows: [
      { title: 'Component Design Architecture', scope: 'React / Angular', stage: 'Responsive' },
      { title: 'Validated Enquiry Pipelines', scope: 'Backend API', stage: 'Verified' },
      { title: 'Managed Web Hosting Setup', scope: 'Production', stage: 'Stable' },
    ],
    stackLine: 'React · Angular · TypeScript · Databases',
  },
  mobile: {
    label: 'Connected Apps',
    heading: 'Cross-Device Team Companion',
    subtitle: 'Touch-friendly workflows extending business systems to mobile screens',
    accent: '#FF765E',
    rows: [
      { title: 'Field Schedule & Checklists', scope: 'Mobile UI', stage: 'Touch Ready' },
      { title: 'Instant Approval Handshakes', scope: 'API Sync', stage: 'Consistent' },
      { title: 'Client Booking Timeline', scope: 'Operations', stage: 'Accessible' },
    ],
    stackLine: 'Mobile-First UI · REST Services · Cross-Device',
  },
};

export function HeroComposition() {
  const [activePreview, setActivePreview] = useState<HeroPreviewKey>('erp');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 1024
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 12 });
  };

  const handlePointerLeave = () => setTilt({ x: 0, y: 0 });

  const current = PREVIEW_STATES[activePreview];

  return (
    <section
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#11152B] text-white"
    >
      {/* Dynamic Layered Architectural Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-gradient-drift absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full opacity-35 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, #315BFF 0%, #7657FF 48%, transparent 74%)',
          }}
        />
        <div
          className="absolute bottom-[-160px] left-[-6%] h-[420px] w-[420px] rounded-full opacity-25 blur-[100px]"
          style={{
            background:
              'radial-gradient(circle, #38CFFF 0%, #FF765E 65%, transparent 78%)',
          }}
        />
        <div className="bg-grain-dark absolute inset-0 opacity-70" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Asymmetric Editorial Statement */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-medium text-[#38CFFF] sm:gap-x-2.5 sm:text-[13px]">
              <span className="whitespace-nowrap">{COMPANY.legalName}</span>
              <span className="inline-flex items-center gap-2 whitespace-nowrap text-white/80">
                <span aria-hidden="true" className="text-white/35">&middot;</span>
                <span>{COMPANY.tagline}</span>
              </span>
              <span className="inline-flex items-center gap-2 whitespace-nowrap text-white/65">
                <span aria-hidden="true" className="text-white/35">&middot;</span>
                <span>Kolhapur</span>
              </span>
            </div>

            <h1 className="mt-5 font-display text-[38px] leading-[1.06] font-extrabold tracking-[-0.03em] text-white sm:text-[52px] xl:text-[62px]">
              Building Digital Solutions.{' '}
              <span className="bg-gradient-to-r from-[#38CFFF] via-[#9BAEFF] to-[#FF765E] bg-clip-text text-transparent">
                Creating What&apos;s Next.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-white/76 sm:text-[17px]">
              We engineer custom software, responsive web applications, tailored ERP systems, and
              practical IT internship pathways—built on clear communication and dependable craft.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticLink
                to="/products"
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#315BFF] px-6 text-[14px] font-semibold text-white hover:bg-[#38CFFF] hover:text-[#11152B]"
              >
                <span>Explore Our Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticLink>

              <MagneticLink
                to="/contact"
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg border border-white/22 bg-white/5 px-6 text-[14px] font-semibold text-white hover:border-[#38CFFF] hover:bg-white/10"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticLink>
            </div>

            {/* Quiet Unboxed Editorial Capabilities Line */}
            <div className="mt-10 border-t border-white/12 pt-6">
              <p className="text-[12px] font-medium text-white/55">Core Practice Areas</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[14px] font-medium text-white/88">
                <span>Custom Software</span>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <span>Web Applications</span>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <span>ERP Systems</span>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <span>UI/UX Craft</span>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <span>IT Internships</span>
              </div>
            </div>
          </div>

          {/* Right Layered 3D-Inspired Interactive Studio Canvas */}
          <div className="relative lg:col-span-6">
            <div
              className="relative mx-auto max-w-[600px] lg:max-w-none"
              style={{
                transform: `translate3d(${tilt.x * 0.35}px, ${tilt.y * 0.35}px, 0)`,
                transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Sculptural Optical Prism Backdrop Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-white/14 bg-[#171C38]">
                <div className="relative h-[240px] sm:h-[280px]">
                  <ResilientImage
                    src={COMPANY.studioAssets.heroPrism}
                    alt="Sculptural glass and brushed titanium light refraction representing Code Crafters digital engineering"
                    loading="eager"
                    fallbackTitle="Code Crafters Engineering"
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#11152B] via-[#11152B]/35 to-transparent"
                  />

                  {/* Interactive Mode Switcher inside Stage */}
                  <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3">
                    <div
                      role="tablist"
                      aria-label="Interactive software architecture preview"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#11152B]/85 p-1 backdrop-blur-md"
                    >
                      {(
                        [
                          { key: 'erp', label: 'ERP Suite', icon: Layers },
                          { key: 'web', label: 'Web Apps', icon: Monitor },
                          { key: 'mobile', label: 'Mobile', icon: Smartphone },
                        ] as const
                      ).map(({ key, label, icon: Icon }) => {
                        const selected = activePreview === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActivePreview(key)}
                            className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-[12px] font-semibold transition-colors ${
                              selected
                                ? 'bg-[#315BFF] text-white'
                                : 'text-white/75 hover:bg-white/8 hover:text-white'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <span className="text-[12px] font-medium text-white/75">
                      Interactive Concept View
                    </span>
                  </div>
                </div>

                {/* Floating Interactive Dashboard Sheet */}
                <div
                  className="relative border-t border-white/12 bg-[#141933]/95 p-5 sm:p-6"
                  style={{
                    transform: `translate3d(${tilt.x * -0.25}px, ${tilt.y * -0.25}px, 0)`,
                    transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p
                        className="text-[12px] font-semibold"
                        style={{ color: current.accent === '#315BFF' ? '#38CFFF' : current.accent }}
                      >
                        {current.label}
                      </p>
                      <h2 className="mt-1 font-display text-[20px] font-bold tracking-tight text-white">
                        {current.heading}
                      </h2>
                      <p className="mt-1 text-[13px] text-white/68">{current.subtitle}</p>
                    </div>

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/14 bg-white/5 text-[#38CFFF]">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Clean Structured Preview Rows */}
                  <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
                    {current.rows.map((row) => (
                      <div
                        key={row.title}
                        className="flex items-center justify-between gap-4 py-3 text-[13px]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-white">{row.title}</p>
                          <p className="text-[12px] text-white/55">{row.scope}</p>
                        </div>
                        <span className="shrink-0 font-mono text-[12px] text-[#38CFFF]">
                          {row.stage}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Architecture Strip */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12px] text-white/62">
                    <span className="font-mono">{current.stackLine}</span>
                    <span className="text-white/45">Tailored per business</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
