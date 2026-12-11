'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { C } from '../lib/content';
import { Icon, Logo } from './icons';

const BASE = '/bonyan';

function stripBase(p) {
  const path = p || '/';
  return path.startsWith(BASE) ? path.slice(BASE.length) || '/' : path;
}

export default function Header({ lang }) {
  const t = C[lang];
  const other = lang === 'ar' ? 'en' : 'ar';
  const pathname = stripBase(usePathname());
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const rest = pathname.replace(/^\/(ar|en)/, '');
  const otherHref = `/${other}${rest}`;
  const isActive = (href) => pathname === `/${lang}${href}` || pathname.startsWith(`/${lang}${href}/`);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="container header-inner">
          <Link href={`/${lang}`} className="brand" aria-label={t.meta.site}>
            <Logo />
            <span>
              <span className="brand-name">{t.meta.site}</span>
              <span className="brand-sub" style={{ display: 'block' }}>
                {t.meta.tagline}
              </span>
            </span>
          </Link>

          <nav className="nav" aria-label={t.ui.menu}>
            {t.nav.map((item) => (
              <Link key={item.href} href={`/${lang}${item.href}`} className="nav-link" data-active={isActive(item.href)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href={otherHref} className="lang-switch" aria-label={t.ui.langSwitchLabel} hrefLang={other} onClick={() => { try { localStorage.setItem('bonyan-lang', other); } catch (e) {} }}>
              {t.ui.langSwitch}
            </Link>
            <Link href={`/${lang}/contact`} className="btn btn--primary">
              {t.ui.startProject}
            </Link>
            <button className="burger" onClick={() => setOpen(true)} aria-label={t.ui.menu} aria-expanded={open}>
              <Icon name="menu" size={22} />
            </button>
          </div>
        </div>
      </header>

      <div className="drawer" data-open={open}>
        <div className="drawer-scrim" onClick={() => setOpen(false)} />
        <div className="drawer-panel" role="dialog" aria-modal="true" aria-label={t.ui.menu}>
          <div className="drawer-head">
            <span className="brand-name">{t.meta.site}</span>
            <button className="dialog-close" style={{ position: 'static' }} onClick={() => setOpen(false)} aria-label={t.ui.close}>
              <Icon name="close" size={18} />
            </button>
          </div>
          {t.nav.map((item) => (
            <Link key={item.href} href={`/${lang}${item.href}`} className="drawer-link">
              {item.label}
            </Link>
          ))}
          <div className="drawer-foot">
            <Link href={`/${lang}/contact`} className="btn btn--primary">
              {t.ui.startProject}
            </Link>
            <Link href={otherHref} className="btn btn--ghost" hrefLang={other}>
              {t.ui.langSwitch}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
