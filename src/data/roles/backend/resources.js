export const resources = {
  junior: {
    macos: [
      { name: 'Node.js Official Documentation', url: 'https://nodejs.org/docs/', type: 'documentation' },
      { name: 'Express.js Guide', url: 'https://expressjs.com/guide/', type: 'framework' },
      { name: 'MongoDB University', url: 'https://university.mongodb.com/', type: 'database' },
      { name: 'REST API Design Best Practices', url: 'https://restfulapi.net/', type: 'guide' }
    ],
    windows: [
      { name: 'Node.js Official Documentation', url: 'https://nodejs.org/docs/', type: 'documentation' },
      { name: 'Express.js Guide', url: 'https://expressjs.com/guide/', type: 'framework' },
      { name: 'SQL Server Documentation', url: 'https://docs.microsoft.com/sql/', type: 'database' },
      { name: 'ASP.NET Core Tutorial', url: 'https://docs.microsoft.com/aspnet/core/', type: 'framework' }
    ],
    linux: [
      { name: 'Linux Command Line Basics', url: 'https://linuxcommand.org/', type: 'system' },
      { name: 'Docker Getting Started', url: 'https://docs.docker.com/get-started/', type: 'containerization' },
      { name: 'PostgreSQL Tutorial', url: 'https://www.postgresql.org/docs/', type: 'database' },
      { name: 'Nginx Configuration Guide', url: 'https://nginx.org/en/docs/', type: 'server' }
    ]
  },
  mid: {
    macos: [
      { name: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', type: 'architecture' },
      { name: 'Microservices Patterns', url: 'https://microservices.io/patterns/', type: 'architecture' },
      { name: 'Redis Documentation', url: 'https://redis.io/documentation', type: 'caching' },
      { name: 'GraphQL Best Practices', url: 'https://graphql.org/learn/best-practices/', type: 'api' }
    ],
    windows: [
      { name: 'Azure Architecture Center', url: 'https://docs.microsoft.com/azure/architecture/', type: 'cloud' },
      { name: 'Entity Framework Core', url: 'https://docs.microsoft.com/ef/core/', type: 'orm' },
      { name: 'SignalR Documentation', url: 'https://docs.microsoft.com/aspnet/signalr/', type: 'realtime' },
      { name: 'Azure Service Bus', url: 'https://docs.microsoft.com/azure/service-bus/', type: 'messaging' }
    ],
    linux: [
      { name: 'Kubernetes Documentation', url: 'https://kubernetes.io/docs/', type: 'orchestration' },
      { name: 'Prometheus Monitoring', url: 'https://prometheus.io/docs/', type: 'monitoring' },
      { name: 'Apache Kafka Guide', url: 'https://kafka.apache.org/documentation/', type: 'streaming' },
      { name: 'Elasticsearch Guide', url: 'https://www.elastic.co/guide/', type: 'search' }
    ]
  },
  senior: {
    macos: [
      { name: 'Distributed Systems Concepts', url: 'https://www.distributed-systems.net/', type: 'architecture' },
      { name: 'High Performance Browser Networking', url: 'https://hpbn.co/', type: 'performance' },
      { name: 'Site Reliability Engineering', url: 'https://sre.google/books/', type: 'reliability' },
      { name: 'Building Secure and Reliable Systems', url: 'https://sre.google/books/', type: 'security' }
    ],
    windows: [
      { name: 'Azure Well-Architected Framework', url: 'https://docs.microsoft.com/azure/architecture/framework/', type: 'architecture' },
      { name: 'Performance Tuning Guide', url: 'https://docs.microsoft.com/dotnet/core/diagnostics/', type: 'performance' },
      { name: 'Security Best Practices', url: 'https://docs.microsoft.com/security/', type: 'security' },
      { name: 'Enterprise Integration Patterns', url: 'https://www.enterpriseintegrationpatterns.com/', type: 'integration' }
    ],
    linux: [
      { name: 'Linux Performance Tools', url: 'http://www.brendangregg.com/linuxperf.html', type: 'performance' },
      { name: 'Container Security', url: 'https://kubernetes.io/docs/concepts/security/', type: 'security' },
      { name: 'Chaos Engineering Principles', url: 'https://principlesofchaos.org/', type: 'reliability' },
      { name: 'Observability Engineering', url: 'https://www.oreilly.com/library/view/observability-engineering/9781492076438/', type: 'monitoring' }
    ]
  }
};
