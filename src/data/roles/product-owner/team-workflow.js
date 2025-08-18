export const teamWorkflow = {
  junior: {
    processes: [
      { name: 'Sprint Planning', description: 'Lead sprint planning sessions with development team', participants: ['Development Team', 'Scrum Master', 'Stakeholders'] },
      { name: 'Daily Standups', description: 'Facilitate daily scrum meetings and address impediments', frequency: 'Daily at 9 AM' },
      { name: 'Sprint Review', description: 'Demo completed features and gather stakeholder feedback', participants: ['Development Team', 'Stakeholders', 'End Users'] },
      { name: 'Sprint Retrospective', description: 'Participate in team retrospectives for continuous improvement', focus: 'Product ownership improvements' }
    ],
    responsibilities: [
      { area: 'Backlog Management', tasks: ['Prioritize product backlog', 'Write user stories', 'Define acceptance criteria', 'Estimate story points'] },
      { area: 'Stakeholder Communication', tasks: ['Gather requirements', 'Communicate progress', 'Manage expectations', 'Collect feedback'] },
      { area: 'Team Collaboration', tasks: ['Support development team', 'Remove impediments', 'Clarify requirements', 'Make product decisions'] }
    ],
    ceremonies: [
      { name: 'Backlog Refinement', frequency: 'Weekly', duration: '2 hours', participants: ['Development Team', 'Scrum Master'] },
      { name: 'Stakeholder Reviews', frequency: 'Bi-weekly', duration: '1 hour', participants: ['Key Stakeholders', 'Business Users'] },
      { name: 'Product Planning', frequency: 'Monthly', duration: '4 hours', participants: ['Product Team', 'Leadership'] }
    ]
  },
  mid: {
    processes: [
      { name: 'Release Planning', description: 'Plan and coordinate multi-sprint releases', participants: ['Multiple Development Teams', 'Release Manager', 'Stakeholders'] },
      { name: 'Roadmap Planning', description: 'Develop and maintain product roadmap', scope: 'Quarterly and annual planning' },
      { name: 'Stakeholder Alignment', description: 'Facilitate stakeholder alignment sessions', responsibility: 'Cross-functional coordination' },
      { name: 'Feature Validation', description: 'Validate features with users and stakeholders', methods: ['User testing', 'A/B testing', 'Feedback sessions'] }
    ],
    responsibilities: [
      { area: 'Strategic Planning', tasks: ['Develop product roadmap', 'Align with business strategy', 'Prioritize initiatives', 'Manage dependencies'] },
      { area: 'Cross-team Coordination', tasks: ['Coordinate multiple teams', 'Manage release dependencies', 'Facilitate communication', 'Resolve conflicts'] },
      { area: 'Metrics and Analytics', tasks: ['Define success metrics', 'Monitor product performance', 'Analyze user behavior', 'Report to stakeholders'] }
    ],
    ceremonies: [
      { name: 'Release Planning', frequency: 'Quarterly', duration: '1 day', participants: ['All Development Teams', 'Architecture Team', 'QA Team'] },
      { name: 'Roadmap Reviews', frequency: 'Monthly', duration: '2 hours', participants: ['Product Team', 'Executive Team', 'Key Stakeholders'] },
      { name: 'Cross-team Sync', frequency: 'Weekly', duration: '1 hour', participants: ['Product Owners', 'Scrum Masters', 'Tech Leads'] }
    ]
  },
  senior: {
    processes: [
      { name: 'Product Strategy', description: 'Define and execute product strategy across organization', scope: 'Enterprise-wide product direction' },
      { name: 'Portfolio Management', description: 'Manage product portfolio and resource allocation', responsibility: 'Strategic product investments' },
      { name: 'Organizational Alignment', description: 'Align product initiatives with business objectives', impact: 'Company-wide strategic alignment' },
      { name: 'Agile Transformation', description: 'Lead agile transformation and scaling initiatives', role: 'Change management leader' }
    ],
    responsibilities: [
      { area: 'Strategic Leadership', tasks: ['Define product vision', 'Drive strategic initiatives', 'Influence executive decisions', 'Shape company direction'] },
      { area: 'Organizational Development', tasks: ['Develop product culture', 'Mentor product owners', 'Build agile capabilities', 'Drive best practices'] },
      { area: 'Innovation Management', tasks: ['Foster innovation culture', 'Manage innovation pipeline', 'Evaluate new opportunities', 'Drive experimentation'] }
    ],
    ceremonies: [
      { name: 'Strategic Planning', frequency: 'Quarterly', duration: '2 days', participants: ['Executive Team', 'Product Leadership', 'Key Stakeholders'] },
      { name: 'Portfolio Reviews', frequency: 'Monthly', duration: '4 hours', participants: ['Product Portfolio Team', 'Executive Sponsors', 'Finance Team'] },
      { name: 'Innovation Sessions', frequency: 'Monthly', duration: '2 hours', participants: ['Innovation Team', 'R&D Team', 'External Partners'] }
    ]
  }
};
