export const teamDirectory = {
  junior: {
    macos: [
      { name: 'Sarah Chen', role: 'Senior Frontend Developer', email: 'sarah.chen@company.com', slack: '@sarah.chen', type: 'mentor', description: 'Primary technical mentor for React and TypeScript questions', availability: 'Mon-Fri 9am-5pm PST', expertise: ['React', 'TypeScript', 'Testing'] },
      { name: 'Mike Rodriguez', role: 'Frontend Team Lead', email: 'mike.rodriguez@company.com', slack: '@mike.rodriguez', type: 'manager', description: 'Direct manager for goal setting, career development, and team coordination', availability: '1:1 meetings Tuesdays 2pm', expertise: ['Team Management', 'Architecture', 'Career Development'] },
      { name: 'Emma Thompson', role: 'UX Designer', email: 'emma.thompson@company.com', slack: '@emma.thompson', type: 'collaborator', description: 'Design partner for UI implementation and design system questions', availability: 'Daily standup + design reviews', expertise: ['Design Systems', 'Figma', 'User Research'] },
      { name: 'David Kim', role: 'Backend Developer', email: 'david.kim@company.com', slack: '@david.kim', type: 'collaborator', description: 'Backend integration partner for API questions and full-stack features', availability: 'Mon-Fri 10am-6pm EST', expertise: ['Node.js', 'APIs', 'Database Design'] },
      { name: 'Frontend Buddy Program', channel: '#frontend-buddies', type: 'peer-support', description: 'Peer mentorship program for junior developers', meetingSchedule: 'Weekly coffee chats' }
    ],
    windows: [
      { name: 'Lisa Wang', role: 'DevOps Engineer', email: 'lisa.wang@company.com', slack: '@lisa.wang', type: 'support', description: 'CI/CD pipeline support and deployment troubleshooting', availability: 'Mon-Fri 8am-4pm PST', expertise: ['GitHub Actions', 'Docker', 'AWS'] },
      { name: 'James Wilson', role: 'QA Engineer', email: 'james.wilson@company.com', slack: '@james.wilson', type: 'collaborator', description: 'Testing strategy partner and bug triage coordinator', availability: 'Daily standup + testing sessions', expertise: ['Test Automation', 'Cypress', 'Manual Testing'] },
      { name: 'Anna Kowalski', role: 'Product Manager', email: 'anna.kowalski@company.com', slack: '@anna.kowalski', type: 'stakeholder', description: 'Product requirements and feature prioritization discussions', availability: 'Sprint planning + product reviews', expertise: ['Product Strategy', 'User Stories', 'Analytics'] },
      { name: 'Tom Brown', role: 'Frontend Developer', email: 'tom.brown@company.com', slack: '@tom.brown', type: 'peer', description: 'Fellow frontend developer for pair programming and code reviews', availability: 'Mon-Fri 9am-5pm EST', expertise: ['Vue.js', 'CSS', 'Performance'] }
    ],
    linux: [
      { name: 'Maria Garcia', role: 'System Administrator', email: 'maria.garcia@company.com', slack: '@maria.garcia', type: 'support', description: 'Server access, permissions, and infrastructure support', availability: 'Mon-Fri 7am-3pm MST', expertise: ['Linux Administration', 'Nginx', 'SSL Certificates'] },
      { name: 'Alex Johnson', role: 'Security Engineer', email: 'alex.johnson@company.com', slack: '@alex.johnson', type: 'support', description: 'Security reviews, vulnerability assessments, and compliance questions', availability: 'Security office hours Thu 2-4pm', expertise: ['Web Security', 'OWASP', 'Penetration Testing'] },
      { name: 'Rachel Green', role: 'Technical Writer', email: 'rachel.green@company.com', slack: '@rachel.green', type: 'support', description: 'Documentation reviews and technical writing assistance', availability: 'Mon-Wed-Fri 10am-2pm EST', expertise: ['Technical Writing', 'Documentation', 'API Docs'] },
      { name: 'Chris Lee', role: 'Frontend Architect', email: 'chris.lee@company.com', slack: '@chris.lee', type: 'mentor', description: 'Architecture guidance and advanced technical mentorship', availability: 'Architecture office hours Fri 3-5pm', expertise: ['System Architecture', 'Performance', 'Scalability'] }
    ]
  },
  mid: {
    macos: [
      { name: 'Frontend Team', channel: '#frontend-team', type: 'team-channel', description: 'Main team communication and daily coordination', purpose: 'Daily standups, announcements, quick questions' },
      { name: 'Design System', channel: '#design-system', type: 'collaboration', description: 'Component library discussions and design system updates', purpose: 'Component proposals, design tokens, accessibility' },
      { name: 'Code Reviews', channel: '#code-reviews', type: 'process', description: 'Code review coordination and best practices', purpose: 'Review requests, feedback discussions, standards' },
      { name: 'Tech Discussions', channel: '#tech-discussions', type: 'knowledge-sharing', description: 'Technical architecture and implementation discussions', purpose: 'RFC discussions, tech talks, learning resources' },
      { name: 'Performance Guild', channel: '#performance-guild', type: 'guild', description: 'Cross-team performance optimization community', purpose: 'Performance metrics, optimization techniques, tools' }
    ],
    windows: [
      { name: 'DevOps Support', channel: '#devops-support', type: 'support', description: 'Deployment and infrastructure assistance', purpose: 'Build issues, deployment help, environment setup' },
      { name: 'QA Coordination', channel: '#qa-frontend', type: 'collaboration', description: 'Testing coordination between QA and frontend teams', purpose: 'Test planning, bug reports, testing strategies' },
      { name: 'Product Updates', channel: '#product-updates', type: 'information', description: 'Product roadmap and feature announcements', purpose: 'Feature updates, roadmap changes, user feedback' },
      { name: 'Engineering All-Hands', channel: '#engineering', type: 'company', description: 'Company-wide engineering updates and announcements', purpose: 'Engineering updates, tech talks, company news' }
    ],
    linux: [
      { name: 'Infrastructure', channel: '#infrastructure', type: 'support', description: 'Infrastructure updates and system maintenance', purpose: 'System updates, maintenance windows, outages' },
      { name: 'Security Alerts', channel: '#security-alerts', type: 'alerts', description: 'Security notifications and vulnerability updates', purpose: 'Security patches, vulnerability reports, compliance' },
      { name: 'Documentation', channel: '#documentation', type: 'knowledge', description: 'Documentation updates and knowledge sharing', purpose: 'Doc updates, writing guidelines, knowledge base' },
      { name: 'Open Source', channel: '#open-source', type: 'community', description: 'Open source contributions and community involvement', purpose: 'OSS contributions, community events, licensing' }
    ]
  },
  senior: {
    macos: [
      { name: 'Engineering Leadership', channel: '#eng-leadership', type: 'leadership', description: 'Strategic engineering decisions and leadership coordination', purpose: 'Strategic planning, team coordination, executive updates' },
      { name: 'Architecture Council', channel: '#architecture', type: 'decision-making', description: 'Technical architecture decisions and standards', purpose: 'Architecture reviews, technical standards, system design' },
      { name: 'Technical Strategy', channel: '#tech-strategy', type: 'planning', description: 'Long-term technical planning and technology evaluation', purpose: 'Technology roadmap, vendor evaluation, strategic initiatives' }
    ],
    windows: [
      { name: 'Cross-team Coordination', channel: '#cross-team', type: 'coordination', description: 'Inter-team project coordination and dependencies', purpose: 'Project coordination, dependency management, resource allocation' },
      { name: 'Performance Review', channel: '#perf-review', type: 'management', description: 'Performance management and career development', purpose: 'Performance calibration, promotion discussions, career planning' },
      { name: 'Innovation Lab', channel: '#innovation', type: 'research', description: 'Experimental projects and technology research', purpose: 'R&D projects, proof of concepts, technology evaluation' }
    ],
    linux: [
      { name: 'System Architecture', channel: '#sys-architecture', type: 'architecture', description: 'System-wide architecture and infrastructure planning', purpose: 'Infrastructure planning, scalability discussions, system design' },
      { name: 'Incident Response', channel: '#incident-response', type: 'emergency', description: 'Production incident coordination and post-mortems', purpose: 'Incident management, post-mortem reviews, reliability improvements' },
      { name: 'Technical Mentorship', channel: '#mentorship', type: 'development', description: 'Technical mentorship and knowledge transfer programs', purpose: 'Mentorship coordination, knowledge sharing, skill development' }
    ]
  },
  contacts: {
    manager: { name: 'Sarah Johnson', email: 'sarah.johnson@company.com', role: 'Engineering Manager' },
    lead: { name: 'Mike Chen', email: 'mike.chen@company.com', role: 'Senior Frontend Developer' },
    hr: { name: 'Lisa Rodriguez', email: 'lisa.rodriguez@company.com', role: 'HR Business Partner' },
    it: { name: 'David Kim', email: 'david.kim@company.com', role: 'IT Support' }
  },
  mentors: {
    junior: [
      { name: 'Alex Thompson', email: 'alex.thompson@company.com', role: 'Mid Frontend Developer', expertise: ['React', 'JavaScript'] },
      { name: 'Emma Wilson', email: 'emma.wilson@company.com', role: 'Senior Frontend Developer', expertise: ['CSS', 'Accessibility'] }
    ],
    mid: [
      { name: 'Mike Chen', email: 'mike.chen@company.com', role: 'Senior Frontend Developer', expertise: ['Architecture', 'Performance'] },
      { name: 'Rachel Green', email: 'rachel.green@company.com', role: 'Staff Frontend Engineer', expertise: ['TypeScript', 'Testing'] }
    ],
    senior: [
      { name: 'John Martinez', email: 'john.martinez@company.com', role: 'Principal Engineer', expertise: ['System Design', 'Leadership'] },
      { name: 'Sarah Johnson', email: 'sarah.johnson@company.com', role: 'Engineering Manager', expertise: ['Team Management', 'Strategy'] }
    ]
  },
  collaborators: {
    design: [
      { name: 'Jessica Lee', email: 'jessica.lee@company.com', role: 'Senior UX Designer' },
      { name: 'Tom Brown', email: 'tom.brown@company.com', role: 'UI Designer' }
    ],
    backend: [
      { name: 'Carlos Silva', email: 'carlos.silva@company.com', role: 'Backend Developer' },
      { name: 'Anna Kowalski', email: 'anna.kowalski@company.com', role: 'Senior Backend Developer' }
    ],
    product: [
      { name: 'Maya Patel', email: 'maya.patel@company.com', role: 'Product Manager' },
      { name: 'James Wilson', email: 'james.wilson@company.com', role: 'Product Owner' }
    ],
    qa: [
      { name: 'Roberto Garcia', email: 'roberto.garcia@company.com', role: 'QA Engineer' },
      { name: 'Linda Chang', email: 'linda.chang@company.com', role: 'Senior QA Engineer' }
    ]
  },
  channels: {
    general: '#frontend-team',
    help: '#frontend-help',
    announcements: '#frontend-announcements',
    random: '#frontend-random',
    architecture: '#frontend-architecture',
    performance: '#frontend-performance'
  }
};
