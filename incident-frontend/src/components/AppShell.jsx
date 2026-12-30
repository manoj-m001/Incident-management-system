import { useState } from 'react';
import { NAV_GROUPS } from '../data/incidentsData';
import { DeclareIncidentModal } from './DeclareIncidentModal';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

function getNavMeta(activeNav) {
  for (const group of NAV_GROUPS) {
    const found = group.items.find((item) => item.id === activeNav);
    if (found) {
      return { groupLabel: found.group, sectionLabel: found.label };
    }
  }
  return { groupLabel: 'Operations', sectionLabel: 'Incidents' };
}

export function AppShell({
  activeNav,
  onSelectNav,
  onCreateIncident,
  children,
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isDeclareOpen, setIsDeclareOpen] = useState(false);

  const { groupLabel, sectionLabel } = getNavMeta(activeNav);

  return (
    <div className="so-shell">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={onSelectNav}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
      />

      <div className="so-content-shell">
        <TopBar
          activeGroupLabel={groupLabel}
          activeSectionLabel={sectionLabel}
          onOpenDeclareModal={() => setIsDeclareOpen(true)}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onNavigateHome={() => onSelectNav('incidents')}
        />

        <main className="so-main">{children}</main>
      </div>

      <DeclareIncidentModal
        isOpen={isDeclareOpen}
        onClose={() => setIsDeclareOpen(false)}
        onCreateIncident={onCreateIncident}
      />
    </div>
  );
}
