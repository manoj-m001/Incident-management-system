import { useMemo, useState } from 'react';
import { Badge } from '../components/Badge';
import { Icon } from '../components/Icons';
import { InviteMemberModal } from '../components/InviteMemberModal';
import {
  INITIAL_ESCALATION_TIERS,
  INITIAL_TEAM_MEMBERS,
  RBAC_ROLES,
  ROLE_PERMISSIONS,
} from '../data/teamData';

export function OrganizationTeamPage() {
  const [members, setMembers] = useState(INITIAL_TEAM_MEMBERS);
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [escalationTiers, setEscalationTiers] = useState(INITIAL_ESCALATION_TIERS);
  const [rotationOverridden, setRotationOverridden] = useState(false);

  const counts = useMemo(() => {
    return members.reduce(
      (acc, m) => {
        acc.ALL += 1;
        if (m.role === 'Commander') acc.Commander += 1;
        if (m.role === 'Responder') acc.Responder += 1;
        if (m.role === 'Viewer') acc.Viewer += 1;
        if (m.shiftStatus === 'Active Shift') acc.onCall += 1;
        return acc;
      },
      { ALL: 0, Commander: 0, Responder: 0, Viewer: 0, onCall: 0 },
    );
  }, [members]);

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return members.filter((m) => {
      const matchRole = roleFilter === 'ALL' || m.role === roleFilter;
      const matchQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.squad.toLowerCase().includes(q);
      return matchRole && matchQ;
    });
  }, [members, roleFilter, searchQuery]);

  const handleRoleChange = (memberId, nextRole) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, role: nextRole } : m)),
    );
  };

  const handleInviteMember = ({ name, email, role, squad }) => {
    const initials = name
      .split(/\s+/)
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const newMember = {
      id: `${Date.now()}`,
      initials: initials || 'NE',
      name,
      email,
      role,
      squad,
      shiftStatus: 'Invited',
      lastActive: 'Just now',
      avatarVariant: 'neutral',
    };

    setMembers((prev) => [...prev, newMember]);
  };

  const handleOverrideRotation = () => {
    setEscalationTiers((prev) => {
      const [t1, t2, t3] = prev;
      return [
        { ...t1, assignee: t2.assignee },
        { ...t2, assignee: t1.assignee },
        t3,
      ];
    });
    setRotationOverridden((prev) => !prev);
  };

  const roleChips = [
    { key: 'ALL', label: `All (${counts.ALL})` },
    { key: 'Commander', label: `Commanders (${counts.Commander})` },
    { key: 'Responder', label: `Responders (${counts.Responder})` },
    { key: 'Viewer', label: `Viewers (${counts.Viewer})` },
  ];

  return (
    <>
      {/* Page Header & Team Summary Strip */}
      <section aria-labelledby="team-page-title" className="so-summary-strip">
        <div className="so-summary-heading">
          <h1 id="team-page-title" className="so-headline-lg">
            Organization team management
          </h1>
          <p className="so-body-md so-muted">
            {members.length} engineers across 3 Spring Cloud squads · Role-based incident permissions &amp; on-call rotations
          </p>
        </div>

        <div className="so-summary-metrics">
          <div className="so-metric-chip">
            <span className="so-title-md tabular-nums">{members.length}</span>
            <span className="so-body-sm so-muted">Members</span>
          </div>

          <div className="so-metric-chip">
            <span className="so-live-dot" aria-hidden="true" />
            <div className="so-metric-chip-text">
              <span className="so-title-md tabular-nums">{counts.onCall}</span>
              <span className="so-body-sm so-muted">On-call now</span>
            </div>
          </div>

          <div className="so-metric-chip">
            <span className="so-title-md tabular-nums">{counts.Commander}</span>
            <span className="so-body-sm so-muted">Commanders</span>
          </div>
        </div>
      </section>

      {/* 2-Column Split: 65% Team Directory (8 cols) + 35% On-Call Policy & RBAC (4 cols) */}
      <div className="so-workspace-grid">
        <section aria-label="Team directory" className="so-queue-column">
          {/* Filter & Invite Toolbar */}
          <div className="so-toolbar">
            <div className="so-chip-group" role="group" aria-label="Filter by role">
              {roleChips.map((chip) => {
                const active = roleFilter === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    className={`so-chip ${active ? 'is-active' : ''}`}
                    onClick={() => setRoleFilter(chip.key)}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <div className="so-toolbar-controls">
              <div className="so-search-wrap">
                <Icon name="search" size={16} className="so-search-icon" />
                <label htmlFor="team-search" className="sr-only">
                  Search team members
                </label>
                <input
                  id="team-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name or squad..."
                  className="so-search-input"
                />
              </div>

              <button
                type="button"
                className="so-btn so-btn--secondary so-btn--sm"
                onClick={() => setIsInviteOpen(true)}
              >
                <Icon name="person_add" size={16} />
                <span>Invite member</span>
              </button>
            </div>
          </div>

          {/* Team Members Table */}
          <div className="so-table-panel">
            <table className="so-table">
              <thead className="so-table-head">
                <tr>
                  <th scope="col" className="so-th">
                    Engineer
                  </th>
                  <th scope="col" className="so-th so-nowrap">
                    RBAC role
                  </th>
                  <th scope="col" className="so-th so-nowrap">
                    Primary squad
                  </th>
                  <th scope="col" className="so-th so-nowrap">
                    On-call status
                  </th>
                  <th scope="col" className="so-th so-th--right so-nowrap">
                    Last active
                  </th>
                </tr>
              </thead>
              <tbody className="so-table-body">
                {filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="so-table-empty">
                      No team members match the current role or search filter.
                    </td>
                  </tr>
                ) : (
                  filteredMembers.map((member) => (
                    <tr key={member.id} className="so-tr">
                      <td className="so-td-compact">
                        <div className="so-roster-person">
                          <span className={`so-avatar so-avatar--${member.avatarVariant}`}>
                            {member.initials}
                          </span>
                          <div className="so-roster-meta">
                            <span className="so-body-md">{member.name}</span>
                            <span className="so-body-sm so-muted">{member.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="so-td-compact so-nowrap">
                        <select
                          aria-label={`Role for ${member.name}`}
                          value={member.role}
                          onChange={(e) => handleRoleChange(member.id, e.target.value)}
                          className="so-select-sm"
                        >
                          {RBAC_ROLES.map((roleOpt) => (
                            <option key={roleOpt} value={roleOpt}>
                              {roleOpt}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="so-td-compact so-mono-sm so-nowrap">
                        {member.squad}
                      </td>
                      <td className="so-td-compact so-nowrap">
                        {member.shiftStatus === 'Active Shift' ? (
                          <Badge variant="success" dot>
                            Active Shift
                          </Badge>
                        ) : member.shiftStatus === 'Backup' ? (
                          <Badge variant="status">Backup</Badge>
                        ) : (
                          <span className="so-body-sm so-muted">{member.shiftStatus}</span>
                        )}
                      </td>
                      <td className="so-td-compact so-mono-sm so-muted so-td--right tabular-nums so-nowrap">
                        {member.lastActive}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right Column: Escalation Policy & RBAC Permissions */}
        <aside
          aria-label="Escalation policy and role permissions"
          className="so-aside-column"
        >
          <article className="so-card so-roster-card">
            <header className="so-roster-header">
              <div>
                <h2 className="so-title-md">Escalation rotation</h2>
                <p className="so-body-sm so-muted">Current window · 12:00 – 18:00 UTC</p>
              </div>
              <Badge variant={rotationOverridden ? 'warning' : 'success'} dot>
                {rotationOverridden ? 'Override' : 'Synced'}
              </Badge>
            </header>

            <dl className="so-dl-list">
              {escalationTiers.map((item) => (
                <div key={item.tier} className="so-dl-row">
                  <dt className="so-label-md so-muted">{item.tier}</dt>
                  <dd className="so-body-md so-dd">{item.assignee}</dd>
                </div>
              ))}
            </dl>

            <footer className="so-card-footer-top">
              <button
                type="button"
                className="so-btn so-btn--secondary so-btn--full"
                onClick={handleOverrideRotation}
              >
                {rotationOverridden ? 'Restore Primary Rotation' : 'Override Rotation'}
              </button>
            </footer>
          </article>

          <article className="so-card so-roster-card">
            <header className="so-card-header-simple">
              <h2 className="so-title-md">Role permissions</h2>
              <p className="so-body-sm so-muted">Spring Security RBAC scopes</p>
            </header>

            <ul className="so-permissions-list">
              {ROLE_PERMISSIONS.map((perm) => (
                <li key={perm.role} className="so-permission-item">
                  <span
                    className={`so-label-md ${
                      perm.tone === 'primary'
                        ? 'so-text-primary'
                        : perm.tone === 'muted'
                          ? 'so-muted'
                          : ''
                    }`}
                  >
                    {perm.role}
                  </span>
                  <span className="so-body-sm so-muted">{perm.description}</span>
                </li>
              ))}
            </ul>
          </article>
        </aside>
      </div>

      <InviteMemberModal
        isOpen={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        onInviteMember={handleInviteMember}
      />
    </>
  );
}
