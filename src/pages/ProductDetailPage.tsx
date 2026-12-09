import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { getProductBySlug, PRODUCT_BLUEPRINTS } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ProductInteractiveStage } from '../components/ProductInteractiveStage';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  useDocumentMeta(
    product
      ? `${product.name} — Code Crafters Services`
      : 'Product Not Found — Code Crafters Services',
    product
      ? product.description
      : 'Explore tailored software solutions and interactive blueprints by Code Crafters Services.'
  );

  if (!product) {
    return (
      <section className="bg-[#F4F8FB] py-28">
        <div className="mx-auto max-w-[780px] px-5 text-center sm:px-8">
          <p className="font-mono text-[13px] font-semibold text-[#1E8FD0]">Blueprint Not Found</p>
          <h1 className="mt-3 font-display text-[36px] font-extrabold text-[#0B1F33]">
            We couldn&apos;t find that product blueprint.
          </h1>
          <p className="mt-4 text-[16px] text-[#0B1F33]/72">
            Explore our complete software architecture showcase or speak directly with our team
            about custom software requirements.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0B1F33] px-5 text-[14px] font-semibold text-white hover:bg-[#1E8FD0]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Products</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#0B1F33]/15 bg-white px-5 text-[14px] font-semibold text-[#0B1F33] hover:border-[#1E8FD0] hover:text-[#1E8FD0]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const otherProducts = PRODUCT_BLUEPRINTS.filter((p) => p.slug !== product.slug);

  return (
    <div>
      {/* Header & Interactive Stage */}
      <section className="bg-[#0B1F33] pt-12 pb-20 text-white lg:pt-16 lg:pb-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-white/60">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/products" className="hover:text-white">
              Products
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">{product.name}</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-[13px] font-semibold text-[#38CFFF]">
                {product.number} &middot; {product.category}
              </p>
              <h1 className="mt-3 font-display text-[36px] leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-[52px]">
                {product.name}
              </h1>
              <p className="mt-4 max-w-2xl text-[16px] leading-[1.72] text-white/78 sm:text-[17px]">
                {product.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                to={`/contact?subject=${encodeURIComponent(`Custom Build Enquiry: ${product.name}`)}`}
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E8FD0] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#38CFFF] hover:text-[#0B1F33]"
              >
                <span>Enquire About This Blueprint</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-12">
            <ProductInteractiveStage key={product.slug} product={product} darkSurface />
          </div>
        </div>
      </section>

      {/* Capabilities & Workflows Breakdown */}
      <section className="bg-[#F4F8FB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#0B1F33]/10 bg-white p-8 sm:p-10 lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#1E8FD0]">Core Capabilities</p>
              <h2 className="mt-2 font-display text-[26px] font-bold text-[#0B1F33]">
                Included Architecture Modules
              </h2>
              <ul className="mt-6 space-y-3.5 text-[15px] text-[#0B1F33]/84">
                {product.keyModules.map((mod) => (
                  <li key={mod} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#1E8FD0]" aria-hidden="true" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold text-[#0B6BA8]">Workflow Alignment</p>
              <h2 className="mt-2 font-display text-[28px] font-extrabold text-[#0B1F33] sm:text-[34px]">
                Configured around how your team operates.
              </h2>

              <div className="mt-8 space-y-6">
                {product.targetWorkflows.map((wf, idx) => (
                  <div
                    key={wf.title}
                    className="border-t border-[#0B1F33]/12 pt-5"
                  >
                    <p className="font-mono text-[12px] font-semibold text-[#1E8FD0]">
                      0{idx + 1}
                    </p>
                    <h3 className="mt-1.5 font-display text-[20px] font-bold text-[#0B1F33]">
                      {wf.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.7] text-[#0B1F33]/74">
                      {wf.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Blueprints Directory */}
      <section className="border-t border-[#0B1F33]/8 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-[24px] font-bold text-[#0B1F33]">
              More Architecture Blueprints
            </h2>
            <Link
              to="/products"
              className="text-[14px] font-semibold text-[#1E8FD0] hover:underline"
            >
              View all
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherProducts.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[#0B1F33]/10 bg-[#F4F8FB]/60 p-6 transition-colors hover:border-[#1E8FD0] hover:bg-white"
              >
                <div>
                  <p className="font-mono text-[12px] font-semibold text-[#1E8FD0]">
                    {item.number} &middot; {item.category}
                  </p>
                  <h3 className="mt-2.5 font-display text-[19px] font-bold text-[#0B1F33] group-hover:text-[#1E8FD0]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#0B1F33]/70">
                    {item.tagline}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B1F33] group-hover:text-[#1E8FD0]">
                  <span>Inspect Blueprint</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}