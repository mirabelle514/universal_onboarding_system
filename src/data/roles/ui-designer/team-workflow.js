export const teamWorkflow = {
  junior: {
    processes: [
      { name: 'UI Design Creation', description: 'Create user interface designs based on UX wireframes and requirements', participants: ['UX Designer', 'Product Manager', 'Frontend Developer'] },
      { name: 'Visual Design Application', description: 'Apply visual design principles to create polished interfaces', frequency: 'Daily design work and iterations' },
      { name: 'Design Review & Critique', description: 'Participate in design critiques and feedback sessions', participants: ['Design Team', 'Product Team', 'Development Team'] },
      { name: 'Developer Handoff', description: 'Prepare and deliver design specifications for implementation', deliverable: 'Design specs, assets, and style guides' }
    ],
    responsibilities: [
      { area: 'Visual Design', tasks: ['Create UI mockups', 'Design visual elements', 'Apply color and typography', 'Create icons and graphics'] },
      { area: 'Design Systems', tasks: ['Use design system components', 'Follow UI guidelines', 'Maintain visual consistency', 'Contribute component feedback'] },
      { area: 'Collaboration', tasks: ['Work with UX designers', 'Support frontend developers', 'Participate in design reviews', 'Gather stakeholder feedback'] }
    ],
    ceremonies: [
      { name: 'Design Review', frequency: 'Weekly', duration: '1 hour', participants: ['UI Team', 'UX Team', 'Frontend Team'] },
      { name: 'Design Critique', frequency: 'Bi-weekly', duration: '1 hour', participants: ['Design Team', 'Product Team'] },
      { name: 'Handoff Review', frequency: 'Per Feature', duration: '30 minutes', participants: ['UI Designer', 'Frontend Developer'] }
    ]
  },
  mid: {
    processes: [
      { name: 'Component Design Leadership', description: 'Lead design and development of UI component libraries', participants: ['Design Team', 'Frontend Team', 'Product Team'] },
      { name: 'UI Standards Development', description: 'Develop and maintain UI design standards and guidelines', scope: 'Cross-product UI consistency' },
      { name: 'Cross-team UI Coordination', description: 'Coordinate UI design efforts across multiple product areas', responsibility: 'Design system evolution and quality' },
      { name: 'Design Mentorship', description: 'Mentor junior UI designers and provide design guidance', impact: 'Team skill development and design quality' }
    ],
    responsibilities: [
      { area: 'System Design', tasks: ['Design component libraries', 'Create design tokens', 'Develop UI patterns', 'Document design systems'] },
      { area: 'Quality Assurance', tasks: ['Review UI implementations', 'Ensure design consistency', 'Conduct design audits', 'Maintain design standards'] },
      { area: 'Team Leadership', tasks: ['Lead design initiatives', 'Mentor junior designers', 'Coordinate design efforts', 'Drive design quality'] }
    ],
    ceremonies: [
      { name: 'Component Design Reviews', frequency: 'Weekly', duration: '1.5 hours', participants: ['Design System Team', 'Frontend Team', 'Product Team'] },
      { name: 'UI Standards Meeting', frequency: 'Monthly', duration: '2 hours', participants: ['UI Team', 'UX Team', 'Brand Team'] },
      { name: 'Cross-team Design Sync', frequency: 'Bi-weekly', duration: '1 hour', participants: ['Design Leads', 'Product Leads', 'Engineering Leads'] }
    ]
  },
  senior: {
    processes: [
      { name: 'UI Design Leadership', description: 'Lead UI design vision and strategy across the entire organization', scope: 'Enterprise-wide UI design direction' },
      { name: 'Design System Architecture', description: 'Architect and scale design systems for enterprise use', responsibility: 'Scalable design infrastructure' },
      { name: 'UI Innovation', description: 'Drive innovation in UI design patterns and technologies', impact: 'Competitive advantage and user experience leadership' },
      { name: 'Design Culture Development', description: 'Build and scale design-driven culture across organization', role: 'Cultural transformation leader' }
    ],
    responsibilities: [
      { area: 'Strategic Leadership', tasks: ['Define UI vision', 'Build design capabilities', 'Influence company strategy', 'Drive design transformation'] },
      { area: 'System Architecture', tasks: ['Architect design systems', 'Scale design operations', 'Implement design automation', 'Measure design impact'] },
      { area: 'Innovation & Growth', tasks: ['Explore new UI technologies', 'Drive design innovation', 'Build design partnerships', 'Advance design practices'] }
    ],
    ceremonies: [
      { name: 'UI Vision Planning', frequency: 'Annually', duration: '2 days', participants: ['Executive Team', 'Design Leadership', 'Product Leadership'] },
      { name: 'Design System Architecture Review', frequency: 'Quarterly', duration: '4 hours', participants: ['Design Leadership', 'Engineering Leadership', 'Product Leadership'] },
      { name: 'UI Innovation Labs', frequency: 'Quarterly', duration: '1 day', participants: ['Design Team', 'Innovation Team', 'Technology Partners'] }
    ]
  }
};
