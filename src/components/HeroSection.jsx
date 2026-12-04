import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { MEDIA } from '../data/media';
import { SITE_INFO } from '../data/siteInfo';

export default function HeroSection() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#133124] text-white">
      {/* Background Photography with Clean Natural Readability Scrim */}
      <div className="absolute inset-0">
        <img
          src={MEDIA.hero.src}
          alt={MEDIA.hero.alt[lang]}
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#133124]/92 via-[#1B4332]/82 to-[#133124]/45"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-2xl animate-calm-fade">
          {/* Category Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4BA7A]/40 bg-[#1B4332]/75 px-4 py-1.5 text-xs font-medium tracking-wide text-[#F3EFE6] backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4BA7A]" aria-hidden="true" />
            <span>{t.hero.badge}</span>
          </div>

          {/* Brand Name & Tagline */}
          <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span className="font-display text-2xl font-bold text-[#F3EFE6] sm:text-3xl">
              {SITE_INFO.brandName[lang]}
            </span>
            <span className="text-sm font-medium text-[#D4BA7A] sm:text-base">
              {SITE_INFO.taglineDevanagari}
            </span>
          </div>

          {/* Primary Required Headline */}
          <h1 className="mt-4 text-4xl font-bold leading-[1.2] text-white sm:text-5xl lg:text-[3.4rem]">
            {t.hero.headline}
          </h1>

          {/* Subtitle */}
          <p className="mt-3 text-lg font-medium text-[#E9E2D0] sm:text-xl">
            {t.hero.subHeadline}
          </p>

          {/* Supporting Description */}
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
            {t.hero.description}
          </p>

          {/* Two Primary CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-[#F3EFE6] px-7 py-3.5 text-sm font-semibold text-[#1B4332] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              <span>{t.common.exploreServices}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-[#D4BA7A]" aria-hidden="true" />
              <span>{t.common.contactUs}</span>
            </Link>
          </div>

          {/* Clean Factual Trust Bar */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-6 text-xs text-white/85 sm:text-sm">
            {[t.hero.trustPoint1, t.hero.trustPoint2, t.hero.trustPoint3].map((item) => (
              <div key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D4BA7A]" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
