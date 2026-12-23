import type { Metadata } from 'next';
import { getServerLocale, getServerPathname } from './i18n-server';

interface MultilingualMetaOptions {
  /** English canonical path without leading domain, e.g. "/about-us" or "/" */
  path: string;
  enTitle: string;
  enDescription: string;
  hiTitle: string;
  hiDescription: string;
  ogImage?: string;
  type?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
  hiOverridePath?: string;
}

const SITE_BASE = 'https://www.livengage.com';

export async function buildMultilingualMetadata({
  path,
  enTitle,
  enDescription,
  hiTitle,
  hiDescription,
  ogImage = '/og-image.png',
  type = 'website',
  noIndex = false,
  hiOverridePath,
}: MultilingualMetaOptions): Promise<Metadata> {
  const locale = await getServerLocale();
  const pathname = await getServerPathname();

  const normalizedEnPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const enUrl = `${SITE_BASE}${normalizedEnPath}`;
  const hiPath = hiOverridePath
    ? hiOverridePath
    : normalizedEnPath
    ? `/hi${normalizedEnPath}`
    : '/hi';
  const hiUrl = `${SITE_BASE}${hiPath}`;

  const isHiRoute = pathname === '/hi' || pathname.startsWith('/hi/');
  const useHiMeta = isHiRoute || locale === 'hi';

  const title = useHiMeta ? hiTitle : enTitle;
  const description = useHiMeta ? hiDescription : enDescription;
  const canonical = isHiRoute ? hiUrl : enUrl;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'en-IN': enUrl,
        'hi-IN': hiUrl,
        en: enUrl,
        'x-default': enUrl,
      },
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'Livengage',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: useHiMeta ? 'hi_IN' : 'en_IN',
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
