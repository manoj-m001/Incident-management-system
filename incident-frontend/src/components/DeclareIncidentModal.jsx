import { useEffect, useRef, useState } from 'react';
import { COMMANDERS, SERVICES } from '../data/incidentsData';
import { Icon } from './Icons';

export function DeclareIncidentModal({ isOpen, onClose, onCreateIncident }) {
  const dialogRef = useRef(null);
  const [title, setTitle] = useState('');
  const [service, setService] = useState(SERVICES[0]);
  const [severity, setSeverity] = useState('P1');
  const [owner, setOwner] = useState(COMMANDERS[0]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    setTitle('');
    setService(SERVICES[0]);
    setSeverity('P1');
    setOwner(COMMANDERS[0]);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onCreateIncident({
      title: trimmed,
      service,
      severity,
      owner,
    });
    handleClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-declare-title"
      aria-describedby="modal-declare-desc"
      className="so-dialog"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          handleClose();
        }
      }}
    >
      <form onSubmit={handleSubmit}>
        <header className="so-dialog-header">
          <div>
            <h2 id="modal-declare-title" className="so-title-md">
              Declare new incident
            </h2>
            <p id="modal-declare-desc" className="so-body-sm so-muted so-mt-xs">
              Creates a Spring Boot incident record and pages the on-call owner.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            className="so-icon-btn"
            onClick={handleClose}
          >
            <Icon name="close" size={20} />
          </button>
        </header>

        <div className="so-dialog-body">
          <div className="so-field">
            <label htmlFor="new-inc-title" className="so-label-md">
              Incident summary
            </label>
            <input
              id="new-inc-title"
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Circuit breaker open on payment-gateway"
              className="so-input"
            />
          </div>

          <div className="so-field-grid">
            <div className="so-field">
              <label htmlFor="new-inc-service" className="so-label-md">
                Spring Boot service
              </label>
              <select
                id="new-inc-service"
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="so-input so-mono-sm"
              >
                {SERVICES.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>

            <div className="so-field">
              <label htmlFor="new-inc-severity" className="so-label-md">
                Severity
              </label>
              <select
                id="new-inc-severity"
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className="so-input"
              >
                <option value="P1">P1 Critical</option>
                <option value="P2">P2 High</option>
                <option value="P3">P3 Medium</option>
              </select>
            </div>
          </div>

          <div className="so-field">
            <label htmlFor="new-inc-owner" className="so-label-md">
              Incident commander
            </label>
            <select
              id="new-inc-owner"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              className="so-input"
            >
              {COMMANDERS.map((cmd) => (
                <option key={cmd} value={cmd}>
                  {cmd}
                </option>
              ))}
            </select>
          </div>
        </div>

        <footer className="so-dialog-footer">
          <button
            type="button"
            className="so-btn so-btn--secondary"
            onClick={handleClose}
          >
            Cancel
          </button>
          <button type="submit" className="so-btn so-btn--primary">
            Declare Incident
          </button>
        </footer>
      </form>
    </dialog>
  );
}
