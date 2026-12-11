import Link from 'next/link';
import { C } from '../lib/content';
import { Icon } from './icons';
import { Reveal } from './motion';

export function PageHead({ lang, eyebrow, title, lead, crumbs = [] }) {
  const t = C[lang];
  return (
    <section className="page-head">
      <div className="container">
        <div className="page-head-inner">
          <nav className="crumbs" aria-label="breadcrumb">
            <Link href={`/${lang}`}>{t.ui.home}</Link>
            {crumbs.map((c) => (
              <span key={c.label} style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
                <span className="sep">/</span>
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
              </span>
            ))}
          </nav>
          {eyebrow ? (
            <Reveal>
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
          ) : null}
          <Reveal delay={0.05}>
            <h1 className="display" style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.9rem)' }}>
              {title}
            </h1>
          </Reveal>
          {lead ? (
            <Reveal delay={0.1}>
              <p className="lead" style={{ maxWidth: 680 }}>
                {lead}
              </p>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ lang }) {
  const t = C[lang];
  return (
    <section className="section section--tight section--paper">
      <div className="container">
        <div className="cta-band">
          <div style={{ display: 'grid', gap: 14 }}>
            <h2 className="h2">{t.home.cta.title}</h2>
            <p className="lead" style={{ maxWidth: 560 }}>
              {t.home.cta.lead}
            </p>
          </div>
          <Link href={`/${lang}/contact`} className="btn btn--primary">
            {t.ui.talk}
            <Icon name="arrow" size={17} className="dir-arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
