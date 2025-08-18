export const essentialTools = {
  junior: {
    primary: [
      { name: 'Figma', category: 'Design & Prototyping', commands: { macos: 'open -a Figma', windows: 'start figma', linux: 'figma-linux' } },
      { name: 'Sketch', category: 'UI Design', commands: { macos: 'open -a Sketch', windows: 'Not available', linux: 'Not available' } },
      { name: 'Adobe Creative Cloud', category: 'Design Suite', commands: { macos: 'open -a "Adobe Creative Cloud"', windows: 'start "Adobe Creative Cloud"', linux: 'Web-based alternatives' } },
      { name: 'Slack', category: 'Team Communication', commands: { macos: 'open -a Slack', windows: 'start slack', linux: 'slack' } }
    ],
    secondary: [
      { name: 'Notion', category: 'Documentation', commands: { macos: 'open -a Notion', windows: 'start notion', linux: 'Web-based platform' } },
      { name: 'Zoom', category: 'Video Conferencing', commands: { macos: 'open -a zoom.us', windows: 'start zoom', linux: 'zoom' } },
      { name: 'Miro', category: 'Collaboration', commands: { macos: 'open -a Miro', windows: 'start miro', linux: 'Web-based platform' } }
    ],
    advanced: [
      { name: 'Zeplin', category: 'Design Handoff', commands: { macos: 'open -a Zeplin', windows: 'start zeplin', linux: 'Web-based platform' } },
      { name: 'InVision', category: 'Prototyping', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ]
  },
  mid: {
    primary: [
      { name: 'Framer', category: 'Advanced Prototyping', commands: { macos: 'open -a Framer', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Principle', category: 'Animation & Interaction', commands: { macos: 'open -a Principle', windows: 'Not available', linux: 'Not available' } },
      { name: 'Abstract', category: 'Version Control', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Amplitude', category: 'Product Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    secondary: [
      { name: 'Hotjar', category: 'User Behavior Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Loom', category: 'Screen Recording', commands: { macos: 'open -a Loom', windows: 'start loom', linux: 'Web-based platform' } },
      { name: 'Airtable', category: 'Project Management', commands: { macos: 'open -a Airtable', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    advanced: [
      { name: 'Adobe XD', category: 'UX Design', commands: { macos: 'open -a "Adobe XD"', windows: 'start "Adobe XD"', linux: 'Web-based platform' } },
      { name: 'Maze', category: 'User Testing', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Design Operations Platform', category: 'Design Management', commands: { macos: 'Enterprise design tools', windows: 'Enterprise design tools', linux: 'Enterprise design tools' } },
      { name: 'Advanced Analytics Suite', category: 'Design Analytics', commands: { macos: 'Analytics platforms', windows: 'Power BI Premium', linux: 'Open source analytics' } },
      { name: 'Design System Platform', category: 'System Management', commands: { macos: 'Design system tools', windows: 'Design system tools', linux: 'Design system tools' } },
      { name: 'Enterprise Prototyping Suite', category: 'Advanced Prototyping', commands: { macos: 'Enterprise prototyping', windows: 'Enterprise prototyping', linux: 'Enterprise prototyping' } }
    ],
    secondary: [
      { name: 'Design Intelligence Tools', category: 'AI-Assisted Design', commands: { macos: 'AI design platforms', windows: 'Azure AI Design', linux: 'Open source AI tools' } },
      { name: 'Advanced Collaboration Platform', category: 'Team Collaboration', commands: { macos: 'Enterprise collaboration', windows: 'Microsoft 365 Premium', linux: 'Open source collaboration' } }
    ],
    advanced: [
      { name: 'Design Infrastructure', category: 'Scalable Design Systems', commands: { macos: 'Design infrastructure', windows: 'Cloud design infrastructure', linux: 'Docker/Kubernetes design stack' } },
      { name: 'Design Automation Pipeline', category: 'Workflow Automation', commands: { macos: 'Automation workflows', windows: 'Power Automate Premium', linux: 'Open source automation' } }
    ]
  }
};
