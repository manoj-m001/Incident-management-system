import { Badge, SeverityBadge } from './Badge';

export function CommandBriefCard({ incident, onAcknowledge, onResolve }) {
  if (!incident) {
    return (
      <article className="so-card">
        <p className="so-body-md so-muted">
          Select an incident from the queue to inspect telemetry and timeline events.
        </p>
      </article>
    );
  }

  const isAcknowledged = incident.status === 'Acknowledged';
  const isResolved = incident.status === 'Resolved';

  return (
    <article aria-label="Active incident command brief" className="so-card so-brief-card">
      <header className="so-brief-header">
        <div className="so-brief-badges">
          <span className="so-mono-md so-text-primary tabular-nums">{incident.id}</span>
          <SeverityBadge severity={incident.severity} />
          {isResolved ? (
            <Badge variant="success" dot>
              Resolved
            </Badge>
          ) : isAcknowledged ? (
            <Badge variant="status">Acknowledged</Badge>
          ) : null}
        </div>
        <h2 className="so-title-md so-brief-title">{incident.title}</h2>
        <p className="so-mono-sm so-muted">
          {incident.service} · {incident.version} · {incident.region}
        </p>
      </header>

      <div className="so-telemetry-grid">
        {incident.metrics.map((metric) => (
          <div key={metric.label} className="so-telemetry-box">
            <span className="so-label-sm so-muted">{metric.label}</span>
            <span
              className={`so-mono-md tabular-nums ${
                metric.isError ? 'so-text-error' : ''
              }`}
            >
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      <div className="so-timeline-section">
        <h3 className="so-label-md so-muted">Recent timeline</h3>
        <ol className="so-timeline-list">
          {incident.timeline.map((entry, idx) => (
            <li key={`${entry.time}-${idx}`} className="so-timeline-item">
              <span className="so-mono-sm so-muted tabular-nums so-nowrap">
                {entry.time}
              </span>
              <span className="so-body-sm">{entry.message}</span>
            </li>
          ))}
        </ol>
      </div>

      <footer className="so-brief-footer">
        <button
          type="button"
          className="so-btn so-btn--secondary so-btn--flex"
          disabled={isAcknowledged || isResolved}
          onClick={() => onAcknowledge(incident.id)}
        >
          {isAcknowledged ? 'Acknowledged' : 'Acknowledge'}
        </button>
        <button
          type="button"
          className="so-btn so-btn--primary so-btn--flex"
          disabled={isResolved}
          onClick={() => onResolve(incident.id)}
        >
          {isResolved ? 'Resolved' : 'Mark Resolved'}
        </button>
      </footer>
    </article>
  );
}
