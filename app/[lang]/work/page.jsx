import Link from 'next/link';
import { C } from '../../../lib/content';
import { IMG } from '../../../lib/site';
import { Icon } from '../../../components/icons';
import { Item, Stagger } from '../../../components/motion';
import { CtaBand, PageHead } from '../../../components/page-parts';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return { title: t.pages.work.title, description: t.pages.work.desc };
}

export default async function WorkIndex({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return (
    <>
      <PageHead lang={lang} eyebrow={t.home.work.eyebrow} title={t.pages.work.title} lead={t.pages.work.desc} crumbs={[{ label: t.pages.work.title }]} />

      <section className="section section--paper">
        <div className="container">
          <Stagger className="grid-2" gap={0.1}>
            {t.work.map((w) => (
              <Item key={w.slug}>
                <Link href={`/${lang}/work/${w.slug}`} className="work-card" style={{ height: '100%' }}>
                  <div className="work-card-img">
                    <img src={IMG.work[w.slug]} alt={w.title} width={1400} height={933} loading="lazy" />
                  </div>
                  <div className="work-card-body">
                    <div className="work-card-meta">
                      <span>{w.client}</span>
                      <span style={{ opacity: 0.4 }}>/</span>
                      <span>{w.sector}</span>
                    </div>
                    <h2 className="work-card-title" style={{ fontSize: '1.3rem' }}>
                      {w.title}
                    </h2>
                    <p className="work-card-text">{w.summary}</p>
                    <div className="work-card-stats">
                      {w.stats.map((s) => (
                        <div className="work-stat" key={s.label}>
                          <strong>{s.value}</strong>
                          <span>{s.label}</span>
                        </div>
                      ))}
                    </div>
                    <span className="link-arrow" style={{ paddingTop: 12 }}>
                      {t.ui.caseStudy}
                      <Icon name="arrow" size={15} className="dir-arrow" />
                    </span>
                  </div>
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
