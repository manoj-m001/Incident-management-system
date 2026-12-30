export function PlaceholderSectionPage({ sectionLabel, onNavigate }) {
  return (
    <section className="so-card so-placeholder-card">
      <div className="so-summary-heading">
        <h1 className="so-headline-lg">{sectionLabel}</h1>
        <p className="so-body-md so-muted">
          This workspace section is not yet defined in the Stitch design system. Use one of the implemented SentinelOps screens below.
        </p>
      </div>

      <div className="so-placeholder-actions">
        <button
          type="button"
          className="so-btn so-btn--primary"
          onClick={() => onNavigate('incidents')}
        >
          Live Incident Queue
        </button>
        <button
          type="button"
          className="so-btn so-btn--secondary"
          onClick={() => onNavigate('dashboard')}
        >
          Overview Dashboard
        </button>
        <button
          type="button"
          className="so-btn so-btn--secondary"
          onClick={() => onNavigate('services')}
        >
          Services Health
        </button>
        <button
          type="button"
          className="so-btn so-btn--secondary"
          onClick={() => onNavigate('team')}
        >
          Organization Team
        </button>
      </div>
    </section>
  );
}
