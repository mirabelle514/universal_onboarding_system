export const essentialTools = {
  junior: {
    primary: [
      { name: 'React', category: 'Frontend Framework', commands: { macos: 'npx create-react-app my-app', windows: 'npx create-react-app my-app', linux: 'npx create-react-app my-app' } },
      { name: 'Node.js', category: 'Backend Runtime', commands: { macos: 'node --version', windows: 'node --version', linux: 'node --version' } },
      { name: 'Express.js', category: 'Backend Framework', commands: { macos: 'npm install express', windows: 'npm install express', linux: 'npm install express' } },
      { name: 'VS Code', category: 'IDE', commands: { macos: 'code .', windows: 'code .', linux: 'code .' } }
    ],
    secondary: [
      { name: 'MongoDB', category: 'Database', commands: { macos: 'brew services start mongodb-community', windows: 'net start MongoDB', linux: 'sudo systemctl start mongod' } },
      { name: 'Postman', category: 'API Testing', commands: { macos: 'open -a Postman', windows: 'start postman', linux: 'postman' } },
      { name: 'Git', category: 'Version Control', commands: { macos: 'git --version', windows: 'git --version', linux: 'git --version' } }
    ],
    advanced: [
      { name: 'Jest', category: 'Testing', commands: { macos: 'npm install --save-dev jest', windows: 'npm install --save-dev jest', linux: 'npm install --save-dev jest' } },
      { name: 'ESLint', category: 'Code Quality', commands: { macos: 'npm install --save-dev eslint', windows: 'npm install --save-dev eslint', linux: 'npm install --save-dev eslint' } }
    ]
  },
  mid: {
    primary: [
      { name: 'Next.js', category: 'Full-stack Framework', commands: { macos: 'npx create-next-app@latest', windows: 'npx create-next-app@latest', linux: 'npx create-next-app@latest' } },
      { name: 'TypeScript', category: 'Language', commands: { macos: 'tsc --version', windows: 'tsc --version', linux: 'tsc --version' } },
      { name: 'PostgreSQL', category: 'Database', commands: { macos: 'brew services start postgresql', windows: 'net start postgresql-x64-14', linux: 'sudo systemctl start postgresql' } },
      { name: 'Redis', category: 'Caching', commands: { macos: 'redis-server', windows: 'redis-server', linux: 'redis-server' } }
    ],
    secondary: [
      { name: 'GraphQL', category: 'API', commands: { macos: 'npm install graphql', windows: 'npm install graphql', linux: 'npm install graphql' } },
      { name: 'Prisma', category: 'ORM', commands: { macos: 'npx prisma init', windows: 'npx prisma init', linux: 'npx prisma init' } },
      { name: 'Docker', category: 'Containerization', commands: { macos: 'docker --version', windows: 'docker --version', linux: 'docker --version' } }
    ],
    advanced: [
      { name: 'Kubernetes', category: 'Orchestration', commands: { macos: 'kubectl version', windows: 'kubectl version', linux: 'kubectl version' } },
      { name: 'Terraform', category: 'Infrastructure', commands: { macos: 'terraform version', windows: 'terraform version', linux: 'terraform version' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Microservices Architecture', category: 'Architecture', commands: { macos: 'docker-compose up', windows: 'docker-compose up', linux: 'docker-compose up' } },
      { name: 'Kubernetes', category: 'Orchestration', commands: { macos: 'kubectl apply -f deployment.yaml', windows: 'kubectl apply -f deployment.yaml', linux: 'kubectl apply -f deployment.yaml' } },
      { name: 'Prometheus', category: 'Monitoring', commands: { macos: 'prometheus --version', windows: 'prometheus --version', linux: 'prometheus --version' } },
      { name: 'Grafana', category: 'Visualization', commands: { macos: 'grafana-server --version', windows: 'grafana-server --version', linux: 'grafana-server --version' } }
    ],
    secondary: [
      { name: 'Apache Kafka', category: 'Streaming', commands: { macos: 'kafka-server-start', windows: 'kafka-server-start.bat', linux: 'kafka-server-start.sh' } },
      { name: 'Elasticsearch', category: 'Search', commands: { macos: 'elasticsearch --version', windows: 'elasticsearch --version', linux: 'elasticsearch --version' } }
    ],
    advanced: [
      { name: 'Istio', category: 'Service Mesh', commands: { macos: 'istioctl version', windows: 'istioctl version', linux: 'istioctl version' } },
      { name: 'Chaos Engineering', category: 'Reliability', commands: { macos: 'chaos-monkey --help', windows: 'chaos-monkey --help', linux: 'chaos-monkey --help' } }
    ]
  }
};
