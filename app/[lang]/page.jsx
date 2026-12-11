import Link from 'next/link';
import { C } from '../../lib/content';
import { CLIENTS } from '../../lib/clients';
import { IMG } from '../../lib/site';
import { Icon } from '../../components/icons';
import { Counter, Item, Parallax, Reveal, Stagger } from '../../components/motion';

export default async function Home({ params }) {
  const { lang } = await params;
  const t = C[lang];
  const h = t.home;
  const L = (p) => `/${lang}${p}`;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <Reveal>
              <span className="eyebrow">{h.hero.eyebrow}</span>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="display">{h.hero.title}</h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="lead">{h.hero.lead}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="hero-points">
                {h.hero.points.map((p) => (
                  <li className="hero-point" key={p}>
                    <Icon name="check" size={16} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="hero-actions">
                <Link href={L('/contact')} className="btn btn--primary">
                  {t.ui.startProject}
                  <Icon name="arrow" size={17} className="dir-arrow" />
                </Link>
                <Link href={L('/work')} className="btn btn--ghost">
                  {t.ui.seeWork}
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="hero-note">{h.hero.note}</p>
            </Reveal>
          </div>

          <div className="hero-visual">
            <Parallax distance={22}>
              <div className="hero-frame">
                <img src={`${IMG.hero}`} alt={lang === 'ar' ? 'شكل معماري من كتل خرسانية وخطوط نحاسية' : 'Architectural composition of concrete volumes and copper lines'} width={1000} height={1333} />
              </div>
            </Parallax>
            <Reveal delay={0.35}>
              <div className="hero-badge">
                <strong>{h.hero.badge.value}</strong>
                <span>{h.hero.badge.label}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="clients">
        <div className="container">
          <p className="clients-label">{h.clients.title}</p>
          <div className="clients-row">
            {CLIENTS.map((c) => (
              <span className="client-name" key={c.en}>
                {c[lang]}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{h.services.eyebrow}</span>
            <h2 className="h2">{h.services.title}</h2>
            <p className="lead">{h.services.lead}</p>
          </div>
          <div className="svc-list">
            {t.services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link href={L(`/services/${s.slug}`)} className="svc-row">
                  <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="svc-title">{s.title}</span>
                    <span className="svc-short">{s.short}</span>
                  </span>
                  <span className="svc-summary">{s.summary}</span>
                  <span className="svc-arrow">
                    <Icon name="arrow" size={20} className="dir-arrow" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
          <div style={{ marginTop: 34 }}>
            <Link href={L('/services')} className="link-arrow">
              {t.ui.allServices}
              <Icon name="arrow" size={16} className="dir-arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <span className="eyebrow">{h.work.eyebrow}</span>
              <h2 className="h2">{h.work.title}</h2>
              <p className="lead">{h.work.lead}</p>
            </div>
            <Link href={L('/work')} className="link-arrow">
              {t.ui.allWork}
              <Icon name="arrow" size={16} className="dir-arrow" />
            </Link>
          </div>
          <Stagger className="grid-3">
            {t.work.map((w) => (
              <Item key={w.slug}>
                <Link href={L(`/work/${w.slug}`)} className="work-card" style={{ height: '100%' }}>
                  <div className="work-card-img">
                    <img src={IMG.work[w.slug]} alt={w.title} width={1400} height={933} loading="lazy" />
                  </div>
                  <div className="work-card-body">
                    <div className="work-card-meta">
                      <span>{w.client}</span>
                      <span style={{ opacity: 0.4 }}>/</span>
                      <span>{w.year}</span>
                    </div>
                    <h3 className="work-card-title">{w.title}</h3>
                    <p className="work-card-text">{w.summary}</p>
                    <div className="work-card-stats">
                      {w.stats.slice(0, 2).map((s) => (
                        <div className="work-stat" key={s.label}>
                          <strong>{s.value}</strong>
                          <span>{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{h.numbers.eyebrow}</span>
            <h2 className="h2">{h.numbers.title}</h2>
          </div>
          <div className="stats">
            {h.numbers.items.map((s) => (
              <div className="stat" key={s.label}>
                <strong>
                  <Counter value={s.value} suffix={s.suffix} />
                </strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">{h.process.eyebrow}</span>
            <h2 className="h2">{h.process.title}</h2>
            <p className="lead">{h.process.lead}</p>
          </div>
          <div className="process">
            {h.process.steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.04}>
                <div className="step">
                  <span className="step-num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="step-title">{s.title}</div>
                    <div className="step-meta">{s.meta}</div>
                  </div>
                  <p className="step-text">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <Reveal>
            <div className="quote">
              <span className="quote-mark">&ldquo;</span>
              <blockquote>{h.testimonial.quote}</blockquote>
              <div className="quote-by">
                <span className="quote-avatar">{h.testimonial.name.slice(0, 1)}</span>
                <span>
                  <span style={{ fontWeight: 600 }}>{h.testimonial.name}</span>
                  <span className="small muted" style={{ display: 'block' }}>
                    {h.testimonial.role}
                  </span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <span className="eyebrow">{h.insights.eyebrow}</span>
              <h2 className="h2">{h.insights.title}</h2>
              <p className="lead">{h.insights.lead}</p>
            </div>
            <Link href={L('/insights')} className="link-arrow">
              {t.ui.allInsights}
              <Icon name="arrow" size={16} className="dir-arrow" />
            </Link>
          </div>
          <Stagger className="grid-3">
            {t.insights.map((a) => (
              <Item key={a.slug}>
                <Link href={L(`/insights/${a.slug}`)} className="card" style={{ display: 'grid', gap: 12, height: '100%' }}>
                  <span className="small muted" style={{ letterSpacing: '.08em', textTransform: 'uppercase', fontSize: '.72rem' }}>
                    {a.category} · {a.read} {t.ui.readingTime}
                  </span>
                  <h3 className="card-title">{a.title}</h3>
                  <p className="card-text">{a.excerpt}</p>
                  <span className="link-arrow" style={{ marginTop: 'auto', paddingTop: 8 }}>
                    {t.ui.read}
                    <Icon name="arrow" size={15} className="dir-arrow" />
                  </span>
                </Link>
              </Item>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--tight section--paper">
        <div className="container">
          <div className="cta-band">
            <div style={{ display: 'grid', gap: 14 }}>
              <h2 className="h2">{h.cta.title}</h2>
              <p className="lead" style={{ maxWidth: 560 }}>
                {h.cta.lead}
              </p>
            </div>
            <Link href={L('/contact')} className="btn btn--primary">
              {t.ui.talk}
              <Icon name="arrow" size={17} className="dir-arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
