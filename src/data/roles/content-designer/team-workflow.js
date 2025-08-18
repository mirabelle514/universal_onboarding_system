export const teamWorkflow = {
  junior: {
    processes: [
      { name: 'Content Planning', description: 'Collaborate with product and design teams to plan content needs', participants: ['Product Manager', 'UX Designer', 'Content Lead'] },
      { name: 'Content Creation', description: 'Write and design content for user interfaces and experiences', frequency: 'Daily content creation tasks' },
      { name: 'Content Review', description: 'Participate in content review sessions with stakeholders', participants: ['Design Team', 'Product Team', 'Brand Team'] },
      { name: 'Content Implementation', description: 'Work with designers to implement content in designs and prototypes', deliverable: 'Content-integrated designs' }
    ],
    responsibilities: [
      { area: 'UX Writing', tasks: ['Write microcopy for interfaces', 'Create user-facing content', 'Develop error messages', 'Write onboarding content'] },
      { area: 'Content Documentation', tasks: ['Maintain style guides', 'Document content decisions', 'Update content libraries', 'Create content templates'] },
      { area: 'Collaboration', tasks: ['Review designs for content needs', 'Provide content feedback', 'Attend design critiques', 'Support content implementation'] }
    ],
    ceremonies: [
      { name: 'Content Planning', frequency: 'Weekly', duration: '1 hour', participants: ['Content Team', 'Product Team', 'Design Team'] },
      { name: 'Content Review', frequency: 'Bi-weekly', duration: '30 minutes', participants: ['Cross-functional Teams', 'Stakeholders'] },
      { name: 'Style Guide Updates', frequency: 'Monthly', duration: '1 hour', participants: ['Content Team', 'Brand Team'] }
    ]
  },
  mid: {
    processes: [
      { name: 'Content Strategy Development', description: 'Lead content strategy initiatives for product areas', participants: ['Product Leadership', 'Design Leadership', 'Marketing Team'] },
      { name: 'Content System Management', description: 'Maintain and evolve content design systems and guidelines', scope: 'Cross-product content consistency' },
      { name: 'Content Performance Analysis', description: 'Analyze content effectiveness and optimize based on data', responsibility: 'Data-driven content improvements' },
      { name: 'Cross-functional Content Leadership', description: 'Lead content initiatives across multiple teams and projects', impact: 'Organization-wide content quality' }
    ],
    responsibilities: [
      { area: 'Strategic Content Planning', tasks: ['Develop content roadmaps', 'Prioritize content initiatives', 'Align content with business goals', 'Manage content resources'] },
      { area: 'Content Operations', tasks: ['Optimize content workflows', 'Implement content tools', 'Train teams on content practices', 'Monitor content quality'] },
      { area: 'Performance & Analytics', tasks: ['Define content metrics', 'Analyze content performance', 'A/B test content variations', 'Report on content impact'] }
    ],
    ceremonies: [
      { name: 'Content Strategy Planning', frequency: 'Quarterly', duration: '4 hours', participants: ['Content Team', 'Product Leadership', 'Executive Team'] },
      { name: 'Cross-team Content Sync', frequency: 'Weekly', duration: '1 hour', participants: ['Content Team', 'Product Teams', 'Design Teams'] },
      { name: 'Content Performance Review', frequency: 'Monthly', duration: '2 hours', participants: ['Content Team', 'Analytics Team', 'Stakeholders'] }
    ]
  },
  senior: {
    processes: [
      { name: 'Content Leadership', description: 'Lead content strategy and culture across the entire organization', scope: 'Enterprise-wide content direction' },
      { name: 'Content Innovation', description: 'Drive innovation in content creation, delivery, and optimization', responsibility: 'Content practice advancement' },
      { name: 'Organizational Content Impact', description: 'Influence company strategy through content insights and leadership', impact: 'Strategic business influence' },
      { name: 'Content Culture Development', description: 'Build and scale content-conscious culture across organization', role: 'Cultural transformation leader' }
    ],
    responsibilities: [
      { area: 'Strategic Leadership', tasks: ['Define content vision', 'Build content capabilities', 'Influence executive strategy', 'Drive organizational change'] },
      { area: 'Team Development', tasks: ['Build content teams', 'Develop content talent', 'Create career pathways', 'Foster content excellence'] },
      { area: 'Innovation & Scaling', tasks: ['Explore AI/ML for content', 'Scale content operations', 'Implement automation', 'Drive content ROI'] }
    ],
    ceremonies: [
      { name: 'Content Vision Planning', frequency: 'Annually', duration: '2 days', participants: ['Executive Team', 'Content Leadership', 'Board Members'] },
      { name: 'Content Leadership Council', frequency: 'Monthly', duration: '2 hours', participants: ['Content Leaders', 'Product VPs', 'Design VPs'] },
      { name: 'Content Innovation Labs', frequency: 'Quarterly', duration: '1 day', participants: ['Content Team', 'Innovation Team', 'External Partners'] }
    ]
  }
};
