import Link from 'next/link';
import { C } from '../lib/content';
import { SITE } from '../lib/site';
import { Icon, Logo } from './icons';

export default function Footer({ lang }) {
  const t = C[lang];
  const year = 2026;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={`/${lang}`} className="brand" aria-label={t.meta.site}>
              <Logo />
              <span className="brand-name">{t.meta.site}</span>
            </Link>
            <p className="footer-about">{t.footer.about}</p>
            <div className="tag-row">
              <span className="tag" style={{ background: 'transparent', color: '#a9b6c2', borderColor: 'rgba(255,255,255,.18)' }}>
                {t.meta.tagline}
              </span>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t.footer.colServices}</h4>
            <ul>
              {t.services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/${lang}/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.colCompany}</h4>
            <ul>
              <li>
                <Link href={`/${lang}/about`}>{t.pages.about.title}</Link>
              </li>
              <li>
                <Link href={`/${lang}/work`}>{t.pages.work.title}</Link>
              </li>
              <li>
                <Link href={`/${lang}/insights`}>{t.pages.insights.title}</Link>
              </li>
              <li>
                <Link href={`/${lang}/careers`}>{t.pages.careers.title}</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.colContact}</h4>
            <ul>
              <li style={{ display: 'flex', gap: 8 }}>
                <Icon name="pin" size={16} style={{ marginTop: 3 }} />
                <span>{SITE.address[lang]}</span>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
              <li>
                <a href={`tel:${SITE.phoneHref}`} dir="ltr">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <Link href={`/${lang}/contact`}>{t.ui.talk}</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {t.meta.site}. {t.footer.legal}
          </span>
          <span>
            {lang === 'ar' ? 'صُنع في القاهرة' : 'Made in Cairo'}
          </span>
        </div>
      </div>
      <div className="demo-notice">
        <div className="container">{t.footer.demo}</div>
      </div>
    </footer>
  );
}
