import { Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher({ variant = 'default' }) {
  const { lang, setLang } = useLanguage();

  const isCompact = variant === 'compact';

  return (
    <div
      className={`inline-flex items-center rounded-full border p-0.5 transition-colors ${
        isCompact
          ? 'border-[#E5DEC9] bg-[#F3EFE6]/70'
          : 'border-[#E5DEC9] bg-white shadow-xs'
      }`}
      role="group"
      aria-label="Language switcher"
    >
      <span className="hidden items-center pl-2 pr-1 text-[#2D6A4F] sm:inline-flex">
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all ${
          lang === 'en'
            ? 'bg-[#1B4332] text-white shadow-xs'
            : 'text-[#525E56] hover:text-[#1B4332]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('hi')}
        aria-pressed={lang === 'hi'}
        className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all ${
          lang === 'hi'
            ? 'bg-[#1B4332] text-white shadow-xs'
            : 'text-[#525E56] hover:text-[#1B4332]'
        }`}
      >
        हिंदी
      </button>
    </div>
  );
}
