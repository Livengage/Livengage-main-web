import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from 'next/font/google';
import { headers } from 'next/headers';
import Script from 'next/script';
import { ScrollRevealProvider } from '@/components/ui/ScrollRevealProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ThemeProvider } from '@/components/theme-provider';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { MobileStickyBar } from '@/components/MobileStickyBar';
import { OrganizationJsonLd, WebSiteJsonLd } from '@/components/JsonLd';
import { I18nProvider } from '@/lib/i18n';
import { getServerLocale } from '@/lib/i18n-server';
import './globals.css';

/* ── Fonts ──────────────────────────────────────────────────────────────────
   CSS variables are injected as classes on <html> by next/font.
   They are consumed in globals.css via @theme inline.
   ─────────────────────────────────────────────────────────────────────────── */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter-var',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta-var',
  display: 'swap',
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-devanagari-var',
  display: 'swap',
});

/* ── SEO Metadata ─────────────────────────────────────────────────────────── */
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || '2058684481486671';

const verificationConfig: Metadata['verification'] =
  googleVerification || bingVerification
    ? {
        ...(googleVerification ? { google: googleVerification } : {}),
        ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
      }
    : undefined;

export async function generateMetadata(): Promise<Metadata> {
  const hdrs = await headers();
  const host = (hdrs.get('host') || '').toLowerCase().split(':')[0];
  const isStagingHost =
    host.endsWith('.vercel.app') ||
    (Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production');

  return {
    metadataBase: new URL('https://www.livengage.com'),
    title: {
      default: 'Livengage – Live Streaming Agency for Hosts & Agents',
      template: '%s',
    },
    description:
      'Join Livengage, the live streaming agency for hosts and agents on Vone (Poppo Live), Chill Chat (Chamet), Niki Live and Bigo Live. Free to join, India support.',
    alternates: {
      canonical: 'https://www.livengage.com',
      languages: {
        'en-IN': 'https://www.livengage.com',
        'hi-IN': 'https://www.livengage.com/hi',
        'en': 'https://www.livengage.com',
        'x-default': 'https://www.livengage.com',
      },
    },
    openGraph: {
      title: 'Livengage – Live Streaming Agency for Hosts & Agents',
      description:
        'Join Livengage, the live streaming agency for hosts and agents on Vone (Poppo Live), Chill Chat (Chamet), Niki Live and Bigo Live. Free to join, India support.',
      url: 'https://www.livengage.com',
      siteName: 'Livengage',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: 'Livengage – Live Streaming Agency for Hosts & Agents',
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Livengage – Live Streaming Agency for Hosts & Agents',
      description:
        'Join Livengage, the live streaming agency for hosts and agents on Vone (Poppo Live), Chill Chat (Chamet), Niki Live and Bigo Live. Free to join, India support.',
      images: ['/og-image.png'],
    },
    ...(verificationConfig ? { verification: verificationConfig } : {}),
    robots: isStagingHost
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const htmlLang = await getServerLocale();

  return (
    <html
      lang={htmlLang}
      className={`${inter.variable} ${plusJakartaSans.variable} ${notoSansDevanagari.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-NKB6GW2Q');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Preconnect for Google Fonts & Icons (Core Web Vitals LCP optimization) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Organization and WebSite Structured Data */}
        <OrganizationJsonLd />
        <WebSiteJsonLd />

        {/* Google Analytics 4 */}
        <Script
          id="ga4-script"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-53RFPFQNB2"
        />
        <Script
          id="ga4-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-53RFPFQNB2');
            `,
          }}
        />
        {/* End Google Analytics 4 */}

        {/* Meta Pixel Code */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');`,
          }}
        />
        {/* End Meta Pixel Code */}
      </head>
      <body className="bg-background text-on-surface font-body-md mesh-gradient overflow-x-hidden">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NKB6GW2Q"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        {/* Meta Pixel (noscript) */}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>
        {/* End Meta Pixel (noscript) */}
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <I18nProvider initialLocale={htmlLang}>
            <ScrollRevealProvider>
              <Navbar />
              <main className="w-full overflow-x-hidden">{children}</main>
              <Footer />
              <WhatsAppButton />
              <MobileStickyBar />
            </ScrollRevealProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
