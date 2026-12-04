import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/galleryData';

export default function GalleryGrid({
  limit,
  showFilters = true,
  items = GALLERY_ITEMS,
}) {
  const { lang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory);

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % displayedItems.length);
      }
      if (event.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) => (prev - 1 + displayedItems.length) % displayedItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, displayedItems.length]);

  const activeItem =
    lightboxIndex !== null ? displayedItems[lightboxIndex] : null;

  return (
    <div>
      {/* Category Filter Pills */}
      {showFilters && (
        <div
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Gallery categories"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category.id);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? 'bg-[#1B4332] text-white shadow-xs'
                    : 'border border-[#E5DEC9] bg-white text-[#525E56] hover:border-[#2D6A4F]/40 hover:text-[#1B4332]'
                }`}
              >
                {category.label[lang]}
              </button>
            );
          })}
        </div>
      )}

      {/* Grid or Empty State */}
      {displayedItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#E5DEC9] bg-white p-12 text-center">
          <p className="text-lg font-semibold text-[#1B4332]">
            {t.galleryPage.emptyTitle}
          </p>
          <p className="mt-2 text-sm text-[#525E56]">{t.galleryPage.emptyDesc}</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#1B4332]/40"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEF3EF]">
                <img
                  src={item.image.src}
                  alt={item.image.alt[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#133124]/0 transition-colors duration-300 group-hover:bg-[#133124]/25" />
                <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1B4332] opacity-0 shadow-xs transition-opacity duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-[#1B4332]">
                  {item.title[lang]}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#525E56] sm:text-sm">
                  {item.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1E16]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.galleryPage.lightboxClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1B4332] shadow-md transition-colors hover:bg-[#1B4332] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-[#133124] sm:aspect-[16/10]">
              <img
                src={activeItem.image.src}
                alt={activeItem.image.alt[lang]}
                className="h-full w-full object-contain"
              />

              {displayedItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + displayedItems.length) %
                          displayedItems.length
                      )
                    }
                    aria-label={t.galleryPage.lightboxPrev}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1B4332] shadow-md transition-colors hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % displayedItems.length)
                    }
                    aria-label={t.galleryPage.lightboxNext}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#1B4332] shadow-md transition-colors hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 bg-white p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <h3 className="text-xl font-semibold text-[#1B4332]">
                  {activeItem.title[lang]}
                </h3>
                <p className="mt-1 text-sm text-[#525E56]">
                  {activeItem.caption[lang]}
                </p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-[#2D6A4F]">
                {lightboxIndex + 1} / {displayedItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
