export const essentialTools = {
  junior: {
    primary: [
      { name: 'JIRA', category: 'Project Management', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Slack', category: 'Communication', commands: { macos: 'open -a Slack', windows: 'start slack', linux: 'slack' } },
      { name: 'Figma', category: 'Design Collaboration', commands: { macos: 'open -a Figma', windows: 'start figma', linux: 'figma-linux' } },
      { name: 'Google Analytics', category: 'Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    secondary: [
      { name: 'Notion', category: 'Documentation', commands: { macos: 'open -a Notion', windows: 'start notion', linux: 'notion-app' } },
      { name: 'Zoom', category: 'Video Conferencing', commands: { macos: 'open -a zoom.us', windows: 'start zoom', linux: 'zoom' } },
      { name: 'Google Sheets', category: 'Data Analysis', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    advanced: [
      { name: 'Amplitude', category: 'Product Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Mixpanel', category: 'Event Tracking', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ]
  },
  mid: {
    primary: [
      { name: 'ProductBoard', category: 'Product Management', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Tableau', category: 'Data Visualization', commands: { macos: 'open -a "Tableau Desktop"', windows: 'start tableau', linux: 'tableau' } },
      { name: 'Miro', category: 'Collaboration', commands: { macos: 'open -a Miro', windows: 'start miro', linux: 'Web-based platform' } },
      { name: 'Airtable', category: 'Database Management', commands: { macos: 'open -a Airtable', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    secondary: [
      { name: 'Hotjar', category: 'User Behavior Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Intercom', category: 'Customer Communication', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Loom', category: 'Video Communication', commands: { macos: 'open -a Loom', windows: 'start loom', linux: 'Web-based platform' } }
    ],
    advanced: [
      { name: 'Segment', category: 'Customer Data Platform', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'LaunchDarkly', category: 'Feature Flags', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Strategic Planning Tools', category: 'Strategy', commands: { macos: 'Enterprise planning platforms', windows: 'Enterprise planning platforms', linux: 'Enterprise planning platforms' } },
      { name: 'Advanced Analytics Suite', category: 'Business Intelligence', commands: { macos: 'Enterprise BI platforms', windows: 'Power BI Premium', linux: 'Open source BI tools' } },
      { name: 'Customer Research Platforms', category: 'Research', commands: { macos: 'Enterprise research tools', windows: 'Enterprise research tools', linux: 'Enterprise research tools' } },
      { name: 'Portfolio Management Tools', category: 'Portfolio Management', commands: { macos: 'Enterprise portfolio tools', windows: 'Microsoft Project', linux: 'Open source project tools' } }
    ],
    secondary: [
      { name: 'Executive Dashboards', category: 'Reporting', commands: { macos: 'Custom dashboard solutions', windows: 'Power BI dashboards', linux: 'Grafana dashboards' } },
      { name: 'Market Intelligence Tools', category: 'Competitive Analysis', commands: { macos: 'Enterprise market tools', windows: 'Enterprise market tools', linux: 'Enterprise market tools' } }
    ],
    advanced: [
      { name: 'AI/ML Analytics Platforms', category: 'Advanced Analytics', commands: { macos: 'Enterprise AI platforms', windows: 'Azure ML Studio', linux: 'Open source ML tools' } },
      { name: 'Enterprise Integration Tools', category: 'System Integration', commands: { macos: 'Enterprise integration platforms', windows: 'Azure Logic Apps', linux: 'Open source integration tools' } }
    ]
  }
};
