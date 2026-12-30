export const RBAC_ROLES = ['Commander', 'Responder', 'Viewer'];

export const INITIAL_TEAM_MEMBERS = [
  {
    id: 'marcus',
    initials: 'MC',
    name: 'Marcus Chen',
    email: 'marcus.chen@sentinelops.io',
    role: 'Commander',
    squad: 'checkout-api',
    shiftStatus: 'Active Shift',
    lastActive: '1m ago',
    avatarVariant: 'primary',
  },
  {
    id: 'priya',
    initials: 'PN',
    name: 'Priya Nair',
    email: 'priya.nair@sentinelops.io',
    role: 'Commander',
    squad: 'order-fulfillment',
    shiftStatus: 'Active Shift',
    lastActive: '4m ago',
    avatarVariant: 'secondary',
  },
  {
    id: 'david',
    initials: 'DK',
    name: 'David Kim',
    email: 'david.kim@sentinelops.io',
    role: 'Responder',
    squad: 'inventory-sync',
    shiftStatus: 'Backup',
    lastActive: '12m ago',
    avatarVariant: 'neutral',
  },
  {
    id: 'elena',
    initials: 'ER',
    name: 'Elena Rostova',
    email: 'elena.rostova@sentinelops.io',
    role: 'Responder',
    squad: 'search-elastic',
    shiftStatus: 'Active Shift',
    lastActive: '18m ago',
    avatarVariant: 'neutral',
  },
  {
    id: 'sora',
    initials: 'ST',
    name: 'Sora Takahashi',
    email: 'sora.t@sentinelops.io',
    role: 'Responder',
    squad: 'checkout-api',
    shiftStatus: 'Off-duty',
    lastActive: '2h ago',
    avatarVariant: 'neutral',
  },
  {
    id: 'liam',
    initials: 'LO',
    name: "Liam O'Connor",
    email: 'liam.oconnor@sentinelops.io',
    role: 'Viewer',
    squad: 'all-services',
    shiftStatus: 'Off-duty',
    lastActive: '5h ago',
    avatarVariant: 'neutral',
  },
];

export const INITIAL_ESCALATION_TIERS = [
  { tier: 'Tier 1 · Primary', assignee: 'Marcus Chen' },
  { tier: 'Tier 2 · Backup (10m)', assignee: 'David Kim' },
  { tier: 'Tier 3 · DB & JVM (20m)', assignee: 'Priya Nair' },
];

export const ROLE_PERMISSIONS = [
  {
    role: 'Commander',
    tone: 'primary',
    description:
      'Declare/resolve P1, trigger canary rollbacks, manage team roles.',
  },
  {
    role: 'Responder',
    tone: 'default',
    description:
      'Acknowledge incidents, poll Actuator /health, update timelines.',
  },
  {
    role: 'Viewer',
    tone: 'muted',
    description:
      'Read-only access to incident queue, SLA metrics, and postmortems.',
  },
];
