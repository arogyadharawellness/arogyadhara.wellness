import { useEffect, useState } from 'react';
import { CalendarCheck, Leaf, Menu, Phone, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { buildTelUrl, SITE_INFO } from '../data/siteInfo';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const { lang, t } = useLanguage();
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/doctor', label: t.nav.doctor },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/contact', label: t.nav.contact },
  ];

  const navLinkClass = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'text-[#1B4332] font-semibold after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:rounded-full after:bg-[#B59449]'
        : 'text-[#525E56] hover:text-[#1B4332]'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E5DEC9]/80 bg-white/95 shadow-xs backdrop-blur-md'
          : 'border-b border-[#E5DEC9]/50 bg-[#F9FAF8]/95 backdrop-blur-sm'
      }`}
    >
      {/* Subtle Top Info Strip */}
      <div className="hidden border-b border-[#E5DEC9]/60 bg-[#1B4332] text-xs text-white/90 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-medium text-[#D4BA7A]">{SITE_INFO.taglineDevanagari}</span>
            <span className="text-white/40">|</span>
            <span>{SITE_INFO.address[lang]}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white/80">{SITE_INFO.brandMessageDevanagari}</span>
            <a
              href={buildTelUrl()}
              className="inline-flex items-center gap-1.5 font-semibold text-[#D4BA7A] transition-colors hover:text-white"
            >
              <Phone className="h-3 w-3" aria-hidden="true" />
              <span>{SITE_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label={SITE_INFO.brandName[lang]}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332] text-[#E9E2D0] shadow-xs transition-transform duration-200 group-hover:scale-105">
            <Leaf className="h-5 w-5 text-[#D4BA7A]" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="font-display block text-xl font-bold tracking-tight text-[#1B4332] sm:text-2xl">
              {SITE_INFO.brandName[lang]}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-[#2D6A4F]">
              {SITE_INFO.category[lang]}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Link
            to="/contact#appointment"
            className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D6A4F]"
          >
            <CalendarCheck className="h-4 w-4 text-[#D4BA7A]" aria-hidden="true" />
            <span>{t.nav.bookCta}</span>
          </Link>
        </div>

        {/* Mobile Right Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher variant="compact" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DEC9] bg-white text-[#1B4332] transition-colors hover:bg-[#F3EFE6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-[#E5DEC9]/70 bg-white transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 border-t-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-4 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EEF3EF] font-semibold text-[#1B4332]'
                    : 'text-[#525E56] hover:bg-[#F9FAF8] hover:text-[#1B4332]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[#E5DEC9]/70 pt-3">
            <a
              href={buildTelUrl()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1B4332]/20 bg-[#F3EFE6] px-3 py-2.5 text-sm font-semibold text-[#1B4332]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SITE_INFO.phone}</span>
            </a>
            <Link
              to="/contact#appointment"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1B4332] px-3 py-2.5 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4 text-[#D4BA7A]" aria-hidden="true" />
              <span>{t.nav.bookCta}</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
