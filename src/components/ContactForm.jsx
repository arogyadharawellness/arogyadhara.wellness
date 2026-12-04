import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../data/siteInfo';
import { submitContactMessage, validateMobile } from '../services/enquiryService';

export default function ContactForm() {
  const { lang, t } = useLanguage();
  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = t.forms.validation.nameRequired;
    }
    if (!validateMobile(form.mobile)) {
      next.mobile = t.forms.validation.mobileInvalid;
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      next.message = t.forms.validation.messageRequired;
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      await submitContactMessage(form);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? `नमस्ते आरोग्य धारा, मेरा नाम ${form.fullName} (${form.mobile}) है। संदेश: ${form.message}`
      : `Namaste Aarogya Dhara, I am ${form.fullName} (${form.mobile}). Message: ${form.message}`
  );

  if (status === 'success') {
    return (
      <div className="rounded-3xl border border-[#2D6A4F]/30 bg-white p-7 shadow-sm sm:p-9">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF3EF] text-[#2D6A4F]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-2xl font-bold text-[#1B4332]">
              {t.forms.contactSuccessTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525E56]">
              {t.forms.contactSuccessNote}
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2D6A4F]"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            <span>{t.forms.sendViaWhatsapp}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setForm({ fullName: '', mobile: '', message: '' });
            }}
            className="inline-flex items-center rounded-full border border-[#E5DEC9] bg-white px-5 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F3EFE6]"
          >
            {t.forms.submitAnother}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#E5DEC9] bg-white p-7 shadow-sm sm:p-9"
    >
      <div className="mb-6">
        <span className="inline-flex items-center rounded-full bg-[#F3EFE6] px-3 py-1 text-xs font-semibold text-[#1B4332]">
          {t.common.sampleNoticeBadge}
        </span>
        <h3 className="mt-3 text-2xl font-bold text-[#1B4332] sm:text-3xl">
          {t.forms.contactTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#525E56]">
          {t.forms.contactSubtitle}
        </p>
      </div>

      {status === 'error' && Object.keys(errors).length > 0 && (
        <div
          role="alert"
          className="mb-5 flex items-center gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t.forms.validation.genericError}</span>
        </div>
      )}

      <div className="space-y-5">
        <div>
          <label
            htmlFor="contact-fullName"
            className="block text-sm font-semibold text-[#1B4332]"
          >
            {t.forms.fullName} <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange('fullName')}
            placeholder={t.forms.fullNamePlaceholder}
            className={`mt-1.5 w-full rounded-xl border bg-[#F9FAF8] px-4 py-3 text-sm text-[#1E2420] outline-none transition focus:bg-white focus:ring-2 ${
              errors.fullName
                ? 'border-red-400 focus:ring-red-200'
                : 'border-[#E5DEC9] focus:border-[#2D6A4F] focus:ring-[#2D6A4F]/20'
            }`}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-sm font-semibold text-[#1B4332]"
          >
            {t.forms.mobile} <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-mobile"
            type="tel"
            inputMode="numeric"
            value={form.mobile}
            onChange={handleChange('mobile')}
            placeholder={t.forms.mobilePlaceholder}
            className={`mt-1.5 w-full rounded-xl border bg-[#F9FAF8] px-4 py-3 text-sm text-[#1E2420] outline-none transition focus:bg-white focus:ring-2 ${
              errors.mobile
                ? 'border-red-400 focus:ring-red-200'
                : 'border-[#E5DEC9] focus:border-[#2D6A4F] focus:ring-[#2D6A4F]/20'
            }`}
          />
          {errors.mobile && (
            <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-[#1B4332]"
          >
            {t.forms.messageRequired} <span className="text-red-600">*</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={form.message}
            onChange={handleChange('message')}
            placeholder={t.forms.messagePlaceholder}
            className={`mt-1.5 w-full rounded-xl border bg-[#F9FAF8] px-4 py-3 text-sm text-[#1E2420] outline-none transition focus:bg-white focus:ring-2 ${
              errors.message
                ? 'border-red-400 focus:ring-red-200'
                : 'border-[#E5DEC9] focus:border-[#2D6A4F] focus:ring-[#2D6A4F]/20'
            }`}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#2D6A4F] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{t.forms.submitting}</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{t.forms.submitContact}</span>
          </>
        )}
      </button>
    </form>
  );
}
