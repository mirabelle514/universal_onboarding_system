export const securitySetup = {
  junior: {
    requirements: [
      { name: 'Two-Factor Authentication', description: 'Enable 2FA on all company accounts', priority: 'high' },
      { name: 'Password Manager', description: 'Use company-approved password manager', priority: 'high' },
      { name: 'VPN Setup', description: 'Install and configure company VPN', priority: 'high' },
      { name: 'Security Training', description: 'Complete mandatory security awareness training', priority: 'medium' },
      { name: 'Device Encryption', description: 'Enable full disk encryption on work device', priority: 'high' }
    ],
    procedures: [
      { step: 'Install company security tools', description: 'Install endpoint protection software' },
      { step: 'Configure browser security', description: 'Install security extensions and configure settings' },
      { step: 'Set up secure coding practices', description: 'Learn about OWASP top 10 and secure coding' },
      { step: 'Review data handling policies', description: 'Understand how to handle sensitive data' }
    ]
  },
  mid: {
    requirements: [
      { name: 'Advanced Security Training', description: 'Complete advanced security courses', priority: 'medium' },
      { name: 'Code Security Reviews', description: 'Participate in security code reviews', priority: 'high' },
      { name: 'Vulnerability Scanning', description: 'Run security scans on applications', priority: 'medium' },
      { name: 'Incident Response Training', description: 'Learn incident response procedures', priority: 'medium' },
      { name: 'Compliance Training', description: 'Complete relevant compliance training', priority: 'medium' }
    ],
    procedures: [
      { step: 'Security testing integration', description: 'Integrate security testing in CI/CD' },
      { step: 'Dependency vulnerability checks', description: 'Monitor and update vulnerable dependencies' },
      { step: 'Security documentation', description: 'Document security practices and procedures' },
      { step: 'Team security advocacy', description: 'Promote security best practices in team' }
    ]
  },
  senior: {
    requirements: [
      { name: 'Security Leadership Training', description: 'Complete security leadership programs', priority: 'high' },
      { name: 'Threat Modeling', description: 'Lead threat modeling sessions', priority: 'high' },
      { name: 'Security Architecture', description: 'Design secure system architectures', priority: 'high' },
      { name: 'Compliance Oversight', description: 'Ensure team compliance with security standards', priority: 'high' },
      { name: 'Incident Response Leadership', description: 'Lead security incident response', priority: 'high' }
    ],
    procedures: [
      { step: 'Security strategy development', description: 'Develop team security strategies' },
      { step: 'Security tool evaluation', description: 'Evaluate and implement security tools' },
      { step: 'Cross-team security collaboration', description: 'Work with security team on initiatives' },
      { step: 'Security culture building', description: 'Build security-conscious team culture' }
    ]
  }
};
