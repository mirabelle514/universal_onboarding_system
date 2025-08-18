export const platformAccess = {
  junior: {
    macos: [
      { platform: 'GitHub', access: 'Repository read/write access', requestProcess: 'Request from team lead via Slack or email', priority: 'high', timeToAccess: '2-4 hours', requiredFor: 'Code commits and pull requests', verificationStep: 'Clone repository and push test branch' },
      { platform: 'Figma', access: 'Design file viewer access', requestProcess: 'Request from design team lead', priority: 'high', timeToAccess: '1-2 hours', requiredFor: 'Accessing design specifications and assets', verificationStep: 'Export component from design system' },
      { platform: 'Slack', access: 'Team channels and direct messages', requestProcess: 'Automatic with company email domain', priority: 'high', timeToAccess: 'Immediate', requiredFor: 'Team communication and daily standups', verificationStep: 'Join #frontend-team channel' },
      { platform: 'Jira', access: 'Project boards and issue tracking', requestProcess: 'Request from project manager', priority: 'medium', timeToAccess: '4-8 hours', requiredFor: 'Sprint planning and task management', verificationStep: 'View current sprint board' },
      { platform: 'VS Code Extensions', access: 'Company extension marketplace', requestProcess: 'IT department approval for custom extensions', priority: 'medium', timeToAccess: '1-2 days', requiredFor: 'Development productivity tools', verificationStep: 'Install team-recommended extensions' },
      { platform: 'npm Registry', access: 'Private package registry access', requestProcess: 'DevOps team configuration', priority: 'high', timeToAccess: '2-4 hours', requiredFor: 'Installing internal packages', verificationStep: 'Install private company package' }
    ],
    windows: [
      { platform: 'Azure DevOps', access: 'Repository and pipeline access', requestProcess: 'Request from DevOps team via service desk', priority: 'high', timeToAccess: '4-8 hours', requiredFor: 'Code repository and CI/CD access', verificationStep: 'Clone repository and view build pipeline' },
      { platform: 'Microsoft Teams', access: 'Team channels and meetings', requestProcess: 'Automatic with company Microsoft account', priority: 'high', timeToAccess: 'Immediate', requiredFor: 'Team meetings and collaboration', verificationStep: 'Join team meeting successfully' },
      { platform: 'Office 365', access: 'Email, calendar, and documents', requestProcess: 'IT department setup during onboarding', priority: 'high', timeToAccess: 'Day 1', requiredFor: 'Email communication and document access', verificationStep: 'Send email and access shared documents' },
      { platform: 'Power BI', access: 'Dashboard viewing access', requestProcess: 'Request from data team', priority: 'low', timeToAccess: '1-2 days', requiredFor: 'Viewing project metrics and analytics', verificationStep: 'View frontend performance dashboard' }
    ],
    linux: [
      { platform: 'GitLab', access: 'Repository and CI/CD access', requestProcess: 'Request from team lead with SSH key', priority: 'high', timeToAccess: '2-4 hours', requiredFor: 'Source code access and deployments', verificationStep: 'Clone repository and view pipeline status' },
      { platform: 'Discord', access: 'Development community servers', requestProcess: 'Self-service registration with company email', priority: 'low', timeToAccess: 'Immediate', requiredFor: 'Community engagement and learning', verificationStep: 'Join company developer community' },
      { platform: 'Linear', access: 'Issue tracking and project management', requestProcess: 'Request from project manager', priority: 'medium', timeToAccess: '2-4 hours', requiredFor: 'Task management and sprint tracking', verificationStep: 'Create and update issue status' },
      { platform: 'Notion', access: 'Team documentation and wikis', requestProcess: 'Request from team lead', priority: 'medium', timeToAccess: '1-2 hours', requiredFor: 'Documentation access and knowledge base', verificationStep: 'Edit team documentation page' }
    ]
  },
  mid: {
    macos: [
      { platform: 'AWS Console', access: 'Development environment access', permissions: ['EC2 Read', 'S3 Read/Write', 'CloudFront Read'], priority: 'medium', timeToAccess: '1-2 days', requiredFor: 'Debugging production issues and deployments', responsibilities: 'Monitor dev environments, troubleshoot deployment issues' },
      { platform: 'Sentry', access: 'Error monitoring and debugging', permissions: ['Read', 'Comment', 'Resolve'], priority: 'high', timeToAccess: '4-8 hours', requiredFor: 'Production error monitoring and resolution', responsibilities: 'Triage errors, investigate root causes' },
      { platform: 'DataDog', access: 'Application performance monitoring', permissions: ['Dashboard View', 'Alert Configuration'], priority: 'medium', timeToAccess: '1-2 days', requiredFor: 'Performance monitoring and optimization', responsibilities: 'Monitor performance metrics, set up alerts' },
      { platform: 'Vercel', access: 'Deployment and preview environments', permissions: ['Deploy', 'Configure', 'Domain Management'], priority: 'high', timeToAccess: '4-8 hours', requiredFor: 'Feature deployments and testing', responsibilities: 'Manage preview deployments, configure domains' }
    ],
    windows: [
      { platform: 'Azure Portal', access: 'Cloud resource management', permissions: ['Resource Groups Read', 'App Services Configure'], priority: 'medium', timeToAccess: '1-2 days', requiredFor: 'Application deployment and monitoring', responsibilities: 'Monitor app services, configure scaling' },
      { platform: 'Application Insights', access: 'Performance and usage analytics', permissions: ['Read', 'Query', 'Alert'], priority: 'medium', timeToAccess: '1-2 days', requiredFor: 'Application performance analysis', responsibilities: 'Analyze performance data, create custom queries' },
      { platform: 'GitHub Actions', access: 'CI/CD pipeline management', permissions: ['Workflow Edit', 'Secrets Read'], priority: 'high', timeToAccess: '4-8 hours', requiredFor: 'Build and deployment automation', responsibilities: 'Maintain CI/CD pipelines, optimize build times' },
      { platform: 'Netlify', access: 'Static site deployment', permissions: ['Deploy', 'Domain Configure', 'Analytics'], priority: 'medium', timeToAccess: '4-8 hours', requiredFor: 'Static site hosting and CDN', responsibilities: 'Manage site deployments, configure CDN settings' }
    ],
    linux: [
      { platform: 'Docker Hub', access: 'Container registry access', permissions: ['Pull', 'Push', 'Repository Management'], priority: 'medium', timeToAccess: '1-2 days', requiredFor: 'Container image management', responsibilities: 'Maintain container images, optimize image sizes' },
      { platform: 'Kubernetes Dashboard', access: 'Cluster monitoring and management', permissions: ['View', 'Logs', 'Port Forward'], priority: 'low', timeToAccess: '2-3 days', requiredFor: 'Container orchestration monitoring', responsibilities: 'Monitor pod health, debug container issues' },
      { platform: 'Grafana', access: 'Metrics and monitoring dashboards', permissions: ['View', 'Edit Dashboards', 'Alert Management'], priority: 'medium', timeToAccess: '1-2 days', requiredFor: 'System monitoring and alerting', responsibilities: 'Create monitoring dashboards, configure alerts' },
      { platform: 'Jenkins', access: 'Build and deployment pipelines', permissions: ['View', 'Build', 'Configure'], priority: 'low', timeToAccess: '2-3 days', requiredFor: 'Legacy CI/CD pipeline management', responsibilities: 'Maintain build jobs, optimize pipeline performance' }
    ]
  },
  senior: {
    macos: [
      { platform: 'AWS Console', access: 'Production environment access', permissions: ['Full Admin', 'Billing Read', 'IAM Management'], priority: 'high', timeToAccess: '3-5 days', requiredFor: 'Production system administration', responsibilities: 'Architecture decisions, cost optimization, security management' },
      { platform: 'GitHub Enterprise', access: 'Organization administration', permissions: ['Admin', 'Security', 'Billing'], priority: 'high', timeToAccess: '2-3 days', requiredFor: 'Code repository governance', responsibilities: 'Org-wide policies, security settings, license management' },
      { platform: 'Figma Organization', access: 'Design system administration', permissions: ['Admin', 'Billing', 'Team Management'], priority: 'medium', timeToAccess: '1-2 days', requiredFor: 'Design system governance', responsibilities: 'Design system standards, team access management' }
    ],
    windows: [
      { platform: 'Azure AD', access: 'User and access management', permissions: ['User Admin', 'App Admin', 'Security Admin'], priority: 'high', timeToAccess: '3-5 days', requiredFor: 'Identity and access management', responsibilities: 'User provisioning, access policies, security compliance' },
      { platform: 'Microsoft 365 Admin', access: 'Organization management', permissions: ['Global Admin', 'License Management'], priority: 'medium', timeToAccess: '2-3 days', requiredFor: 'Organizational tool administration', responsibilities: 'License allocation, policy management, compliance' },
      { platform: 'Power Platform', access: 'Low-code platform administration', permissions: ['Environment Admin', 'Policy Management'], priority: 'low', timeToAccess: '1-2 days', requiredFor: 'Business application governance', responsibilities: 'Environment management, governance policies' }
    ],
    linux: [
      { platform: 'Kubernetes Cluster', access: 'Production cluster administration', permissions: ['Cluster Admin', 'RBAC Management'], priority: 'high', timeToAccess: '3-5 days', requiredFor: 'Container orchestration management', responsibilities: 'Cluster architecture, security policies, resource management' },
      { platform: 'Infrastructure as Code', access: 'Terraform and infrastructure management', permissions: ['Plan', 'Apply', 'State Management'], priority: 'high', timeToAccess: '2-3 days', requiredFor: 'Infrastructure automation', responsibilities: 'Infrastructure architecture, automation strategies, state management' },
      { platform: 'Security Scanning', access: 'Vulnerability and security tools', permissions: ['Admin', 'Configure', 'Policy Management'], priority: 'medium', timeToAccess: '2-3 days', requiredFor: 'Security compliance and monitoring', responsibilities: 'Security policies, vulnerability management, compliance reporting' }
    ]
  }
};
