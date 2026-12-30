import { Icon } from './Icons';

export function TopBar({
  onOpenDeclareModal,
  onOpenMobileNav,
  activeGroupLabel = 'Operations',
  activeSectionLabel = 'Incidents',
  onNavigateHome,
}) {
  return (
    <header className="so-topbar">
      <div className="so-topbar-inner">
        <div className="so-topbar-left">
          <button
            type="button"
            className="so-mobile-menu-btn"
            aria-label="Open navigation"
            onClick={onOpenMobileNav}
          >
            <Icon name="menu" size={18} />
          </button>

          <a
            href="#incidents"
            className="so-brand-link so-mobile-brand"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
          >
            <span className="so-brand-mark">
              <Icon name="shield" size={18} />
            </span>
            <span className="so-brand-name">SentinelOps</span>
          </a>

          <div className="so-breadcrumb">
            <span className="so-label-md so-muted">{activeGroupLabel}</span>
            <Icon name="chevron_right" size={16} className="so-muted" />
            <span className="so-label-md">{activeSectionLabel}</span>
          </div>
        </div>

        <div className="so-topbar-actions">
          <div className="so-runtime-pill">
            <span className="so-live-dot" aria-hidden="true" />
            <span className="so-mono-sm so-muted">Spring Boot 3.4</span>
          </div>

          <button
            type="button"
            className="so-btn so-btn--primary"
            onClick={onOpenDeclareModal}
          >
            <Icon name="add_alert" size={18} />
            <span>Declare Incident</span>
          </button>
        </div>
      </div>
    </header>
  );
}
