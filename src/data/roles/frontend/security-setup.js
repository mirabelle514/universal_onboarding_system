export const securitySetup = {
  junior: {
    macos: [
      { requirement: 'Enable 2FA on GitHub', description: 'Set up two-factor authentication using authenticator app or hardware key for code repository access', priority: 'high', timeToComplete: '15 min', verificationStep: 'Successfully log in with 2FA enabled', consequences: 'Cannot access repositories without 2FA' },
      { requirement: 'Install company VPN', description: 'Download and configure company VPN client (Cisco AnyConnect/OpenVPN) for secure remote access to internal resources', priority: 'high', timeToComplete: '30 min', verificationStep: 'Connect to VPN and access internal development server', consequences: 'Cannot access internal systems remotely' },
      { requirement: 'Set up SSH keys', description: 'Generate ED25519 SSH key pair, add to SSH agent, and upload public key to GitHub/GitLab for secure Git operations', priority: 'high', timeToComplete: '20 min', verificationStep: 'Clone repository using SSH without password prompt', consequences: 'Cannot push code without HTTPS authentication' },
      { requirement: 'Password manager setup', description: 'Install company password manager (1Password/Bitwarden), import existing passwords, and enable browser integration', priority: 'medium', timeToComplete: '25 min', verificationStep: 'Auto-fill login credentials on company portal', consequences: 'Increased risk of password reuse and weak passwords' },
      { requirement: 'macOS security settings', description: 'Enable FileVault disk encryption, configure automatic screen lock, and enable firewall', priority: 'high', timeToComplete: '20 min', verificationStep: 'Verify encryption status and firewall activation', consequences: 'Data vulnerability if device is lost or stolen' },
      { requirement: 'Browser security configuration', description: 'Install security extensions (uBlock Origin, HTTPS Everywhere), disable auto-fill for sensitive sites, configure privacy settings', priority: 'medium', timeToComplete: '15 min', verificationStep: 'Test ad blocking and HTTPS enforcement', consequences: 'Increased exposure to malicious websites and tracking' }
    ],
    windows: [
      { requirement: 'Windows Defender configuration', description: 'Ensure Windows Defender is enabled, real-time protection active, and definitions updated', priority: 'high', timeToComplete: '10 min', verificationStep: 'Run full system scan successfully', consequences: 'Malware vulnerability without antivirus protection' },
      { requirement: 'BitLocker encryption', description: 'Enable BitLocker full disk encryption on system drive and save recovery key to company key management', priority: 'high', timeToComplete: '45 min', verificationStep: 'Verify encryption status and recovery key backup', consequences: 'Data exposure if device is compromised or stolen' },
      { requirement: 'Firewall configuration', description: 'Configure Windows Defender Firewall, allow development tools (Node.js, VS Code), block unnecessary services', priority: 'medium', timeToComplete: '20 min', verificationStep: 'Test development server accessibility and external blocking', consequences: 'Network vulnerability and potential unauthorized access' },
      { requirement: 'Secure browser setup', description: 'Configure Edge/Chrome with security extensions, disable password saving for work accounts, enable safe browsing', priority: 'medium', timeToComplete: '15 min', verificationStep: 'Test security warning on malicious site simulation', consequences: 'Increased phishing and malware risk' },
      { requirement: 'Windows Update automation', description: 'Enable automatic Windows Updates, configure active hours, and schedule restart times', priority: 'high', timeToComplete: '10 min', verificationStep: 'Check update history and pending updates', consequences: 'Security vulnerabilities from unpatched system' }
    ],
    linux: [
      { requirement: 'UFW firewall setup', description: 'Install and configure Uncomplicated Firewall, enable default deny policy, allow SSH and development ports', priority: 'high', timeToComplete: '25 min', verificationStep: 'Test firewall rules with port scanning', consequences: 'Network services exposed to unauthorized access' },
      { requirement: 'Automatic security updates', description: 'Configure unattended-upgrades for automatic security patches, set up email notifications for updates', priority: 'high', timeToComplete: '20 min', verificationStep: 'Verify automatic update configuration and test notification', consequences: 'System vulnerabilities from delayed security patches' },
      { requirement: 'Fail2ban installation', description: 'Install fail2ban intrusion prevention, configure SSH protection, set up email alerts for attacks', priority: 'medium', timeToComplete: '30 min', verificationStep: 'Test SSH brute force protection with failed login attempts', consequences: 'Vulnerability to brute force and automated attacks' },
      { requirement: 'GPG key setup', description: 'Generate GPG key pair for secure communications, upload to keyserver, configure Git signing', priority: 'medium', timeToComplete: '25 min', verificationStep: 'Sign Git commit and verify signature', consequences: 'Cannot verify authenticity of communications and code' },
      { requirement: 'System hardening', description: 'Disable unnecessary services, configure sudo timeout, set up log monitoring, secure SSH configuration', priority: 'high', timeToComplete: '40 min', verificationStep: 'Run security audit script and review results', consequences: 'Increased attack surface and security vulnerabilities' }
    ]
  },
  mid: {
    macos: [
      { procedure: 'Security code reviews', description: 'Review code for security vulnerabilities, check for XSS, CSRF, and injection flaws in pull requests', frequency: 'ongoing', timeCommitment: '30 min per review', responsibilities: 'Identify security issues, suggest fixes, document patterns' },
      { procedure: 'Vulnerability scanning', description: 'Run OWASP ZAP or similar tools on frontend applications, analyze results, and create remediation tickets', frequency: 'weekly', timeCommitment: '1 hour weekly', responsibilities: 'Execute scans, triage findings, track remediation' },
      { procedure: 'Dependency auditing', description: 'Use npm audit and Snyk to identify vulnerable packages, update dependencies, and document exceptions', frequency: 'monthly', timeCommitment: '2 hours monthly', responsibilities: 'Audit dependencies, plan updates, assess risk' },
      { procedure: 'Security training', description: 'Complete OWASP Top 10 training, secure coding practices, and company security awareness modules', frequency: 'quarterly', timeCommitment: '4 hours quarterly', responsibilities: 'Complete training, apply knowledge, share learnings' }
    ],
    windows: [
      { procedure: 'Penetration testing', description: 'Collaborate with security team on penetration tests, provide application context, and remediate findings', frequency: 'quarterly', timeCommitment: '8 hours quarterly', responsibilities: 'Support testing, explain application logic, implement fixes' },
      { procedure: 'Security incident response', description: 'Participate in security incidents, analyze impact, implement fixes, and document lessons learned', frequency: 'as-needed', timeCommitment: 'Variable', responsibilities: 'Rapid response, root cause analysis, prevention measures' },
      { procedure: 'Compliance audits', description: 'Support SOC2, PCI DSS, or other compliance audits by providing documentation and evidence', frequency: 'annually', timeCommitment: '16 hours annually', responsibilities: 'Prepare documentation, answer auditor questions, implement controls' },
      { procedure: 'Security metrics monitoring', description: 'Monitor security dashboards, track vulnerability remediation, and report on security KPIs', frequency: 'monthly', timeCommitment: '2 hours monthly', responsibilities: 'Analyze metrics, identify trends, report status' }
    ],
    linux: [
      { procedure: 'System hardening', description: 'Implement CIS benchmarks, configure security controls, and maintain hardening documentation', frequency: 'ongoing', timeCommitment: '4 hours monthly', responsibilities: 'Apply hardening standards, document changes, verify compliance' },
      { procedure: 'Log monitoring', description: 'Monitor system logs for security events using ELK stack or similar, investigate anomalies', frequency: 'daily', timeCommitment: '30 min daily', responsibilities: 'Review logs, investigate alerts, escalate threats' },
      { procedure: 'Backup verification', description: 'Test backup integrity, verify encryption, and document recovery procedures', frequency: 'weekly', timeCommitment: '1 hour weekly', responsibilities: 'Test restores, verify encryption, update procedures' },
      { procedure: 'Access review', description: 'Review user permissions, remove unused accounts, and audit privileged access', frequency: 'monthly', timeCommitment: '3 hours monthly', responsibilities: 'Audit access, remove stale accounts, document changes' }
    ]
  },
  senior: {
    macos: [
      { responsibility: 'Security architecture', description: 'Design security architecture for applications, define security patterns, and establish security standards', scope: 'organization', timeCommitment: '25% of role', deliverables: 'Security architecture documents, threat models, security standards' },
      { responsibility: 'Policy development', description: 'Develop security policies, procedures, and guidelines for development teams', scope: 'organization', timeCommitment: '15% of role', deliverables: 'Security policies, coding standards, incident response procedures' },
      { responsibility: 'Risk assessment', description: 'Conduct security risk assessments, threat modeling, and security impact analysis', scope: 'organization', timeCommitment: '20% of role', deliverables: 'Risk assessments, threat models, mitigation strategies' }
    ],
    windows: [
      { responsibility: 'Compliance management', description: 'Ensure regulatory compliance (SOC2, GDPR, PCI DSS), manage audits, and maintain certifications', scope: 'organization', timeCommitment: '20% of role', deliverables: 'Compliance documentation, audit reports, certification maintenance' },
      { responsibility: 'Security vendor management', description: 'Evaluate security tools, manage vendor relationships, and oversee security tool implementation', scope: 'organization', timeCommitment: '10% of role', deliverables: 'Vendor evaluations, contract management, tool deployment plans' },
      { responsibility: 'Incident management', description: 'Lead security incident response, coordinate with stakeholders, and drive post-incident improvements', scope: 'organization', timeCommitment: '15% of role', deliverables: 'Incident response plans, post-mortem reports, improvement recommendations' }
    ],
    linux: [
      { responsibility: 'Infrastructure security', description: 'Secure CI/CD pipelines, container images, and deployment infrastructure', scope: 'organization', timeCommitment: '25% of role', deliverables: 'Secure pipeline configurations, container security policies, infrastructure hardening guides' },
      { responsibility: 'Security automation', description: 'Implement automated security testing, vulnerability scanning, and security monitoring', scope: 'organization', timeCommitment: '20% of role', deliverables: 'Automated security tools, monitoring dashboards, alert configurations' },
      { responsibility: 'Team security training', description: 'Develop security training programs, conduct security workshops, and mentor team members', scope: 'organization', timeCommitment: '15% of role', deliverables: 'Training materials, workshop content, mentoring programs' }
    ]
  }
};
