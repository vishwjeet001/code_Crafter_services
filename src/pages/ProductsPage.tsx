import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { COMPANY } from '../data/company';
import { BRAND, HOME_PRODUCTS } from '../data/homeContent';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProductsPage() {
  useDocumentMeta(
    'Products — Jewellery ERP & Workforce Management | Code Crafters Services',
    'Ready-to-use software from Code Crafters Services, Kolhapur: Jewellery ERP Software and Industrial Employee Attendance & Field Workforce Management System.'
  );

  return (
    <div className="bg-white">
      <section className="text-white" style={{ background: `linear-gradient(135deg, ${BRAND.navy}, #0F3554)` }}>
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:py-24">
          <p className="text-[13px] font-semibold uppercase tracking-[0.14em]" style={{ color: '#4FB8E8' }}>Our products</p>
          <h1 className="mt-3 max-w-3xl font-display text-[36px] leading-[1.1] font-extrabold tracking-[-0.025em] sm:text-[50px]">
            Software built for real businesses, ready to run.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-[1.7] text-white/75">
            Every product can be customised to your workflow, branding and reports. Ask for a live demo.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] space-y-14 px-5 py-16 sm:px-8 lg:py-24">
        {HOME_PRODUCTS.map((p, i) => (
          <article key={p.name} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <img src={p.image} alt={p.name} className={`w-full rounded-2xl shadow-lg ring-1 ring-[#0B1F33]/10 ${i % 2 ? 'lg:order-2' : ''}`} />
            <div>
              <p className="font-mono text-[13px] font-semibold" style={{ color: BRAND.blue }}>0{i + 1}</p>
              <h2 className="mt-2 font-display text-[28px] leading-tight font-extrabold text-[#0B1F33] sm:text-[36px]">{p.name}</h2>
              <p className="mt-3 text-[17px] font-semibold" style={{ color: BRAND.blue }}>{p.tagline}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-[15px] text-[#0B1F33]/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: BRAND.blue }} aria-hidden="true" /> {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex h-11 items-center gap-2 rounded-lg px-5 text-[14px] font-semibold text-white" style={{ background: BRAND.blue }}>
                  Request a Demo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={`tel:+91${COMPANY.contact.phones[0]}`} className="inline-flex h-11 items-center rounded-lg border border-[#0B1F33]/20 px-5 text-[14px] font-semibold text-[#0B1F33]">
                  Call +91 {COMPANY.contact.phones[0]}
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
} 