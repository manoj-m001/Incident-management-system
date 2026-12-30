import { NAV_GROUPS } from '../data/incidentsData';
import { Icon } from './Icons';

export function Sidebar({ activeNav, onSelectNav, mobileOpen, onCloseMobile }) {
  return (
    <>
      {mobileOpen && (
        <div
          className="so-sidebar-backdrop"
          aria-hidden="true"
          onClick={onCloseMobile}
        />
      )}
      <aside
        aria-label="Primary navigation"
        className={`so-sidebar ${mobileOpen ? 'is-open' : ''}`}
      >
        <div className="so-sidebar-header">
          <a
            href="#incidents"
            className="so-brand-link"
            onClick={(e) => {
              e.preventDefault();
              onSelectNav('incidents');
              onCloseMobile();
            }}
          >
            <span className="so-brand-mark">
              <Icon name="shield" size={18} />
            </span>
            <span className="so-brand-name">SentinelOps</span>
          </a>
        </div>

        <nav aria-label="Workspace sections" className="so-nav">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="so-nav-group">
              <span className="so-nav-group-label">{group.label}</span>
              {group.items.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`so-nav-item ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectNav(item.id);
                      onCloseMobile();
                    }}
                  >
                    <Icon name={item.icon} size={18} />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="so-sidebar-footer">
          <div className="so-cluster-status">
            <span
              role="status"
              aria-label="Spring Boot Actuator stream connected"
              className="so-live-dot"
            />
            <span className="so-mono-sm so-muted">prod-us-east</span>
          </div>
          <span className="so-label-sm so-text-success">Live</span>
        </div>
      </aside>
    </>
  );
}
