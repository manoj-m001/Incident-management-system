export function QueueSummaryStrip({ activeCount, serviceCount, p1Count }) {
  return (
    <section aria-labelledby="page-title" className="so-summary-strip">
      <div className="so-summary-heading">
        <h1 id="page-title" className="so-headline-lg">
          Live incident queue
        </h1>
        <p className="so-body-md so-muted">
          {activeCount} active {activeCount === 1 ? 'incident' : 'incidents'} across{' '}
          {serviceCount} Spring Boot microservices · Snapshot at 14:22 UTC
        </p>
      </div>

      <div className="so-summary-metrics">
        <div className="so-metric-chip">
          <span className="so-dot-accent" aria-hidden="true" />
          <div className="so-metric-chip-text">
            <span className="so-title-md tabular-nums">{p1Count}</span>
            <span className="so-body-sm so-muted">P1 critical</span>
          </div>
        </div>

        <div className="so-metric-chip">
          <span className="so-title-md tabular-nums">94.2%</span>
          <span className="so-body-sm so-muted">SLA compliance</span>
        </div>

        <div className="so-metric-chip">
          <span className="so-title-md tabular-nums">18m</span>
          <span className="so-body-sm so-muted">Median MTTA</span>
        </div>
      </div>
    </section>
  );
}
