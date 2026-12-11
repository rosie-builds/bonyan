import Link from 'next/link';
import { notFound } from 'next/navigation';
import { C, workBySlug } from '../../../../lib/content';
import { IMG } from '../../../../lib/site';
import { Icon } from '../../../../components/icons';
import { Reveal } from '../../../../components/motion';
import { PageHead } from '../../../../components/page-parts';

export function generateStaticParams() {
  return ['ar', 'en'].flatMap((lang) => C[lang].work.map((w) => ({ lang, slug: w.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const w = workBySlug(lang, slug);
  if (!w) return {};
  return { title: `${w.client} — ${w.title}`, description: w.summary };
}

export default async function CasePage({ params }) {
  const { lang, slug } = await params;
  const t = C[lang];
  const w = workBySlug(lang, slug);
  if (!w) notFound();
  const idx = t.work.findIndex((x) => x.slug === slug);
  const next = t.work[(idx + 1) % t.work.length];
  const labels = {
    challenge: lang === 'ar' ? 'المشكلة' : 'The problem',
    approach: lang === 'ar' ? 'اللي عملناه' : 'What we did',
    result: lang === 'ar' ? 'النتيجة' : 'The result',
    client: lang === 'ar' ? 'العميل' : 'Client',
    sector: lang === 'ar' ? 'القطاع' : 'Sector',
    service: lang === 'ar' ? 'الخدمة' : 'Service',
    year: lang === 'ar' ? 'السنة' : 'Year',
  };

  return (
    <>
      <section className="case-hero">
        <div className="container">
          <nav className="crumbs" aria-label="breadcrumb">
            <Link href={`/${lang}`}>{t.ui.home}</Link>
            <span className="sep">/</span>
            <Link href={`/${lang}/work`}>{t.pages.work.title}</Link>
            <span className="sep">/</span>
            <span>{w.client}</span>
          </nav>
          <div style={{ display: 'grid', gap: 18, marginTop: 22, maxWidth: 900 }}>
            <span className="eyebrow">{w.sector}</span>
            <h1 className="display" style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.9rem)' }}>
              {w.title}
            </h1>
            <p className="lead">{w.summary}</p>
          </div>

          <div className="case-figure">
            <img src={IMG.work[w.slug]} alt={w.title} width={1400} height={933} />
          </div>

          <dl className="case-meta-row">
            <div className="case-meta">
              <dt>{labels.client}</dt>
              <dd>{w.client}</dd>
            </div>
            <div className="case-meta">
              <dt>{labels.sector}</dt>
              <dd>{w.sector}</dd>
            </div>
            <div className="case-meta">
              <dt>{labels.service}</dt>
              <dd>{w.serviceLabel}</dd>
            </div>
            <div className="case-meta">
              <dt>{labels.year}</dt>
              <dd>{w.year}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 56 }}>
        <div className="container">
          <div className="container--narrow" style={{ marginInline: 0, maxWidth: 820 }}>
            <div className="case-stats">
              {w.stats.map((s) => (
                <div className="case-stat" key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>

            <Reveal>
              <div className="case-block">
                <h2 className="h3">{labels.challenge}</h2>
                {w.challenge.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <div className="case-block">
                <h2 className="h3">{labels.approach}</h2>
                <ol style={{ display: 'grid', gap: 16 }}>
                  {w.approach.map((p, i) => (
                    <li key={p.slice(0, 24)} style={{ display: 'grid', gridTemplateColumns: '34px 1fr', gap: 14 }}>
                      <span style={{ color: 'var(--accent)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ color: 'var(--ink-2)' }}>{p}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal>
              <div className="case-block">
                <h2 className="h3">{labels.result}</h2>
                <p>{w.result}</p>
              </div>
            </Reveal>

            <Reveal>
              <div className="case-quote">
                <p>&ldquo;{w.quote.text}&rdquo;</p>
                <div className="quote-by">
                  <span className="quote-avatar">{w.quote.name.slice(0, 1)}</span>
                  <span>
                    <span style={{ fontWeight: 600, fontSize: '.95rem' }}>{w.quote.name}</span>
                    <span className="small muted" style={{ display: 'block' }}>
                      {w.quote.role}
                    </span>
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="next-case">
              <div>
                <span className="side-label">{t.ui.next}</span>
                <div style={{ fontWeight: 600, marginTop: 6 }}>{next.client}</div>
              </div>
              <Link href={`/${lang}/work/${next.slug}`} className="btn btn--ghost">
                {t.ui.caseStudy}
                <Icon name="arrow" size={16} className="dir-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
