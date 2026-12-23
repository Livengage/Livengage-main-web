'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { CheckCircle2, ChevronDown, MessageCircle, Send, Sparkles } from 'lucide-react';
import {
  trackAgentFormSubmit,
  trackFormStart,
  trackHostFormSubmit,
} from '@/lib/analytics';
import {
  getPreselectedApp,
  SUPPORTED_APP_OPTIONS,
  SupportedAppOption,
} from '@/lib/apps';
import { validateIndianWhatsApp, isValidOptionalEmail } from '@/lib/validation';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { useI18n } from '@/lib/i18n';

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/official.livengage@gmail.com';
const CC_ADMIN_EMAIL = 'support@livengage.com';

export interface QuickApplicationFormProps {
  id?: string;
  mode: 'agent' | 'host';
  title?: string;
  subtitle?: string;
  defaultApp?: string;
  isHindi?: boolean;
  className?: string;
}

function QuickApplicationFormInner({
  id = 'apply',
  mode,
  title,
  subtitle,
  defaultApp,
  className = '',
}: QuickApplicationFormProps) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryApp = searchParams?.get('app');

  const resolvedInitialApp = getPreselectedApp({
    explicitApp: defaultApp,
    pathname,
    queryApp,
  });

  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [city, setCity] = useState('');
  const [appName, setAppName] = useState<SupportedAppOption | ''>(resolvedInitialApp);
  const [showMoreDetails, setShowMoreDetails] = useState(false);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    phoneNumber?: string;
    city?: string;
    email?: string;
  }>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const formStartedRef = useRef(false);
  const isSubmittingRef = useRef(false);
  const userChangedAppRef = useRef(false);

  useEffect(() => {
    if (!userChangedAppRef.current && resolvedInitialApp) {
      setAppName(resolvedInitialApp);
    }
  }, [resolvedInitialApp]);

  const handleFirstInteraction = () => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackFormStart({ formType: mode, app: appName || 'general' });
    }
  };

  const apiRoute = mode === 'agent' ? '/api/agent-application' : '/api/host-application';

  const resolvedTitle =
    title || (mode === 'agent' ? t('forms.agentTitle') : t('forms.hostTitle'));

  const resolvedSubtitle = subtitle || t('forms.quickSubtitle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    const trimmedName = name.trim();
    const trimmedCity = city.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const phoneCheck = validateIndianWhatsApp(phoneNumber);

    const nextErrors: typeof fieldErrors = {};
    if (!trimmedName) {
      nextErrors.name = t('validation.nameRequired');
    }
    if (!phoneCheck.valid) {
      nextErrors.phoneNumber = t('validation.whatsappInvalid');
    }
    if (!trimmedCity) {
      nextErrors.city = t('validation.cityRequired');
    }
    if (trimmedEmail && !isValidOptionalEmail(trimmedEmail)) {
      nextErrors.email = t('validation.emailInvalid');
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setStatus('error');
      setSubmitError(t('validation.fixRequiredFields'));
      return;
    }

    setFieldErrors({});
    setSubmitError('');
    setStatus('loading');
    isSubmittingRef.current = true;

    const chosenApp = appName || 'Not Sure';

    try {
      const apiRes = await fetch(apiRoute, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          phoneNumber: phoneCheck.digits,
          city: trimmedCity,
          country: 'India',
          appName: chosenApp,
          email: trimmedEmail,
          message: trimmedMessage,
          language: locale,
          website,
        }),
      });

      const apiData = await apiRes.json().catch(() => null);

      if (!apiRes.ok && apiRes.status >= 400 && apiRes.status < 500) {
        setStatus('error');
        setSubmitError(apiData?.message || t('validation.fixRequiredFields'));
        return;
      }

      const crmSaved = Boolean(apiRes.ok && apiData?.strapiSaved);
      let emailDelivered = Boolean(apiRes.ok && apiData?.emailSent);

      if (!emailDelivered) {
        try {
          const emailRes = await fetch(FORMSUBMIT_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: trimmedName,
              whatsapp: phoneCheck.formatted,
              city: trimmedCity,
              country: 'India',
              appName: chosenApp,
              applicationType: mode === 'agent' ? 'Become an Agent' : 'Become a Host',
              email: trimmedEmail || 'Not provided',
              message: trimmedMessage || 'Quick application submitted',
              _cc: CC_ADMIN_EMAIL,
              ...(trimmedEmail ? { _replyto: trimmedEmail } : {}),
              _subject: `New ${mode === 'agent' ? 'Agent' : 'Host'} Application (${chosenApp}): ${trimmedName}`,
              _template: 'table',
              _captcha: 'false',
            }),
          });
          const emailJson = await emailRes.json().catch(() => null);
          emailDelivered = Boolean(
            emailRes.ok && (emailJson?.success === true || emailJson?.success === 'true')
          );
        } catch {
          // Handled below via crmSaved / emailDelivered check
        }
      }

      if (crmSaved || emailDelivered) {
        if (mode === 'agent') {
          trackAgentFormSubmit({
            app: chosenApp,
            city: trimmedCity,
            country: 'India',
          });
        } else {
          trackHostFormSubmit({
            app: chosenApp,
            city: trimmedCity,
            country: 'India',
          });
        }

        setStatus('success');
        setName('');
        setPhoneNumber('');
        setCity('');
        setEmail('');
        setMessage('');
        setShowMoreDetails(false);
        userChangedAppRef.current = false;
      } else {
        setStatus('error');
        setSubmitError(apiData?.message || t('validation.submitError'));
      }
    } catch {
      setStatus('error');
      setSubmitError(t('validation.networkError'));
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const getAppLabel = (opt: SupportedAppOption) => {
    const key = `forms.appOptions.${opt}`;
    const translated = t(key);
    return translated === key ? opt : translated;
  };

  return (
    <div
      id={id}
      className={`scroll-mt-28 bg-surface dark:bg-[#1F0233] border border-outline-variant/30 dark:border-white/15 p-6 md:p-8 rounded-[28px] shadow-2xl ${className}`}
    >
      {status === 'success' ? (
        <div className="text-center flex flex-col items-center justify-center py-8 px-2 space-y-5">
          <div className="w-16 h-16 bg-green-500/15 border border-green-500/30 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-green-500" aria-hidden="true" />
          </div>
          <h3 className="text-2xl font-extrabold text-on-surface dark:text-white leading-snug">
            {t('forms.successHeadingAgent')}
          </h3>
          <p className="text-base text-on-surface-variant dark:text-[#E2E8F0] max-w-md leading-relaxed">
            {t('forms.successMessage')}
          </p>

          <TrackedWhatsAppLink
            app={appName || 'general'}
            source="form_success"
            message={`Hello Livengage! I just submitted my ${mode === 'agent' ? 'Agent' : 'Host'} application${appName ? ` (${appName})` : ''}.`}
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-lg transition-colors min-h-[48px]"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            <span>{t('commonButtons.whatsappChatNow')}</span>
          </TrackedWhatsAppLink>

          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              formStartedRef.current = false;
            }}
            className="text-sm font-semibold text-primary dark:text-[#D2BBFF] hover:underline cursor-pointer pt-2"
          >
            {t('forms.sendAnother')}
          </button>
        </div>
      ) : (
        <>
          <div className="mb-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-on-surface dark:text-white leading-tight">
              {resolvedTitle}
            </h2>
            <p className="text-sm md:text-base text-on-surface-variant dark:text-[#CBD5E1] mt-2 leading-relaxed">
              {resolvedSubtitle}
            </p>
            {appName && (
              <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary dark:text-[#D2BBFF] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t('forms.preselectedNotice', { app: getAppLabel(appName) })}</span>
              </div>
            )}
          </div>

          {status === 'error' && submitError && (
            <div
              role="alert"
              className="mb-5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-300 text-sm font-medium"
            >
              {submitError}
            </div>
          )}

          <form
            data-application-form="true"
            className="space-y-4"
            onSubmit={handleSubmit}
            noValidate
          >
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {/* 1. Full Name */}
            <div className="space-y-1.5">
              <label
                htmlFor={`${id}-name`}
                className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0] px-1"
              >
                {t('forms.fullNameLabel')} <span className="text-red-500">*</span>
              </label>
              <input
                id={`${id}-name`}
                name="name"
                type="text"
                required
                value={name}
                onFocus={handleFirstInteraction}
                onChange={(e) => {
                  handleFirstInteraction();
                  setName(e.target.value);
                  if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder={t('forms.fullNamePlaceholder')}
                className="w-full min-h-[48px] bg-white dark:bg-[#0B0114] border border-outline-variant/50 dark:border-white/20 rounded-xl px-4 py-3 text-base text-on-surface dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
              />
              {fieldErrors.name && (
                <p className="text-xs font-semibold text-red-600 dark:text-red-400 px-1">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            {/* 2. WhatsApp Number (+91 default + 10-digit Indian validation) */}
            <div className="space-y-1.5">
              <label
                htmlFor={`${id}-phone`}
                className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0] px-1"
              >
                {t('forms.whatsappLabel')} <span className="text-red-500">*</span>
              </label>
              <div className="flex items-stretch rounded-xl overflow-hidden border border-outline-variant/50 dark:border-white/20 bg-white dark:bg-[#0B0114] focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
                <span className="inline-flex items-center px-3.5 min-h-[48px] bg-surface-container dark:bg-white/10 text-on-surface dark:text-white font-bold text-base border-r border-outline-variant/40 dark:border-white/15 select-none">
                  +91
                </span>
                <input
                  id={`${id}-phone`}
                  name="phoneNumber"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  required
                  value={phoneNumber}
                  onFocus={handleFirstInteraction}
                  onChange={(e) => {
                    handleFirstInteraction();
                    setPhoneNumber(e.target.value);
                    if (fieldErrors.phoneNumber) {
                      setFieldErrors((prev) => ({ ...prev, phoneNumber: undefined }));
                    }
                  }}
                  placeholder={t('forms.whatsappPlaceholder')}
                  className="w-full min-h-[48px] bg-transparent px-4 py-3 text-base text-on-surface dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none"
                />
              </div>
              {fieldErrors.phoneNumber && (
                <p className="text-xs font-semibold text-red-600 dark:text-red-400 px-1">
                  {fieldErrors.phoneNumber}
                </p>
              )}
            </div>

            {/* 3. City */}
            <div className="space-y-1.5">
              <label
                htmlFor={`${id}-city`}
                className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0] px-1"
              >
                {t('forms.cityLabel')} <span className="text-red-500">*</span>
              </label>
              <input
                id={`${id}-city`}
                name="city"
                type="text"
                required
                value={city}
                onFocus={handleFirstInteraction}
                onChange={(e) => {
                  handleFirstInteraction();
                  setCity(e.target.value);
                  if (fieldErrors.city) setFieldErrors((prev) => ({ ...prev, city: undefined }));
                }}
                placeholder={t('forms.cityPlaceholder')}
                className="w-full min-h-[48px] bg-white dark:bg-[#0B0114] border border-outline-variant/50 dark:border-white/20 rounded-xl px-4 py-3 text-base text-on-surface dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
              />
              {fieldErrors.city && (
                <p className="text-xs font-semibold text-red-600 dark:text-red-400 px-1">
                  {fieldErrors.city}
                </p>
              )}
            </div>

            {/* 4. App Name (Optional unless preselected) */}
            <div className="space-y-1.5">
              <label
                htmlFor={`${id}-app`}
                className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0] px-1"
              >
                {t('forms.appNameLabel')}{' '}
                <span className="text-xs font-normal opacity-75">{t('forms.optionalTag')}</span>
              </label>
              <div className="relative">
                <select
                  id={`${id}-app`}
                  name="appName"
                  value={appName}
                  onFocus={handleFirstInteraction}
                  onChange={(e) => {
                    handleFirstInteraction();
                    userChangedAppRef.current = true;
                    setAppName(e.target.value as SupportedAppOption | '');
                  }}
                  className="w-full min-h-[48px] bg-white dark:bg-[#0B0114] border border-outline-variant/50 dark:border-white/20 rounded-xl px-4 py-3 pr-10 text-base text-on-surface dark:text-white focus:ring-2 focus:ring-primary focus:border-primary outline-none appearance-none cursor-pointer transition-all"
                >
                  <option value="">{t('forms.appNamePlaceholder')}</option>
                  {SUPPORTED_APP_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {getAppLabel(option)}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3.5 flex items-center pointer-events-none text-on-surface-variant dark:text-[#CBD5E1]">
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* More Details (Optional) Collapsible Section */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowMoreDetails((prev) => !prev)}
                aria-expanded={showMoreDetails}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary dark:text-[#D2BBFF] hover:underline cursor-pointer"
              >
                <span>{t('forms.moreDetailsToggle')}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${showMoreDetails ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {showMoreDetails && (
                <div className="mt-3 space-y-3 pt-3 border-t border-outline-variant/25 dark:border-white/10">
                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${id}-email`}
                      className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0] px-1"
                    >
                      {t('forms.emailLabel')}{' '}
                      <span className="text-xs font-normal opacity-75">{t('forms.optionalTag')}</span>
                    </label>
                    <input
                      id={`${id}-email`}
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder={t('forms.emailPlaceholder')}
                      className="w-full min-h-[48px] bg-white dark:bg-[#0B0114] border border-outline-variant/50 dark:border-white/20 rounded-xl px-4 py-3 text-base text-on-surface dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="text-xs font-semibold text-red-600 dark:text-red-400 px-1">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor={`${id}-message`}
                      className="block text-sm font-semibold text-on-surface dark:text-[#E2E8F0] px-1"
                    >
                      {t('forms.messageLabel')}{' '}
                      <span className="text-xs font-normal opacity-75">{t('forms.optionalTag')}</span>
                    </label>
                    <textarea
                      id={`${id}-message`}
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t('forms.messagePlaceholder')}
                      className="w-full min-h-[88px] bg-white dark:bg-[#0B0114] border border-outline-variant/50 dark:border-white/20 rounded-xl px-4 py-3 text-base text-on-surface dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-y"
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className={`w-full min-h-[52px] btn-gradient text-white rounded-full font-bold text-base md:text-lg flex items-center justify-center gap-2 shadow-xl transition-all cursor-pointer ${
                status === 'loading' ? 'opacity-75 cursor-not-allowed' : 'hover:scale-[1.01] active:scale-[0.99]'
              }`}
            >
              <span>
                {status === 'loading'
                  ? t('commonButtons.submitting')
                  : t('commonButtons.applyFree')}
              </span>
              {status !== 'loading' && <Send className="w-5 h-5" aria-hidden="true" />}
            </button>

            <p className="text-xs text-on-surface-variant dark:text-[#CBD5E1] text-center leading-relaxed pt-1">
              {t('forms.zeroFeeShortNote')}
            </p>
          </form>
        </>
      )}
    </div>
  );
}

export function QuickApplicationForm(props: QuickApplicationFormProps) {
  return (
    <Suspense
      fallback={
        <div
          id={props.id || 'apply'}
          className="scroll-mt-28 bg-surface dark:bg-[#1F0233] border border-outline-variant/30 dark:border-white/15 p-6 md:p-8 rounded-[28px] shadow-2xl min-h-[420px] animate-pulse"
        />
      }
    >
      <QuickApplicationFormInner {...props} />
    </Suspense>
  );
}
