'use client';

import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { createContext, useContext, useEffect, useRef, useState } from 'react';

const EASE = [0.22, 0.61, 0.36, 1];
const ReadyCtx = createContext(false);

/* Server-rendered content stays visible; animation is layered on after hydration. */
function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}

export function Reveal({ children, delay = 0, y = 18, as = 'div', className = '', once = true }) {
  const reduce = useReducedMotion();
  const ready = useReady();
  const MotionTag = motion[as] || motion.div;
  if (reduce || !ready) return <MotionTag className={className}>{children}</MotionTag>;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-70px' }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}

export function Stagger({ children, className = '', gap = 0.08 }) {
  const reduce = useReducedMotion();
  const ready = useReady();
  if (reduce || !ready) return <div className={className}>{children}</div>;
  return (
    <ReadyCtx.Provider value={true}>
      <motion.div
        className={className}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      >
        {children}
      </motion.div>
    </ReadyCtx.Provider>
  );
}

export function Item({ children, className = '', y = 16 }) {
  const reduce = useReducedMotion();
  const ready = useContext(ReadyCtx);
  if (reduce || !ready) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ value, suffix = '', duration = 1200, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();
  const [n, setN] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value, duration]);

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  );
}

export function Parallax({ children, className = '', distance = 36 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const ready = useReady();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  if (reduce || !ready) return <div className={className}>{children}</div>;
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
