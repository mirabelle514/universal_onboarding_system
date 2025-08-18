export const resources = {
  junior: {
    macos: [
      { name: 'Node.js Fundamentals', url: 'https://nodejs.org/en/docs/', type: 'runtime', description: 'Complete Node.js documentation with beginner tutorials and API reference' },
      { name: 'Express.js Guide', url: 'https://expressjs.com/en/guide/', type: 'framework', description: 'Step-by-step Express.js framework guide for building web applications' },
      { name: 'Database Design Basics', url: 'https://www.postgresql.org/docs/', type: 'database', description: 'PostgreSQL documentation covering database fundamentals and SQL' },
      { name: 'RESTful API Development', url: 'https://restfulapi.net/', type: 'api', description: 'Comprehensive guide to REST API design principles and best practices' },
      { name: 'JavaScript for Backend', url: 'https://javascript.info/', type: 'language', description: 'Advanced JavaScript concepts essential for backend development' },
      { name: 'Git Version Control', url: 'https://git-scm.com/book/en/v2', type: 'version-control', description: 'Complete Git handbook with branching strategies and collaboration workflows' },
      { name: 'Testing Fundamentals', url: 'https://jestjs.io/docs/getting-started', type: 'testing', description: 'Jest testing framework documentation with examples and best practices' }
    ],
    windows: [
      { name: 'Windows Development Setup', url: 'https://docs.microsoft.com/en-us/windows/dev-environment/', type: 'setup', description: 'Complete Windows development environment setup for backend development' },
      { name: 'SQL Server Guide', url: 'https://docs.microsoft.com/en-us/sql/', type: 'database', description: 'SQL Server documentation covering installation, configuration, and development' },
      { name: 'IIS Configuration', url: 'https://docs.microsoft.com/en-us/iis/', type: 'server', description: 'Internet Information Services setup and configuration for web applications' },
      { name: 'PowerShell for Developers', url: 'https://docs.microsoft.com/en-us/powershell/', type: 'scripting', description: 'PowerShell scripting fundamentals for automation and system administration' },
      { name: '.NET Core Basics', url: 'https://docs.microsoft.com/en-us/dotnet/core/', type: 'framework', description: 'Cross-platform .NET development fundamentals and tutorials' },
      { name: 'Visual Studio Setup', url: 'https://docs.microsoft.com/en-us/visualstudio/', type: 'ide', description: 'Visual Studio IDE configuration for backend development productivity' }
    ],
    linux: [
      { name: 'Linux System Administration', url: 'https://www.linode.com/docs/guides/', type: 'system-admin', description: 'Linux system administration fundamentals for backend developers' },
      { name: 'Docker Containerization', url: 'https://docs.docker.com/', type: 'containerization', description: 'Docker fundamentals for containerizing backend applications' },
      { name: 'Nginx Configuration', url: 'https://nginx.org/en/docs/', type: 'web-server', description: 'Nginx web server configuration for reverse proxy and load balancing' },
      { name: 'Shell Scripting', url: 'https://www.shellscript.sh/', type: 'scripting', description: 'Bash scripting fundamentals for automation and system tasks' },
      { name: 'Ubuntu Server Guide', url: 'https://ubuntu.com/server/docs', type: 'server', description: 'Ubuntu server setup and administration for backend applications' }
    ]
  },
  mid: {
    macos: [
      { name: 'Microservices Architecture', url: 'https://microservices.io/', type: 'architecture', description: 'Microservices patterns and implementation strategies' },
      { name: 'AWS Cloud Services', url: 'https://aws.amazon.com/documentation/', type: 'cloud', description: 'AWS services for scalable backend infrastructure' },
      { name: 'DevOps Practices', url: 'https://www.atlassian.com/devops', type: 'devops', description: 'DevOps methodologies and continuous integration practices' },
      { name: 'Performance Optimization', url: 'https://web.dev/performance/', type: 'performance', description: 'Backend performance optimization techniques and monitoring' },
      { name: 'API Gateway Patterns', url: 'https://microservices.io/patterns/apigateway.html', type: 'api-gateway', description: 'API gateway implementation and management patterns' },
      { name: 'Database Scaling', url: 'https://www.postgresql.org/docs/current/high-availability.html', type: 'scaling', description: 'Database scaling strategies and high availability patterns' }
    ],
    windows: [
      { name: 'Azure Services', url: 'https://docs.microsoft.com/en-us/azure/', type: 'cloud', description: 'Microsoft Azure cloud services and architecture patterns' },
      { name: 'CI/CD Pipelines', url: 'https://docs.microsoft.com/en-us/azure/devops/', type: 'automation', description: 'Azure DevOps CI/CD pipeline configuration and best practices' },
      { name: 'Application Insights', url: 'https://docs.microsoft.com/en-us/azure/azure-monitor/', type: 'monitoring', description: 'Application monitoring and performance analytics with Azure' },
      { name: 'Security Best Practices', url: 'https://owasp.org/', type: 'security', description: 'OWASP security guidelines for backend application development' },
      { name: 'Message Queues', url: 'https://docs.microsoft.com/en-us/azure/service-bus/', type: 'messaging', description: 'Message queue patterns and Azure Service Bus implementation' }
    ],
    linux: [
      { name: 'Kubernetes Orchestration', url: 'https://kubernetes.io/docs/', type: 'orchestration', description: 'Container orchestration with Kubernetes for scalable deployments' },
      { name: 'Infrastructure as Code', url: 'https://www.terraform.io/docs/', type: 'infrastructure', description: 'Terraform infrastructure automation and management' },
      { name: 'Observability Stack', url: 'https://grafana.com/docs/', type: 'observability', description: 'Monitoring, logging, and alerting with Grafana and Prometheus' },
      { name: 'High Availability Systems', url: 'https://www.nginx.com/resources/glossary/high-availability/', type: 'reliability', description: 'Designing and implementing highly available backend systems' }
    ]
  },
  senior: {
    macos: [
      { name: 'System Design Patterns', url: 'https://www.patterns.dev/', type: 'design-patterns', description: 'Advanced system design patterns and architectural decisions' },
      { name: 'Technical Leadership', url: 'https://staffeng.com/', type: 'leadership', description: 'Technical leadership principles and staff engineering practices' },
      { name: 'Architecture Decision Records', url: 'https://adr.github.io/', type: 'documentation', description: 'Documenting and communicating architectural decisions effectively' },
      { name: 'Technology Strategy', url: 'https://martinfowler.com/articles/enterpriseREST.html', type: 'strategy', description: 'Strategic technology planning and evaluation frameworks' }
    ],
    windows: [
      { name: 'Enterprise Architecture', url: 'https://pubs.opengroup.org/architecture/togaf9-doc/arch/', type: 'enterprise', description: 'TOGAF enterprise architecture framework and methodologies' },
      { name: 'Digital Transformation', url: 'https://docs.microsoft.com/en-us/azure/architecture/', type: 'transformation', description: 'Enterprise digital transformation strategies and patterns' },
      { name: 'Team Scaling', url: 'https://www.scaledagileframework.com/', type: 'scaling', description: 'Scaled Agile Framework for large-scale development organizations' }
    ],
    linux: [
      { name: 'Distributed Systems', url: 'https://www.distributed-systems.net/', type: 'distributed-systems', description: 'Advanced distributed systems design and implementation' },
      { name: 'Site Reliability Engineering', url: 'https://sre.google/', type: 'sre', description: 'SRE principles and practices for reliable system operations' },
      { name: 'Platform Engineering', url: 'https://platformengineering.org/', type: 'platform', description: 'Platform engineering strategies for developer productivity' }
    ]
  }
};
