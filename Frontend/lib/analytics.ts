'use client';

/**
 * GA4, GTM, and Meta Pixel conversion event tracking.
 * Preserves existing event names and adds deduplicated events for:
 * - agent_registration_click
 * - host_registration_click
 * - app_download_click
 * - policy_page_view
 * - policy_pdf_download
 */

export type TrackedApp =
  | 'chill_chat'
  | 'vone'
  | 'livestream'
  | 'chamet'
  | 'niki'
  | 'bigo'
  | 'crush_live'
  | 'takka'
  | 'poppo_live'
  | 'other'
  | 'general';

const recentEvents = new Map<string, number>();

export function normalizeAppParameter(app?: string): TrackedApp {
  if (!app) return 'general';
  const lower = app.toLowerCase();
  if (lower.includes('crush')) return 'crush_live';
  if (lower.includes('takka') || lower === 'taka') return 'takka';
  if (lower.includes('poppo')) return 'poppo_live';
  if (lower.includes('vone')) return 'vone';
  if (lower.includes('chill')) return 'chill_chat';
  if (lower.includes('livestream')) return 'livestream';
  if (lower.includes('chamet')) return 'chamet';
  if (lower.includes('niki')) return 'niki';
  if (lower.includes('bigo')) return 'bigo';
  return 'other';
}

export function trackEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return;

  // Prevent duplicate event firing within 600ms for the same event + payload target
  const dedupeKey = `${eventName}:${String(params.app || 'general')}:${String(params.source || params.platform || params.label || '')}`;
  const now = Date.now();
  const lastFired = recentEvents.get(dedupeKey) || 0;
  if (now - lastFired < 600) return;
  recentEvents.set(dedupeKey, now);

  try {
    const win = window as unknown as {
      dataLayer?: Array<Record<string, unknown>>;
      gtag?: (...args: unknown[]) => void;
      fbq?: (...args: unknown[]) => void;
    };

    // 1. Push explicit custom event object to GTM dataLayer
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event: eventName,
      ...params,
    });

    // 2. Send directly to GA4 gtag when available
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, params);
    }

    // 3. Meta Pixel standard event mapping
    if (typeof win.fbq === 'function') {
      if (
        eventName === 'host_form_submit' ||
        eventName === 'agent_form_submit' ||
        eventName === 'registration_submit' ||
        eventName === 'agent_registration_click' ||
        eventName === 'host_registration_click'
      ) {
        win.fbq('track', 'Lead', { content_name: eventName, app: params.app || 'general' });
      } else if (eventName === 'whatsapp_click') {
        win.fbq('track', 'Contact', {
          app: params.app || 'general',
          source: params.source || 'button',
        });
      }
    }
  } catch {
    // Analytics must never interrupt user actions
  }
}

export function trackFormStart(data: { formType: 'agent' | 'host' | 'contact'; app?: string }) {
  const appParam = normalizeAppParameter(data.app);
  trackEvent('form_start', {
    form_type: data.formType,
    app: appParam,
    category: 'Form Engagement',
    label: `${data.formType}_form_start`,
  });
}

export function trackCtaClick(data: {
  label: string;
  destination: string;
  source?: string;
  app?: string;
}) {
  const appParam = normalizeAppParameter(data.app);
  trackEvent('cta_click', {
    label: data.label,
    destination: data.destination,
    source: data.source || 'page',
    app: appParam,
    category: 'CTA Engagement',
  });
}

export function trackAppClick(data: {
  app: string;
  action: 'card' | 'host_bano' | 'agent_bano';
  source?: string;
  destination?: string;
}) {
  const appParam = normalizeAppParameter(data.app);
  trackEvent('app_click', {
    app: appParam,
    app_name: data.app,
    action: data.action,
    source: data.source || 'app_card',
    destination: data.destination || '',
    category: 'Partner App Engagement',
  });
}

export function trackRegistrationClick(data: {
  app: string;
  role: 'agent' | 'host';
  destination: string;
  source?: string;
}) {
  const appParam = normalizeAppParameter(data.app);
  const eventName =
    data.role === 'agent' ? 'agent_registration_click' : 'host_registration_click';
  trackEvent(eventName, {
    app: appParam,
    app_name: data.app,
    role: data.role,
    destination: data.destination,
    source: data.source || 'partner_app',
    category: 'Partner Registration',
  });
}

export function trackAppDownloadClick(data: {
  app: string;
  platform: 'android' | 'android_india' | 'ios' | 'official_web' | 'apk' | 'modal_open';
  destination?: string;
  source?: string;
}) {
  const appParam = normalizeAppParameter(data.app);
  trackEvent('app_download_click', {
    app: appParam,
    app_name: data.app,
    platform: data.platform,
    destination: data.destination || '',
    source: data.source || 'download_modal',
    category: 'App Downloads',
  });
}

export function trackPolicyPageView(data: { app: string; policyStatus?: string }) {
  const appParam = normalizeAppParameter(data.app);
  trackEvent('policy_page_view', {
    app: appParam,
    app_name: data.app,
    policy_status: data.policyStatus || 'verified',
    category: 'Policy Engagement',
  });
}

export function trackPolicyPdfDownload(data: { app: string; pdfUrl: string; source?: string }) {
  const appParam = normalizeAppParameter(data.app);
  trackEvent('policy_pdf_download', {
    app: appParam,
    app_name: data.app,
    pdf_url: data.pdfUrl,
    source: data.source || 'policy_page',
    category: 'Policy Engagement',
  });
}

export function trackHostFormSubmit(data?: Record<string, unknown>) {
  const appParam = normalizeAppParameter(
    (data?.app as string) || (data?.targetApp as string) || (data?.platform as string)
  );
  trackEvent('host_form_submit', {
    app: appParam,
    registration_type: 'host',
    category: 'Lead Generation',
    label: 'Host Application Submitted',
    ...data,
  });
  trackEvent('registration_submit', {
    app: appParam,
    registration_type: 'host',
    category: 'Lead Generation',
    label: 'Host Registration Completed',
  });
}

export function trackAgentFormSubmit(data?: Record<string, unknown>) {
  const appParam = normalizeAppParameter(
    (data?.app as string) || (data?.targetApp as string) || (data?.platform as string) || 'general'
  );
  trackEvent('agent_form_submit', {
    app: appParam,
    registration_type: 'agent',
    category: 'Lead Generation',
    label: 'Agent Application Submitted',
    ...data,
  });
  trackEvent('registration_submit', {
    app: appParam,
    registration_type: 'agent',
    category: 'Lead Generation',
    label: 'Agent Registration Completed',
  });
}

export function trackWhatsAppClick(appOrSource?: string, explicitSource?: string) {
  const knownSources = ['header', 'footer', 'faq', 'form_success', 'sticky_bar', 'floating_button'];
  const isSourceOnly = !explicitSource && appOrSource && knownSources.includes(appOrSource);
  const appParam = isSourceOnly ? 'general' : normalizeAppParameter(appOrSource);
  const source =
    explicitSource ||
    (isSourceOnly
      ? appOrSource
      : appOrSource &&
          !['chill_chat', 'vone', 'livestream', 'chamet', 'niki', 'bigo', 'crush_live', 'takka'].includes(
            appParam
          )
        ? appOrSource
        : 'floating_button');
  trackEvent('whatsapp_click', {
    app: appParam,
    source,
    category: 'Engagement',
    label: `WhatsApp Chat Started (${source} - ${appParam})`,
  });
}

export function trackInviteLinkClick(appName: string = 'vone', targetUrl?: string) {
  const appParam = normalizeAppParameter(appName);
  trackEvent('invite_link_click', {
    app: appParam,
    category: 'Outbound Referral',
    label: `App Partner Link Clicked (${appParam})`,
    target_url: targetUrl || '',
  });
}
