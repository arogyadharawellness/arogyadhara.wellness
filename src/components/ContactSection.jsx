import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildTelUrl, SITE_INFO } from '../data/siteInfo';
import WhatsAppButton from './WhatsAppButton';

export default function ContactSection({ showMap = true }) {
  const { lang, t } = useLanguage();

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Info Cards */}
      <div className={`space-y-5 ${showMap ? 'lg:col-span-5' : 'lg:col-span-12'}`}>
        {/* Address Card */}
        <div className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-xs">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3EF] text-[#1B4332]">
              <MapPin className="h-5 w-5 text-[#2D6A4F]" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-semibold text-[#1B4332]">
                {SITE_INFO.brandName[lang]}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#525E56]">
                {SITE_INFO.address[lang]}
              </p>
              <a
                href={SITE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D6A4F] transition-colors hover:text-[#1B4332]"
              >
                <span>{t.contactPage.openInMaps}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Phone & WhatsApp Card */}
        <div className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-xs">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF3EF] text-[#1B4332]">
              <Phone className="h-5 w-5 text-[#2D6A4F]" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2D6A4F]">
                {lang === 'hi' ? 'संपर्क नंबर' : 'Direct Phone & WhatsApp'}
              </p>
              <a
                href={buildTelUrl()}
                className="mt-1 block text-2xl font-bold text-[#1B4332] transition-colors hover:text-[#2D6A4F]"
              >
                {SITE_INFO.phone}
              </a>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <a
                  href={buildTelUrl()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.callNow}</span>
                </a>
                <WhatsAppButton />
              </div>
            </div>
          </div>
        </div>

        {/* Sample Timings Card */}
        <div className="rounded-2xl border border-[#E5DEC9] bg-white p-6 shadow-xs">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3EFE6] text-[#1B4332]">
              <Clock className="h-5 w-5 text-[#B59449]" aria-hidden="true" />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-[#1B4332]">
                  {t.contactPage.timingsTitle}
                </h3>
                <span className="rounded-full bg-[#F3EFE6] px-2.5 py-0.5 text-[11px] font-semibold text-[#1B4332]">
                  {lang === 'hi' ? 'सैंपल समय' : 'Sample Hours'}
                </span>
              </div>
              <dl className="mt-3 space-y-2 text-sm">
                {SITE_INFO.timings.schedule.map((row) => (
                  <div
                    key={row.days.en}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5DEC9]/60 pb-2 last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[#525E56]">{row.days[lang]}</dt>
                    <dd className="font-semibold text-[#1B4332]">
                      {typeof row.hours === 'string' ? row.hours : row.hours[lang]}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs text-[#525E56]">
                {SITE_INFO.timings.isSampleNotice[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Embed */}
      {showMap && (
        <div className="lg:col-span-7">
          <div className="h-full min-h-[340px] overflow-hidden rounded-3xl border border-[#E5DEC9] bg-white shadow-xs">
            <iframe
              title={t.contactPage.mapTitle}
              src={SITE_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
