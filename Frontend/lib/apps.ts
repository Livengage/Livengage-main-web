export const SUPPORTED_APP_OPTIONS = [
  'Chamet',
  'Niki',
  'Vone',
  'Crush Live',
  'Takka',
  'Chill Chat',
  'Livestream',
  'Bigo',
  'Not Sure',
] as const;

export type SupportedAppOption = (typeof SUPPORTED_APP_OPTIONS)[number];

export interface AppRouteMetadata {
  option: SupportedAppOption;
  querySlug: string;
  agencyPath: string;
  label: string;
  logo?: string;
  hostAvailable?: boolean;
  agentUrl?: string;
  hostUrl?: string;
}

export const APP_CATALOG: AppRouteMetadata[] = [
  {
    option: 'Chamet',
    querySlug: 'chamet',
    agencyPath: '/chamet-agency',
    label: 'Chamet',
    logo: '/images/logos/chamet.webp',
    hostAvailable: true,
    agentUrl: 'https://h5.schamet.com/webH5/inviteAgent/bind.html?companyId=549709',
    hostUrl: 'https://h5.schamet.com/webH5/agent/bind.html?companyId=549709',
  },
  {
    option: 'Niki',
    querySlug: 'niki',
    agencyPath: '/niki-live-agency',
    label: 'NIKI Live',
    logo: '/images/logos/niki-live.webp',
    hostAvailable: true,
  },
  {
    option: 'Vone',
    querySlug: 'vone',
    agencyPath: '/vone-app-agency',
    label: 'Vone App',
    logo: '/images/logos/vone.webp',
    hostAvailable: false,
    agentUrl: 'https://vp.vone.live/wx5GEZ',
  },
  {
    option: 'Crush Live',
    querySlug: 'crush-live',
    agencyPath: '/crush-live-agency',
    label: 'Crush Live',
    logo: '/images/logos/crush-live.webp',
    hostAvailable: false,
    agentUrl:
      'https://d3gnh1a3mdbm1u.cloudfront.net/agent?inviteCode=S2CYEV&languages=en&inviterType=2&imageType=1',
  },
  {
    option: 'Takka',
    querySlug: 'takka',
    agencyPath: '/takka-agency',
    label: 'Takka',
    logo: '/images/logos/takka.webp',
    hostAvailable: true,
    agentUrl: 'https://os8.me/0A772S5y',
    hostUrl: 'https://os8.me/0ACs5PRr',
  },
  {
    option: 'Chill Chat',
    querySlug: 'chill-chat',
    agencyPath: '/chill-chat-agency',
    label: 'Chill Chat (Chamet India)',
    logo: '/images/logos/chamet.webp',
    hostAvailable: true,
    agentUrl: 'https://h5.schamet.com/webH5/inviteAgent/bind.html?companyId=549709',
    hostUrl: 'https://h5.schamet.com/webH5/agent/bind.html?companyId=549709',
  },
];

/**
 * Resolves any route pathname, slug, or ?app= parameter to one of the exact
 * form dropdown values.
 */
export function resolveAppOption(input?: string | null): SupportedAppOption | '' {
  if (!input) return '';
  const lower = input.toLowerCase().trim();

  if (lower.includes('crush')) return 'Crush Live';
  if (lower.includes('takka') || lower === 'taka' || lower.includes('taka-')) return 'Takka';
  if (lower.includes('vone') || lower.includes('poppo') || lower === 'partner-app') return 'Vone';
  if (lower.includes('chill') || lower === 'partner-app-1') return 'Chill Chat';
  if (lower.includes('livestream')) return 'Livestream';
  if (lower.includes('chamet')) return 'Chamet';
  if (lower.includes('niki') || lower === 'partner-app-2' || lower === 'partner-app-3') return 'Niki';
  if (lower.includes('bigo')) return 'Bigo';
  if (lower === 'not sure' || lower === 'not-sure' || lower === 'other') return 'Not Sure';

  return '';
}

/**
 * Resolves a route/slug/app string to its canonical ?app=<slug> query parameter value.
 */
export function resolveAppQuerySlug(input?: string | null): string {
  const option = resolveAppOption(input);
  const found = APP_CATALOG.find((item) => item.option === option);
  if (found) return found.querySlug;
  if (option === 'Livestream') return 'livestream';
  if (option === 'Bigo') return 'bigo';
  return '';
}

/**
 * Resolves priority order for app preselection:
 * 1. Explicit landing page prop (`explicitApp`)
 * 2. Current route pathname (`pathname`)
 * 3. URL `?app=` query parameter (`queryApp`)
 * 4. Optional app context (`contextApp`)
 */
export function getPreselectedApp(params: {
  explicitApp?: string | null;
  pathname?: string | null;
  queryApp?: string | null;
  contextApp?: string | null;
}): SupportedAppOption | '' {
  return (
    resolveAppOption(params.explicitApp) ||
    resolveAppOption(params.pathname) ||
    resolveAppOption(params.queryApp) ||
    resolveAppOption(params.contextApp) ||
    ''
  );
}
