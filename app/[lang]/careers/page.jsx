import { C } from '../../../lib/content';
import { SITE } from '../../../lib/site';
import { Icon } from '../../../components/icons';
import { ApplyButton } from '../../../components/forms';
import { Item, Reveal, Stagger } from '../../../components/motion';
import { PageHead } from '../../../components/page-parts';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return { title: t.pages.careers.title, description: t.pages.careers.desc };
}

export default async function Careers({ params }) {
  const { lang } = await params;
  const t = C[lang];
  const c = t.careers;

  return (
    <>
      <PageHead lang={lang} eyebrow={c.eyebrow} title={c.title} lead={c.lead} crumbs={[{ label: t.pages.careers.title }]} />

      <section className="section section--paper">
        <div className="container detail-grid">
          <div style={{ display: 'grid', gap: 40 }}>
            <Reveal>
              <p style={{ fontSize: '1.02rem', color: 'var(--ink-2)', maxWidth: 700 }}>{c.intro}</p>
            </Reveal>

            <div>
              <h2 className="h2" style={{ fontSize: '1.35rem', marginBottom: 22 }}>
                {lang === 'ar' ? 'وظائف مفتوحة' : 'Open roles'}
              </h2>
              <div className="roles">
                {c.roles.map((r) => (
                  <div className="role-row" key={r.title}>
                    <div>
                      <div className="role-title">{r.title}</div>
                      <div className="role-meta">
                        <span>
                          <Icon name="layers" size={14} /> {r.team}
                        </span>
                        <span>
                          <Icon name="pin" size={14} /> {r.location}
                        </span>
                        <span>
                          <Icon name="clock" size={14} /> {r.type}
                        </span>
                        <span>{r.level}</span>
                      </div>
                      <p className="small muted" style={{ marginTop: 10, maxWidth: 620 }}>
                        {r.about}
                      </p>
                    </div>
                    <ApplyButton lang={lang} role={r.title} />
                  </div>
                ))}
              </div>
              <p className="small muted" style={{ marginTop: 24 }}>
                {c.note.split('careers@bonyan.eg')[0]}
                <a href={`mailto:${SITE.careersEmail}`} style={{ color: 'var(--accent)', fontWeight: 600 }}>
                  {SITE.careersEmail}
                </a>
                {c.note.split('careers@bonyan.eg')[1]}
              </p>
            </div>
          </div>

          <aside className="detail-side">
            <div className="side-box">
              <div className="side-label">{lang === 'ar' ? 'مزايا' : 'Benefits'}</div>
              <ul className="check-list" style={{ marginTop: 6 }}>
                {c.perks.map((p) => (
                  <li key={p} style={{ gridTemplateColumns: '18px 1fr', fontSize: '.9rem' }}>
                    <Icon name="check" size={15} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
