import '../globals.css';
import Header from '../../components/header';
import Footer from '../../components/footer';
import { C } from '../../lib/content';
import { SITE } from '../../lib/site';

export function generateStaticParams() {
  return [{ lang: 'ar' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return {
    metadataBase: new URL('https://rosie-builds.github.io'),
    title: { default: t.meta.homeTitle, template: `%s — ${t.meta.site}` },
    description: t.meta.homeDesc,
    applicationName: t.meta.site,
    manifest: `${SITE.base}/manifest.webmanifest`,
    alternates: {
      canonical: `${SITE.base}/${lang}`,
      languages: { ar: `${SITE.base}/ar`, en: `${SITE.base}/en` },
    },
    openGraph: {
      type: 'website',
      siteName: t.meta.site,
      title: t.meta.homeTitle,
      description: t.meta.homeDesc,
      locale: lang === 'ar' ? 'ar_EG' : 'en_US',
      images: [`${SITE.base}/img/hero.jpg`],
    },
    icons: {
      icon: [{ url: `${SITE.base}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' }],
      apple: [{ url: `${SITE.base}/icons/apple-touch-icon.png`, sizes: '180x180' }],
    },
  };
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#101f2e',
};

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  const t = C[lang];
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  return (
    <html lang={lang} dir={dir}>
      <head>
        <link rel="stylesheet" href={`${SITE.base}/fonts/fonts.css`} />
        <link rel="preload" as="image" href={`${SITE.base}/img/hero.jpg`} />
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body>
        <a href="#main" className="skip">
          {t.ui.skip}
        </a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('${SITE.base}/sw.js',{scope:'${SITE.base}/'}).catch(function(){})})}`,
          }}
        />
      </body>
    </html>
  );
}
