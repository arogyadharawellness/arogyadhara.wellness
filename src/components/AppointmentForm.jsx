import { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES_DATA } from '../data/servicesData';
import { buildWhatsAppUrl } from '../data/siteInfo';
import {
  isDateNotInPast,
  submitAppointmentEnquiry,
  validateMobile,
} from '../services/enquiryService';

export default function AppointmentForm({ defaultService = '' }) {
  const { lang, t } = useLanguage();
  const todayStr = new Date().toISOString().split('T')[0];

  const [form, setForm] = useState({
    fullName: '',
    mobile: '',
    service: defaultService,
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [submissionResult, setSubmissionResult] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = t.forms.validation.nameRequired;
    }
    if (!validateMobile(form.mobile)) {
      nextErrors.mobile = t.forms.validation.mobileInvalid;
    }
    if (!form.service) {
      nextErrors.service = t.forms.validation.serviceRequired;
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = t.forms.validation.dateRequired;
    } else if (!isDateNotInPast(form.preferredDate)) {
      nextErrors.preferredDate = t.forms.validation.datePast;
    }
    if (!form.preferredTime) {
      nextErrors.preferredTime = t.forms.validation.timeRequired;
    }
    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setStatus('loading');
    try {
      const result = await submitAppointmentEnquiry(form);
      setSubmissionResult(result);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const selectedServiceObj = SERVICES_DATA.find((s) => s.slug === form.service);
  const selectedServiceLabel = selectedServiceObj
    ? `${selectedServiceObj.name.en} (${selectedServiceObj.name.hi})`
    : form.service;

  const whatsappSummaryUrl = buildWhatsAppUrl(
    lang === 'hi'
      ? `नमस्ते आरोग्य धारा, मैंने वेबसाइट पर अपॉइंटमेंट पूछताछ भरी है:\nनाम: ${form.fullName}\nमोबाइल: ${form.mobile}\nसेवा: ${selectedServiceLabel}\nतिथि: ${form.preferredDate}\nसमय: ${form.preferredTime}${form.message ? `\nसंदेश: ${form.message}` : ''}`
      : `Namaste Aarogya Dhara, I would like to request an appointment enquiry:\nName: ${form.fullName}\nMobile: ${form.mobile}\nService: ${selectedServiceLabel}\nPreferred Date: ${form.preferredDate}\nPreferred Time: ${form.preferredTime}${form.message ? `\nMessage: ${form.message}` : ''}`
  );

  if (status === 'success' && submissionResult) {
    return (
      <div className="rounded-3xl border border-[#2D6A4F]/30 bg-white p-7 shadow-sm sm:p-9">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF3EF] text-[#1B4332]">
            <CheckCircle2 className="h-6 w-6 text-[#2D6A4F]" aria-hidden="true" />
          </span>
          <div>
            <span className="inline-block rounded-full bg-[#F3EFE6] px-3 py-0.5 text-xs font-semibold text-[#1B4332]">
              {submissionResult.referenceCode}
            </span>
            <h3 className="mt-2 text-2xl font-bold text-[#1B4332]">
              {t.forms.successTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#525E56]">
              {t.forms.successNote}
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-3 rounded-2xl border border-[#E5DEC9] bg-[#F9FAF8] p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#525E56]">{t.forms.fullName}</dt>
            <dd className="font-semibold text-[#1B4332]">{form.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#525E56]">{t.forms.mobile}</dt>
            <dd className="font-semibold text-[#1B4332]">{form.mobile}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#525E56]">{t.forms.service}</dt>
            <dd className="font-semibold text-[#1B4332]">{selectedServiceLabel}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#525E56]">
              {t.forms.preferredDate} & {t.forms.preferredTime}
            </dt>
            <dd className="font-semibold text-[#1B4332]">
              {form.preferredDate} • {form.preferredTime}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappSummaryUrl}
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
              setSubmissionResult(null);
              setForm({
                fullName: '',
                mobile: '',
                service: defaultService,
                preferredDate: '',
                preferredTime: '',
                message: '',
              });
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
          {t.forms.appointmentTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#525E56]">
          {t.forms.appointmentSubtitle}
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

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="appt-fullName"
            className="block text-sm font-semibold text-[#1B4332]"
          >
            {t.forms.fullName} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-fullName"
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

        {/* Mobile */}
        <div>
          <label
            htmlFor="appt-mobile"
            className="block text-sm font-semibold text-[#1B4332]"
          >
            {t.forms.mobile} <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-mobile"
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

        {/* Select Service */}
        <div className="sm:col-span-2">
          <label
            htmlFor="appt-service"
            className="block text-sm font-semibold text-[#1B4332]"
          >
            {t.forms.service} <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-service"
            value={form.service}
            onChange={handleChange('service')}
            className={`mt-1.5 w-full rounded-xl border bg-[#F9FAF8] px-4 py-3 text-sm text-[#1E2420] outline-none transition focus:bg-white focus:ring-2 ${
              errors.service
                ? 'border-red-400 focus:ring-red-200'
                : 'border-[#E5DEC9] focus:border-[#2D6A4F] focus:ring-[#2D6A4F]/20'
            }`}
          >
            <option value="">{t.forms.servicePlaceholder}</option>
            {SERVICES_DATA.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name[lang]} ({lang === 'en' ? s.name.hi : s.name.en})
              </option>
            ))}
          </select>
          {errors.service && (
            <p className="mt-1 text-xs text-red-600">{errors.service}</p>
          )}
        </div>

        {/* Preferred Date */}
        <div>
          <label
            htmlFor="appt-date"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#1B4332]"
          >
            <Calendar className="h-4 w-4 text-[#2D6A4F]" aria-hidden="true" />
            <span>
              {t.forms.preferredDate} <span className="text-red-600">*</span>
            </span>
          </label>
          <input
            id="appt-date"
            type="date"
            min={todayStr}
            value={form.preferredDate}
            onChange={handleChange('preferredDate')}
            className={`mt-1.5 w-full rounded-xl border bg-[#F9FAF8] px-4 py-3 text-sm text-[#1E2420] outline-none transition focus:bg-white focus:ring-2 ${
              errors.preferredDate
                ? 'border-red-400 focus:ring-red-200'
                : 'border-[#E5DEC9] focus:border-[#2D6A4F] focus:ring-[#2D6A4F]/20'
            }`}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label
            htmlFor="appt-time"
            className="flex items-center gap-1.5 text-sm font-semibold text-[#1B4332]"
          >
            <Clock className="h-4 w-4 text-[#2D6A4F]" aria-hidden="true" />
            <span>
              {t.forms.preferredTime} <span className="text-red-600">*</span>
            </span>
          </label>
          <select
            id="appt-time"
            value={form.preferredTime}
            onChange={handleChange('preferredTime')}
            className={`mt-1.5 w-full rounded-xl border bg-[#F9FAF8] px-4 py-3 text-sm text-[#1E2420] outline-none transition focus:bg-white focus:ring-2 ${
              errors.preferredTime
                ? 'border-red-400 focus:ring-red-200'
                : 'border-[#E5DEC9] focus:border-[#2D6A4F] focus:ring-[#2D6A4F]/20'
            }`}
          >
            <option value="">{t.forms.timePlaceholder}</option>
            {t.forms.timeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime && (
            <p className="mt-1 text-xs text-red-600">{errors.preferredTime}</p>
          )}
        </div>

        {/* Optional Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="appt-message"
            className="block text-sm font-semibold text-[#1B4332]"
          >
            {t.forms.message}
          </label>
          <textarea
            id="appt-message"
            rows={3}
            value={form.message}
            onChange={handleChange('message')}
            placeholder={t.forms.messagePlaceholder}
            className="mt-1.5 w-full rounded-xl border border-[#E5DEC9] bg-[#F9FAF8] px-4 py-3 text-sm text-[#1E2420] outline-none transition focus:border-[#2D6A4F] focus:bg-white focus:ring-2 focus:ring-[#2D6A4F]/20"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B4332] px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#2D6A4F] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{t.forms.submitting}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t.forms.submitAppointment}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
