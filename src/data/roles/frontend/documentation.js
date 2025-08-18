export const documentation = {
  junior: {
    macos: [
      { title: 'Frontend Development Standards', url: '/docs/frontend-standards', type: 'standards', description: 'Comprehensive coding standards including naming conventions, file structure, and best practices with examples', priority: 'high', estimatedReadTime: '45 min' },
      { title: 'Code Review Guidelines', url: '/docs/code-review', type: 'process', description: 'Step-by-step code review process with checklists and common feedback patterns', priority: 'high', estimatedReadTime: '30 min' },
      { title: 'Git Workflow Guide', url: '/docs/git-workflow', type: 'version-control', description: 'Detailed Git workflow including branching strategy, commit messages, and merge procedures with troubleshooting', priority: 'high', estimatedReadTime: '60 min' },
      { title: 'Testing Strategy', url: '/docs/testing-strategy', type: 'testing', description: 'Complete testing approach covering unit, integration, and e2e tests with practical examples', priority: 'high', estimatedReadTime: '50 min' },
      { title: 'Component Library Usage', url: '/docs/component-library', type: 'components', description: 'How to use and contribute to the shared component library with design system guidelines', priority: 'medium', estimatedReadTime: '40 min' },
      { title: 'Accessibility Guidelines', url: '/docs/accessibility', type: 'accessibility', description: 'WCAG compliance requirements and implementation guide with testing tools', priority: 'medium', estimatedReadTime: '35 min' },
      { title: 'Browser Compatibility Matrix', url: '/docs/browser-support', type: 'compatibility', description: 'Supported browsers, polyfills, and cross-browser testing procedures', priority: 'medium', estimatedReadTime: '25 min' }
    ],
    windows: [
      { title: 'Windows Development Setup', url: '/docs/windows-setup', type: 'setup', description: 'Complete Windows development environment setup with WSL, terminal configuration, and troubleshooting', priority: 'high', estimatedReadTime: '90 min' },
      { title: 'VS Code Configuration', url: '/docs/vscode-config', type: 'tools', description: 'Recommended extensions, settings, and workspace configuration for optimal frontend development', priority: 'high', estimatedReadTime: '40 min' },
      { title: 'PowerShell Scripts', url: '/docs/powershell-scripts', type: 'automation', description: 'Collection of PowerShell scripts for common development tasks and automation', priority: 'medium', estimatedReadTime: '30 min' },
      { title: 'WSL Best Practices', url: '/docs/wsl-practices', type: 'environment', description: 'Windows Subsystem for Linux setup, file system integration, and performance optimization', priority: 'medium', estimatedReadTime: '45 min' },
      { title: 'Windows-specific Debugging', url: '/docs/windows-debugging', type: 'debugging', description: 'Debugging techniques and tools specific to Windows development environment', priority: 'low', estimatedReadTime: '25 min' }
    ],
    linux: [
      { title: 'Linux Development Environment', url: '/docs/linux-dev-env', type: 'environment', description: 'Complete Linux setup guide including shell configuration, permissions, and development tools', priority: 'high', estimatedReadTime: '75 min' },
      { title: 'Shell Configuration', url: '/docs/shell-config', type: 'terminal', description: 'Bash/Zsh configuration, aliases, and productivity enhancements for development workflow', priority: 'medium', estimatedReadTime: '35 min' },
      { title: 'Package Management', url: '/docs/package-management', type: 'packages', description: 'Using apt, snap, and other package managers for development tool installation', priority: 'medium', estimatedReadTime: '30 min' },
      { title: 'System Administration', url: '/docs/system-admin', type: 'administration', description: 'Basic system administration tasks relevant to frontend development', priority: 'low', estimatedReadTime: '40 min' }
    ]
  },
  mid: {
    macos: [
      { title: 'Architecture Guidelines', url: '/docs/architecture', type: 'architecture', description: 'Frontend architecture patterns and decision-making framework', priority: 'high', estimatedReadTime: '30 min' },
      { title: 'Performance Standards', url: '/docs/performance', type: 'performance', description: 'Performance benchmarks, optimization techniques, and monitoring', priority: 'high', estimatedReadTime: '25 min' },
      { title: 'Security Protocols', url: '/docs/security', type: 'security', description: 'Frontend security best practices and vulnerability prevention', priority: 'high', estimatedReadTime: '20 min' },
      { title: 'Deployment Procedures', url: '/docs/deployment', type: 'deployment', description: 'CI/CD pipeline configuration and deployment strategies', priority: 'medium', estimatedReadTime: '25 min' },
      { title: 'Code Quality Metrics', url: '/docs/quality-metrics', type: 'quality', description: 'Code quality standards and automated quality gates', priority: 'medium', estimatedReadTime: '15 min' }
    ],
    windows: [
      { title: 'CI/CD Configuration', url: '/docs/cicd-config', type: 'automation', description: 'GitHub Actions and Azure DevOps pipeline setup', priority: 'high', estimatedReadTime: '30 min' },
      { title: 'Container Guidelines', url: '/docs/containers', type: 'containerization', description: 'Docker containerization for frontend applications', priority: 'medium', estimatedReadTime: '25 min' },
      { title: 'Monitoring Setup', url: '/docs/monitoring', type: 'monitoring', description: 'Application monitoring and error tracking configuration', priority: 'medium', estimatedReadTime: '20 min' },
      { title: 'Troubleshooting Guide', url: '/docs/troubleshooting', type: 'support', description: 'Common issues and resolution procedures', priority: 'low', estimatedReadTime: '15 min' }
    ],
    linux: [
      { title: 'Server Configuration', url: '/docs/server-config', type: 'infrastructure', description: 'Web server setup and configuration for frontend applications', priority: 'medium', estimatedReadTime: '25 min' },
      { title: 'Database Integration', url: '/docs/database', type: 'database', description: 'Frontend-database integration patterns and best practices', priority: 'medium', estimatedReadTime: '20 min' },
      { title: 'Backup Procedures', url: '/docs/backup', type: 'maintenance', description: 'Code and asset backup strategies', priority: 'low', estimatedReadTime: '15 min' },
      { title: 'Incident Response', url: '/docs/incident-response', type: 'emergency', description: 'Frontend incident response and rollback procedures', priority: 'medium', estimatedReadTime: '20 min' }
    ]
  },
  senior: {
    macos: [
      { title: 'Technical Leadership Guide', url: '/docs/tech-leadership', type: 'leadership', description: 'Technical decision-making and team guidance', priority: 'high', estimatedReadTime: '15 min' },
      { title: 'System Design Principles', url: '/docs/system-design', type: 'design', description: 'Large-scale frontend architecture design', priority: 'high', estimatedReadTime: '20 min' },
      { title: 'Strategic Planning', url: '/docs/strategic-planning', type: 'strategy', description: 'Technology roadmap and strategic initiatives', priority: 'medium', estimatedReadTime: '15 min' }
    ],
    windows: [
      { title: 'Enterprise Architecture', url: '/docs/enterprise-arch', type: 'enterprise', description: 'Enterprise-scale frontend architecture patterns', priority: 'high', estimatedReadTime: '20 min' },
      { title: 'Scalability Planning', url: '/docs/scalability', type: 'scaling', description: 'Scaling strategies for high-traffic applications', priority: 'medium', estimatedReadTime: '15 min' },
      { title: 'Technical Debt Management', url: '/docs/tech-debt', type: 'maintenance', description: 'Strategic approach to technical debt assessment', priority: 'medium', estimatedReadTime: '10 min' }
    ],
    linux: [
      { title: 'Infrastructure Strategy', url: '/docs/infra-strategy', type: 'infrastructure', description: 'Infrastructure planning and optimization', priority: 'medium', estimatedReadTime: '15 min' },
      { title: 'Team Management', url: '/docs/team-management', type: 'management', description: 'Technical team leadership and development', priority: 'high', estimatedReadTime: '10 min' },
      { title: 'Innovation Framework', url: '/docs/innovation', type: 'innovation', description: 'Technology evaluation and adoption framework', priority: 'low', estimatedReadTime: '10 min' }
    ]
  }
};
