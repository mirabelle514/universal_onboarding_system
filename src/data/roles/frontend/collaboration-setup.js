export const collaborationSetup = {
  junior: {
    workflows: [
      { name: 'Daily Standups', description: 'Participate in daily team sync meetings', frequency: 'Daily' },
      { name: 'Code Reviews', description: 'Submit PRs for review and review others\' code', frequency: 'Per PR' },
      { name: 'Sprint Planning', description: 'Participate in sprint planning sessions', frequency: 'Bi-weekly' },
      { name: 'Retrospectives', description: 'Join team retrospective meetings', frequency: 'Bi-weekly' }
    ],
    tools: [
      { name: 'Slack', purpose: 'Team communication', setup: 'Join #frontend-team channel' },
      { name: 'GitHub', purpose: 'Code collaboration', setup: 'Request access to repositories' },
      { name: 'Figma', purpose: 'Design collaboration', setup: 'Request access to design files' },
      { name: 'Jira', purpose: 'Task tracking', setup: 'Get account and project access' }
    ],
    processes: [
      { name: 'Git Workflow', description: 'Feature branch workflow with PR reviews' },
      { name: 'Code Standards', description: 'Follow ESLint and Prettier configurations' },
      { name: 'Testing', description: 'Write unit tests for new components' },
      { name: 'Documentation', description: 'Update README and component docs' }
    ]
  },
  mid: {
    workflows: [
      { name: 'Technical Design Reviews', description: 'Participate in architecture discussions', frequency: 'As needed' },
      { name: 'Mentoring Sessions', description: 'Mentor junior developers', frequency: 'Weekly' },
      { name: 'Cross-team Collaboration', description: 'Work with design and backend teams', frequency: 'Ongoing' },
      { name: 'Feature Planning', description: 'Help plan technical implementation', frequency: 'Per feature' }
    ],
    tools: [
      { name: 'Confluence', purpose: 'Technical documentation', setup: 'Create and maintain tech docs' },
      { name: 'Linear', purpose: 'Advanced project tracking', setup: 'Manage technical tasks' },
      { name: 'Notion', purpose: 'Team knowledge base', setup: 'Contribute to team wiki' },
      { name: 'Zoom', purpose: 'Video collaboration', setup: 'Host technical discussions' }
    ],
    processes: [
      { name: 'Architecture Reviews', description: 'Review and propose technical solutions' },
      { name: 'Performance Monitoring', description: 'Monitor and optimize application performance' },
      { name: 'Security Reviews', description: 'Participate in security assessments' },
      { name: 'Knowledge Sharing', description: 'Lead tech talks and documentation' }
    ]
  },
  senior: {
    workflows: [
      { name: 'Technical Leadership', description: 'Lead technical decision making', frequency: 'Ongoing' },
      { name: 'Cross-functional Planning', description: 'Collaborate with product and design leadership', frequency: 'Weekly' },
      { name: 'Team Development', description: 'Develop team skills and processes', frequency: 'Ongoing' },
      { name: 'Strategic Planning', description: 'Contribute to technical strategy', frequency: 'Quarterly' }
    ],
    tools: [
      { name: 'Miro', purpose: 'Technical planning and diagramming', setup: 'Create architecture diagrams' },
      { name: 'DataDog', purpose: 'Application monitoring', setup: 'Configure monitoring dashboards' },
      { name: 'PagerDuty', purpose: 'Incident management', setup: 'Set up on-call rotations' },
      { name: 'Terraform', purpose: 'Infrastructure collaboration', setup: 'Manage infrastructure as code' }
    ],
    processes: [
      { name: 'Technical Strategy', description: 'Define long-term technical direction' },
      { name: 'Team Scaling', description: 'Plan team growth and structure' },
      { name: 'Incident Response', description: 'Lead critical incident resolution' },
      { name: 'Technology Evaluation', description: 'Evaluate and adopt new technologies' }
    ]
  }
};
