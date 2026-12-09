import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Mail, MapPin, Menu, Phone, X, ArrowUp } from 'lucide-react';
import { COMPANY, NAV_ITEMS, SERVICES } from '../data/company';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash, prefersReduced]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const currentYear = new Date().getFullYear();

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F8FB] text-[#0B1F33]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#1E8FD0] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Three-zone Top Navigation Bar */}
      <header
        className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled
            ? 'border-b border-[#0B1F33]/10 shadow-[0_8px_30px_rgba(17,21,43,0.06)]'
            : 'border-b border-[#0B1F33]/8'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Preserved Original Brand Logo */}
          <Link
            to="/"
            aria-label="Code Crafters Services Home"
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            <img
              src={COMPANY.logoLight}
              alt="Code Crafters — Code.Create.Conquer"
              width={186}
              height={42}
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative shrink-0 whitespace-nowrap py-2 text-[14px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'text-[#1E8FD0] font-semibold'
                      : 'text-[#0B1F33]/75 hover:text-[#0B1F33]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-[#1E8FD0] transition-transform duration-200 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/contact"
              className="hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#0B1F33] px-4.5 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-[#1E8FD0] lg:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0B1F33]/12 bg-white text-[#0B1F33] transition-colors hover:border-[#1E8FD0] hover:text-[#1E8FD0] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[74px] bottom-0 z-40 overflow-y-auto bg-white px-6 pt-6 pb-10 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[52px] items-center justify-between border-b border-[#0B1F33]/10 text-[18px] font-display font-semibold transition-colors ${
                      isActive ? 'text-[#1E8FD0]' : 'text-[#0B1F33]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-45" aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className="mt-7 flex flex-col gap-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#1E8FD0] px-5 text-[15px] font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/internship"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-center rounded-lg border border-[#0B1F33]/15 bg-[#F4F8FB] px-5 text-[15px] font-semibold text-[#0B1F33]"
              >
                Explore Internship Program
              </Link>
            </div>

            <div className="mt-8 border-t border-[#0B1F33]/10 pt-6 text-sm text-[#0B1F33]/70">
              <p className="font-semibold text-[#0B1F33]">{COMPANY.legalName}</p>
              <p className="mt-1">{COMPANY.tagline}</p>
              <div className="mt-3 flex flex-col gap-1.5">
                <a
                  href={`mailto:${COMPANY.contact.email}`}
                  className="font-medium text-[#1E8FD0] hover:underline"
                >
                  {COMPANY.contact.email}
                </a>
                <div className="flex flex-wrap gap-3 tabular-nums">
                  {COMPANY.contact.phones.map((phone) => (
                    <a key={phone} href={`tel:+91${phone}`} className="hover:text-[#1E8FD0]">
                      +91 {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content with Smooth Page Transitions */}
      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Architectural Deep Navy Footer */}
      <footer className="bg-[#0B1F33] text-white">
        <div className="mx-auto max-w-[1320px] px-5 pt-16 pb-10 sm:px-8 lg:pt-20">
          {/* Upper Footer Statement */}
          <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Link to="/" aria-label="Code Crafters Services Home" className="inline-block">
                <img
                  src={COMPANY.logoDark}
                  alt="Code Crafters — Code.Create.Conquer"
                  width={196}
                  height={44}
                  className="h-10 w-auto object-contain"
                />
              </Link>
              <h2 className="mt-6 max-w-2xl font-display text-[28px] leading-[1.15] font-bold tracking-tight text-white sm:text-[36px]">
                Let&apos;s Turn Ideas into Reliable Digital Systems.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/72">
                Our success in collaborating with clients is determined by effective communication,
                mutual understanding, and a shared commitment to achieving goals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E8FD0] px-6 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-[#38CFFF] hover:text-[#0B1F33]"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/internship"
                className="inline-flex h-12 items-center whitespace-nowrap rounded-lg border border-white/20 px-6 text-[14px] font-semibold text-white transition-colors duration-150 hover:border-[#38CFFF] hover:text-[#38CFFF]"
              >
                Internship Program
              </Link>
            </div>
          </div>

          {/* Middle Directory Columns */}
          <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h3 className="font-display text-[13px] font-semibold tracking-wide text-[#38CFFF]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="font-display text-[13px] font-semibold tracking-wide text-[#38CFFF]">
                Engineering Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services#${service.id}`}
                      className="transition-colors hover:text-white"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-2 lg:col-span-5">
              <h3 className="font-display text-[13px] font-semibold tracking-wide text-[#38CFFF]">
                Kolhapur Studio &amp; Direct Contact
              </h3>
              <ul className="mt-4 space-y-4 text-[14px] text-white/78">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#38CFFF]" aria-hidden="true" />
                  <span className="leading-relaxed">{COMPANY.contact.fullAddress}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#38CFFF]" aria-hidden="true" />
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums">
                    <a
                      href={`tel:+91${COMPANY.contact.phones[0]}`}
                      className="transition-colors hover:text-white"
                    >
                      +91 {COMPANY.contact.phones[0]}
                    </a>
                    <span aria-hidden="true" className="text-white/30">
                      /
                    </span>
                    <a
                      href={`tel:+91${COMPANY.contact.phones[1]}`}
                      className="transition-colors hover:text-white"
                    >
                      +91 {COMPANY.contact.phones[1]}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#38CFFF]" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY.contact.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {COMPANY.contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Quiet Legal Footer Bar */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 text-[13px] text-white/60 sm:flex-row sm:items-center">
            <p>
              &copy; {currentYear} {COMPANY.legalName} &middot; {COMPANY.tagline} &middot;{' '}
              {COMPANY.websiteDisplay}
            </p>
            <button
              type="button"
              onClick={() =>
                window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
              }
              aria-label="Back to top"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3.5 text-[13px] font-medium text-white transition-colors hover:border-[#38CFFF] hover:text-[#38CFFF]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}