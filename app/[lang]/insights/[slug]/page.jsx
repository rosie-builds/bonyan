import Link from 'next/link';
import { notFound } from 'next/navigation';
import { C, articleBySlug } from '../../../../lib/content';
import { Icon } from '../../../../components/icons';
import { Reveal } from '../../../../components/motion';
import { CtaBand } from '../../../../components/page-parts';

export function generateStaticParams() {
  return ['ar', 'en'].flatMap((lang) => C[lang].insights.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const a = articleBySlug(lang, slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt };
}

export default async function ArticlePage({ params }) {
  const { lang, slug } = await params;
  const t = C[lang];
  const a = articleBySlug(lang, slug);
  if (!a) notFound();
  const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <section className="page-head">
        <div className="container">
          <div className="page-head-inner">
            <nav className="crumbs" aria-label="breadcrumb">
              <Link href={`/${lang}`}>{t.ui.home}</Link>
              <span className="sep">/</span>
              <Link href={`/${lang}/insights`}>{t.pages.insights.title}</Link>
            </nav>
            <span className="eyebrow">{a.category}</span>
            <h1 className="display" style={{ fontSize: 'clamp(1.75rem, 3.1vw, 2.6rem)' }}>
              {a.title}
            </h1>
            <div className="article-meta">
              <span>{fmt.format(new Date(a.date))}</span>
              <span>
                {a.read} {t.ui.readingTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 52 }}>
        <div className="container container--narrow">
          <div className="prose">
            <p className="prose-intro">{a.excerpt}</p>
            {a.body.map((sec, i) => (
              <Reveal key={sec.h} delay={Math.min(i * 0.03, 0.15)}>
                <div style={{ display: 'grid', gap: 14 }}>
                  <h2>{sec.h}</h2>
                  <p>{sec.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 48, paddingTop: 26, borderTop: '1px solid var(--line)' }}>
            <Link href={`/${lang}/insights`} className="link-arrow">
              <Icon name="arrow" size={16} className="dir-arrow" />
              {t.ui.allInsights}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
