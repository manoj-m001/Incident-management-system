export const SERVICES = [
  'checkout-api',
  'order-fulfillment',
  'search-elastic',
  'inventory-sync',
];

export const SERVICE_VERSIONS = {
  'checkout-api': 'v2.14.3',
  'order-fulfillment': 'v1.9.0',
  'search-elastic': 'v3.4.1',
  'inventory-sync': 'v2.8.2',
};

export const COMMANDERS = [
  'Marcus Chen',
  'Priya Nair',
  'Elena Rostova',
  'David Kim',
  'Unassigned',
];

export const CURRENT_USER = 'Marcus Chen';

export const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', group: 'Overview', icon: 'dashboard', href: '#dashboard' },
      { id: 'activity', label: 'Activity', group: 'Overview', icon: 'history', href: '#activity' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { id: 'incidents', label: 'Incidents', group: 'Operations', icon: 'notifications_active', href: '#incidents', active: true },
      { id: 'agents', label: 'Agents', group: 'Operations', icon: 'support_agent', href: '#agents' },
      { id: 'services', label: 'Services', group: 'Operations', icon: 'dns', href: '#services' },
    ],
  },
  {
    label: 'Organization',
    items: [
      { id: 'settings', label: 'Settings', group: 'Organization', icon: 'settings', href: '#settings' },
      { id: 'team', label: 'Team', group: 'Organization', icon: 'group', href: '#team' },
    ],
  },
];

export const ON_CALL_ROSTER = [
  {
    id: 'mc',
    initials: 'MC',
    name: 'Marcus Chen',
    role: 'Incident Commander',
    assignment: 'INC-4821',
    available: false,
    avatarVariant: 'primary',
  },
  {
    id: 'pn',
    initials: 'PN',
    name: 'Priya Nair',
    role: 'JVM & Postgres Lead',
    assignment: 'INC-4819',
    available: false,
    avatarVariant: 'secondary',
  },
  {
    id: 'dk',
    initials: 'DK',
    name: 'David Kim',
    role: 'Secondary Escalation',
    assignment: 'Available',
    available: true,
    avatarVariant: 'neutral',
  },
];

export const INITIAL_INCIDENTS = [
  {
    id: 'INC-4821',
    title: 'HikariCP connection pool exhausted on primary datasource',
    service: 'checkout-api',
    version: 'v2.14.3',
    region: 'us-east-1',
    severity: 'P1',
    owner: 'Marcus Chen',
    sla: 'Breached +4m',
    slaUrgent: true,
    status: 'Acknowledged',
    metrics: [
      { label: 'HTTP 5xx rate', value: '18.4%', isError: true },
      { label: 'HikariPool-1', value: '50 / 50 active', isError: false },
    ],
    timeline: [
      { time: '14:21', message: 'Canary rollback to v2.14.2 initiated by Marcus Chen' },
      { time: '14:19', message: 'Incident acknowledged · War room #inc-4821 opened' },
      { time: '14:18', message: 'Spring Actuator alert: SQLTransientConnectionException' },
    ],
  },
  {
    id: 'INC-4819',
    title: 'Kafka consumer lag > 45k msgs on order-events topic',
    service: 'order-fulfillment',
    version: 'v1.9.0',
    region: 'us-east-1',
    severity: 'P1',
    owner: 'Priya Nair',
    sla: '8m left',
    slaUrgent: true,
    status: 'Investigating',
    metrics: [
      { label: 'HTTP 5xx rate', value: '4.2%', isError: true },
      { label: 'Consumer lag', value: '45,820 lag', isError: false },
    ],
    timeline: [
      { time: '14:15', message: 'Priya Nair scaled consumer group partitions to 12' },
      { time: '14:11', message: 'Dead-letter queue spike detected on partition-3' },
      { time: '14:10', message: 'PagerDuty P1 triggered by Micrometer consumer lag' },
    ],
  },
  {
    id: 'INC-4816',
    title: 'JVM OldGen GC pause spikes (> 2.4s) after heap resize',
    service: 'search-elastic',
    version: 'v3.4.1',
    region: 'us-west-2',
    severity: 'P2',
    owner: 'Elena Rostova',
    sla: '26m left',
    slaUrgent: false,
    status: 'Acknowledged',
    metrics: [
      { label: 'HTTP 5xx rate', value: '1.1%', isError: false },
      { label: 'JVM heap', value: '92% OldGen', isError: false },
    ],
    timeline: [
      { time: '14:04', message: 'Heap dump captured on pod search-elastic-02' },
      { time: '13:58', message: 'Elena Rostova acknowledged P2 alert' },
      { time: '13:56', message: 'G1GC humongous allocation warning logged' },
    ],
  },
  {
    id: 'INC-4814',
    title: 'Redis cache stampede on /api/v2/stock-levels',
    service: 'inventory-sync',
    version: 'v2.8.2',
    region: 'us-east-1',
    severity: 'P2',
    owner: 'Unassigned',
    sla: '31m left',
    slaUrgent: false,
    status: 'Open',
    metrics: [
      { label: 'Cache hit ratio', value: '34.2%', isError: true },
      { label: 'DB QPS spike', value: '14.2k req/s', isError: false },
    ],
    timeline: [
      { time: '13:51', message: 'TTL jitter disabled on stock-levels keyspace' },
      { time: '13:49', message: 'Redis eviction rate crossed 2,000 keys/sec' },
    ],
  },
  {
    id: 'INC-4811',
    title: 'Feign client timeout calling Stripe webhook verifier',
    service: 'checkout-api',
    version: 'v2.14.3',
    region: 'us-east-1',
    severity: 'P2',
    owner: 'David Kim',
    sla: '44m left',
    slaUrgent: false,
    status: 'Investigating',
    metrics: [
      { label: 'Feign timeout rate', value: '6.8%', isError: true },
      { label: 'p99 latency', value: '3,120 ms', isError: false },
    ],
    timeline: [
      { time: '13:42', message: 'David Kim enabled Resilience4j retry backoff' },
      { time: '13:38', message: 'SocketTimeoutException on stripe-verifier client' },
    ],
  },
  {
    id: 'INC-4808',
    title: 'Actuator /health/readiness intermittent 503 on pod-04',
    service: 'inventory-sync',
    version: 'v2.8.2',
    region: 'us-west-2',
    severity: 'P3',
    owner: 'Elena Rostova',
    sla: '2h 15m left',
    slaUrgent: false,
    status: 'Investigating',
    metrics: [
      { label: 'Readiness failures', value: '3 / 10m', isError: false },
      { label: 'Pod restarts', value: '1', isError: false },
    ],
    timeline: [
      { time: '13:22', message: 'Kubernetes probe timeout bumped to 5s on pod-04' },
      { time: '13:15', message: 'Downstream diskHealthIndicator reported slow I/O' },
    ],
  },
  {
    id: 'INC-4805',
    title: 'Flyway schema lock contention during canary rollout',
    service: 'order-fulfillment',
    version: 'v1.9.0',
    region: 'us-east-1',
    severity: 'P3',
    owner: 'Marcus Chen',
    sla: '3h 40m left',
    slaUrgent: false,
    status: 'Investigating',
    metrics: [
      { label: 'Blocked txns', value: '12', isError: false },
      { label: 'Lock wait max', value: '1,840 ms', isError: false },
    ],
    timeline: [
      { time: '12:55', message: 'Canary replica paused pending migration V42' },
      { time: '12:48', message: 'Flyway lock table contention logged in Postgres' },
    ],
  },
];
