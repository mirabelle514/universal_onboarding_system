export const collaborationSetup = {
  junior: {
    macos: [
      { tool: 'Slack', setup: 'Join team channels (#frontend-team, #general, #random) and configure notification preferences for work hours', priority: 'high', timeToComplete: '15 min', verificationStep: 'Send introduction message in #frontend-team' },
      { tool: 'GitHub', setup: 'Configure SSH keys, enable 2FA, and request repository access for all frontend projects', priority: 'high', timeToComplete: '30 min', verificationStep: 'Clone main repository and create test branch' },
      { tool: 'Figma', setup: 'Request design file access, install desktop app, and familiarize with design system components', priority: 'medium', timeToComplete: '20 min', verificationStep: 'Export a component asset from design system' },
      { tool: 'Jira', setup: 'Set up account, join project boards, and configure dashboard for current sprint tasks', priority: 'medium', timeToComplete: '25 min', verificationStep: 'Create and assign yourself a test task' },
      { tool: 'Zoom', setup: 'Install desktop client, test audio/video, and add to calendar integration', priority: 'medium', timeToComplete: '10 min', verificationStep: 'Join daily standup meeting successfully' },
      { tool: 'Google Calendar', setup: 'Add team calendar, set working hours, and enable meeting notifications', priority: 'high', timeToComplete: '10 min', verificationStep: 'View team meeting schedule' }
    ],
    windows: [
      { tool: 'Microsoft Teams', setup: 'Install desktop app, join team channels, and configure presence settings', priority: 'high', timeToComplete: '20 min', verificationStep: 'Participate in team chat discussion' },
      { tool: 'Azure DevOps', setup: 'Configure account, set up repository access, and install VS Code extension', priority: 'high', timeToComplete: '35 min', verificationStep: 'Create pull request from feature branch' },
      { tool: 'Confluence', setup: 'Set up account, bookmark team spaces, and configure page notifications', priority: 'medium', timeToComplete: '15 min', verificationStep: 'Comment on team documentation page' },
      { tool: 'PowerBI', setup: 'Request access to frontend metrics dashboard and configure data refresh', priority: 'low', timeToComplete: '15 min', verificationStep: 'View current sprint metrics' }
    ],
    linux: [
      { tool: 'Discord', setup: 'Join development community servers and configure notification preferences', priority: 'low', timeToComplete: '10 min', verificationStep: 'Introduce yourself in community channel' },
      { tool: 'GitLab', setup: 'Configure SSH keys, enable 2FA, and request project access permissions', priority: 'high', timeToComplete: '30 min', verificationStep: 'Clone project repository successfully' },
      { tool: 'Miro', setup: 'Join team workspace, familiarize with brainstorming templates, and test collaboration features', priority: 'low', timeToComplete: '15 min', verificationStep: 'Add sticky note to team retrospective board' },
      { tool: 'Linear', setup: 'Set up account, join project tracking, and configure issue notifications', priority: 'medium', timeToComplete: '20 min', verificationStep: 'Update status on assigned issue' }
    ]
  },
  mid: {
    macos: [
      { workflow: 'Code Review Process', description: 'Review 2-3 PRs daily, provide constructive feedback, and ensure code quality standards', responsibility: 'reviewer', timeCommitment: '1-2 hours daily', expectations: 'Thorough reviews with actionable feedback' },
      { workflow: 'Sprint Planning', description: 'Lead story estimation, break down complex tasks, and identify technical risks', responsibility: 'contributor', timeCommitment: '2 hours bi-weekly', expectations: 'Accurate estimates and risk identification' },
      { workflow: 'Technical Discussions', description: 'Facilitate architecture discussions, propose solutions, and document decisions', responsibility: 'facilitator', timeCommitment: '3-4 hours weekly', expectations: 'Clear technical communication and decision documentation' },
      { workflow: 'Mentoring', description: 'Mentor 1-2 junior developers through pair programming and code reviews', responsibility: 'mentor', timeCommitment: '2-3 hours weekly', expectations: 'Structured mentoring with growth tracking' }
    ],
    windows: [
      { workflow: 'Release Management', description: 'Coordinate feature releases, manage deployment pipeline, and handle rollback procedures', responsibility: 'coordinator', timeCommitment: '4-6 hours per release', expectations: 'Smooth releases with minimal downtime' },
      { workflow: 'Cross-team Collaboration', description: 'Interface with backend, design, and product teams for feature alignment', responsibility: 'liaison', timeCommitment: '2-3 hours weekly', expectations: 'Clear communication and requirement alignment' },
      { workflow: 'Documentation', description: 'Maintain technical docs, API documentation, and onboarding guides', responsibility: 'maintainer', timeCommitment: '1-2 hours weekly', expectations: 'Up-to-date and comprehensive documentation' },
      { workflow: 'Performance Monitoring', description: 'Monitor Core Web Vitals, identify bottlenecks, and implement optimizations', responsibility: 'monitor', timeCommitment: '2-3 hours weekly', expectations: 'Proactive performance improvements' }
    ],
    linux: [
      { workflow: 'Infrastructure Coordination', description: 'Collaborate with DevOps on CI/CD improvements and deployment strategies', responsibility: 'collaborator', timeCommitment: '1-2 hours weekly', expectations: 'Improved deployment reliability' },
      { workflow: 'Security Reviews', description: 'Participate in security assessments, implement security best practices', responsibility: 'participant', timeCommitment: '1 hour weekly', expectations: 'Security-conscious development practices' },
      { workflow: 'Open Source Contributions', description: 'Contribute to relevant OSS projects and maintain internal open source libraries', responsibility: 'contributor', timeCommitment: '2-4 hours monthly', expectations: 'Regular contributions and community engagement' },
      { workflow: 'Community Engagement', description: 'Participate in conferences, write technical blog posts, and share knowledge', responsibility: 'ambassador', timeCommitment: '4-8 hours monthly', expectations: 'Thought leadership and knowledge sharing' }
    ]
  },
  senior: {
    macos: [
      { responsibility: 'Technical Leadership', description: 'Drive architectural decisions, set technical standards, and guide team direction', scope: 'team', timeCommitment: '50% of role', expectations: 'Clear technical vision and team alignment' },
      { responsibility: 'Strategy Planning', description: 'Define technology roadmap, evaluate new technologies, and plan technical initiatives', scope: 'organization', timeCommitment: '20% of role', expectations: 'Strategic technology decisions with business alignment' },
      { responsibility: 'Team Development', description: 'Develop team capabilities, plan career growth, and build technical expertise', scope: 'team', timeCommitment: '20% of role', expectations: 'Team growth and skill development' }
    ],
    windows: [
      { responsibility: 'Cross-functional Leadership', description: 'Lead cross-team initiatives, coordinate with stakeholders, and drive organizational change', scope: 'organization', timeCommitment: '30% of role', expectations: 'Successful cross-functional project delivery' },
      { responsibility: 'Vendor Management', description: 'Evaluate technology vendors, manage relationships, and negotiate contracts', scope: 'organization', timeCommitment: '10% of role', expectations: 'Cost-effective technology partnerships' },
      { responsibility: 'Innovation Management', description: 'Drive innovation initiatives, evaluate emerging technologies, and foster experimentation', scope: 'organization', timeCommitment: '15% of role', expectations: 'Innovation pipeline and technology adoption' }
    ],
    linux: [
      { responsibility: 'System Architecture', description: 'Design system architecture, ensure scalability, and maintain technical coherence', scope: 'organization', timeCommitment: '25% of role', expectations: 'Scalable and maintainable system design' },
      { responsibility: 'Technical Standards', description: 'Define coding standards, establish best practices, and ensure quality gates', scope: 'organization', timeCommitment: '15% of role', expectations: 'Consistent technical standards across teams' },
      { responsibility: 'Knowledge Transfer', description: 'Ensure knowledge documentation, conduct technical training, and build institutional knowledge', scope: 'organization', timeCommitment: '10% of role', expectations: 'Comprehensive knowledge base and team capability' }
    ]
  }
};
