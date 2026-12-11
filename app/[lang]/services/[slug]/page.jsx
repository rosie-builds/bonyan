import Link from 'next/link';
import { notFound } from 'next/navigation';
import { C, serviceBySlug, workBySlug } from '../../../../lib/content';
import { IMG } from '../../../../lib/site';
import { Icon } from '../../../../components/icons';
import { Faq } from '../../../../components/forms';
import { Reveal } from '../../../../components/motion';
import { PageHead } from '../../../../components/page-parts';

export function generateStaticParams() {
  return ['ar', 'en'].flatMap((lang) => C[lang].services.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const s = serviceBySlug(lang, slug);
  if (!s) return {};
  return { title: s.title, description: s.summary };
}

export default async function ServicePage({ params }) {
  const { lang, slug } = await params;
  const t = C[lang];
  const s = serviceBySlug(lang, slug);
  if (!s) notFound();
  const related = s.caseSlug ? workBySlug(lang, s.caseSlug) : null;

  return (
    <>
      <PageHead
        lang={lang}
        eyebrow={s.short}
        title={s.title}
        lead={s.lead}
        crumbs={[
          { label: t.pages.services.title, href: `/${lang}/services` },
          { label: s.title },
        ]}
      />

      <section className="section section--paper">
        <div className="container detail-grid">
          <div style={{ display: 'grid', gap: 44 }}>
            <Reveal>
              <div style={{ display: 'grid', gap: 18 }}>
                <h2 className="h2" style={{ fontSize: '1.4rem' }}>
                  {lang === 'ar' ? 'إيه اللي بنعمله' : 'What we build'}
                </h2>
                <ul className="check-list">
                  {s.bullets.map((b) => (
                    <li key={b}>
                      <Icon name="check" size={17} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal>
              <div style={{ display: 'grid', gap: 18 }}>
                <h2 className="h2" style={{ fontSize: '1.4rem' }}>
                  {t.ui.deliverables}
                </h2>
                <div className="grid-2" style={{ gap: 14 }}>
                  {s.deliverables.map((d) => (
                    <div key={d} className="card" style={{ padding: '16px 18px', display: 'flex', gap: 10, alignItems: 'center' }}>
                      <Icon name="doc" size={17} />
                      <span className="small">{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div style={{ display: 'grid', gap: 18 }}>
                <h2 className="h2" style={{ fontSize: '1.4rem' }}>
                  {t.ui.faq}
                </h2>
                <Faq lang={lang} items={s.faq} />
              </div>
            </Reveal>
          </div>

          <aside className="detail-side">
            <div className="side-box">
              <div>
                <div className="side-label">{t.ui.duration}</div>
                <div className="side-value">{s.duration}</div>
              </div>
              <div>
                <div className="side-label">{t.ui.stack}</div>
                <div className="tag-row" style={{ marginTop: 8 }}>
                  {s.stack.map((x) => (
                    <span className="tag" key={x}>
                      {x}
                    </span>
                  ))}
                </div>
              </div>
              <Link href={`/${lang}/contact`} className="btn btn--primary" style={{ width: '100%' }}>
                {t.ui.startProject}
              </Link>
            </div>

            {related ? (
              <Link href={`/${lang}/work/${related.slug}`} className="side-box" style={{ padding: 0, overflow: 'hidden', gap: 0 }}>
                <div className="work-card-img" style={{ aspectRatio: '16 / 9' }}>
                  <img src={IMG.work[related.slug]} alt={related.title} width={1400} height={933} loading="lazy" />
                </div>
                <div style={{ padding: '18px 20px 22px', display: 'grid', gap: 8 }}>
                  <span className="side-label">{t.ui.relatedWork}</span>
                  <span style={{ fontWeight: 600, fontSize: '.98rem', lineHeight: 1.4 }}>{related.title}</span>
                  <span className="small muted">{related.client}</span>
                </div>
              </Link>
            ) : null}
          </aside>
        </div>
      </section>
    </>
  );
}
