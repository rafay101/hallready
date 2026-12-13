// Hand-drawn style line icons and small illustrations. All inline SVG, no external images.
type P = { size?: number; className?: string };
const base = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export function Logo({ size = 30 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#0b0d12" />
      <path d="M8 15.5 16 9l8 6.5V24H8z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
      <path d="M13 18.5l2.2 2.2 4-4.4" fill="none" stroke="#ff5b2e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Evacuate({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <path d="M4 20V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15" />
      <path d="M3 20h12" />
      <path d="M11 12h.01" />
      <path d="M15 12h6m-2.5-2.5L21 12l-2.5 2.5" />
    </svg>
  );
}
export function Invacuate({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <path d="M10 20V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v15" />
      <path d="M9 20h12" />
      <path d="M2 12h9m-2.5-2.5L11 12l-2.5 2.5" />
    </svg>
  );
}
export function Lock({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      <path d="M12 14.5v2" />
    </svg>
  );
}
export function Megaphone({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <path d="M3 10.5v3a1 1 0 0 0 1 1h2l6 4V5.5l-6 4H4a1 1 0 0 0-1 1Z" />
      <path d="M16 9a4 4 0 0 1 0 6" />
      <path d="M18.5 6.5a7.5 7.5 0 0 1 0 11" />
    </svg>
  );
}
export function Check({ size = 18 }: P) {
  return (
    <svg {...base(size)} strokeWidth={2.2}>
      <path d="M5 12.5 10 17l9-10" />
    </svg>
  );
}
export function Arrow({ size = 18, className }: P) {
  return (
    <svg {...base(size)} className={className} strokeWidth={2}>
      <path d="M5 12h14m-5-5 5 5-5 5" />
    </svg>
  );
}
export function QrIcon({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2" />
      <path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 19h1.5M19 14h1.5" />
    </svg>
  );
}
export function Doc({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5Z" />
      <path d="M14 3.5v5h5M8.5 13h7M8.5 16.5h5" />
    </svg>
  );
}
export function People({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 19.5c.6-3.3 3-5 6-5s5.4 1.7 6 5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16 14.6c2.6-.2 4.5 1.3 5 4.4" />
    </svg>
  );
}
export function Calendar({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h3" />
    </svg>
  );
}
export function Shield({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <path d="M12 3.5 5 6v5.5c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </svg>
  );
}
export function Clock({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}
export function Phone({ size = 24 }: P) {
  return (
    <svg {...base(size)}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </svg>
  );
}
export function Sparkle({ size = 20 }: P) {
  return (
    <svg {...base(size)}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
    </svg>
  );
}
export function Info({ size = 20 }: P) {
  return (
    <svg {...base(size)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.5h.01" />
    </svg>
  );
}
export function Printer({ size = 20 }: P) {
  return (
    <svg {...base(size)}>
      <path d="M7 8V3.5h10V8" />
      <rect x="3.5" y="8" width="17" height="8.5" rx="2" />
      <path d="M7 14h10v6.5H7z" />
    </svg>
  );
}
