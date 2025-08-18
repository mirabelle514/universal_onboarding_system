export const teamWorkflow = {
  junior: {
    processes: [
      { name: 'Feature Development', description: 'Create feature branch, implement, test, submit PR', owner: 'Developer' },
      { name: 'Code Review Process', description: 'Submit PR, address feedback, get approval, merge', owner: 'Developer + Reviewer' },
      { name: 'Bug Fixing', description: 'Reproduce, fix, test, submit hotfix PR', owner: 'Developer' },
      { name: 'Testing', description: 'Write unit tests, run integration tests', owner: 'Developer' }
    ],
    responsibilities: [
      { area: 'Code Quality', tasks: ['Write clean, readable code', 'Follow coding standards', 'Add comments and documentation'] },
      { area: 'Testing', tasks: ['Write unit tests for components', 'Test functionality manually', 'Report bugs found'] },
      { area: 'Communication', tasks: ['Participate in standups', 'Ask questions when stuck', 'Update task status'] },
      { area: 'Learning', tasks: ['Complete assigned training', 'Study codebase', 'Learn team practices'] }
    ],
    ceremonies: [
      { name: 'Daily Standup', frequency: 'Daily', duration: '15 min', purpose: 'Share progress, blockers, and plans' },
      { name: 'Sprint Planning', frequency: 'Bi-weekly', duration: '2 hours', purpose: 'Plan work for upcoming sprint' },
      { name: 'Sprint Review', frequency: 'Bi-weekly', duration: '1 hour', purpose: 'Demo completed work to stakeholders' },
      { name: 'Retrospective', frequency: 'Bi-weekly', duration: '1 hour', purpose: 'Reflect on process and improve' },
      { name: 'Code Review', frequency: 'Per PR', duration: '30 min', purpose: 'Review code quality and share knowledge' }
    ]
  },
  mid: {
    processes: [
      { name: 'Technical Design', description: 'Design technical solutions, create RFCs, get feedback', owner: 'Mid-level Developer' },
      { name: 'Mentoring', description: 'Guide junior developers, review their code, provide feedback', owner: 'Mid-level Developer' },
      { name: 'Feature Leadership', description: 'Lead feature development, coordinate with stakeholders', owner: 'Mid-level Developer' },
      { name: 'Performance Optimization', description: 'Identify bottlenecks, optimize code, monitor metrics', owner: 'Mid-level Developer' }
    ],
    responsibilities: [
      { area: 'Technical Leadership', tasks: ['Design technical solutions', 'Make architectural decisions', 'Lead technical discussions'] },
      { area: 'Mentoring', tasks: ['Guide junior developers', 'Conduct code reviews', 'Share knowledge'] },
      { area: 'Quality Assurance', tasks: ['Ensure code quality standards', 'Review test coverage', 'Monitor performance'] },
      { area: 'Collaboration', tasks: ['Work with design team', 'Coordinate with backend', 'Communicate with product'] }
    ],
    ceremonies: [
      { name: 'Technical Design Review', frequency: 'Weekly', duration: '1 hour', purpose: 'Review technical designs and RFCs' },
      { name: 'Architecture Discussion', frequency: 'Monthly', duration: '2 hours', purpose: 'Discuss system architecture and improvements' },
      { name: 'Mentoring Sessions', frequency: 'Weekly', duration: '30 min', purpose: 'One-on-one mentoring with junior developers' },
      { name: 'Cross-team Sync', frequency: 'Weekly', duration: '30 min', purpose: 'Sync with design and backend teams' },
      { name: 'Performance Review', frequency: 'Monthly', duration: '1 hour', purpose: 'Review application performance metrics' }
    ]
  },
  senior: {
    processes: [
      { name: 'Strategic Planning', description: 'Define technical strategy, plan roadmap, set standards', owner: 'Senior Developer' },
      { name: 'Team Development', description: 'Develop team skills, plan career growth, build culture', owner: 'Senior Developer' },
      { name: 'System Architecture', description: 'Design system architecture, evaluate technologies', owner: 'Senior Developer' },
      { name: 'Incident Response', description: 'Lead incident response, conduct post-mortems', owner: 'Senior Developer' }
    ],
    responsibilities: [
      { area: 'Strategic Leadership', tasks: ['Define technical vision', 'Plan technology roadmap', 'Make strategic decisions'] },
      { area: 'Team Development', tasks: ['Develop team members', 'Plan career growth', 'Build team culture'] },
      { area: 'System Design', tasks: ['Design system architecture', 'Evaluate new technologies', 'Set technical standards'] },
      { area: 'Cross-functional Leadership', tasks: ['Lead cross-team initiatives', 'Represent engineering in leadership', 'Drive technical excellence'] }
    ],
    ceremonies: [
      { name: 'Engineering Leadership', frequency: 'Weekly', duration: '1 hour', purpose: 'Lead engineering team meetings and decisions' },
      { name: 'Strategic Planning', frequency: 'Quarterly', duration: '4 hours', purpose: 'Plan technical strategy and roadmap' },
      { name: 'Architecture Review Board', frequency: 'Monthly', duration: '2 hours', purpose: 'Review and approve major architectural changes' },
      { name: 'Incident Post-mortem', frequency: 'As needed', duration: '1 hour', purpose: 'Analyze incidents and improve processes' },
      { name: 'Technology Evaluation', frequency: 'Quarterly', duration: '2 hours', purpose: 'Evaluate and adopt new technologies' }
    ]
  }
};
