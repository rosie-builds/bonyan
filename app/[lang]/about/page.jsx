import { C } from '../../../lib/content';
import { IMG, SITE } from '../../../lib/site';
import { Icon } from '../../../components/icons';
import { Item, Reveal, Stagger } from '../../../components/motion';
import { CtaBand, PageHead } from '../../../components/page-parts';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return { title: t.pages.about.title, description: t.pages.about.desc };
}

export default async function About({ params }) {
  const { lang } = await params;
  const t = C[lang];
  const a = t.about;

  return (
    <>
      <PageHead lang={lang} eyebrow={a.eyebrow} title={a.title} lead={a.lead} crumbs={[{ label: t.pages.about.title }]} />

      <section className="section section--paper">
        <div className="container detail-grid">
          <div style={{ display: 'grid', gap: 24, maxWidth: 720 }}>
            {a.story.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p style={{ color: 'var(--ink-2)', fontSize: '1.02rem', lineHeight: lang === 'ar' ? 1.95 : 1.8 }}>{p}</p>
              </Reveal>
            ))}
          </div>
          <aside className="detail-side">
            <div className="side-box" style={{ padding: 0, overflow: 'hidden' }}>
              <img src={IMG.office} alt={a.officeCaption} width={1600} height={900} style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }} loading="lazy" />
              <p className="small muted" style={{ padding: '14px 18px 18px' }}>
                {a.officeCaption}
              </p>
            </div>
            <div className="side-box">
              <div className="side-label">{lang === 'ar' ? 'المكتب' : 'Office'}</div>
              <div className="side-value">{SITE.address[lang]}</div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{lang === 'ar' ? 'القيم' : 'Values'}</span>
            <h2 className="h2">{lang === 'ar' ? 'أربع قواعد بنشتغل بيها' : 'Four rules we work by'}</h2>
          </div>
          <Stagger className="grid-4">
            {a.values.map((v) => (
              <Item key={v.title}>
                <div className="card" style={{ height: '100%' }}>
                  <Icon name="spark" size={20} className="muted" />
                  <h3 className="card-title" style={{ marginTop: 14 }}>
                    {v.title}
                  </h3>
                  <p className="card-text">{v.text}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{t.ui.team}</span>
            <h2 className="h2">{lang === 'ar' ? 'اللي بيقودوا الشغل' : 'Who leads the work'}</h2>
          </div>
          <Stagger className="team-grid">
            {a.team.map((m, i) => (
              <Item key={m.name}>
                <div className="team-card">
                  <div className="team-photo">
                    <img src={IMG.team[i]} alt={m.name} width={900} height={1125} loading="lazy" />
                  </div>
                  <div>
                    <div className="team-name">{m.name}</div>
                    <div className="team-role">{m.role}</div>
                  </div>
                  <p className="team-bio">{m.bio}</p>
                </div>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <h2 className="h2" style={{ marginBottom: 40 }}>
            {a.numbers.title}
          </h2>
          <div className="stats">
            {a.numbers.items.map((s) => (
              <div className="stat" key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
