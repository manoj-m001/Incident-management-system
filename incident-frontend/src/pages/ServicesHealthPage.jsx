import { useMemo, useState } from 'react';
import { Badge } from '../components/Badge';
import { Icon } from '../components/Icons';
import { DOWNSTREAM_DEPENDENCIES, MICROSERVICES } from '../data/servicesData';

export function ServicesHealthPage({ onViewServiceIncidents }) {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [regionFilter, setRegionFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState('checkout-api');
  const [polledTimestamps, setPolledTimestamps] = useState({});

  const counts = useMemo(() => {
    return MICROSERVICES.reduce(
      (acc, svc) => {
        acc.ALL += 1;
        if (svc.status === 'DEGRADED') acc.DEGRADED += 1;
        if (svc.status === 'HEALTHY') acc.HEALTHY += 1;
        return acc;
      },
      { ALL: 0, DEGRADED: 0, HEALTHY: 0 },
    );
  }, []);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MICROSERVICES.filter((svc) => {
      const matchStatus = statusFilter === 'ALL' || svc.status === statusFilter;
      const matchRegion = regionFilter === 'ALL' || svc.region === regionFilter;
      const matchQuery = !q || svc.name.toLowerCase().includes(q);
      return matchStatus && matchRegion && matchQuery;
    });
  }, [statusFilter, regionFilter, searchQuery]);

  const inspectedService = useMemo(() => {
    return (
      MICROSERVICES.find((svc) => svc.id === selectedServiceId) ||
      filteredServices[0] ||
      MICROSERVICES[0]
    );
  }, [selectedServiceId, filteredServices]);

  const handlePollHealth = () => {
    if (!inspectedService) return;
    const nowUtc = new Date().toISOString().slice(11, 19) + ' UTC';
    setPolledTimestamps((prev) => ({
      ...prev,
      [inspectedService.id]: nowUtc,
    }));
  };

  const statusChips = [
    { key: 'ALL', label: `All (${counts.ALL})` },
    { key: 'DEGRADED', label: `Degraded (${counts.DEGRADED})` },
    { key: 'HEALTHY', label: `Healthy (${counts.HEALTHY})` },
  ];

  return (
    <>
      {/* Page Header & Cluster Health Strip */}
      <section aria-labelledby="services-page-title" className="so-summary-strip">
        <div className="so-summary-heading">
          <h1 id="services-page-title" className="so-headline-lg">
            System services health monitor
          </h1>
          <p className="so-body-md so-muted">
            4 Spring Boot microservices · Actuator /health &amp; Micrometer telemetry at 14:22 UTC
          </p>
        </div>

        <div className="so-summary-metrics">
          <div className="so-metric-chip">
            <span className="so-live-dot" aria-hidden="true" />
            <div className="so-metric-chip-text">
              <span className="so-title-md tabular-nums">{counts.HEALTHY}</span>
              <span className="so-body-sm so-muted">Healthy</span>
            </div>
          </div>

          <div className="so-metric-chip">
            <span className="so-dot-accent" aria-hidden="true" />
            <div className="so-metric-chip-text">
              <span className="so-title-md tabular-nums">{counts.DEGRADED}</span>
              <span className="so-body-sm so-muted">Degraded</span>
            </div>
          </div>

          <div className="so-metric-chip">
            <span className="so-title-md tabular-nums">99.14%</span>
            <span className="so-body-sm so-muted">Cluster uptime</span>
          </div>
        </div>
      </section>

      {/* 2-Column Split: 65% Services Grid + Dependencies (8 cols) & 35% Actuator Inspector (4 cols) */}
      <div className="so-workspace-grid">
        <section aria-label="Microservice health overview" className="so-queue-column so-gap-lg">
          {/* Filter Toolbar */}
          <div className="so-toolbar">
            <div className="so-chip-group" role="group" aria-label="Filter by health status">
              {statusChips.map((chip) => {
                const active = statusFilter === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    className={`so-chip ${active ? 'is-active' : ''}`}
                    onClick={() => setStatusFilter(chip.key)}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <div className="so-toolbar-controls">
              <label htmlFor="region-filter" className="sr-only">
                Filter by region
              </label>
              <select
                id="region-filter"
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="so-select so-mono-sm"
              >
                <option value="ALL">All regions</option>
                <option value="us-east-1">us-east-1</option>
                <option value="us-west-2">us-west-2</option>
              </select>

              <div className="so-search-wrap">
                <Icon name="search" size={16} className="so-search-icon" />
                <label htmlFor="service-search" className="sr-only">
                  Search services
                </label>
                <input
                  id="service-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search service..."
                  className="so-search-input"
                />
              </div>
            </div>
          </div>

          {/* 2x2 Spring Boot Microservice Health Cards */}
          {filteredServices.length === 0 ? (
            <div className="so-card">
              <p className="so-body-md so-muted">
                No microservices match the selected health status or region filter.
              </p>
            </div>
          ) : (
            <div className="so-services-grid">
              {filteredServices.map((svc) => {
                const selected = inspectedService?.id === svc.id;
                return (
                  <div
                    key={svc.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={selected}
                    className={`so-service-card ${selected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedServiceId(svc.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedServiceId(svc.id);
                      }
                    }}
                  >
                    <header className="so-service-card-header">
                      <div className="so-service-title-wrap">
                        <h2 className="so-title-md so-mono-title">{svc.name}</h2>
                        <p className="so-mono-sm so-muted">
                          {svc.version} · {svc.region} · {svc.pods} pods
                        </p>
                      </div>
                      <Badge variant={svc.badgeVariant} dot>
                        {svc.badgeLabel}
                      </Badge>
                    </header>

                    <div className="so-service-metrics-grid">
                      {svc.metrics.map((m) => (
                        <div key={m.label} className="so-service-metric">
                          <span className="so-label-sm so-muted">{m.label}</span>
                          <span
                            className={`so-mono-md tabular-nums ${
                              m.tone !== 'default' ? `so-tone-${m.tone}` : ''
                            }`}
                          >
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Downstream Actuator Dependency Matrix */}
          <div className="so-section-block">
            <h2 className="so-title-md">Downstream Actuator health indicators</h2>
            <div className="so-table-panel">
              <table className="so-table">
                <thead className="so-table-head">
                  <tr>
                    <th scope="col" className="so-th">
                      Dependency
                    </th>
                    <th scope="col" className="so-th">
                      Indicator
                    </th>
                    <th scope="col" className="so-th so-th--right">
                      Response
                    </th>
                    <th scope="col" className="so-th so-th--right">
                      Pool / Connections
                    </th>
                  </tr>
                </thead>
                <tbody className="so-table-body">
                  {DOWNSTREAM_DEPENDENCIES.map((dep) => (
                    <tr key={dep.name} className="so-tr-static">
                      <td className="so-td-compact so-body-md">{dep.name}</td>
                      <td className="so-td-compact">
                        <Badge variant={dep.badgeVariant} dot>
                          {dep.indicator}
                        </Badge>
                      </td>
                      <td
                        className={`so-td-compact so-mono-sm so-td--right tabular-nums so-tone-${dep.responseTone}`}
                      >
                        {dep.response}
                      </td>
                      <td className="so-td-compact so-mono-sm so-td--right tabular-nums">
                        {dep.pool}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Right Column: Service Actuator Inspector */}
        <aside aria-label="Service Actuator inspector" className="so-aside-column">
          {inspectedService && (
            <article className="so-card so-brief-card">
              <header className="so-brief-header">
                <div className="so-brief-badges">
                  <h2 className="so-title-md so-mono-title">{inspectedService.name}</h2>
                  <Badge variant={inspectedService.badgeVariant} dot>
                    {inspectedService.badgeLabel}
                  </Badge>
                </div>
                <p className="so-mono-sm so-muted">
                  {inspectedService.version} · {inspectedService.bootVersion} ·{' '}
                  {inspectedService.region}
                </p>
              </header>

              <div className="so-telemetry-grid">
                <div className="so-telemetry-box">
                  <span className="so-label-sm so-muted">Tomcat threads</span>
                  <span
                    className={`so-mono-md tabular-nums ${
                      inspectedService.inspector.threadsUrgent ? 'so-text-error' : ''
                    }`}
                  >
                    {inspectedService.inspector.threads}
                  </span>
                </div>
                <div className="so-telemetry-box">
                  <span className="so-label-sm so-muted">Metaspace</span>
                  <span className="so-mono-md tabular-nums">
                    {inspectedService.inspector.metaspace}
                  </span>
                </div>
                <div className="so-telemetry-box">
                  <span className="so-label-sm so-muted">Uptime</span>
                  <span className="so-mono-md tabular-nums">
                    {inspectedService.inspector.uptime}
                  </span>
                </div>
                <div className="so-telemetry-box">
                  <span className="so-label-sm so-muted">Owner</span>
                  <span className="so-body-md">{inspectedService.inspector.owner}</span>
                </div>
              </div>

              <div className="so-payload-section">
                <div className="so-payload-header">
                  <h3 className="so-label-md so-muted">Actuator /health payload</h3>
                  <span className="so-mono-sm so-muted tabular-nums">
                    {polledTimestamps[inspectedService.id] ||
                      inspectedService.inspector.checkedAt}
                  </span>
                </div>
                <pre className="so-payload-pre">{inspectedService.inspector.payload}</pre>
              </div>

              <footer className="so-brief-footer">
                <button
                  type="button"
                  className="so-btn so-btn--secondary so-btn--flex"
                  onClick={() => onViewServiceIncidents(inspectedService.id)}
                >
                  View Incidents
                </button>
                <button
                  type="button"
                  className="so-btn so-btn--primary so-btn--flex"
                  onClick={handlePollHealth}
                >
                  Poll /health
                </button>
              </footer>
            </article>
          )}
        </aside>
      </div>
    </>
  );
}
