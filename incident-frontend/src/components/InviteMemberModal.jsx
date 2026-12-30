import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '../data/incidentsData';
import { RBAC_ROLES } from '../data/teamData';
import { Icon } from './Icons';

export function InviteMemberModal({ isOpen, onClose, onInviteMember }) {
  const dialogRef = useRef(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Responder');
  const [squad, setSquad] = useState(SERVICES[0]);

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
    setName('');
    setEmail('');
    setRole('Responder');
    setSquad(SERVICES[0]);
    onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;

    onInviteMember({
      name: trimmedName,
      email: trimmedEmail,
      role,
      squad,
    });
    handleClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-invite-title"
      aria-describedby="modal-invite-desc"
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
            <h2 id="modal-invite-title" className="so-title-md">
              Invite team member
            </h2>
            <p id="modal-invite-desc" className="so-body-sm so-muted so-mt-xs">
              Grants Spring Security RBAC access and adds to squad rotation.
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
            <label htmlFor="invite-name" className="so-label-md">
              Full name
            </label>
            <input
              id="invite-name"
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Nadia Patel"
              className="so-input"
            />
          </div>

          <div className="so-field">
            <label htmlFor="invite-email" className="so-label-md">
              Work email
            </label>
            <input
              id="invite-email"
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nadia.patel@sentinelops.io"
              className="so-input"
            />
          </div>

          <div className="so-field-grid">
            <div className="so-field">
              <label htmlFor="invite-role" className="so-label-md">
                RBAC role
              </label>
              <select
                id="invite-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="so-input"
              >
                {RBAC_ROLES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="so-field">
              <label htmlFor="invite-squad" className="so-label-md">
                Primary squad
              </label>
              <select
                id="invite-squad"
                value={squad}
                onChange={(e) => setSquad(e.target.value)}
                className="so-input so-mono-sm"
              >
                {SERVICES.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>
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
            Send Invite
          </button>
        </footer>
      </form>
    </dialog>
  );
}
