import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { InternshipPage } from './pages/InternshipPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';

function NotFoundPage() {
  return (
    <section className="bg-[#F4F8FB] py-28">
      <div className="mx-auto max-w-[680px] px-5 text-center sm:px-8">
        <p className="font-mono text-[13px] font-semibold text-[#1E8FD0]">404 &middot; Page Not Found</p>
        <h1 className="mt-3 font-display text-[36px] font-extrabold text-[#0B1F33] sm:text-[44px]">
          That route doesn&apos;t exist on our site.
        </h1>
        <p className="mt-4 text-[16px] text-[#0B1F33]/72">
          Return to the homepage or explore our engineering services, software blueprints, and
          internship tracks.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Link
            to="/"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0B1F33] px-5 text-[14px] font-semibold text-white hover:bg-[#1E8FD0]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex h-11 items-center rounded-lg border border-[#0B1F33]/15 bg-white px-5 text-[14px] font-semibold text-[#0B1F33] hover:border-[#1E8FD0] hover:text-[#1E8FD0]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/internship" element={<InternshipPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}