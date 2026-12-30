export function BulkActionBar({ selectedCount, onAcknowledgeSelected, onAssignToMe }) {
  if (selectedCount === 0) return null;

  return (
    <div className="so-bulk-bar" role="region" aria-label="Bulk incident actions">
      <span className="so-label-md so-bulk-label tabular-nums">
        {selectedCount === 1
          ? '1 incident selected'
          : `${selectedCount} incidents selected`}
      </span>
      <div className="so-bulk-actions">
        <button
          type="button"
          className="so-btn so-btn--secondary so-btn--sm"
          onClick={onAcknowledgeSelected}
        >
          Acknowledge selected
        </button>
        <button
          type="button"
          className="so-btn so-btn--primary so-btn--sm"
          onClick={onAssignToMe}
        >
          Assign to me
        </button>
      </div>
    </div>
  );
}
