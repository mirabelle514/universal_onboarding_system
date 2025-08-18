export const teamWorkflow = {
  junior: {
    processes: [
      { name: 'Feature Development', description: 'Create feature branch, implement, test, submit PR', owner: 'Developer' },
      { name: 'Code Review Process', description: 'Submit PR, address feedback, get approval, merge', owner: 'Developer + Reviewer' },
      { name: 'Bug Fixing', description: 'Reproduce, fix, test, submit hotfix PR', owner: 'Developer' },
    ],
    windows: [
      { process: 'Feature Development', description: 'Implement features following coding standards, write tests, and ensure accessibility compliance', responsibility: 'individual', timeline: 'sprint-based', deliverables: 'Working features with tests and documentation', qualityGates: 'Code review approval, test coverage >80%, accessibility audit' },
      { process: 'Bug Fixing', description: 'Investigate, reproduce, and fix assigned bugs with proper testing and documentation', responsibility: 'individual', timeline: 'as-assigned', deliverables: 'Bug fixes with regression tests', qualityGates: 'Root cause analysis, fix verification, test coverage' },
      { process: 'Testing', description: 'Write unit tests, integration tests, and participate in manual testing sessions', responsibility: 'individual', timeline: 'ongoing', deliverables: 'Comprehensive test suite', qualityGates: 'Test coverage metrics, test quality review' },
      { process: 'Documentation', description: 'Document code, update README files, and contribute to team knowledge base', responsibility: 'individual', timeline: 'ongoing', deliverables: 'Clear documentation and code comments', qualityGates: 'Documentation review, clarity assessment' }
    ],
    linux: [
      { ceremony: 'Team Meetings', description: 'Weekly team alignment on goals, blockers, and upcoming work', participants: 'frontend team', outcome: 'Team alignment and coordination', agenda: 'Sprint progress, blockers, announcements, knowledge sharing', followUp: 'Action items and meeting notes' },
      { ceremony: 'Design Reviews', description: 'Collaborate with designers on implementation feasibility and user experience', participants: 'frontend + design', outcome: 'Implementation clarity and design validation', agenda: 'Design walkthrough, technical constraints, implementation approach', followUp: 'Design updates and implementation plan' },
      { ceremony: 'Demo Sessions', description: 'Present completed features to stakeholders and gather feedback', participants: 'team + stakeholders', outcome: 'Stakeholder feedback and validation', agenda: 'Feature demonstration, Q&A, feedback collection', followUp: 'Feedback incorporation and next steps' },
      { ceremony: 'Learning Sessions', description: 'Knowledge sharing on new technologies, patterns, and best practices', participants: 'engineering team', outcome: 'Skill development and knowledge transfer', agenda: 'Technical presentations, hands-on workshops, discussion', followUp: 'Learning resources and practice opportunities' }
    ]
  },
  mid: {
    macos: [
      { process: 'Technical Leadership', description: 'Guide architectural decisions, lead technical discussions, and set coding standards', responsibility: 'facilitator', impact: 'team', timeCommitment: '30% of role', expectations: 'Clear technical direction and team consensus on decisions' },
      { process: 'Mentoring', description: 'Provide guidance to junior developers through code reviews, pair programming, and career advice', responsibility: 'mentor', impact: 'individual', timeCommitment: '20% of role', expectations: 'Measurable improvement in mentee skills and confidence' },
      { process: 'Cross-team Collaboration', description: 'Interface with backend, design, and product teams to ensure alignment and smooth delivery', responsibility: 'liaison', impact: 'organization', timeCommitment: '25% of role', expectations: 'Effective communication and requirement alignment across teams' },
      { process: 'Process Improvement', description: 'Identify bottlenecks, propose solutions, and implement workflow improvements', responsibility: 'contributor', impact: 'team', timeCommitment: '15% of role', expectations: 'Measurable improvements in team velocity and quality' }
    ],
    windows: [
      { process: 'Release Coordination', description: 'Plan releases, coordinate deployments, and manage rollback procedures', responsibility: 'coordinator', impact: 'team', timeCommitment: '20% of role', expectations: 'Smooth releases with minimal downtime and clear communication' },
      { process: 'Performance Monitoring', description: 'Monitor Core Web Vitals, identify bottlenecks, and implement optimizations', responsibility: 'monitor', impact: 'product', timeCommitment: '15% of role', expectations: 'Improved application performance and user experience metrics' },
      { process: 'Documentation Maintenance', description: 'Keep technical docs current, create onboarding guides, and maintain API documentation', responsibility: 'maintainer', impact: 'team', timeCommitment: '10% of role', expectations: 'Up-to-date and comprehensive documentation' },
      { process: 'Tool Evaluation', description: 'Research, evaluate, and recommend development tools and frameworks', responsibility: 'evaluator', impact: 'team', timeCommitment: '10% of role', expectations: 'Well-researched tool recommendations with clear ROI' }
    ],
    linux: [
      { process: 'Infrastructure Collaboration', description: 'Work with DevOps on CI/CD improvements, deployment strategies, and monitoring', responsibility: 'collaborator', impact: 'organization', timeCommitment: '15% of role', expectations: 'Improved deployment reliability and developer experience' },
      { process: 'Security Implementation', description: 'Implement security best practices, conduct security reviews, and address vulnerabilities', responsibility: 'implementer', impact: 'product', timeCommitment: '10% of role', expectations: 'Reduced security vulnerabilities and improved security posture' },
      { process: 'Community Engagement', description: 'Participate in conferences, write blog posts, and contribute to open source projects', responsibility: 'ambassador', impact: 'organization', timeCommitment: '10% of role', expectations: 'Increased company visibility and thought leadership' },
      { process: 'Innovation Projects', description: 'Lead proof of concepts, evaluate new technologies, and drive innovation initiatives', responsibility: 'leader', impact: 'organization', timeCommitment: '15% of role', expectations: 'Successful innovation projects and technology adoption' }
    ]
  },
  senior: {
    macos: [
      { responsibility: 'Strategic Planning', description: 'Define technology roadmap, set architectural direction, and align technical strategy with business goals', scope: 'organization', timeline: 'quarterly', timeCommitment: '40% of role', deliverables: 'Technical roadmap, architecture decisions, strategic initiatives', success: 'Business-aligned technical strategy with clear execution plan' },
      { responsibility: 'Team Development', description: 'Build team capabilities, plan career growth, and establish technical excellence culture', scope: 'team', timeline: 'ongoing', timeCommitment: '30% of role', deliverables: 'Team skill development plans, career progression paths, technical standards', success: 'High-performing team with clear growth trajectories' },
      { responsibility: 'Architecture Oversight', description: 'Review system designs, ensure architectural coherence, and guide technical decisions', scope: 'organization', timeline: 'ongoing', timeCommitment: '25% of role', deliverables: 'Architecture reviews, design guidelines, technical standards', success: 'Scalable and maintainable system architecture' }
    ],
    windows: [
      { responsibility: 'Stakeholder Management', description: 'Communicate with executives, manage expectations, and translate business needs to technical requirements', scope: 'organization', timeline: 'ongoing', timeCommitment: '35% of role', deliverables: 'Executive updates, requirement translations, stakeholder alignment', success: 'Strong stakeholder relationships and clear communication' },
      { responsibility: 'Vendor Relations', description: 'Evaluate technology vendors, negotiate contracts, and manage vendor relationships', scope: 'organization', timeline: 'ongoing', timeCommitment: '15% of role', deliverables: 'Vendor evaluations, contract negotiations, relationship management', success: 'Cost-effective vendor partnerships with clear value delivery' },
      { responsibility: 'Budget Planning', description: 'Plan technology budget, optimize costs, and justify technology investments', scope: 'organization', timeline: 'annually', timeCommitment: '10% of role', deliverables: 'Budget plans, cost optimizations, investment justifications', success: 'Optimized technology spending with clear ROI' }
    ],
    linux: [
      { responsibility: 'Innovation Leadership', description: 'Drive technology innovation, foster experimentation culture, and evaluate emerging technologies', scope: 'organization', timeline: 'ongoing', timeCommitment: '25% of role', deliverables: 'Innovation initiatives, technology evaluations, experimentation frameworks', success: 'Successful technology adoption and innovation culture' },
      { responsibility: 'Knowledge Management', description: 'Ensure knowledge transfer, build institutional knowledge, and create learning programs', scope: 'organization', timeline: 'ongoing', timeCommitment: '20% of role', deliverables: 'Knowledge base, training programs, documentation standards', success: 'Comprehensive organizational knowledge and reduced knowledge silos' },
      { responsibility: 'Industry Relations', description: 'Represent company at conferences, participate in standards bodies, and build industry relationships', scope: 'external', timeline: 'ongoing', timeCommitment: '15% of role', deliverables: 'Conference presentations, industry participation, external relationships', success: 'Strong industry presence and thought leadership' }
    ]
  }
};
