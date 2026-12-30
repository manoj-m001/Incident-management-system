import { ON_CALL_ROSTER } from '../data/incidentsData';
import { Badge } from './Badge';

export function OnCallRosterCard() {
  return (
    <article aria-label="Primary on-call roster" className="so-card so-roster-card">
      <header className="so-roster-header">
        <div>
          <h2 className="so-title-md">On-call roster</h2>
          <p className="so-body-sm so-muted">Spring Cloud Core · Shift ends 18:00 UTC</p>
        </div>
        <Badge variant="success" dot>
          3 Active
        </Badge>
      </header>

      <ul className="so-roster-list">
        {ON_CALL_ROSTER.map((member) => (
          <li key={member.id} className="so-roster-item">
            <div className="so-roster-person">
              <span className={`so-avatar so-avatar--${member.avatarVariant}`}>
                {member.initials}
              </span>
              <div className="so-roster-meta">
                <span className="so-label-lg">{member.name}</span>
                <span className="so-body-sm so-muted">{member.role}</span>
              </div>
            </div>
            {member.available ? (
              <span className="so-body-sm so-text-success">{member.assignment}</span>
            ) : (
              <span className="so-mono-sm so-text-primary">{member.assignment}</span>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}
