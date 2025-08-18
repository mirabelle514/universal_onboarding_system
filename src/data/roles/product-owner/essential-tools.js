export const essentialTools = {
  junior: {
    primary: [
      { name: 'JIRA', category: 'Backlog Management', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Confluence', category: 'Documentation', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Slack', category: 'Team Communication', commands: { macos: 'open -a Slack', windows: 'start slack', linux: 'slack' } },
      { name: 'Miro', category: 'Collaboration', commands: { macos: 'open -a Miro', windows: 'start miro', linux: 'Web-based platform' } }
    ],
    secondary: [
      { name: 'Zoom', category: 'Video Conferencing', commands: { macos: 'open -a zoom.us', windows: 'start zoom', linux: 'zoom' } },
      { name: 'Google Sheets', category: 'Data Management', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Figma', category: 'Design Review', commands: { macos: 'open -a Figma', windows: 'start figma', linux: 'figma-linux' } }
    ],
    advanced: [
      { name: 'Azure DevOps', category: 'Agile Planning', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Trello', category: 'Kanban Boards', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ]
  },
  mid: {
    primary: [
      { name: 'ProductBoard', category: 'Product Management', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Aha!', category: 'Roadmap Planning', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Amplitude', category: 'Product Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Tableau', category: 'Data Visualization', commands: { macos: 'open -a "Tableau Desktop"', windows: 'start tableau', linux: 'tableau' } }
    ],
    secondary: [
      { name: 'Mixpanel', category: 'Event Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Loom', category: 'Async Communication', commands: { macos: 'open -a Loom', windows: 'start loom', linux: 'Web-based platform' } },
      { name: 'Calendly', category: 'Scheduling', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    advanced: [
      { name: 'Power BI', category: 'Business Intelligence', commands: { macos: 'Web-based platform', windows: 'start powerbi', linux: 'Web-based platform' } },
      { name: 'Hotjar', category: 'User Behavior', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Strategic Planning Platforms', category: 'Strategy', commands: { macos: 'Enterprise planning tools', windows: 'Enterprise planning tools', linux: 'Enterprise planning tools' } },
      { name: 'Advanced Analytics Suite', category: 'Business Intelligence', commands: { macos: 'Enterprise BI platforms', windows: 'Advanced Power BI', linux: 'Apache Superset' } },
      { name: 'Innovation Management Tools', category: 'Innovation', commands: { macos: 'Innovation platforms', windows: 'Innovation platforms', linux: 'Innovation platforms' } },
      { name: 'Executive Dashboards', category: 'Executive Reporting', commands: { macos: 'Custom dashboards', windows: 'Power BI Premium', linux: 'Grafana dashboards' } }
    ],
    secondary: [
      { name: 'Market Research Platforms', category: 'Market Intelligence', commands: { macos: 'Market research tools', windows: 'Market research tools', linux: 'Market research tools' } },
      { name: 'Customer Research Tools', category: 'User Research', commands: { macos: 'Research platforms', windows: 'Research platforms', linux: 'Research platforms' } }
    ],
    advanced: [
      { name: 'AI/ML Analytics', category: 'Predictive Analytics', commands: { macos: 'AI platforms', windows: 'Azure ML', linux: 'Python ML stack' } },
      { name: 'Enterprise Integration', category: 'System Integration', commands: { macos: 'Integration platforms', windows: 'Azure Logic Apps', linux: 'Open source integration' } }
    ]
  }
};
