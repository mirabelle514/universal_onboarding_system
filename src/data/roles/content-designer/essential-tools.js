export const essentialTools = {
  junior: {
    primary: [
      { name: 'Figma', category: 'Design Collaboration', commands: { macos: 'open -a Figma', windows: 'start figma', linux: 'figma-linux' } },
      { name: 'Notion', category: 'Content Documentation', commands: { macos: 'open -a Notion', windows: 'start notion', linux: 'Web-based platform' } },
      { name: 'Grammarly', category: 'Writing Assistant', commands: { macos: 'open -a Grammarly', windows: 'start grammarly', linux: 'Web-based platform' } },
      { name: 'Google Docs', category: 'Collaborative Writing', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    secondary: [
      { name: 'Hemingway Editor', category: 'Writing Clarity', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Slack', category: 'Team Communication', commands: { macos: 'open -a Slack', windows: 'start slack', linux: 'slack' } },
      { name: 'VS Code', category: 'Content Editing', commands: { macos: 'code', windows: 'code', linux: 'code' } }
    ],
    advanced: [
      { name: 'Airtable', category: 'Content Management', commands: { macos: 'open -a Airtable', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Loom', category: 'Content Explanation', commands: { macos: 'open -a Loom', windows: 'start loom', linux: 'Web-based platform' } }
    ]
  },
  mid: {
    primary: [
      { name: 'ContentKing', category: 'Content Optimization', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Miro', category: 'Content Strategy', commands: { macos: 'open -a Miro', windows: 'start miro', linux: 'Web-based platform' } },
      { name: 'Zeplin', category: 'Design Handoff', commands: { macos: 'open -a Zeplin', windows: 'start zeplin', linux: 'Web-based platform' } },
      { name: 'Sketch', category: 'Design Review', commands: { macos: 'open -a Sketch', windows: 'Not available', linux: 'Not available' } }
    ],
    secondary: [
      { name: 'GatherContent', category: 'Content Planning', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Contentful', category: 'Headless CMS', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Hotjar', category: 'User Behavior Analysis', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    advanced: [
      { name: 'Hugo', category: 'Static Site Generation', commands: { macos: 'hugo', windows: 'hugo.exe', linux: 'hugo' } },
      { name: 'Pandoc', category: 'Document Conversion', commands: { macos: 'pandoc', windows: 'pandoc.exe', linux: 'pandoc' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Enterprise CMS Platform', category: 'Content Management', commands: { macos: 'Enterprise content systems', windows: 'SharePoint Premium', linux: 'Headless CMS stack' } },
      { name: 'AI Content Tools', category: 'AI-Assisted Writing', commands: { macos: 'AI writing platforms', windows: 'Azure OpenAI', linux: 'Open source AI tools' } },
      { name: 'Content Analytics Suite', category: 'Performance Analysis', commands: { macos: 'Analytics platforms', windows: 'Power BI Premium', linux: 'Custom analytics stack' } },
      { name: 'Content Automation Platform', category: 'Workflow Automation', commands: { macos: 'Automation tools', windows: 'Power Automate Premium', linux: 'Apache Airflow' } }
    ],
    secondary: [
      { name: 'Advanced Content Strategy Tools', category: 'Strategic Planning', commands: { macos: 'Strategy platforms', windows: 'Advanced Office suite', linux: 'Open source strategy tools' } },
      { name: 'Content Governance Platform', category: 'Content Compliance', commands: { macos: 'Governance tools', windows: 'Microsoft Compliance', linux: 'Custom governance stack' } }
    ],
    advanced: [
      { name: 'Machine Learning Content Tools', category: 'Predictive Content', commands: { macos: 'ML platforms', windows: 'Azure ML', linux: 'TensorFlow/PyTorch' } },
      { name: 'Content Infrastructure', category: 'Scalable Content Systems', commands: { macos: 'Cloud infrastructure', windows: 'Azure infrastructure', linux: 'Docker/Kubernetes stack' } }
    ]
  }
};
