import Link from 'next/link';
import { C } from '../../../lib/content';
import { Icon } from '../../../components/icons';
import { Item, Stagger } from '../../../components/motion';
import { CtaBand, PageHead } from '../../../components/page-parts';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return { title: t.pages.services.title, description: t.pages.services.desc };
}

export default async function ServicesIndex({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return (
    <>
      <PageHead lang={lang} eyebrow={t.home.services.eyebrow} title={t.pages.services.title} lead={t.pages.services.desc} crumbs={[{ label: t.pages.services.title }]} />

      <section className="section section--paper">
        <div className="container">
          <Stagger className="grid-2">
            {t.services.map((s, i) => (
              <Item key={s.slug}>
                <Link href={`/${lang}/services/${s.slug}`} className="card" style={{ display: 'grid', gap: 16, height: '100%', padding: 30 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 11,
                        background: 'var(--tint)',
                        display: 'grid',
                        placeItems: 'center',
                        color: 'var(--accent)',
                        flex: 'none',
                      }}
                    >
                      <Icon name={s.icon} size={21} />
                    </span>
                    <span className="small muted" style={{ fontVariantNumeric: 'tabular-nums' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="card-title" style={{ fontSize: '1.25rem' }}>
                    {s.title}
                  </h2>
                  <p className="card-text">{s.summary}</p>
                  <ul className="tag-row" style={{ marginTop: 4 }}>
                    {s.bullets.slice(0, 3).map((b) => (
                      <li className="tag" key={b} style={{ fontSize: '.72rem' }}>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <span className="link-arrow" style={{ marginTop: 'auto', paddingTop: 10 }}>
                    {t.ui.more}
                    <Icon name="arrow" size={15} className="dir-arrow" />
                  </span>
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
