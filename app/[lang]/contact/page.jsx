import { C } from '../../../lib/content';
import { SITE } from '../../../lib/site';
import { Icon } from '../../../components/icons';
import { ContactForm } from '../../../components/forms';
import { Reveal } from '../../../components/motion';
import { PageHead } from '../../../components/page-parts';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const t = C[lang];
  return { title: t.pages.contact.title, description: t.pages.contact.desc };
}

export default async function Contact({ params }) {
  const { lang } = await params;
  const t = C[lang];
  const c = t.contact;

  return (
    <>
      <PageHead lang={lang} eyebrow={c.eyebrow} title={c.title} lead={c.lead} crumbs={[{ label: t.pages.contact.title }]} />

      <section className="section section--paper">
        <div className="container detail-grid">
          <div>
            <Reveal>
              <div className="card" style={{ padding: 32 }}>
                <h2 className="h3" style={{ marginBottom: 22 }}>
                  {c.form.title}
                </h2>
                <ContactForm lang={lang} />
              </div>
            </Reveal>
          </div>

          <aside className="detail-side">
            <div className="side-box">
              <div>
                <div className="side-label">{c.officeTitle}</div>
                <div className="side-value" style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                  <Icon name="pin" size={17} style={{ marginTop: 3, flex: 'none' }} />
                  <span>{SITE.address[lang]}</span>
                </div>
                <p className="small muted" style={{ marginTop: 8 }}>
                  {c.mapNote}
                </p>
              </div>
              <div>
                <div className="side-label">{c.hoursTitle}</div>
                <ul style={{ display: 'grid', gap: 4, marginTop: 8 }} className="small">
                  {c.hours.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="side-box">
              <div className="side-label">{c.channelsTitle}</div>
              <ul style={{ display: 'grid', gap: 12, marginTop: 6 }}>
                {c.channels.map((ch) => (
                  <li key={ch.label} style={{ display: 'grid', gap: 2 }}>
                    <span className="small muted" style={{ fontSize: '.76rem' }}>
                      {ch.label}
                    </span>
                    <a href={ch.href} style={{ fontWeight: 600, fontSize: '.95rem' }} dir={ch.href.startsWith('tel:') ? 'ltr' : undefined}>
                      {ch.value}
                    </a>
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
