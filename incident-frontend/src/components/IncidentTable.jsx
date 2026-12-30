import { SeverityBadge } from './Badge';

export function IncidentTable({
  incidents,
  selectedIds,
  activeIncidentId,
  onToggleRow,
  onToggleAll,
  onSelectIncident,
}) {
  const allVisibleSelected =
    incidents.length > 0 && incidents.every((inc) => selectedIds.includes(inc.id));

  return (
    <div className="so-table-panel">
      <table className="so-table">
        <thead className="so-table-head">
          <tr>
            <th scope="col" className="so-th-check">
              <input
                type="checkbox"
                checked={allVisibleSelected}
                onChange={(e) => onToggleAll(e.target.checked)}
                aria-label="Select all incidents"
                className="so-checkbox"
              />
            </th>
            <th scope="col" aria-sort="none" className="so-th so-nowrap">
              ID
            </th>
            <th scope="col" aria-sort="none" className="so-th">
              Incident &amp; service
            </th>
            <th scope="col" aria-sort="descending" className="so-th so-nowrap">
              Severity
            </th>
            <th scope="col" aria-sort="none" className="so-th so-nowrap">
              Owner
            </th>
            <th scope="col" aria-sort="none" className="so-th so-th--right so-nowrap">
              SLA
            </th>
          </tr>
        </thead>
        <tbody className="so-table-body">
          {incidents.length === 0 ? (
            <tr>
              <td colSpan={6} className="so-table-empty">
                No active incidents match the current filters.
              </td>
            </tr>
          ) : (
            incidents.map((incident) => {
              const isChecked = selectedIds.includes(incident.id);
              const isInspected = activeIncidentId === incident.id;
              return (
                <tr
                  key={incident.id}
                  aria-selected={isChecked}
                  className={`so-tr ${isChecked ? 'is-selected' : ''} ${
                    isInspected ? 'is-inspected' : ''
                  }`}
                  onClick={() => onSelectIncident(incident.id)}
                >
                  <td
                    className="so-td"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleRow(incident.id)}
                      aria-label={`Select ${incident.id}`}
                      className="so-checkbox"
                    />
                  </td>
                  <td className="so-td so-mono-md tabular-nums so-nowrap">
                    {incident.id}
                  </td>
                  <td className="so-td">
                    <div className="so-incident-cell">
                      <span className="so-body-md">{incident.title}</span>
                      <span className="so-mono-sm so-muted">
                        {incident.service} · {incident.version}
                      </span>
                    </div>
                  </td>
                  <td className="so-td so-nowrap">
                    <SeverityBadge severity={incident.severity} />
                  </td>
                  <td
                    className={`so-td so-body-md so-nowrap ${
                      incident.owner === 'Unassigned' ? 'so-muted' : ''
                    }`}
                  >
                    {incident.owner}
                  </td>
                  <td
                    className={`so-td so-mono-sm so-td--right tabular-nums so-nowrap ${
                      incident.slaUrgent ? 'so-text-error' : 'so-muted'
                    }`}
                  >
                    {incident.sla}
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
