import { getDummyDataForPath } from '../../data';
import { StrapiResponse } from './types';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'https://api.livengage.com';

/**
 * Helper to build a query string from a parameters array.
 */
export function buildQueryString(params: string[]): string {
  if (!params || params.length === 0) return '';
  return `?${params.join('&')}`;
}

/**
 * Core fetch wrapper for Strapi.
 */
export async function strapiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<StrapiResponse<T>> {
  // --- INJECT DUMMY DATA FOR LAYOUT TESTING ---
  // try {
  //   const dummyData = getDummyDataForPath(path);
  //   if (dummyData) {
  //     console.log(`[Strapi Client] Intercepted ${path} - Returning dummy data`);
  //     return dummyData as StrapiResponse<T>;
  //   }
  // } catch (e) {
  //   console.warn('[Strapi Client Mock Error]', e);
  // }
  // --------------------------------------------

  try {
    const requestUrl = `${STRAPI_URL}${path}`;
    
    const defaultOptions = {
      next: { revalidate: 60 } // Default cache behavior
    };
    
    const mergedOptions: RequestInit = {
      ...defaultOptions,
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    const response = await fetch(requestUrl, mergedOptions);
    
    if (!response.ok) {
      console.error(`[Strapi Client] Fetch Error from ${requestUrl}: ${response.statusText}`);
      throw new Error(`An error occurred while fetching data`);
    }
    
    const data = await response.json();
    return data as StrapiResponse<T>;
  } catch (error) {
    console.warn(`[Strapi Client] Backend unreachable for ${path}, using static fallback data`);
    try {
      const dummyData = getDummyDataForPath(path);
      if (dummyData) {
        return dummyData as StrapiResponse<T>;
      }
    } catch (e) {
      console.warn('[Strapi Client Fallback Error]', e);
    }
    return { data: null };
  }
}

/**
 * Resolves the full URL for media assets from Strapi.
 */
export function getMediaUrl(url: string | null | undefined): string | null {
  if (!url) return null;

  if (
    url.startsWith('http') ||
    url.startsWith('//') ||
    url.startsWith('/images/') ||
    url.startsWith('/policies/') ||
    url.startsWith('/captions/') ||
    url.startsWith('/og/') ||
    url.startsWith('/og-image') ||
    url.startsWith('/Dark.') ||
    url.startsWith('/Light.')
  ) {
    return url;
  }

  return `${STRAPI_URL}${url}`;
}
