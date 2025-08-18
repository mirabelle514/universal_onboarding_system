export const teamDirectory = {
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
