import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import {
  CURRENT_USER,
  INITIAL_INCIDENTS,
  NAV_GROUPS,
  SERVICE_VERSIONS,
} from './data/incidentsData';
import { LiveIncidentPage } from './pages/LiveIncidentPage';
import { OrganizationTeamPage } from './pages/OrganizationTeamPage';
import { OverviewDashboardPage } from './pages/OverviewDashboardPage';
import { PlaceholderSectionPage } from './pages/PlaceholderSectionPage';
import { ServicesHealthPage } from './pages/ServicesHealthPage';
import './styles/sentinelops.css';

const VALID_NAV_IDS = new Set(
  NAV_GROUPS.flatMap((group) => group.items.map((item) => item.id)),
);

function getNavFromHash() {
  const hash = window.location.hash.replace('#', '').trim();
  return VALID_NAV_IDS.has(hash) ? hash : 'incidents';
}

function getCurrentUtcHHMM() {
  const now = new Date();
  const hh = String(now.getUTCHours()).padStart(2, '0');
  const mm = String(now.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function getSectionLabel(navId) {
  for (const group of NAV_GROUPS) {
    const found = group.items.find((item) => item.id === navId);
    if (found) return found.label;
  }
  return 'Workspace';
}

function App() {
  const [activeNav, setActiveNav] = useState(getNavFromHash);
  const [incidents, setIncidents] = useState(INITIAL_INCIDENTS);
  const [selectedIds, setSelectedIds] = useState(['INC-4821']);
  const [activeIncidentId, setActiveIncidentId] = useState('INC-4821');
  const [serviceFilter, setServiceFilter] = useState('ALL');
  const [lastResolved, setLastResolved] = useState(null);

  useEffect(() => {
    const onHashChange = () => setActiveNav(getNavFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (navId) => {
    setActiveNav(navId);
    if (window.location.hash !== `#${navId}`) {
      window.location.hash = navId;
    }
  };

  const handleToggleRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleAllVisible = (checked, visibleIds) => {
    if (checked) {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    } else {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    }
  };

  const handleAcknowledge = (ids) => {
    const idSet = new Set(Array.isArray(ids) ? ids : [ids]);
    const time = getCurrentUtcHHMM();
    setIncidents((prev) =>
      prev.map((inc) => {
        if (!idSet.has(inc.id) || inc.status === 'Acknowledged') return inc;
        return {
          ...inc,
          status: 'Acknowledged',
          timeline: [
            { time, message: `Incident acknowledged by ${CURRENT_USER}` },
            ...inc.timeline,
          ],
        };
      }),
    );
  };

  const handleAssignToMe = (ids) => {
    const idSet = new Set(ids);
    const time = getCurrentUtcHHMM();
    setIncidents((prev) =>
      prev.map((inc) => {
        if (!idSet.has(inc.id)) return inc;
        return {
          ...inc,
          owner: CURRENT_USER,
          timeline: [
            { time, message: `Assigned to ${CURRENT_USER}` },
            ...inc.timeline,
          ],
        };
      }),
    );
  };

  const handleResolve = (id) => {
    const targetIndex = incidents.findIndex((inc) => inc.id === id);
    if (targetIndex === -1) return;

    const targetIncident = incidents[targetIndex];
    const remaining = incidents.filter((inc) => inc.id !== id);
    setIncidents(remaining);
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    setLastResolved({ incident: targetIncident, index: targetIndex });

    if (activeIncidentId === id) {
      setActiveIncidentId(remaining[0]?.id ?? null);
    }
  };

  const handleUndoResolve = () => {
    if (!lastResolved) return;
    setIncidents((prev) => {
      const next = [...prev];
      next.splice(lastResolved.index, 0, lastResolved.incident);
      return next;
    });
    setActiveIncidentId(lastResolved.incident.id);
    setLastResolved(null);
  };

  const handleCreateIncident = ({ title, service, severity, owner }) => {
    const numericIds = incidents
      .map((inc) => Number.parseInt(inc.id.replace('INC-', ''), 10))
      .filter((n) => !Number.isNaN(n));
    const nextNum = (numericIds.length > 0 ? Math.max(...numericIds) : 4821) + 1;
    const newId = `INC-${nextNum}`;
    const time = getCurrentUtcHHMM();

    const newIncident = {
      id: newId,
      title,
      service,
      version: SERVICE_VERSIONS[service] ?? 'v1.0.0',
      region: 'us-east-1',
      severity,
      owner,
      sla: severity === 'P1' ? '15m left' : severity === 'P2' ? '45m left' : '4h left',
      slaUrgent: severity === 'P1',
      status: 'Open',
      metrics: [
        {
          label: 'HTTP 5xx rate',
          value: severity === 'P1' ? '9.6%' : '1.4%',
          isError: severity === 'P1',
        },
        { label: 'Active threads', value: '38 / 50 active', isError: false },
      ],
      timeline: [
        { time, message: `Incident declared by ${CURRENT_USER} (${severity})` },
      ],
    };

    setIncidents((prev) => [newIncident, ...prev]);
    setActiveIncidentId(newId);
    setServiceFilter('ALL');
    navigateTo('incidents');
  };

  const handleViewServiceIncidents = (serviceId) => {
    setServiceFilter(serviceId);
    navigateTo('incidents');
  };

  return (
    <AppShell
      activeNav={activeNav}
      onSelectNav={navigateTo}
      onCreateIncident={handleCreateIncident}
    >
      {activeNav === 'dashboard' && (
        <OverviewDashboardPage
          incidents={incidents}
          onOpenIncidentQueue={() => {
            setServiceFilter('ALL');
            navigateTo('incidents');
          }}
        />
      )}

      {activeNav === 'incidents' && (
        <LiveIncidentPage
          incidents={incidents}
          selectedIds={selectedIds}
          activeIncidentId={activeIncidentId}
          serviceFilter={serviceFilter}
          lastResolved={lastResolved}
          onSelectIncident={setActiveIncidentId}
          onToggleRow={handleToggleRow}
          onToggleAllVisible={handleToggleAllVisible}
          onServiceFilterChange={setServiceFilter}
          onAcknowledge={handleAcknowledge}
          onAssignToMe={handleAssignToMe}
          onResolve={handleResolve}
          onUndoResolve={handleUndoResolve}
        />
      )}

      {activeNav === 'services' && (
        <ServicesHealthPage onViewServiceIncidents={handleViewServiceIncidents} />
      )}

      {activeNav === 'team' && <OrganizationTeamPage />}

      {!['dashboard', 'incidents', 'services', 'team'].includes(activeNav) && (
        <PlaceholderSectionPage
          sectionLabel={getSectionLabel(activeNav)}
          onNavigate={navigateTo}
        />
      )}
    </AppShell>
  );
}

export default App;
