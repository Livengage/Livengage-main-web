'use client';

import { Suspense, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, ChevronDown, MessageCircle, Send } from 'lucide-react';
import {
  normalizeAppParameter,
  trackAgentFormSubmit,
  trackEvent,
  trackFormStart,
  trackHostFormSubmit,
} from '@/lib/analytics';
import {
  getPreselectedApp,
  SUPPORTED_APP_OPTIONS,
  SupportedAppOption,
} from '@/lib/apps';
import {
  extractIndianMobileDigits,
  isValidOptionalEmail,
  validateIndianWhatsApp,
} from '@/lib/validation';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { useI18n } from '@/lib/i18n';

interface ContactFormProps {
  title?: string;
  buttonText?: string;
  apiRoute?: string;
  defaultApp?: string;
}

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/official.livengage@gmail.com';
const CC_ADMIN_EMAIL = 'support@livengage.com';

const ENQUIRY_TYPES = [
  'Become an Agent',
  'Become a Host',
  'Vone App',
  'Chill Chat App',
  'Livestream',
  'Partnership',
  'General Enquiry',
  'Technical Support',
  'Other',
] as const;

interface ContactFormState {
  name: string;
  phoneNumber: string;
  email: string;
  city: string;
  enquiryType: string;
  appName: string;
  message: string;
  website: string; // honeypot
}

function ContactFormInner({
  title,
  buttonText,
  apiRoute = '/api/contact',
  defaultApp = '',
}: ContactFormProps) {
  const { locale, t } = useI18n();
  const searchParams = useSearchParams();
  const urlAppParam = searchParams.get('app');

  const resolvedDefaultApp = getPreselectedApp({
    queryApp: urlAppParam,
    explicitApp: defaultApp,
  });

  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    phoneNumber: '',
    email: '',
    city: '',
    enquiryType:
      resolvedDefaultApp === 'Vone'
        ? 'Vone App'
        : resolvedDefaultApp === 'Chill Chat'
        ? 'Chill Chat App'
        : resolvedDefaultApp === 'Livestream'
        ? 'Livestream'
        : '',
    appName: resolvedDefaultApp,
    message: '',
    website: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedApp, setSubmittedApp] = useState('');

  const isSubmittingRef = useRef(false);
  const hasTrackedStartRef = useRef(false);

  const handleFirstInteraction = () => {
    if (hasTrackedStartRef.current) return;
    hasTrackedStartRef.current = true;
    trackFormStart({
      formType: 'contact',
      app: formData.appName || resolvedDefaultApp || 'general',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    handleFirstInteraction();
    const { name, value } = e.target;

    if (name === 'phoneNumber') {
      const digitsOnly = extractIndianMobileDigits(value).slice(0, 10);
      setFormData((prev) => ({ ...prev, phoneNumber: digitsOnly }));
      setFieldErrors((prev) => ({ ...prev, phoneNumber: '' }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateAll = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) {
      errors.name = t('validation.nameRequired');
    }

    const phoneCheck = validateIndianWhatsApp(formData.phoneNumber);
    if (!phoneCheck.valid) {
      errors.phoneNumber = t('validation.whatsappInvalid');
    }

    if (formData.email.trim() && !isValidOptionalEmail(formData.email.trim())) {
      errors.email = t('validation.emailInvalid');
    }

    if (!formData.city.trim()) {
      errors.city = t('validation.cityRequired');
    }

    if (!formData.enquiryType.trim()) {
      errors.enquiryType = t('validation.enquiryTypeRequired');
    }

    if (!formData.message.trim()) {
      errors.message = t('validation.messageRequired');
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || status === 'loading') return;

    if (!validateAll()) {
      setStatus('error');
      setErrorMessage(t('validation.fixRequiredFields'));
      return;
    }

    isSubmittingRef.current = true;
    setStatus('loading');
    setErrorMessage('');

    const digits = extractIndianMobileDigits(formData.phoneNumber);
    const trimmed = {
      name: formData.name.trim(),
      phoneNumber: `+91 ${digits}`,
      email: formData.email.trim(),
      city: formData.city.trim(),
      enquiryType: formData.enquiryType.trim(),
      appName: formData.appName || 'Not Sure',
      message: formData.message.trim(),
      country: 'India',
      language: locale,
      website: formData.website,
    };

    try {
      const apiRes = await fetch(apiRoute, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trimmed),
      });
      const apiData = await apiRes.json().catch(() => null);

      if (!apiRes.ok && apiRes.status >= 400 && apiRes.status < 500) {
        setStatus('error');
        setErrorMessage(
          apiData?.message || apiData?.error || t('validation.fixRequiredFields')
        );
        return;
      }

      const crmSaved = Boolean(apiRes.ok && (apiData?.strapiSaved || apiData?.crmSaved));
      let emailDelivered = Boolean(apiRes.ok && apiData?.emailSent);

      if (!emailDelivered) {
        const fsRes = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmed.name,
            phoneNumber: trimmed.phoneNumber,
            email: trimmed.email || 'Not provided',
            city: trimmed.city,
            enquiryType: trimmed.enquiryType,
            country: trimmed.country,
            appName: trimmed.appName,
            message: trimmed.message,
            _cc: CC_ADMIN_EMAIL,
            ...(trimmed.email ? { _replyto: trimmed.email } : {}),
            _subject: `New Contact Inquiry (${trimmed.enquiryType}): ${trimmed.name} - Livengage`,
            _template: 'table',
            _captcha: 'false',
          }),
        }).catch(() => null);

        if (fsRes?.ok) {
          const fsJson = await fsRes.json().catch(() => null);
          emailDelivered = Boolean(
            fsJson?.success === true || fsJson?.success === 'true'
          );
        }
      }

      if (!crmSaved && !emailDelivered) {
        setStatus('error');
        setErrorMessage(t('validation.submitError'));
        return;
      }

      if (trimmed.enquiryType === 'Become a Host') {
        trackHostFormSubmit({
          app: trimmed.appName,
          city: trimmed.city,
          country: 'India',
        });
      } else if (trimmed.enquiryType === 'Become an Agent') {
        trackAgentFormSubmit({
          app: trimmed.appName,
          city: trimmed.city,
          country: 'India',
        });
      } else {
        trackEvent('registration_submit', {
          app: normalizeAppParameter(trimmed.appName),
          registration_type: 'contact',
          enquiry_type: trimmed.enquiryType,
          city: trimmed.city,
          category: 'Lead Generation',
        });
      }

      setSubmittedApp(trimmed.appName);
      setStatus('success');
      setFormData({
        name: '',
        phoneNumber: '',
        email: '',
        city: '',
        enquiryType: '',
        appName: resolvedDefaultApp,
        message: '',
        website: '',
      });
      hasTrackedStartRef.current = false;
    } catch {
      setStatus('error');
      setErrorMessage(t('validation.networkError'));
    } finally {
      isSubmittingRef.current = false;
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-surface dark:bg-[#1F0233] border border-outline-variant/20 dark:border-white/10 p-6 md:p-14 rounded-[28px] shadow-xl text-center flex flex-col items-center justify-center min-h-[380px]">
        <div className="w-20 h-20 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" aria-hidden="true" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold mb-3 text-on-surface dark:text-white">
          {t('forms.successHeadingContact')}
        </h2>
        <p className="text-on-surface-variant dark:text-[#E2E8F0] mb-6 max-w-md mx-auto text-base leading-relaxed">
          {t('forms.successMessage')}
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto justify-center">
          <TrackedWhatsAppLink
            app={normalizeAppParameter(submittedApp || resolvedDefaultApp)}
            source="form_success"
            message={`Hello Livengage! I submitted a Contact enquiry${
              submittedApp && submittedApp !== 'Not Sure' ? ` (${submittedApp})` : ''
            } and would like to connect now.`}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#25D366] text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg hover:bg-[#1ebe5d] transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{t('commonButtons.whatsappChatNow')}</span>
          </TrackedWhatsAppLink>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="px-6 py-3 rounded-full border border-outline-variant/40 text-sm font-semibold text-on-surface dark:text-white hover:bg-white/5 transition-colors min-h-[48px] cursor-pointer"
          >
            {t('forms.sendAnotherInquiry')}
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full min-h-[48px] bg-white dark:bg-[#0B0114] border border-outline-variant/40 dark:border-white/15 rounded-xl px-4 py-3 text-base text-on-surface dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none';

  const getAppLabel = (opt: SupportedAppOption) => {
    const key = `forms.appOptions.${opt}`;
    const translated = t(key);
    return translated === key ? opt : translated;
  };

  const getEnquiryLabel = (type: string) => {
    const key = `forms.enquiryTypes.${type}`;
    const translated = t(key);
    return translated === key ? type : translated;
  };

  return (
    <div
      id="apply"
      className="bg-surface dark:bg-[#1F0233] border border-outline-variant/20 dark:border-white/10 p-6 md:p-12 rounded-[28px] shadow-xl scroll-mt-24"
    >
      <h2 className="text-2xl md:text-3xl font-extrabold mb-3 text-on-surface dark:text-white">
        {title || t('forms.contactTitle')}
      </h2>
      <p className="text-on-surface-variant dark:text-[#E2E8F0] text-sm md:text-base mb-7">
        {t('forms.contactSubtitle')}
      </p>

      {status === 'error' && errorMessage && (
        <div
          role="alert"
          className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-600 dark:text-red-300 text-sm font-medium"
        >
          {errorMessage}
        </div>
      )}

      <form className="space-y-5" onSubmit={handleSubmit} noValidate>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={formData.website}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0]"
            >
              {t('forms.fullNameLabel')} <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t('forms.contactNamePlaceholder')}
              className={inputBase}
            />
            {fieldErrors.name && (
              <p className="text-xs text-red-500 font-medium">{fieldErrors.name}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0]"
            >
              {t('forms.whatsappLabel')} <span className="text-red-500">*</span>
            </label>
            <div className="flex items-stretch">
              <span className="inline-flex items-center px-3.5 rounded-l-xl bg-surface-container dark:bg-white/10 border border-r-0 border-outline-variant/40 dark:border-white/15 text-base font-bold text-on-surface dark:text-white select-none">
                +91
              </span>
              <input
                id="contact-phone"
                name="phoneNumber"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                required
                value={formData.phoneNumber}
                onChange={handleChange}
                placeholder={t('forms.whatsappPlaceholder')}
                className="w-full min-h-[48px] bg-white dark:bg-[#0B0114] border border-outline-variant/40 dark:border-white/15 rounded-r-xl px-4 py-3 text-base text-on-surface dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
              />
            </div>
            {fieldErrors.phoneNumber && (
              <p className="text-xs text-red-500 font-medium">{fieldErrors.phoneNumber}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0]"
            >
              {t('forms.emailLabel')}{' '}
              <span className="text-xs font-normal opacity-75">{t('forms.optionalTag')}</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t('forms.emailPlaceholder')}
              className={inputBase}
            />
            {fieldErrors.email && (
              <p className="text-xs text-red-500 font-medium">{fieldErrors.email}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-city"
              className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0]"
            >
              {t('forms.cityLabel')} <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-city"
              name="city"
              type="text"
              required
              autoComplete="address-level2"
              value={formData.city}
              onChange={handleChange}
              placeholder={t('forms.cityPlaceholder')}
              className={inputBase}
            />
            {fieldErrors.city && (
              <p className="text-xs text-red-500 font-medium">{fieldErrors.city}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-enquiry-type"
              className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0]"
            >
              {t('forms.enquiryTypeLabel')} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                id="contact-enquiry-type"
                name="enquiryType"
                required
                value={formData.enquiryType}
                onChange={handleChange}
                className={`${inputBase} appearance-none cursor-pointer pr-10`}
              >
                <option value="">{t('forms.enquiryTypePlaceholder')}</option>
                {ENQUIRY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {getEnquiryLabel(type)}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-on-surface-variant dark:text-gray-400">
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
            {fieldErrors.enquiryType && (
              <p className="text-xs text-red-500 font-medium">{fieldErrors.enquiryType}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-app-name"
              className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0]"
            >
              {t('forms.appNameLabel')}{' '}
              <span className="text-xs font-normal opacity-75">{t('forms.optionalTag')}</span>
            </label>
            <div className="relative">
              <select
                id="contact-app-name"
                name="appName"
                value={formData.appName}
                onChange={handleChange}
                className={`${inputBase} appearance-none cursor-pointer pr-10`}
              >
                <option value="">{t('forms.appNamePlaceholder')}</option>
                {SUPPORTED_APP_OPTIONS.map((appOpt) => (
                  <option key={appOpt} value={appOpt}>
                    {getAppLabel(appOpt)}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-on-surface-variant dark:text-gray-400">
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0]"
          >
            {t('forms.messageLabel')} <span className="text-red-500">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            className={`${inputBase} resize-y min-h-[120px]`}
            placeholder={t('forms.contactMessagePlaceholder')}
            rows={4}
          />
          {fieldErrors.message && (
            <p className="text-xs text-red-500 font-medium">{fieldErrors.message}</p>
          )}
        </div>

        <p className="text-xs text-on-surface-variant dark:text-[#CBD5E1] leading-relaxed">
          {t('forms.contactDisclaimer')}
        </p>

        <button
          className={`btn-gradient w-full md:w-auto min-h-[52px] px-10 py-3.5 text-white rounded-full font-bold text-base md:text-lg flex items-center justify-center gap-2 group transition-all shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
            status === 'loading' ? 'opacity-70 cursor-not-allowed' : ''
          }`}
          type="submit"
          disabled={status === 'loading'}
        >
          <span>
            {status === 'loading'
              ? t('commonButtons.submitting')
              : buttonText || t('commonButtons.submit')}
          </span>
          {status !== 'loading' && (
            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          )}
        </button>
      </form>
    </div>
  );
}

export function ContactForm(props: ContactFormProps) {
  return (
    <Suspense
      fallback={
        <div className="bg-surface dark:bg-[#1F0233] border border-outline-variant/20 dark:border-white/10 p-6 md:p-12 rounded-[28px] shadow-xl min-h-[420px] animate-pulse" />
      }
    >
      <ContactFormInner {...props} />
    </Suspense>
  );
}
