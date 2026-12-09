import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { COMPANY, SERVICES } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ResilientImage } from '../components/ResilientImage';

export function ServicesPage() {
  useDocumentMeta(
    'Services — Code Crafters Services',
    'Custom software development, web applications, ERP solutions, UI/UX interface systems, mobile-first apps, and reliable web hosting by Code Crafters Services.'
  );

  const pageRef = useRef<HTMLDivElement>(null);
  useScrollReveal(pageRef);

  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES[0].id);
  const inspectedService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  return (
    <div ref={pageRef}>
      {/* Asymmetric Editorial Services Hero */}
      <section className="bg-white pt-14 pb-16 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold text-[#1E8FD0]">
                Services &middot; Engineering &amp; Design Craft
              </p>
              <h1 className="mt-4 font-display text-[38px] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0B1F33] sm:text-[54px]">
                Digital capabilities tailored around how your business operates.
              </h1>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.72] text-[#0B1F33]/74 sm:text-[17px]">
                From custom business software and responsive web platforms to unified ERP workflows
                and reliable web hosting, we design and build practical systems with transparent
                communication.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0B1F33]/10 bg-[#F4F8FB]">
                <ResilientImage
                  src={COMPANY.studioAssets.servicesDesk}
                  alt="Minimalist engineering desk with laptop and paper system architecture diagrams"
                  loading="eager"
                  fallbackTitle="Code Crafters Services"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Interactive Service Scope Explorer Bar */}
          <div className="mt-14 rounded-2xl border border-[#0B1F33]/10 bg-[#F4F8FB] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B1F33]/10 pb-5">
              <div>
                <p className="text-[12px] font-semibold text-[#0B6BA8]">
                  Interactive Service Inspector
                </p>
                <h2 className="mt-1 font-display text-[22px] font-bold text-[#0B1F33]">
                  Compare scope, deliverables, and engineering workflow
                </h2>
              </div>
              <Link
                to={`/contact?subject=${encodeURIComponent(`Service Enquiry: ${inspectedService.name}`)}`}
                className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#1E8FD0] px-4.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0B1F33]"
              >
                <span>Enquire About This Service</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div
              role="tablist"
              aria-label="Inspect individual service capabilities"
              className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {SERVICES.map((service) => {
                const active = service.id === inspectedService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`flex h-11 items-center truncate rounded-lg px-4 text-left text-[13px] font-semibold transition-colors ${
                      active
                        ? 'bg-[#0B1F33] text-white'
                        : 'border border-[#0B1F33]/12 bg-white text-[#0B1F33]/80 hover:border-[#1E8FD0] hover:text-[#1E8FD0]'
                    }`}
                  >
                    <span className="truncate">
                      {service.number}. {service.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="mt-7 grid grid-cols-1 gap-8 rounded-xl border border-[#0B1F33]/10 bg-white p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-[12px] font-semibold text-[#1E8FD0]">
                  {inspectedService.number} &middot; {inspectedService.category}
                </p>
                <h3 className="mt-2 font-display text-[26px] leading-[1.18] font-extrabold text-[#0B1F33]">
                  {inspectedService.name}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#0B1F33]/75">
                  {inspectedService.detailedSummary}
                </p>
                <div className="mt-6">
                  <a
                    href={`#${inspectedService.id}`}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#1E8FD0] hover:underline"
                  >
                    <span>Jump to full breakdown below</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4">
                <p className="text-[12px] font-semibold text-[#0B1F33]/55">Key Deliverables</p>
                <ul className="mt-3.5 space-y-2.5">
                  {inspectedService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#0B1F33]/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8FD0]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3">
                <p className="text-[12px] font-semibold text-[#0B1F33]/55">Delivery Flow</p>
                <ol className="mt-3.5 space-y-3">
                  {inspectedService.workflowSteps.map((step, i) => (
                    <li key={step.title} className="text-[13px]">
                      <p className="font-semibold text-[#0B1F33]">
                        0{i + 1}. {step.title}
                      </p>
                      <p className="mt-0.5 leading-snug text-[#0B1F33]/65">{step.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 01: Custom Software Development (Electric Blue + Warm Off-White Split) */}
      <section id={SERVICES[0].id} className="scroll-mt-24 bg-[#F4F8FB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[13px] font-semibold text-[#1E8FD0]">
                {SERVICES[0].number} / {SERVICES[0].category}
              </p>
              <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold text-[#0B1F33] sm:text-[40px]">
                {SERVICES[0].name}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#0B1F33]/75">
                {SERVICES[0].detailedSummary}
              </p>
              <div className="mt-7">
                <Link
                  to={`/contact?subject=${encodeURIComponent('Custom Software Development Enquiry')}`}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E8FD0] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B1F33]"
                >
                  <span>Discuss Custom Software</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl bg-white p-7 border border-[#0B1F33]/10">
                <p className="text-[12px] font-semibold text-[#1E8FD0]">Core Capabilities</p>
                <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-[#0B1F33]/80">
                  {SERVICES[0].capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8FD0]" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#1E8FD0] p-7 text-white">
                <p className="text-[12px] font-semibold text-white/75">Execution Rhythm</p>
                <div className="mt-4 space-y-5">
                  {SERVICES[0].workflowSteps.map((ws, i) => (
                    <div key={ws.title} className="border-t border-white/18 pt-3.5 first:border-t-0 first:pt-0">
                      <p className="font-display text-[15px] font-bold">
                        0{i + 1}. {ws.title}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/85">{ws.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 02: Web Application & Website Development (Deep Navy Full-Bleed Band) */}
      <section id={SERVICES[1].id} className="scroll-mt-24 bg-[#0B1F33] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-[13px] font-semibold text-[#38CFFF]">
                {SERVICES[1].number} / {SERVICES[1].category}
              </p>
              <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold sm:text-[42px]">
                {SERVICES[1].name}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-white/76">
                {SERVICES[1].detailedSummary}
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link
                  to={`/contact?subject=${encodeURIComponent('Web Application & Website Enquiry')}`}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#38CFFF] px-5 text-[14px] font-semibold text-[#0B1F33] transition-colors hover:bg-white"
                >
                  <span>Start a Web Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex h-11 items-center gap-1.5 whitespace-nowrap text-[14px] font-semibold text-white/85 hover:text-[#38CFFF]"
                >
                  <span>See Interactive UI Quality</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="divide-y divide-white/12 border-y border-white/12">
                {SERVICES[1].capabilities.map((cap, idx) => (
                  <div key={cap} className="flex items-start gap-4 py-5">
                    <span className="font-mono text-[13px] text-[#38CFFF]">0{idx + 1}</span>
                    <p className="text-[15px] leading-relaxed text-white/88">{cap}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 03: ERP & Business Management Solutions (Soft Lavender Asymmetric Bento) */}
      <section id={SERVICES[2].id} className="scroll-mt-24 bg-[#E6F3FB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-2xl bg-white p-8 border border-[#0B1F33]/10 sm:p-10 lg:col-span-7">
              <p className="font-mono text-[13px] font-semibold text-[#0B6BA8]">
                {SERVICES[2].number} / {SERVICES[2].category}
              </p>
              <h2 className="mt-3 font-display text-[30px] leading-[1.14] font-extrabold text-[#0B1F33] sm:text-[40px]">
                {SERVICES[2].name}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-[#0B1F33]/75">
                {SERVICES[2].detailedSummary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#0B1F33]/10 pt-6 sm:grid-cols-2">
                {SERVICES[2].capabilities.map((cap) => (
                  <div key={cap} className="flex items-start gap-2.5 text-[14px] text-[#0B1F33]/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0B6BA8]" aria-hidden="true" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-[#0B6BA8] p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <p className="text-[12px] font-semibold text-white/80">Structured Rollout</p>
                <h3 className="mt-2 font-display text-[24px] font-bold">
                  Phased ERP integration without disrupting daily operations.
                </h3>
                <div className="mt-6 space-y-5">
                  {SERVICES[2].workflowSteps.map((step, i) => (
                    <div key={step.title}>
                      <p className="font-mono text-[12px] text-white/75">Step 0{i + 1}</p>
                      <p className="mt-1 font-display text-[16px] font-bold">{step.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/85">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/products/custom-erp-suite"
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 text-[14px] font-semibold text-[#0B1F33] transition-colors hover:bg-[#0B1F33] hover:text-white"
                >
                  <span>Preview ERP Blueprint</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 04: UI/UX & Interface Systems (Crisp White Editorial Split with Coral Accent) */}
      <section id={SERVICES[3].id} className="scroll-mt-24 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div data-reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[13px] font-semibold text-[#4FB8E8]">
                {SERVICES[3].number} / {SERVICES[3].category}
              </p>
              <h2 className="mt-3 font-display text-[32px] leading-[1.12] font-extrabold text-[#0B1F33] sm:text-[40px]">
                {SERVICES[3].name}
              </h2>
              <p className="mt-4 text-[16px] leading-[1.72] text-[#0B1F33]/75">
                {SERVICES[3].detailedSummary}
              </p>
              <div className="mt-7">
                <Link
                  to={`/contact?subject=${encodeURIComponent('UI/UX Design & Interface Systems Enquiry')}`}
                  className="inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0B1F33] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#4FB8E8] hover:text-[#0B1F33]"
                >
                  <span>Discuss Interface Design</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {SERVICES[3].capabilities.map((cap, idx) => (
                <div
                  key={cap}
                  className="border-t border-[#0B1F33]/14 pt-5"
                >
                  <span className="font-mono text-[12px] font-semibold text-[#4FB8E8]">
                    0{idx + 1}
                  </span>
                  <p className="mt-2.5 text-[15px] leading-[1.68] font-medium text-[#0B1F33]">
                    {cap}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES 05 & 06: Mobile-First Apps & Reliable Web Hosting (Contrasting Dual Panel Spread) */}
      <section className="bg-[#F4F8FB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 05 Mobile-First */}
            <div
              id={SERVICES[4].id}
              data-reveal
              className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-[#0B1F33]/10 bg-white p-8 sm:p-10 lg:col-span-6"
            >
              <div>
                <p className="font-mono text-[13px] font-semibold text-[#1E8FD0]">
                  {SERVICES[4].number} / {SERVICES[4].category}
                </p>
                <h2 className="mt-3 font-display text-[28px] leading-[1.16] font-extrabold text-[#0B1F33] sm:text-[34px]">
                  {SERVICES[4].name}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.72] text-[#0B1F33]/75">
                  {SERVICES[4].detailedSummary}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-[#0B1F33]/10 pt-5 text-[14px] text-[#0B1F33]/82">
                  {SERVICES[4].capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1E8FD0]" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  to={`/contact?subject=${encodeURIComponent('Mobile-First Application Enquiry')}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#1E8FD0] hover:underline"
                >
                  <span>Enquire about mobile experiences</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* 06 Reliable Web Hosting */}
            <div
              id={SERVICES[5].id}
              data-reveal
              className="scroll-mt-24 flex flex-col justify-between rounded-2xl bg-[#0B1F33] p-8 text-white sm:p-10 lg:col-span-6"
            >
              <div>
                <p className="font-mono text-[13px] font-semibold text-[#38CFFF]">
                  {SERVICES[5].number} / {SERVICES[5].category}
                </p>
                <h2 className="mt-3 font-display text-[28px] leading-[1.16] font-extrabold text-white sm:text-[34px]">
                  {SERVICES[5].name}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.72] text-white/76">
                  {SERVICES[5].detailedSummary}
                </p>
                <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-[14px] text-white/85">
                  {SERVICES[5].capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38CFFF]" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  to={`/contact?subject=${encodeURIComponent('Web Hosting Enquiry')}`}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#38CFFF] hover:underline"
                >
                  <span>Ask about web hosting plans</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}