export const platformAccess = {
  junior: {
    required: [
      { platform: 'GitHub', access: 'Repository read/write', requestFrom: 'Engineering Manager' },
      { platform: 'Slack', access: 'Team channels', requestFrom: 'HR' },
      { platform: 'Figma', access: 'Design files view', requestFrom: 'Design Lead' },
      { platform: 'Jira', access: 'Project access', requestFrom: 'Product Manager' },
      { platform: 'Company VPN', access: 'Basic access', requestFrom: 'IT Support' }
    ],
    optional: [
      { platform: 'Linear', access: 'Task tracking', requestFrom: 'Team Lead' },
      { platform: 'Notion', access: 'Team wiki', requestFrom: 'Team Lead' },
      { platform: 'Confluence', access: 'Documentation', requestFrom: 'Engineering Manager' }
    ]
  },
  mid: {
    required: [
      { platform: 'GitHub', access: 'Admin access to team repos', requestFrom: 'Engineering Manager' },
      { platform: 'AWS Console', access: 'Development environment', requestFrom: 'DevOps Team' },
      { platform: 'Figma', access: 'Edit access to design files', requestFrom: 'Design Lead' },
      { platform: 'Datadog', access: 'Monitoring dashboards', requestFrom: 'DevOps Team' },
      { platform: 'Sentry', access: 'Error tracking', requestFrom: 'Engineering Manager' }
    ],
    optional: [
      { platform: 'Terraform Cloud', access: 'Infrastructure management', requestFrom: 'DevOps Team' },
      { platform: 'Docker Hub', access: 'Container registry', requestFrom: 'DevOps Team' },
      { platform: 'Postman Team', access: 'API testing', requestFrom: 'Backend Team' }
    ]
  },
  senior: {
    required: [
      { platform: 'GitHub', access: 'Organization admin', requestFrom: 'CTO' },
      { platform: 'AWS Console', access: 'Production access', requestFrom: 'CTO' },
      { platform: 'PagerDuty', access: 'On-call management', requestFrom: 'Engineering Manager' },
      { platform: 'Datadog', access: 'Full monitoring access', requestFrom: 'DevOps Team' },
      { platform: 'Security Tools', access: 'Vulnerability scanning', requestFrom: 'Security Team' }
    ],
    optional: [
      { platform: 'Kubernetes Dashboard', access: 'Cluster management', requestFrom: 'DevOps Team' },
      { platform: 'Grafana', access: 'Custom dashboards', requestFrom: 'DevOps Team' },
      { platform: 'Incident.io', access: 'Incident management', requestFrom: 'Engineering Manager' }
    ]
  }
};
