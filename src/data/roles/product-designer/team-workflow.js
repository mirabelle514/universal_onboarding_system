export const teamWorkflow = {
  junior: {
    processes: [
      { name: 'Design Process Integration', description: 'Collaborate with product and engineering teams throughout design lifecycle', participants: ['Product Manager', 'Engineering Lead', 'UX Researcher'] },
      { name: 'Design Creation & Iteration', description: 'Create and iterate on product designs based on requirements', frequency: 'Daily design work and weekly reviews' },
      { name: 'Design Review & Critique', description: 'Participate in design critiques and feedback sessions', participants: ['Design Team', 'Product Team', 'Stakeholders'] },
      { name: 'Design Handoff', description: 'Collaborate with engineers for design implementation', deliverable: 'Design specifications and assets' }
    ],
    responsibilities: [
      { area: 'Product Design', tasks: ['Create user interface designs', 'Develop user flows', 'Design prototypes', 'Iterate based on feedback'] },
      { area: 'Collaboration', tasks: ['Participate in design reviews', 'Work with product managers', 'Support engineering handoff', 'Gather user feedback'] },
      { area: 'Design System', tasks: ['Use design system components', 'Follow design guidelines', 'Contribute component feedback', 'Maintain design consistency'] }
    ],
    ceremonies: [
      { name: 'Design Review', frequency: 'Weekly', duration: '1 hour', participants: ['Design Team', 'Product Team', 'Engineering Team'] },
      { name: 'Design Critique', frequency: 'Bi-weekly', duration: '1 hour', participants: ['Design Team', 'Stakeholders'] },
      { name: 'Product Planning', frequency: 'Monthly', duration: '2 hours', participants: ['Product Team', 'Design Team', 'Engineering Team'] }
    ]
  },
  mid: {
    processes: [
      { name: 'Product Strategy Collaboration', description: 'Contribute to product strategy and feature planning', participants: ['Product Leadership', 'Design Leadership', 'Engineering Leadership'] },
      { name: 'Design System Evolution', description: 'Lead design system improvements and component development', scope: 'Cross-product design consistency' },
      { name: 'Cross-functional Design Leadership', description: 'Lead design initiatives across multiple product areas', responsibility: 'Design quality and user experience' },
      { name: 'User Research Integration', description: 'Integrate user research insights into design decisions', impact: 'Data-driven design improvements' }
    ],
    responsibilities: [
      { area: 'Strategic Design', tasks: ['Contribute to product strategy', 'Lead design initiatives', 'Define design requirements', 'Measure design impact'] },
      { area: 'Team Leadership', tasks: ['Mentor junior designers', 'Lead design reviews', 'Coordinate design efforts', 'Drive design quality'] },
      { area: 'System Development', tasks: ['Evolve design systems', 'Create design patterns', 'Document design decisions', 'Ensure scalability'] }
    ],
    ceremonies: [
      { name: 'Product Strategy Sessions', frequency: 'Quarterly', duration: '4 hours', participants: ['Product Leadership', 'Design Leadership', 'Executive Team'] },
      { name: 'Design System Reviews', frequency: 'Monthly', duration: '2 hours', participants: ['Design Team', 'Engineering Team', 'Product Team'] },
      { name: 'Cross-team Design Sync', frequency: 'Weekly', duration: '1 hour', participants: ['Design Leads', 'Product Leads', 'Engineering Leads'] }
    ]
  },
  senior: {
    processes: [
      { name: 'Design Leadership', description: 'Lead design vision and strategy across the entire organization', scope: 'Enterprise-wide design direction' },
      { name: 'Product Innovation', description: 'Drive product innovation through design thinking and strategy', responsibility: 'Innovation and competitive advantage' },
      { name: 'Design Operations', description: 'Establish and optimize design operations and team effectiveness', impact: 'Design team productivity and quality' },
      { name: 'Design Culture Development', description: 'Build and scale design-driven culture across organization', role: 'Cultural transformation leader' }
    ],
    responsibilities: [
      { area: 'Strategic Leadership', tasks: ['Define design vision', 'Build design capabilities', 'Influence company strategy', 'Drive design transformation'] },
      { area: 'Team Development', tasks: ['Build design teams', 'Develop design talent', 'Create design career paths', 'Foster design excellence'] },
      { area: 'Innovation & Growth', tasks: ['Drive product innovation', 'Explore new design methods', 'Scale design operations', 'Measure design ROI'] }
    ],
    ceremonies: [
      { name: 'Design Vision Planning', frequency: 'Annually', duration: '2 days', participants: ['Executive Team', 'Design Leadership', 'Board Members'] },
      { name: 'Design Leadership Council', frequency: 'Monthly', duration: '2 hours', participants: ['Design Leaders', 'Product VPs', 'Engineering VPs'] },
      { name: 'Innovation Design Labs', frequency: 'Quarterly', duration: '1 day', participants: ['Design Team', 'Innovation Team', 'External Partners'] }
    ]
  }
};
