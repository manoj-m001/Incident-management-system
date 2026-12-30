export const MICROSERVICES = [
  {
    id: 'checkout-api',
    name: 'checkout-api',
    version: 'v2.14.3',
    bootVersion: 'Spring Boot 3.4.1',
    region: 'us-east-1',
    pods: 6,
    status: 'DEGRADED',
    badgeLabel: 'DOWN (db)',
    badgeVariant: 'error',
    metrics: [
      { label: 'p99 latency', value: '1,420ms', tone: 'error' },
      { label: 'HikariPool-1', value: '50 / 50 active', tone: 'default' },
      { label: 'JVM heap', value: '89% (3.56 GB)', tone: 'default' },
      { label: 'Active incident', value: 'INC-4821', tone: 'primary' },
    ],
    inspector: {
      threads: '198 / 200',
      threadsUrgent: true,
      metaspace: '214 MB',
      uptime: '14d 06h 12m',
      owner: 'Marcus Chen',
      checkedAt: '14:22:08 UTC',
      payload: `{
  "status": "DOWN",
  "components": {
    "db": { "status": "DOWN", "error": "HikariPool-1 timeout" },
    "diskSpace": { "status": "UP" },
    "ping": { "status": "UP" }
  }
}`,
    },
  },
  {
    id: 'order-fulfillment',
    name: 'order-fulfillment',
    version: 'v1.9.0',
    bootVersion: 'Spring Boot 3.4.1',
    region: 'us-east-1',
    pods: 4,
    status: 'DEGRADED',
    badgeLabel: 'DEGRADED',
    badgeVariant: 'warning',
    metrics: [
      { label: 'p99 latency', value: '680ms', tone: 'warning' },
      { label: 'Kafka lag', value: '45,820 msgs', tone: 'error' },
      { label: 'JVM heap', value: '74% (2.96 GB)', tone: 'default' },
      { label: 'Active incident', value: 'INC-4819', tone: 'primary' },
    ],
    inspector: {
      threads: '84 / 200',
      threadsUrgent: false,
      metaspace: '188 MB',
      uptime: '9d 18h 40m',
      owner: 'Priya Nair',
      checkedAt: '14:22:08 UTC',
      payload: `{
  "status": "OUT_OF_SERVICE",
  "components": {
    "kafka": { "status": "DOWN", "lag": 45820 },
    "db": { "status": "UP" },
    "ping": { "status": "UP" }
  }
}`,
    },
  },
  {
    id: 'search-elastic',
    name: 'search-elastic',
    version: 'v3.4.1',
    bootVersion: 'Spring Boot 3.4.0',
    region: 'us-west-2',
    pods: 5,
    status: 'HEALTHY',
    badgeLabel: 'UP',
    badgeVariant: 'success',
    metrics: [
      { label: 'p99 latency', value: '48ms', tone: 'default' },
      { label: 'GC OldGen', value: '12ms pause', tone: 'default' },
      { label: 'JVM heap', value: '62% (4.96 GB)', tone: 'default' },
      { label: 'Active incident', value: 'INC-4816', tone: 'muted' },
    ],
    inspector: {
      threads: '42 / 200',
      threadsUrgent: false,
      metaspace: '302 MB',
      uptime: '22d 11h 05m',
      owner: 'Elena Rostova',
      checkedAt: '14:22:08 UTC',
      payload: `{
  "status": "UP",
  "components": {
    "elasticsearch": { "status": "UP", "shards": "3/3" },
    "diskSpace": { "status": "UP" },
    "ping": { "status": "UP" }
  }
}`,
    },
  },
  {
    id: 'inventory-sync',
    name: 'inventory-sync',
    version: 'v2.8.2',
    bootVersion: 'Spring Boot 3.4.1',
    region: 'us-east-1',
    pods: 3,
    status: 'HEALTHY',
    badgeLabel: 'UP',
    badgeVariant: 'success',
    metrics: [
      { label: 'p99 latency', value: '34ms', tone: 'default' },
      { label: 'Redis hit rate', value: '96.8%', tone: 'success' },
      { label: 'JVM heap', value: '51% (1.02 GB)', tone: 'default' },
      { label: 'Active incident', value: 'None', tone: 'muted' },
    ],
    inspector: {
      threads: '29 / 200',
      threadsUrgent: false,
      metaspace: '156 MB',
      uptime: '31d 02h 19m',
      owner: 'David Kim',
      checkedAt: '14:22:08 UTC',
      payload: `{
  "status": "UP",
  "components": {
    "redis": { "status": "UP", "hitRate": "96.8%" },
    "db": { "status": "UP" },
    "ping": { "status": "UP" }
  }
}`,
    },
  },
];

export const DOWNSTREAM_DEPENDENCIES = [
  {
    name: 'PostgreSQL Primary (RDS)',
    indicator: 'DOWN',
    badgeVariant: 'error',
    response: '3,002ms (timeout)',
    responseTone: 'error',
    pool: '50 / 50 max',
  },
  {
    name: 'Apache Kafka Cluster',
    indicator: 'DEGRADED',
    badgeVariant: 'warning',
    response: '412ms',
    responseTone: 'warning',
    pool: '12 / 12 consumers',
  },
  {
    name: 'Redis Sentinel Cache',
    indicator: 'UP',
    badgeVariant: 'success',
    response: '4ms',
    responseTone: 'muted',
    pool: '18 / 64 active',
  },
  {
    name: 'Elasticsearch 8.12',
    indicator: 'UP',
    badgeVariant: 'success',
    response: '19ms',
    responseTone: 'muted',
    pool: '3 / 3 green shards',
  },
];
