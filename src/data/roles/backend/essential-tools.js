export const essentialTools = {
  junior: {
    primary: [
      { name: 'Node.js', category: 'Runtime', commands: { macos: 'node --version', windows: 'node --version', linux: 'node --version' } },
      { name: 'npm', category: 'Package Manager', commands: { macos: 'npm --version', windows: 'npm --version', linux: 'npm --version' } },
      { name: 'Express.js', category: 'Framework', commands: { macos: 'npm install express', windows: 'npm install express', linux: 'npm install express' } },
      { name: 'Postman', category: 'API Testing', commands: { macos: 'open -a Postman', windows: 'start postman', linux: 'postman' } }
    ],
    secondary: [
      { name: 'MongoDB', category: 'Database', commands: { macos: 'brew services start mongodb-community', windows: 'net start MongoDB', linux: 'sudo systemctl start mongod' } },
      { name: 'Git', category: 'Version Control', commands: { macos: 'git --version', windows: 'git --version', linux: 'git --version' } },
      { name: 'Docker', category: 'Containerization', commands: { macos: 'docker --version', windows: 'docker --version', linux: 'docker --version' } }
    ],
    advanced: [
      { name: 'Jest', category: 'Testing', commands: { macos: 'npm install --save-dev jest', windows: 'npm install --save-dev jest', linux: 'npm install --save-dev jest' } },
      { name: 'ESLint', category: 'Code Quality', commands: { macos: 'npm install --save-dev eslint', windows: 'npm install --save-dev eslint', linux: 'npm install --save-dev eslint' } }
    ]
  },
  mid: {
    primary: [
      { name: 'Redis', category: 'Caching', commands: { macos: 'redis-server', windows: 'redis-server', linux: 'redis-server' } },
      { name: 'PostgreSQL', category: 'Database', commands: { macos: 'brew services start postgresql', windows: 'net start postgresql-x64-14', linux: 'sudo systemctl start postgresql' } },
      { name: 'Kubernetes', category: 'Orchestration', commands: { macos: 'kubectl version', windows: 'kubectl version', linux: 'kubectl version' } },
      { name: 'Nginx', category: 'Web Server', commands: { macos: 'nginx -v', windows: 'nginx -v', linux: 'nginx -v' } }
    ],
    secondary: [
      { name: 'GraphQL', category: 'API', commands: { macos: 'npm install graphql', windows: 'npm install graphql', linux: 'npm install graphql' } },
      { name: 'Swagger', category: 'API Documentation', commands: { macos: 'npm install swagger-ui-express', windows: 'npm install swagger-ui-express', linux: 'npm install swagger-ui-express' } },
      { name: 'PM2', category: 'Process Manager', commands: { macos: 'pm2 list', windows: 'pm2 list', linux: 'pm2 list' } }
    ],
    advanced: [
      { name: 'Terraform', category: 'Infrastructure', commands: { macos: 'terraform version', windows: 'terraform version', linux: 'terraform version' } },
      { name: 'Helm', category: 'Package Manager', commands: { macos: 'helm version', windows: 'helm version', linux: 'helm version' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Istio', category: 'Service Mesh', commands: { macos: 'istioctl version', windows: 'istioctl version', linux: 'istioctl version' } },
      { name: 'Prometheus', category: 'Monitoring', commands: { macos: 'prometheus --version', windows: 'prometheus --version', linux: 'prometheus --version' } },
      { name: 'Grafana', category: 'Visualization', commands: { macos: 'grafana-server --version', windows: 'grafana-server --version', linux: 'grafana-server --version' } },
      { name: 'Apache Kafka', category: 'Streaming', commands: { macos: 'kafka-server-start', windows: 'kafka-server-start.bat', linux: 'kafka-server-start.sh' } }
    ],
    secondary: [
      { name: 'Elasticsearch', category: 'Search Engine', commands: { macos: 'elasticsearch --version', windows: 'elasticsearch --version', linux: 'elasticsearch --version' } },
      { name: 'Jaeger', category: 'Tracing', commands: { macos: 'jaeger-all-in-one --version', windows: 'jaeger-all-in-one --version', linux: 'jaeger-all-in-one --version' } }
    ],
    advanced: [
      { name: 'Chaos Monkey', category: 'Chaos Engineering', commands: { macos: 'chaos-monkey --help', windows: 'chaos-monkey --help', linux: 'chaos-monkey --help' } },
      { name: 'Vault', category: 'Secret Management', commands: { macos: 'vault version', windows: 'vault version', linux: 'vault version' } }
    ]
  }
};
