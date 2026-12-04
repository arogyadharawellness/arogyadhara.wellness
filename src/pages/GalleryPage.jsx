import Breadcrumbs from '../components/Breadcrumbs';
import GalleryGrid from '../components/GalleryGrid';
import SeoHead from '../components/SeoHead';
import { useLanguage } from '../context/LanguageContext';

export default function GalleryPage() {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        title={t.galleryPage.seoTitle}
        description={t.galleryPage.seoDesc}
      />

      {/* Header */}
      <section className="border-b border-[#E5DEC9]/70 bg-[#F3EFE6]/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: t.nav.gallery }]} />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2D6A4F]">
            {t.galleryPage.eyebrow}
          </span>
          <h1 className="mt-2.5 max-w-3xl text-4xl font-bold text-[#1B4332] sm:text-5xl">
            {t.galleryPage.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#525E56] sm:text-lg">
            {t.galleryPage.subtitle}
          </p>
        </div>
      </section>

      {/* Gallery Grid with Category Filters & Lightbox */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid showFilters />
        </div>
      </section>
    </>
  );
}
