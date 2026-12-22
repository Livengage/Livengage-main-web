export const SUPPORTED_APP_OPTIONS = [
  'Vone',
  'Chill Chat',
  'Livestream',
  'Chamet',
  'Niki',
  'Bigo',
  'Not Sure',
] as const;

export type SupportedAppOption = (typeof SUPPORTED_APP_OPTIONS)[number];

export interface AppRouteMetadata {
  option: SupportedAppOption;
  querySlug: string;
  agencyPath: string;
  label: string;
}

export const APP_CATALOG: AppRouteMetadata[] = [
  {
    option: 'Vone',
    querySlug: 'vone',
    agencyPath: '/vone-app-agency',
    label: 'Vone App (Poppo Live)',
  },
  {
    option: 'Chill Chat',
    querySlug: 'chill-chat',
    agencyPath: '/chill-chat-agency',
    label: 'Chill Chat (Chamet India)',
  },
  {
    option: 'Livestream',
    querySlug: 'livestream',
    agencyPath: '/livestream-agency',
    label: 'Livestream App',
  },
  {
    option: 'Chamet',
    querySlug: 'chamet',
    agencyPath: '/chamet-agency',
    label: 'Chamet (Global)',
  },
  {
    option: 'Niki',
    querySlug: 'niki',
    agencyPath: '/niki-live-agency',
    label: 'Niki Live',
  },
  {
    option: 'Bigo',
    querySlug: 'bigo',
    agencyPath: '/bigo-live-agency',
    label: 'Bigo Live',
  },
];

/**
 * Resolves any route pathname, slug, or ?app= parameter to one of the exact
 * form dropdown values (Vone, Chill Chat, Livestream, Chamet, Niki, Bigo, Not Sure).
 */
export function resolveAppOption(input?: string | null): SupportedAppOption | '' {
  if (!input) return '';
  const lower = input.toLowerCase().trim();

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
  return found ? found.querySlug : '';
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
