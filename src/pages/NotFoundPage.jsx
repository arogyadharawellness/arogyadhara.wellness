import { ArrowLeft, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';
import { SITE_INFO } from '../data/siteInfo';

export default function NotFoundPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <SeoHead
        title={`404 - ${t.notFound.title} | ${SITE_INFO.brandName[lang]}`}
        description={t.notFound.description}
        noindex
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-xl px-4 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF3EF] text-[#1B4332]">
            <Leaf className="h-7 w-7 text-[#2D6A4F]" aria-hidden="true" />
          </span>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#B59449]">
            {t.notFound.code}
          </p>
          <h1 className="mt-2 text-4xl font-bold text-[#1B4332] sm:text-5xl">
            {t.notFound.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#525E56]">
            {t.notFound.description}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{t.notFound.backHome}</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center rounded-full border border-[#E5DEC9] bg-white px-6 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F3EFE6]"
            >
              {t.common.exploreServices}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
