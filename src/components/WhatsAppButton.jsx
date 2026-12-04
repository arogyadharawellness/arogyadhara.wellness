import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/siteInfo';
import { useLanguage } from '../context/LanguageContext';

/**
 * Reusable WhatsApp button supporting floating FAB mode and inline CTA mode.
 */
export default function WhatsAppButton({
  variant = 'inline',
  message,
  label,
  className = '',
}) {
  const { lang, t } = useLanguage();

  const defaultMsg =
    lang === 'hi'
      ? 'नमस्ते आरोग्य धारा, मुझे प्राकृतिक चिकित्सा परामर्श के बारे में जानकारी चाहिए।'
      : 'Namaste Aarogya Dhara, I would like to enquire about a wellness consultation.';

  const href = buildWhatsAppUrl(message || defaultMsg);
  const displayLabel = label || t.common.whatsappChat;

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={displayLabel}
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1B4332] px-4 py-3 text-sm font-medium text-white shadow-lg ring-1 ring-white/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2D6A4F] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/50"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white">
          <MessageCircle className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        </span>
        <span className="hidden pr-0.5 sm:inline">{displayLabel}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#2D6A4F] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#2D6A4F]/40 ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span>{displayLabel}</span>
    </a>
  );
}
