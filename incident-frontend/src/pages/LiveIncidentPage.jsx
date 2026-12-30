import { useMemo, useState } from 'react';
import { BulkActionBar } from '../components/BulkActionBar';
import { CommandBriefCard } from '../components/CommandBriefCard';
import { IncidentTable } from '../components/IncidentTable';
import { OnCallRosterCard } from '../components/OnCallRosterCard';
import { QueueSummaryStrip } from '../components/QueueSummaryStrip';
import { QueueToolbar } from '../components/QueueToolbar';

export function LiveIncidentPage({
  incidents,
  selectedIds,
  activeIncidentId,
  serviceFilter,
  lastResolved,
  onSelectIncident,
  onToggleRow,
  onToggleAllVisible,
  onServiceFilterChange,
  onAcknowledge,
  onAssignToMe,
  onResolve,
  onUndoResolve,
}) {
  const [severityFilter, setSeverityFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const severityCounts = useMemo(() => {
    return incidents.reduce(
      (acc, inc) => {
        acc.ALL += 1;
        if (acc[inc.severity] !== undefined) {
          acc[inc.severity] += 1;
        }
        return acc;
      },
      { ALL: 0, P1: 0, P2: 0, P3: 0 },
    );
  }, [incidents]);

  const activeServiceCount = useMemo(() => {
    return new Set(incidents.map((inc) => inc.service)).size;
  }, [incidents]);

  const filteredIncidents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return incidents.filter((inc) => {
      const matchesSeverity =
        severityFilter === 'ALL' || inc.severity === severityFilter;
      const matchesService =
        serviceFilter === 'ALL' || inc.service === serviceFilter;
      const matchesQuery =
        !query ||
        inc.id.toLowerCase().includes(query) ||
        inc.title.toLowerCase().includes(query) ||
        inc.service.toLowerCase().includes(query) ||
        inc.owner.toLowerCase().includes(query);
      return matchesSeverity && matchesService && matchesQuery;
    });
  }, [incidents, severityFilter, serviceFilter, searchQuery]);

  const activeIncident = useMemo(() => {
    return (
      incidents.find((inc) => inc.id === activeIncidentId) ||
      filteredIncidents[0] ||
      incidents[0] ||
      null
    );
  }, [incidents, filteredIncidents, activeIncidentId]);

  return (
    <>
      <QueueSummaryStrip
        activeCount={incidents.length}
        serviceCount={activeServiceCount}
        p1Count={severityCounts.P1}
      />

      <div className="so-workspace-grid">
        <section aria-label="Incident queue" className="so-queue-column">
          <QueueToolbar
            severityFilter={severityFilter}
            onSeverityChange={setSeverityFilter}
            serviceFilter={serviceFilter}
            onServiceChange={onServiceFilterChange}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            counts={severityCounts}
          />

          {lastResolved && (
            <div className="so-notice-bar" role="status">
              <span className="so-label-md">
                {lastResolved.incident.id} marked resolved and removed from active queue.
              </span>
              <button
                type="button"
                className="so-notice-undo"
                onClick={onUndoResolve}
              >
                Undo
              </button>
            </div>
          )}

          <BulkActionBar
            selectedCount={selectedIds.length}
            onAcknowledgeSelected={() => onAcknowledge(selectedIds)}
            onAssignToMe={() => onAssignToMe(selectedIds)}
          />

          <IncidentTable
            incidents={filteredIncidents}
            selectedIds={selectedIds}
            activeIncidentId={activeIncident?.id ?? null}
            onToggleRow={onToggleRow}
            onToggleAll={(checked) =>
              onToggleAllVisible(
                checked,
                filteredIncidents.map((inc) => inc.id),
              )
            }
            onSelectIncident={onSelectIncident}
          />
        </section>

        <aside
          aria-label="Command brief and on-call roster"
          className="so-aside-column"
        >
          <CommandBriefCard
            incident={activeIncident}
            onAcknowledge={onAcknowledge}
            onResolve={onResolve}
          />
          <OnCallRosterCard />
        </aside>
      </div>
    </>
  );
}
