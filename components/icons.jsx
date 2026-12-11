const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' };

const paths = {
  layers: (
    <>
      <path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  device: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M11 5.5h2" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.4 3.8 5.4 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3Z" />
    </>
  ),
  flow: (
    <>
      <rect x="2.5" y="3" width="6.5" height="5.5" rx="1.4" />
      <rect x="15" y="15.5" width="6.5" height="5.5" rx="1.4" />
      <path d="M9 5.75h5.5a3 3 0 0 1 3 3v6.75" />
      <path d="M2.5 9.5v5a3 3 0 0 0 3 3H9" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 4.5 6v6c0 4.4 3.1 7.9 7.5 9.2 4.4-1.3 7.5-4.8 7.5-9.2V6L12 2.8Z" />
      <path d="m8.8 12 2.3 2.3 4.1-4.4" />
    </>
  ),
  arrow: <path d="M4 12h15m0 0-6-6m6 6-6 6" />,
  check: <path d="m4.5 12.5 5 5 10-11" />,
  menu: <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3 6.5 9 6 9-6" />
    </>
  ),
  phone: <path d="M6.5 3.5h-2A1.5 1.5 0 0 0 3 5.2C3 13 11 21 18.8 21a1.5 1.5 0 0 0 1.7-1.5v-2a1.4 1.4 0 0 0-1.1-1.4l-2.6-.5a1.4 1.4 0 0 0-1.4.6l-.9 1.3a13.5 13.5 0 0 1-5.5-5.5l1.3-.9a1.4 1.4 0 0 0 .6-1.4l-.5-2.6a1.4 1.4 0 0 0-1.4-1.1Z" />,
  pin: (
    <>
      <path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3.2 2" />
    </>
  ),
  doc: (
    <>
      <path d="M6 2.8h7.5L19 8.3V21H6z" />
      <path d="M13.5 2.8V8.3H19" />
    </>
  ),
  spark: <path d="M12 3v5m0 8v5M3 12h5m8 0h5M6 6l3 3m6 6 3 3m0-12-3 3m-6 6-3 3" />,
};

export function Icon({ name, size = 20, className = '', strokeWidth }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...S}
      strokeWidth={strokeWidth || S.strokeWidth}
    >
      {d}
    </svg>
  );
}

export function Logo({ className = 'brand-mark' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <rect width="32" height="32" rx="8" fill="#101f2e" />
      <rect x="7.5" y="7.5" width="7" height="7" rx="1.2" fill="#faf8f4" />
      <rect x="17.5" y="7.5" width="7" height="7" rx="1.2" fill="#a4522a" />
      <rect x="7.5" y="17.5" width="7" height="7" rx="1.2" fill="#a4522a" opacity=".55" />
      <rect x="17.5" y="17.5" width="7" height="7" rx="1.2" fill="#faf8f4" opacity=".35" />
    </svg>
  );
}

export function ArrowDir({ size = 18, className = '' }) {
  return <Icon name="arrow" size={size} className={`dir-arrow ${className}`} />;
}
