import { useMemo, useState } from 'react';
import { Badge } from '../components/Badge';
import {
  DAILY_VOLUME_SERIES,
  RANGE_METRICS,
  RECENT_ACTIVITY_LOG,
  SERVICE_RELIABILITY_ROWS,
} from '../data/dashboardData';

const RANGES = ['24h', '7d', '30d'];
const UNIT_PX = 16;

export function OverviewDashboardPage({ incidents, onOpenIncidentQueue }) {
  const [range, setRange] = useState('7d');

  const p1Incidents = useMemo(
    () => incidents.filter((inc) => inc.severity === 'P1'),
    [incidents],
  );
  const p2Count = useMemo(
    () => incidents.filter((inc) => inc.severity === 'P2').length,
    [incidents],
  );
  const p3Count = useMemo(
    () => incidents.filter((inc) => inc.severity === 'P3').length,
    [incidents],
  );

  const metrics = RANGE_METRICS[range];
  const chartSeries = DAILY_VOLUME_SERIES[range];

  const activeSubText =
    range === '30d'
      ? '68 resolved in 30d'
      : `${p2Count} P2 · ${p3Count} P3 open`;

  const maxBarTotal = useMemo(() => {
    return Math.max(1, ...chartSeries.map((d) => d.p1 + d.p2 + d.p3));
  }, [chartSeries]);

  return (
    <>
      {/* Page Header & Time-Range Selector */}
      <section aria-labelledby="dashboard-page-title" className="so-page-header-row">
        <div className="so-summary-heading">
          <h1 id="dashboard-page-title" className="so-headline-lg">
            Incident operations dashboard
          </h1>
          <p className="so-body-md so-muted">
            Reliability summary across 4 Spring Boot microservices · Snapshot at 14:22 UTC
          </p>
        </div>

        <div className="so-range-group" role="group" aria-label="Time window">
          {RANGES.map((item) => {
            const active = range === item;
            return (
              <button
                key={item}
                type="button"
                className={`so-range-btn so-mono-sm ${active ? 'is-active' : ''}`}
                onClick={() => setRange(item)}
              >
                {item}
              </button>
            );
          })}
        </div>
      </section>

      {/* Top Glanceable KPI Row (3-column equal-height) */}
      <section aria-label="Key reliability metrics" className="so-kpi-grid">
        <article className="so-card so-kpi-card">
          <div className="so-kpi-top">
            <span className="so-label-md so-muted">Active incidents</span>
            <Badge variant="error" dot>
              {p1Incidents.length} P1
            </Badge>
          </div>
          <div className="so-kpi-bottom">
            <span className="so-display-lg tabular-nums">{incidents.length}</span>
            <span className="so-body-sm so-muted tabular-nums">{activeSubText}</span>
          </div>
        </article>

        <article className="so-card so-kpi-card">
          <div className="so-kpi-top">
            <span className="so-label-md so-muted">Median MTTA</span>
            <Badge variant="success">{metrics.mttaBadge}</Badge>
          </div>
          <div className="so-kpi-bottom">
            <span className="so-display-lg tabular-nums">{metrics.mtta}</span>
            <span className="so-body-sm so-muted tabular-nums">{metrics.mttaTarget}</span>
          </div>
        </article>

        <article className="so-card so-kpi-card">
          <div className="so-kpi-top">
            <span className="so-label-md so-muted">SLA compliance</span>
            <Badge variant={metrics.slaBadgeVariant}>{metrics.slaBadge}</Badge>
          </div>
          <div className="so-kpi-bottom">
            <span className="so-display-lg tabular-nums">{metrics.sla}</span>
            <span className="so-body-sm so-muted tabular-nums">{metrics.slaTarget}</span>
          </div>
        </article>
      </section>

      {/* 2-Column Split: 65% Trend & Service Reliability (8 cols) + 35% P1 Escalations & Activity (4 cols) */}
      <div className="so-workspace-grid">
        <section
          aria-label="Incident trends and service reliability"
          className="so-queue-column so-gap-lg"
        >
          {/* Incident Volume by Severity Chart */}
          <article className="so-card so-chart-card">
            <header className="so-chart-header">
              <div>
                <h2 className="so-title-md">Incident volume by severity</h2>
                <p className="so-body-sm so-muted">{metrics.volumeSubtitle}</p>
              </div>
              <div className="so-chart-legend">
                <div className="so-legend-item">
                  <span className="so-legend-swatch so-bg-accent" aria-hidden="true" />
                  <span className="so-label-sm so-muted">P1</span>
                </div>
                <div className="so-legend-item">
                  <span className="so-legend-swatch so-bg-warning" aria-hidden="true" />
                  <span className="so-label-sm so-muted">P2</span>
                </div>
                <div className="so-legend-item">
                  <span className="so-legend-swatch so-bg-primary-container" aria-hidden="true" />
                  <span className="so-label-sm so-muted">P3</span>
                </div>
              </div>
            </header>

            <div className="so-volume-chart" role="img" aria-label={`Stacked bar chart of ${range} incident volume`}>
              {chartSeries.map((bucket) => {
                const scale = maxBarTotal > 7 ? 120 / (maxBarTotal * UNIT_PX) : 1;
                const h1 = Math.round(bucket.p1 * UNIT_PX * scale);
                const h2 = Math.round(bucket.p2 * UNIT_PX * scale);
                const h3 = Math.round(bucket.p3 * UNIT_PX * scale);
                return (
                  <div key={bucket.day} className="so-chart-col">
                    <div className="so-chart-stack">
                      {bucket.p1 > 0 && (
                        <div
                          className="so-bar-seg so-bg-accent"
                          style={{ height: `${Math.max(8, h1)}px` }}
                          title={`${bucket.p1} P1`}
                        />
                      )}
                      {bucket.p2 > 0 && (
                        <div
                          className="so-bar-seg so-bg-warning"
                          style={{ height: `${Math.max(8, h2)}px` }}
                          title={`${bucket.p2} P2`}
                        />
                      )}
                      {bucket.p3 > 0 && (
                        <div
                          className="so-bar-seg so-bg-primary-container"
                          style={{ height: `${Math.max(8, h3)}px` }}
                          title={`${bucket.p3} P3`}
                        />
                      )}
                    </div>
                    <span
                      className={`so-mono-sm ${
                        bucket.current ? 'so-text-primary' : 'so-muted'
                      }`}
                    >
                      {bucket.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Service Reliability Breakdown Table */}
          <div className="so-section-block">
            <h2 className="so-title-md">Service reliability &amp; error budget</h2>
            <div className="so-table-panel">
              <table className="so-table">
                <thead className="so-table-head">
                  <tr>
                    <th scope="col" className="so-th">
                      Service
                    </th>
                    <th scope="col" className="so-th so-th--right">
                      7d Incidents
                    </th>
                    <th scope="col" className="so-th so-th--right">
                      MTTR
                    </th>
                    <th scope="col" className="so-th so-th--right">
                      Error budget
                    </th>
                    <th scope="col" className="so-th so-th--right">
                      Actuator
                    </th>
                  </tr>
                </thead>
                <tbody className="so-table-body">
                  {SERVICE_RELIABILITY_ROWS.map((row) => (
                    <tr key={row.service} className="so-tr-static">
                      <td className="so-td-compact so-mono-md">{row.service}</td>
                      <td className="so-td-compact so-mono-sm so-td--right tabular-nums">
                        {row.incidents7d}
                      </td>
                      <td className="so-td-compact so-mono-sm so-td--right tabular-nums">
                        {row.mttr}
                      </td>
                      <td
                        className={`so-td-compact so-mono-sm so-td--right tabular-nums so-tone-${row.budgetTone}`}
                      >
                        {row.errorBudget}
                      </td>
                      <td className="so-td-compact so-td--right">
                        <Badge variant={row.actuatorVariant} dot>
                          {row.actuator}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <aside
          aria-label="P1 escalations and recent activity"
          className="so-aside-column"
        >
          {/* Active P1 Escalations */}
          <article className="so-card so-roster-card">
            <header className="so-roster-header">
              <h2 className="so-title-md">Active P1 escalations</h2>
              <Badge variant="error" dot>
                {p1Incidents.length} Urgent
              </Badge>
            </header>

            {p1Incidents.length === 0 ? (
              <p className="so-body-sm so-muted">
                No active P1 escalations at this time.
              </p>
            ) : (
              <ul className="so-escalation-list">
                {p1Incidents.slice(0, 4).map((inc) => (
                  <li key={inc.id} className="so-escalation-item">
                    <div className="so-escalation-top">
                      <span className="so-mono-sm so-text-primary tabular-nums">
                        {inc.id}
                      </span>
                      <span className="so-mono-sm so-text-error tabular-nums">
                        {inc.sla}
                      </span>
                    </div>
                    <span className="so-body-sm">{inc.title}</span>
                    <span className="so-mono-sm so-muted">
                      {inc.service} · {inc.owner}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <footer className="so-card-footer-top">
              <button
                type="button"
                className="so-btn so-btn--secondary so-btn--full"
                onClick={onOpenIncidentQueue}
              >
                Open Incident Queue
              </button>
            </footer>
          </article>

          {/* Recent Operational Activity */}
          <article className="so-card so-roster-card">
            <header className="so-card-header-simple">
              <h2 className="so-title-md">Recent activity</h2>
              <p className="so-body-sm so-muted">Live audit log across Spring Cloud</p>
            </header>

            <ol className="so-timeline-list">
              {RECENT_ACTIVITY_LOG.map((entry, idx) => (
                <li key={`${entry.time}-${idx}`} className="so-timeline-item">
                  <span className="so-mono-sm so-muted tabular-nums so-nowrap">
                    {entry.time}
                  </span>
                  <span className="so-body-sm">{entry.message}</span>
                </li>
              ))}
            </ol>
          </article>
        </aside>
      </div>
    </>
  );
}
