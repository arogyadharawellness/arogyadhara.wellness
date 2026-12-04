import { Leaf, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES_DATA } from '../data/servicesData';
import { buildTelUrl, buildWhatsAppUrl, SITE_INFO } from '../data/siteInfo';

export default function Footer() {
  const { lang, t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/doctor', label: t.nav.doctor },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/contact', label: t.nav.contact },
  ];

  const whatsappUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? 'नमस्ते आरोग्य धारा, मुझे केंद्र की सेवाओं के बारे में जानकारी चाहिए।'
      : 'Namaste Aarogya Dhara, I would like information about your wellness services.'
  );

  return (
    <footer className="border-t border-[#E5DEC9] bg-[#133124] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#D4BA7A] ring-1 ring-white/15">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <span className="font-display block text-2xl font-bold text-white">
                  {SITE_INFO.brandName[lang]}
                </span>
                <span className="block text-xs text-[#D4BA7A]">
                  {SITE_INFO.category[lang]}
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm font-medium text-[#D4BA7A]">
              {SITE_INFO.taglineDevanagari}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              {SITE_INFO.brandMessageDevanagari}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-white/65">
              {SITE_INFO.additionalServices[lang]}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#D4BA7A]">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#D4BA7A]">
              {t.footer.ourServices}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-white/80 transition-colors hover:text-white"
                  >
                    {service.name[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#D4BA7A]">
              {t.footer.contactInfo}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4BA7A]" aria-hidden="true" />
                <span>{SITE_INFO.address[lang]}</span>
              </li>
              <li>
                <a
                  href={buildTelUrl()}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D4BA7A]" aria-hidden="true" />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                  <span>{t.common.whatsappChat}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              {t.footer.privacy}
            </Link>
            <span aria-hidden="true">•</span>
            <Link to="/terms" className="transition-colors hover:text-white">
              {t.footer.terms}
            </Link>
            <span aria-hidden="true">•</span>
            <span className="text-[#D4BA7A]/90">{t.footer.templateNote}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
