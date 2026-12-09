import { Link } from 'react-router-dom';
import {
  ArrowRight, Boxes, Code2, Globe, LayoutDashboard, Megaphone, MapPin,
  Mail, Phone, PenTool, Server, Smartphone, Check,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { COMPANY } from '../data/company';
import {
  BRAND, HOME_INDUSTRIES, HOME_PROCESS, HOME_PRODUCTS, HOME_SERVICES, HOME_WHY,
} from '../data/homeContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  Globe, LayoutDashboard, Code2, Smartphone, Boxes, PenTool, Server, Megaphone,
};

const wrap = 'mx-auto max-w-[1280px] px-5 sm:px-8';

function Heading({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em]" style={{ color: BRAND.blue }}>{eyebrow}</p>
      <h2 className={`mt-3 font-display text-[30px] leading-[1.15] font-extrabold tracking-[-0.02em] sm:text-[40px] ${light ? 'text-white' : 'text-[#0B1F33]'}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-[16px] leading-[1.7] ${light ? 'text-white/70' : 'text-[#0B1F33]/70'}`}>{text}</p>}
    </div>
  );
}

export function HomePage() {
  useDocumentMeta(
    'Code Crafters Services — Websites, Software & Mobile Apps in Kolhapur',
    'Code Crafters Services in Kolhapur builds websites, custom software, ERP and mobile apps for businesses across Maharashtra, India and beyond. Code. Create. Conquer.'
  );

  return (
    <div className="bg-white">
      {/* HERO */}
      <section className="relative overflow-hidden text-white" style={{ background: `linear-gradient(135deg, ${BRAND.navy} 0%, #0F3554 60%, ${BRAND.blue} 160%)` }}>
        <div className="bg-grain-dark absolute inset-0" aria-hidden="true" />
        <div className={`${wrap} relative grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28`}>
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> Kolhapur, Maharashtra &middot; Serving clients across India &amp; beyond
            </p>
            <h1 className="mt-6 font-display text-[38px] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[54px]">
              Websites, software and mobile apps that grow your business.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-[1.7] text-white/75">
              We design and build custom digital solutions for businesses in Kolhapur, across Maharashtra and for clients worldwide. {BRAND.tagline}
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link to="/contact" className="inline-flex h-12 items-center gap-2 rounded-lg px-6 text-[15px] font-semibold text-white" style={{ background: BRAND.blue }}>
                Get a Free Consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/products" className="inline-flex h-12 items-center rounded-lg border border-white/30 px-6 text-[15px] font-semibold text-white hover:bg-white/10">
                Explore Our Products
              </Link>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            <img src={HOME_PRODUCTS[0].image} alt="Jewellery ERP software dashboard on laptop and mobile" className="w-full max-w-[460px] rounded-2xl shadow-2xl ring-1 ring-white/20 lg:ml-auto" />
            <img src={HOME_PRODUCTS[1].image} alt="Field workforce attendance mobile app" className="absolute -bottom-8 left-0 hidden w-[44%] rounded-2xl shadow-2xl ring-1 ring-white/20 sm:block" />
          </div>
        </div>
      </section>

      {/* TECH STRIP */}
      <section className="border-b border-[#0B1F33]/10 bg-[#F4F8FB] py-6">
        <div className={`${wrap} flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[14px] font-semibold text-[#0B1F33]/70`}>
          {['React', 'Flutter', 'Java Spring Boot', 'Node & Python', 'REST APIs', 'Cloud Hosting'].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 lg:py-24">
        <div className={wrap}>
          <Heading eyebrow="What we do" title="Everything your business needs to go digital" text="From a simple website to a full ERP, one team handles design, development and support." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_SERVICES.map((s) => {
              const Icon = ICONS[s.icon];
              return (
                <Link key={s.name} to="/services" className="group rounded-2xl border border-[#0B1F33]/10 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl text-white" style={{ background: BRAND.blue }}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[18px] font-extrabold text-[#0B1F33]">{s.name}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#0B1F33]/70">{s.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold" style={{ color: BRAND.blue }}>
                    Read more <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="bg-[#F4F8FB] py-20 lg:py-24">
        <div className={wrap}>
          <Heading eyebrow="Our products" title="Ready-to-use software built for real industries" />
          <div className="mt-12 space-y-10">
            {HOME_PRODUCTS.map((p, i) => (
              <div key={p.name} className="grid items-center gap-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[#0B1F33]/10 sm:p-8 lg:grid-cols-2 lg:gap-12">
                <img src={p.image} alt={p.name} className={`w-full rounded-2xl ${i % 2 ? 'lg:order-2' : ''}`} />
                <div>
                  <h3 className="font-display text-[26px] leading-tight font-extrabold text-[#0B1F33] sm:text-[32px]">{p.name}</h3>
                  <p className="mt-2 font-semibold" style={{ color: BRAND.blue }}>{p.tagline}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-[14.5px] text-[#0B1F33]/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: BRAND.blue }} aria-hidden="true" /> {pt}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg px-5 text-[14px] font-semibold text-white" style={{ background: BRAND.navy }}>
                    Request a Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-20 lg:py-24">
        <div className={wrap}>
          <Heading eyebrow="Who we work with" title="Solutions for local businesses and growing brands" text="From shops and factories in Kolhapur to clients in other states and countries." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_INDUSTRIES.map((n) => (
              <div key={n} className="rounded-xl border border-[#0B1F33]/10 px-5 py-4 text-[16px] font-bold text-[#0B1F33]" style={{ borderLeft: `4px solid ${BRAND.blue}` }}>
                {n}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY + PROCESS */}
      <section className="py-20 text-white lg:py-24" style={{ background: BRAND.navy }}>
        <div className={wrap}>
          <Heading light eyebrow="Why choose us" title="Rooted in Kolhapur. Built for India and beyond." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_WHY.map((w) => (
              <div key={w.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-[17px] font-extrabold">{w.title}</h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-white/70">{w.text}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-20 font-display text-[26px] font-extrabold sm:text-[32px]">How we work</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOME_PROCESS.map((s, i) => (
              <div key={s.title} className="border-t-2 pt-5" style={{ borderColor: BRAND.blue }}>
                <p className="font-mono text-[13px] font-semibold" style={{ color: BRAND.blue }}>0{i + 1}</p>
                <h4 className="mt-2 text-[20px] font-extrabold">{s.title}</h4>
                <p className="mt-2 text-[14px] leading-[1.65] text-white/70">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNSHIP TEASER */}
      <section className="bg-[#F4F8FB] py-14">
        <div className={`${wrap} flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center`}>
          <div>
            <h3 className="font-display text-[24px] font-extrabold text-[#0B1F33]">Students &amp; freshers: learn by building real software</h3>
            <p className="mt-1 text-[15px] text-[#0B1F33]/70">Hands-on IT internship programs and career openings at our Kolhapur office.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/internship" className="inline-flex h-11 items-center rounded-lg border border-[#0B1F33]/20 px-5 text-[14px] font-semibold text-[#0B1F33] hover:border-[#1E8FD0]">Internships</Link>
            <Link to="/careers" className="inline-flex h-11 items-center rounded-lg px-5 text-[14px] font-semibold text-white" style={{ background: BRAND.blue }}>Careers</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: `linear-gradient(135deg, ${BRAND.blue}, ${BRAND.navy})` }}>
        <div className={`${wrap} text-center text-white`}>
          <h2 className="font-display text-[32px] leading-tight font-extrabold sm:text-[44px]">Have a project in mind?</h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] text-white/80">Tell us what you need. We will reply with a free consultation and a clear plan.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link to="/contact" className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 text-[15px] font-semibold text-[#0B1F33]">
              Connect With Us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={`tel:+91${COMPANY.contact.phones[0]}`} className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/40 px-6 text-[15px] font-semibold">
              <Phone className="h-4 w-4" aria-hidden="true" /> +91 {COMPANY.contact.phones[0]}
            </a>
            <a href={`mailto:${COMPANY.contact.email}`} className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/40 px-6 text-[15px] font-semibold">
              <Mail className="h-4 w-4" aria-hidden="true" /> {COMPANY.contact.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}