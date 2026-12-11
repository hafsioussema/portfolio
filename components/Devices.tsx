// Pure-CSS device frames. The screens hold real footage, never mockups.

export function Phone({ children, className = "", style }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`phone ${className}`} style={style}>
      <div className="phone__screen">{children}</div>
      <span className="phone__island" aria-hidden />
    </div>
  );
}

export function Browser({
  url,
  children,
  className = "",
  ratio,
}: {
  url?: string;
  children: React.ReactNode;
  className?: string;
  ratio: string;
}) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser__bar" aria-hidden>
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">
          <svg viewBox="0 0 16 16" width="10" height="10">
            <path d="M4.5 7V5a3.5 3.5 0 0 1 7 0v2h.5a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h.5Zm1.5 0h4V5a2 2 0 1 0-4 0v2Z" fill="currentColor" />
          </svg>
          {url}
        </span>
        <span className="browser__spacer" />
      </div>
      <div className="browser__screen" style={{ aspectRatio: ratio }}>
        {children}
      </div>
    </div>
  );
}
