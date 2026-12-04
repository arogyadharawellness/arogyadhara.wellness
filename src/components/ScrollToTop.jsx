import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

/**
 * Automatically scrolls to top on route change and displays a subtle
 * scroll-to-top button when the user scrolls down.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t.common.scrollToTop}
      title={t.common.scrollToTop}
      className="fixed bottom-24 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#E5DEC9] bg-white/95 text-[#1B4332] shadow-md backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1B4332] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#1B4332]/40"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
