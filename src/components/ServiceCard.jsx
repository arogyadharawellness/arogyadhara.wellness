import {
  Activity,
  ArrowRight,
  Droplets,
  Leaf,
  MessageCircle,
  Sparkles,
  Sun,
  Utensils,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../data/siteInfo';

const ICON_MAP = {
  Leaf,
  Sparkles,
  Activity,
  Droplets,
  Utensils,
  Sun,
};

export default function ServiceCard({ service }) {
  const { lang, t } = useLanguage();
  const Icon = ICON_MAP[service.iconName] || Leaf;

  const whatsappMsg =
    lang === 'hi'
      ? `नमस्ते आरोग्य धारा, मुझे "${service.name.hi} (${service.name.en})" सेवा के बारे में जानकारी और समय की पूछताछ करनी है।`
      : `Namaste Aarogya Dhara, I would like to enquire about ${service.name.en} (${service.name.hi}).`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5DEC9] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      {/* Service Image */}
      <Link
        to={`/services/${service.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#EEF3EF]"
      >
        <img
          src={service.image.src}
          alt={service.image.alt[lang]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3.5 top-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#1B4332] shadow-xs backdrop-blur-sm">
          <Icon className="h-5 w-5 text-[#2D6A4F]" aria-hidden="true" />
        </span>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div>
          <h3 className="text-2xl font-semibold text-[#1B4332]">
            <Link
              to={`/services/${service.slug}`}
              className="transition-colors hover:text-[#2D6A4F]"
            >
              {service.name[lang]}
            </Link>
          </h3>
          <p className="mt-0.5 text-sm font-medium text-[#2D6A4F]">
            {lang === 'en' ? service.name.hi : service.name.en}
          </p>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#525E56]">
          {service.shortDescription[lang]}
        </p>

        {/* Card Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5DEC9]/70 pt-4">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] transition-colors hover:text-[#2D6A4F]"
          >
            <span>{t.common.learnMore}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <a
            href={buildWhatsAppUrl(whatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2D6A4F]/25 bg-[#EEF3EF] px-3.5 py-1.5 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.enquireNow}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
