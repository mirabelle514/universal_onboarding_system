export const essentialTools = {
  junior: {
    primary: [
      { name: 'Figma', category: 'Design & Prototyping', commands: { macos: 'open -a Figma', windows: 'start figma', linux: 'figma-linux' } },
      { name: 'Zoom', category: 'User Interviews', commands: { macos: 'open -a zoom.us', windows: 'start zoom', linux: 'zoom' } },
      { name: 'Google Forms', category: 'Surveys', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Notion', category: 'Research Documentation', commands: { macos: 'open -a Notion', windows: 'start notion', linux: 'Web-based platform' } }
    ],
    secondary: [
      { name: 'Loom', category: 'Screen Recording', commands: { macos: 'open -a Loom', windows: 'start loom', linux: 'Web-based platform' } },
      { name: 'UserTesting', category: 'Remote Testing', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Miro', category: 'Collaboration', commands: { macos: 'open -a Miro', windows: 'start miro', linux: 'Web-based platform' } }
    ],
    advanced: [
      { name: 'Google Analytics', category: 'Web Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Hotjar', category: 'Heatmaps', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ]
  },
  mid: {
    primary: [
      { name: 'Maze', category: 'Usability Testing', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Dovetail', category: 'Research Repository', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Amplitude', category: 'Product Analytics', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Airtable', category: 'Data Management', commands: { macos: 'open -a Airtable', windows: 'start airtable', linux: 'Web-based platform' } }
    ],
    secondary: [
      { name: 'Lookback', category: 'Live Sessions', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Optimal Workshop', category: 'Information Architecture', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'Tableau', category: 'Data Visualization', commands: { macos: 'open -a "Tableau Desktop"', windows: 'start tableau', linux: 'tableau' } }
    ],
    advanced: [
      { name: 'SPSS', category: 'Statistical Analysis', commands: { macos: 'Statistical software', windows: 'start spss', linux: 'R/Python alternatives' } },
      { name: 'Power BI', category: 'Business Intelligence', commands: { macos: 'Web-based platform', windows: 'start powerbi', linux: 'Web-based platform' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Research Operations Platform', category: 'Research Management', commands: { macos: 'Enterprise research tools', windows: 'Enterprise research tools', linux: 'Enterprise research tools' } },
      { name: 'Advanced Analytics Suite', category: 'Data Science', commands: { macos: 'ML/AI platforms', windows: 'Azure ML Studio', linux: 'Python/R ML stack' } },
      { name: 'Automated Research Tools', category: 'Research Automation', commands: { macos: 'Automation platforms', windows: 'Power Automate', linux: 'Python automation' } },
      { name: 'Enterprise Survey Platform', category: 'Large-scale Research', commands: { macos: 'Enterprise survey tools', windows: 'Enterprise survey tools', linux: 'Enterprise survey tools' } }
    ],
    secondary: [
      { name: 'Machine Learning Tools', category: 'Predictive Analytics', commands: { macos: 'ML platforms', windows: 'Azure Cognitive Services', linux: 'TensorFlow/PyTorch' } },
      { name: 'Big Data Analytics', category: 'Large Dataset Analysis', commands: { macos: 'Big data platforms', windows: 'Azure Synapse', linux: 'Apache Spark' } }
    ],
    advanced: [
      { name: 'AI Research Assistants', category: 'AI-Powered Research', commands: { macos: 'AI research tools', windows: 'Azure OpenAI', linux: 'Open source AI tools' } },
      { name: 'Research Automation Pipeline', category: 'Workflow Automation', commands: { macos: 'Automation workflows', windows: 'Logic Apps', linux: 'Apache Airflow' } }
    ]
  }
};
