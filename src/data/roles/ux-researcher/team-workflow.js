export const teamWorkflow = {
  junior: {
    processes: [
      { name: 'Research Planning', description: 'Collaborate with product and design teams to plan research studies', participants: ['Product Manager', 'UX Designer', 'Research Lead'] },
      { name: 'User Interviews', description: 'Conduct user interviews and gather qualitative insights', frequency: 'Weekly research sessions' },
      { name: 'Usability Testing', description: 'Plan and execute usability testing sessions', participants: ['Design Team', 'Product Team', 'Participants'] },
      { name: 'Research Synthesis', description: 'Analyze findings and create actionable insights', deliverable: 'Research reports and recommendations' }
    ],
    responsibilities: [
      { area: 'Data Collection', tasks: ['Conduct user interviews', 'Run usability tests', 'Create and distribute surveys', 'Observe user behavior'] },
      { area: 'Analysis & Synthesis', tasks: ['Analyze qualitative data', 'Identify patterns and themes', 'Create user personas', 'Document insights'] },
      { area: 'Communication', tasks: ['Present findings to teams', 'Create research reports', 'Share insights in team meetings', 'Update research repository'] }
    ],
    ceremonies: [
      { name: 'Research Planning', frequency: 'Weekly', duration: '1 hour', participants: ['Research Team', 'Product Team', 'Design Team'] },
      { name: 'Insight Sharing', frequency: 'Bi-weekly', duration: '30 minutes', participants: ['Cross-functional Teams', 'Stakeholders'] },
      { name: 'Research Review', frequency: 'Monthly', duration: '1 hour', participants: ['Research Team', 'Research Lead'] }
    ]
  },
  mid: {
    processes: [
      { name: 'Research Strategy', description: 'Develop research strategy aligned with product goals', participants: ['Product Leadership', 'Design Leadership', 'Research Team'] },
      { name: 'Mixed Methods Research', description: 'Design and execute complex research studies using multiple methodologies', scope: 'Quantitative and qualitative research integration' },
      { name: 'Research Operations', description: 'Establish and maintain research processes and systems', responsibility: 'Research infrastructure and efficiency' },
      { name: 'Stakeholder Management', description: 'Manage relationships with internal stakeholders and research participants', impact: 'Cross-organizational research adoption' }
    ],
    responsibilities: [
      { area: 'Strategic Planning', tasks: ['Develop research roadmap', 'Prioritize research initiatives', 'Align research with business goals', 'Manage research budget'] },
      { area: 'Advanced Research', tasks: ['Design complex studies', 'Conduct statistical analysis', 'Manage research operations', 'Mentor junior researchers'] },
      { area: 'Impact & Influence', tasks: ['Drive research adoption', 'Influence product decisions', 'Build research culture', 'Measure research impact'] }
    ],
    ceremonies: [
      { name: 'Research Strategy Planning', frequency: 'Quarterly', duration: '4 hours', participants: ['Research Team', 'Product Leadership', 'Executive Team'] },
      { name: 'Cross-team Research Sync', frequency: 'Weekly', duration: '1 hour', participants: ['Research Team', 'Product Teams', 'Design Teams'] },
      { name: 'Research Impact Review', frequency: 'Monthly', duration: '2 hours', participants: ['Research Team', 'Leadership', 'Key Stakeholders'] }
    ]
  },
  senior: {
    processes: [
      { name: 'Research Leadership', description: 'Lead research organization and strategy across the company', scope: 'Enterprise-wide research direction' },
      { name: 'Research Innovation', description: 'Drive innovation in research methodologies and technologies', responsibility: 'Research practice advancement' },
      { name: 'Organizational Impact', description: 'Influence company strategy through research insights', impact: 'Strategic business decisions' },
      { name: 'Research Culture Building', description: 'Build and scale research-driven culture across organization', role: 'Cultural transformation leader' }
    ],
    responsibilities: [
      { area: 'Strategic Leadership', tasks: ['Define research vision', 'Build research capabilities', 'Influence executive strategy', 'Drive organizational change'] },
      { area: 'Team Development', tasks: ['Build research teams', 'Develop research talent', 'Create career pathways', 'Foster research excellence'] },
      { area: 'Innovation & Growth', tasks: ['Explore new methodologies', 'Implement AI/ML in research', 'Scale research operations', 'Drive research ROI'] }
    ],
    ceremonies: [
      { name: 'Research Vision Planning', frequency: 'Annually', duration: '2 days', participants: ['Executive Team', 'Research Leadership', 'Board Members'] },
      { name: 'Research Leadership Council', frequency: 'Monthly', duration: '2 hours', participants: ['Research Leaders', 'Product VPs', 'Design VPs'] },
      { name: 'Innovation Labs', frequency: 'Quarterly', duration: '1 day', participants: ['Research Team', 'Innovation Team', 'External Partners'] }
    ]
  }
};
