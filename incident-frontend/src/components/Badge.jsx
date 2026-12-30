const SEVERITY_BADGE_MAP = {
  P1: { variant: 'error', label: 'P1 Critical', dot: true },
  P2: { variant: 'warning', label: 'P2 High', dot: true },
  P3: { variant: 'status', label: 'P3 Medium', dot: false },
};

export function Badge({ variant = 'status', dot = false, children }) {
  return (
    <span role="status" className={`so-badge so-badge--${variant}`}>
      {dot && <span className="so-badge-dot" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}

export function SeverityBadge({ severity }) {
  const config = SEVERITY_BADGE_MAP[severity] ?? {
    variant: 'status',
    label: severity,
    dot: false,
  };
  return (
    <Badge variant={config.variant} dot={config.dot}>
      {config.label}
    </Badge>
  );
}
