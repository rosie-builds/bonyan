'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { C } from '../lib/content';
import { Icon } from './icons';

function makeRef() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `BNY-2026-${n}`;
}

function Field({ label, name, type = 'text', required, placeholder, hint }) {
  return (
    <div className="field">
      <label htmlFor={name}>
        {label}
        {required ? ' *' : ''}
      </label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder} autoComplete="off" />
      {hint ? <span className="form-note">{hint}</span> : null}
    </div>
  );
}

export function ContactForm({ lang }) {
  const t = C[lang];
  const f = t.contact.form;
  const [state, setState] = useState('idle');
  const [ref, setRef] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    const id = makeRef();
    setTimeout(() => {
      setRef(id);
      setState('done');
    }, 700);
  }

  if (state === 'done') {
    return (
      <div className="form-success" role="status">
        <span className="eyebrow">{t.ui.reference}</span>
        <p>{f.success}</p>
        <div className="ref-code" dir="ltr">
          {ref}
        </div>
        <button type="button" className="btn btn--ghost" onClick={() => setState('idle')}>
          {lang === 'ar' ? 'إرسال طلب آخر' : 'Send another request'}
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <Field label={f.name} name="name" required />
        <Field label={f.company} name="company" />
      </div>
      <div className="form-row">
        <Field label={f.email} name="email" type="email" required />
        <Field label={f.phone} name="phone" type="tel" />
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="service">{f.service}</label>
          <select id="service" name="service" defaultValue="">
            <option value="" disabled>
              —
            </option>
            {t.services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="budget">{f.budget}</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="" disabled>
              —
            </option>
            {f.budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="message">
          {f.message} *
        </label>
        <textarea id="message" name="message" required placeholder={f.messageHint} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
          {state === 'sending' ? t.ui.sending : f.submit}
        </button>
        <span className="form-note">{f.note}</span>
      </div>
    </form>
  );
}

export function ApplyButton({ lang, role }) {
  const t = C[lang];
  const [open, setOpen] = useState(false);
  const [state, setState] = useState('idle');
  const [ref, setRef] = useState('');
  const reduce = useReducedMotion();
  const f = t.careers.form;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    const id = makeRef();
    setTimeout(() => {
      setRef(id);
      setState('done');
    }, 700);
  }

  return (
    <>
      <button type="button" className="btn btn--ghost" onClick={() => setOpen(true)}>
        {t.ui.apply}
        <Icon name="arrow" size={16} className="dir-arrow" />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            className="dialog-scrim"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
          >
            <motion.div
              className="dialog"
              role="dialog"
              aria-modal="true"
              aria-label={t.ui.applyFor}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.28 }}
            >
              <button className="dialog-close" onClick={() => setOpen(false)} aria-label={t.ui.close} type="button">
                <Icon name="close" size={16} />
              </button>
              <h3 className="h2" style={{ fontSize: '1.35rem', marginBottom: 6 }}>
                {f.title}
              </h3>
              <p className="small muted" style={{ marginBottom: 20 }}>
                {role}
              </p>
              {state === 'done' ? (
                <div className="form-success" role="status">
                  <span className="eyebrow">{t.ui.reference}</span>
                  <p>{f.success}</p>
                  <div className="ref-code" dir="ltr">
                    {ref}
                  </div>
                </div>
              ) : (
                <form className="form" onSubmit={onSubmit}>
                  <div className="form-row">
                    <Field label={f.name} name="apply-name" required />
                    <Field label={f.email} name="apply-email" type="email" required />
                  </div>
                  <div className="form-row">
                    <Field label={f.phone} name="apply-phone" type="tel" />
                    <Field label={f.link} name="apply-link" />
                  </div>
                  <Field label={f.cv} name="apply-cv" />
                  <div className="field">
                    <label htmlFor="apply-note">{f.note}</label>
                    <textarea id="apply-note" name="apply-note" />
                  </div>
                  <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
                    {state === 'sending' ? t.ui.sending : t.ui.submit}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function Faq({ lang, items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map((item, i) => (
        <div className="faq-item" key={item.q}>
          <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{item.q}</span>
            <Icon name={open === i ? 'minus' : 'plus'} size={18} />
          </button>
          <AnimatePresence initial={false}>
            {open === i ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
                style={{ overflow: 'hidden' }}
              >
                <p className="faq-a">{item.a}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
