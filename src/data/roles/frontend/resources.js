export const resources = {
  junior: {
    macos: [
      { name: 'HTML & CSS Fundamentals', url: 'https://developer.mozilla.org/en-US/docs/Learn', type: 'fundamentals', description: 'Complete beginner guide to web development basics with interactive examples' },
      { name: 'JavaScript Basics', url: 'https://javascript.info/', type: 'javascript', description: 'Comprehensive JavaScript tutorial from basics to advanced concepts' },
      { name: 'React Getting Started', url: 'https://react.dev/learn', type: 'react', description: 'Official React documentation with step-by-step tutorials' },
      { name: 'Git Version Control', url: 'https://git-scm.com/book/en/v2', type: 'version-control', description: 'Complete Git handbook covering all essential commands and workflows' },
      { name: 'VS Code for Beginners', url: 'https://code.visualstudio.com/docs/introvideos/basics', type: 'tools', description: 'Video tutorials for setting up and using VS Code effectively' },
      { name: 'Terminal Basics for Mac', url: 'https://support.apple.com/guide/terminal/', type: 'terminal', description: 'Apple\'s official guide to using Terminal on macOS' },
      { name: 'Homebrew Package Manager', url: 'https://brew.sh/', type: 'package-management', description: 'Essential package manager for installing development tools on macOS' }
    ],
    windows: [
      { name: 'Visual Studio Code Setup', url: 'https://code.visualstudio.com/docs', type: 'tools', description: 'Complete setup guide for VS Code on Windows with extensions' },
      { name: 'Node.js for Windows', url: 'https://nodejs.org/en/docs/', type: 'runtime', description: 'Official Node.js documentation with Windows-specific installation guide' },
      { name: 'Windows Terminal Setup', url: 'https://docs.microsoft.com/en-us/windows/terminal/', type: 'terminal', description: 'Modern terminal setup for better development experience on Windows' },
      { name: 'WSL for Development', url: 'https://docs.microsoft.com/en-us/windows/wsl/', type: 'environment', description: 'Windows Subsystem for Linux setup for Unix-like development environment' },
      { name: 'PowerShell for Developers', url: 'https://docs.microsoft.com/en-us/powershell/', type: 'shell', description: 'PowerShell fundamentals for Windows development workflows' },
      { name: 'Git for Windows', url: 'https://git-scm.com/download/win', type: 'version-control', description: 'Git installation and setup guide specifically for Windows users' }
    ],
    linux: [
      { name: 'Linux Development Setup', url: 'https://ubuntu.com/tutorials/command-line-for-beginners', type: 'environment', description: 'Beginner-friendly guide to Linux command line and development setup' },
      { name: 'Package Management', url: 'https://help.ubuntu.com/community/AptGet/Howto', type: 'package-management', description: 'Complete guide to apt package manager for software installation' },
      { name: 'Terminal Productivity', url: 'https://github.com/jlevy/the-art-of-command-line', type: 'terminal', description: 'Comprehensive guide to mastering the Linux command line' },
      { name: 'Open Source Development', url: 'https://opensource.guide/', type: 'open-source', description: 'Guide to contributing to open source projects and best practices' },
      { name: 'Bash Scripting Basics', url: 'https://linuxconfig.org/bash-scripting-tutorial', type: 'scripting', description: 'Introduction to bash scripting for automation and productivity' }
    ]
  },
  mid: {
    macos: [
      { name: 'Advanced React Patterns', url: 'https://kentcdodds.com/blog/advanced-react-patterns', type: 'react', description: 'Higher-order components, render props, and compound components' },
      { name: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/', type: 'typescript', description: 'Type system mastery for large-scale applications' },
      { name: 'Performance Optimization', url: 'https://web.dev/performance/', type: 'performance', description: 'Core Web Vitals and advanced optimization techniques' },
      { name: 'Testing Best Practices', url: 'https://testing-library.com/docs/', type: 'testing', description: 'Unit, integration, and e2e testing strategies' },
      { name: 'State Management Patterns', url: 'https://redux.js.org/style-guide/style-guide', type: 'state-management', description: 'Redux, Zustand, and context patterns for complex apps' },
      { name: 'Build Tool Optimization', url: 'https://vitejs.dev/guide/', type: 'build-tools', description: 'Vite, Webpack, and bundler optimization techniques' }
    ],
    windows: [
      { name: 'Advanced Git Workflows', url: 'https://www.atlassian.com/git/tutorials/advanced-overview', type: 'version-control', description: 'Branching strategies, rebasing, and conflict resolution' },
      { name: 'Webpack Configuration', url: 'https://webpack.js.org/guides/', type: 'build-tools', description: 'Custom webpack configs and optimization' },
      { name: 'Docker for Frontend', url: 'https://docs.docker.com/get-started/', type: 'containerization', description: 'Containerized development and deployment workflows' },
      { name: 'CI/CD Pipelines', url: 'https://docs.github.com/en/actions', type: 'deployment', description: 'Automated testing, building, and deployment strategies' },
      { name: 'Micro-frontend Architecture', url: 'https://micro-frontends.org/', type: 'architecture', description: 'Module federation and micro-frontend patterns' }
    ],
    linux: [
      { name: 'System Administration', url: 'https://www.linode.com/docs/guides/linux-system-administration-basics/', type: 'system-admin', description: 'Server management and deployment environments' },
      { name: 'Container Orchestration', url: 'https://kubernetes.io/docs/tutorials/', type: 'orchestration', description: 'Kubernetes fundamentals for frontend deployment' },
      { name: 'Monitoring & Logging', url: 'https://grafana.com/docs/', type: 'monitoring', description: 'Application monitoring and error tracking setup' },
      { name: 'Security Best Practices', url: 'https://owasp.org/www-project-top-ten/', type: 'security', description: 'Frontend security vulnerabilities and mitigation' }
    ]
  },
  senior: {
    macos: [
      { name: 'Architecture Patterns', url: 'https://martinfowler.com/architecture/', type: 'architecture', description: 'System design and architectural decision-making' },
      { name: 'Team Leadership', url: 'https://www.manager-tools.com/', type: 'leadership', description: 'Technical leadership and team management' },
      { name: 'Technical Strategy', url: 'https://lethain.com/staff-engineer/', type: 'strategy', description: 'Strategic technical planning and execution' },
      { name: 'Engineering Management', url: 'https://www.engineeringladders.com/', type: 'management', description: 'Career progression and team development' }
    ],
    windows: [
      { name: 'Enterprise Patterns', url: 'https://martinfowler.com/eaaCatalog/', type: 'enterprise', description: 'Large-scale application architecture patterns' },
      { name: 'Scaling Systems', url: 'https://highscalability.com/', type: 'scalability', description: 'System scalability and performance at scale' },
      { name: 'Technical Debt Management', url: 'https://martinfowler.com/bliki/TechnicalDebt.html', type: 'debt-management', description: 'Strategic technical debt assessment and resolution' }
    ],
    linux: [
      { name: 'Infrastructure as Code', url: 'https://www.terraform.io/docs/', type: 'infrastructure', description: 'Infrastructure automation and management' },
      { name: 'Distributed Systems', url: 'https://www.distributed-systems.net/', type: 'distributed-systems', description: 'Distributed architecture and system design' },
      { name: 'Performance Engineering', url: 'https://www.brendangregg.com/perf.html', type: 'performance', description: 'Advanced performance analysis and optimization' }
    ]
  }
};
