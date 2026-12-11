import Link from 'next/link';
import { C } from '../../../lib/content';
import { Icon } from '../../../components/icons';
import { Item, Stagger } from '../../../components/motion';
import { CtaBand, PageHead } from '../../../components/page-parts';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return { title: t.pages.insights.title, description: t.pages.insights.desc };
}

export default async function InsightsIndex({ params }) {
  const { lang } = await params;
  const t = C[lang];
  const fmt = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <PageHead lang={lang} eyebrow={t.home.insights.eyebrow} title={t.pages.insights.title} lead={t.pages.insights.desc} crumbs={[{ label: t.pages.insights.title }]} />

      <section className="section section--paper">
        <div className="container">
          <Stagger className="grid-3">
            {t.insights.map((a) => (
              <Item key={a.slug}>
                <Link href={`/${lang}/insights/${a.slug}`} className="card" style={{ display: 'grid', gap: 12, height: '100%', padding: 28 }}>
                  <span className="small muted" style={{ fontSize: '.74rem', letterSpacing: '.08em', textTransform: 'uppercase' }}>
                    {a.category}
                  </span>
                  <h2 className="card-title" style={{ fontSize: '1.18rem' }}>
                    {a.title}
                  </h2>
                  <p className="card-text">{a.excerpt}</p>
                  <div className="article-meta" style={{ marginTop: 'auto', paddingTop: 14 }}>
                    <span>{fmt.format(new Date(a.date))}</span>
                    <span>
                      {a.read} {t.ui.readingTime}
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
