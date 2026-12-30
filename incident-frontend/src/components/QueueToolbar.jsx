import { SERVICES } from '../data/incidentsData';
import { Icon } from './Icons';

export function QueueToolbar({
  severityFilter,
  onSeverityChange,
  serviceFilter,
  onServiceChange,
  searchQuery,
  onSearchChange,
  counts,
}) {
  const chips = [
    { key: 'ALL', label: `All (${counts.ALL})` },
    { key: 'P1', label: `P1 (${counts.P1})` },
    { key: 'P2', label: `P2 (${counts.P2})` },
    { key: 'P3', label: `P3 (${counts.P3})` },
  ];

  return (
    <div className="so-toolbar">
      <div className="so-chip-group" role="group" aria-label="Filter by severity">
        {chips.map((chip) => {
          const active = severityFilter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              className={`so-chip ${active ? 'is-active' : ''}`}
              onClick={() => onSeverityChange(chip.key)}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      <div className="so-toolbar-controls">
        <label htmlFor="service-filter" className="sr-only">
          Filter by Spring Boot service
        </label>
        <select
          id="service-filter"
          value={serviceFilter}
          onChange={(e) => onServiceChange(e.target.value)}
          className="so-select so-mono-sm"
        >
          <option value="ALL">All services</option>
          {SERVICES.map((svc) => (
            <option key={svc} value={svc}>
              {svc}
            </option>
          ))}
        </select>

        <div className="so-search-wrap">
          <Icon name="search" size={16} className="so-search-icon" />
          <label htmlFor="queue-search" className="sr-only">
            Search incidents
          </label>
          <input
            id="queue-search"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search INC or summary..."
            className="so-search-input"
          />
        </div>
      </div>
    </div>
  );
}
