export const resources = {
  junior: {
    macos: [
      { name: 'HTML & CSS Fundamentals', url: 'https://developer.mozilla.org/en-US/docs/Learn', type: 'fundamentals' },
      { name: 'JavaScript Basics', url: 'https://javascript.info/', type: 'javascript' },
      { name: 'React Getting Started', url: 'https://react.dev/learn', type: 'react' },
      { name: 'Git Version Control', url: 'https://git-scm.com/book/en/v2', type: 'version-control' }
    ],
    windows: [
      { name: 'Visual Studio Code Setup', url: 'https://code.visualstudio.com/docs', type: 'tools' },
      { name: 'Node.js for Windows', url: 'https://nodejs.org/en/docs/', type: 'runtime' },
      { name: 'Windows Terminal Setup', url: 'https://docs.microsoft.com/en-us/windows/terminal/', type: 'terminal' },
      { name: 'WSL for Development', url: 'https://docs.microsoft.com/en-us/windows/wsl/', type: 'environment' }
    ],
    linux: [
      { name: 'Linux Development Setup', url: 'https://ubuntu.com/tutorials/command-line-for-beginners', type: 'environment' },
      { name: 'Package Management', url: 'https://help.ubuntu.com/community/AptGet/Howto', type: 'package-management' },
      { name: 'Terminal Productivity', url: 'https://github.com/jlevy/the-art-of-command-line', type: 'terminal' },
      { name: 'Open Source Development', url: 'https://opensource.guide/', type: 'open-source' }
    ]
  },
  mid: {
    macos: [
      { name: 'Advanced React Patterns', url: 'https://kentcdodds.com/blog/advanced-react-patterns', type: 'react' },
      { name: 'TypeScript Deep Dive', url: 'https://basarat.gitbook.io/typescript/', type: 'typescript' },
      { name: 'Modern CSS Architecture', url: 'https://css-tricks.com/guides/', type: 'css' },
      { name: 'Performance Optimization', url: 'https://web.dev/performance/', type: 'performance' }
    ],
    windows: [
      { name: 'Advanced VS Code', url: 'https://code.visualstudio.com/docs/editor/debugging', type: 'tools' },
      { name: 'PowerShell for Developers', url: 'https://docs.microsoft.com/en-us/powershell/', type: 'terminal' },
      { name: 'Azure DevOps', url: 'https://docs.microsoft.com/en-us/azure/devops/', type: 'devops' },
      { name: 'Windows Performance Toolkit', url: 'https://docs.microsoft.com/en-us/windows-hardware/test/wpt/', type: 'performance' }
    ],
    linux: [
      { name: 'Docker for Development', url: 'https://docs.docker.com/get-started/', type: 'containerization' },
      { name: 'Nginx Configuration', url: 'https://nginx.org/en/docs/', type: 'web-server' },
      { name: 'Linux Performance Tools', url: 'https://www.brendangregg.com/linuxperf.html', type: 'performance' },
      { name: 'Shell Scripting Advanced', url: 'https://tldp.org/LDP/abs/html/', type: 'scripting' }
    ]
  },
  senior: {
    macos: [
      { name: 'Frontend Architecture', url: 'https://frontendmasters.com/courses/frontend-system-design/', type: 'architecture' },
      { name: 'Micro-frontends', url: 'https://micro-frontends.org/', type: 'architecture' },
      { name: 'Advanced Performance', url: 'https://web.dev/learn-core-web-vitals/', type: 'performance' },
      { name: 'Leadership in Tech', url: 'https://staffeng.com/', type: 'leadership' }
    ],
    windows: [
      { name: 'Enterprise Development', url: 'https://docs.microsoft.com/en-us/dotnet/architecture/', type: 'enterprise' },
      { name: 'Azure Frontend Services', url: 'https://docs.microsoft.com/en-us/azure/static-web-apps/', type: 'cloud' },
      { name: 'Team Foundation Server', url: 'https://docs.microsoft.com/en-us/azure/devops/server/', type: 'enterprise-tools' },
      { name: 'Windows App Development', url: 'https://docs.microsoft.com/en-us/windows/apps/', type: 'platform' }
    ],
    linux: [
      { name: 'Kubernetes for Frontend', url: 'https://kubernetes.io/docs/concepts/', type: 'orchestration' },
      { name: 'CI/CD Pipelines', url: 'https://docs.gitlab.com/ee/ci/', type: 'devops' },
      { name: 'Infrastructure as Code', url: 'https://www.terraform.io/docs/', type: 'infrastructure' },
      { name: 'Monitoring & Observability', url: 'https://prometheus.io/docs/', type: 'monitoring' }
    ]
  }
};
