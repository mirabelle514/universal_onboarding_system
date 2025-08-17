export const detailedInstructions = {
  'ux-designer': {
    title: 'UX Designer Onboarding',
    description: 'Complete setup for user experience design work',
    categories: [
      {
        title: 'Design Tools Setup',
        steps: [
          {
            title: 'Install Figma Desktop App',
            description: 'Download and install the Figma desktop application for better performance',
            commands: ['# Download from https://www.figma.com/downloads/'],
            links: ['https://www.figma.com/downloads/']
          },
          {
            title: 'Install Adobe Creative Suite',
            description: 'Set up Photoshop, Illustrator, and XD for comprehensive design work',
            commands: ['# Subscribe to Adobe Creative Cloud']
          },
          {
            title: 'Install Sketch (Mac only)',
            description: 'Popular design tool for UI/UX work',
            commands: ['brew install --cask sketch']
          }
        ]
      },
      {
        title: 'Research & Prototyping Tools',
        steps: [
          {
            title: 'Set up Miro/Mural',
            description: 'Collaborative whiteboarding for user journey mapping',
            commands: ['# Sign up at https://miro.com/']
          },
          {
            title: 'Install Principle',
            description: 'Advanced prototyping tool for interactions',
            commands: ['# Download from https://principleformac.com/']
          }
        ]
      },
      {
        title: 'User Research Tools',
        steps: [
          {
            title: 'Set up UsabilityHub account',
            description: 'For remote user testing and feedback collection',
            commands: ['# Sign up at https://usabilityhub.com/']
          },
          {
            title: 'Install Loom',
            description: 'Screen recording for user research sessions',
            commands: ['brew install --cask loom']
          }
        ]
      }
    ]
  },
  'frontend': {
    title: 'Frontend Developer Onboarding',
    description: 'Complete development environment setup',
    categories: [
      {
        title: 'Development Environment',
        steps: [
          {
            title: 'Install Node.js',
            description: 'JavaScript runtime for modern web development',
            commands: ['brew install node', 'node --version', 'npm --version']
          },
          {
            title: 'Install VS Code',
            description: 'Primary code editor with extensions',
            commands: ['brew install --cask visual-studio-code']
          },
          {
            title: 'Install Git',
            description: 'Version control system',
            commands: ['brew install git', 'git --version']
          }
        ]
      },
      {
        title: 'Package Managers & Tools',
        steps: [
          {
            title: 'Install Yarn',
            description: 'Alternative package manager to npm',
            commands: ['brew install yarn', 'yarn --version']
          },
          {
            title: 'Install pnpm',
            description: 'Fast, disk space efficient package manager',
            commands: ['npm install -g pnpm', 'pnpm --version']
          }
        ]
      },
      {
        title: 'Browser Development Tools',
        steps: [
          {
            title: 'Install Chrome DevTools Extensions',
            description: 'React DevTools, Vue DevTools, etc.',
            commands: ['# Install from Chrome Web Store']
          },
          {
            title: 'Install Firefox Developer Edition',
            description: 'Additional browser for testing',
            commands: ['brew install --cask firefox-developer-edition']
          }
        ]
      }
    ]
  },
  'product-manager': {
    title: 'Product Manager Onboarding',
    description: 'Tools and processes for product management',
    categories: [
      {
        title: 'Project Management Tools',
        steps: [
          {
            title: 'Set up Jira',
            description: 'Issue tracking and project management',
            commands: ['# Access company Jira instance']
          },
          {
            title: 'Install Notion',
            description: 'Documentation and knowledge management',
            commands: ['brew install --cask notion']
          },
          {
            title: 'Set up Slack',
            description: 'Team communication platform',
            commands: ['brew install --cask slack']
          }
        ]
      },
      {
        title: 'Analytics & Data Tools',
        steps: [
          {
            title: 'Access Google Analytics',
            description: 'Web analytics and user behavior tracking',
            commands: ['# Request access to company GA account']
          },
          {
            title: 'Set up Mixpanel/Amplitude',
            description: 'Product analytics and user tracking',
            commands: ['# Request access to analytics platform']
          }
        ]
      },
      {
        title: 'Design & Prototyping',
        steps: [
          {
            title: 'Access Figma',
            description: 'Design collaboration and prototyping',
            commands: ['# Join company Figma organization']
          },
          {
            title: 'Install Whimsical',
            description: 'Flowcharts and wireframing',
            commands: ['# Sign up at https://whimsical.com/']
          }
        ]
      }
    ]
  },
  'devops': {
    title: 'DevOps Engineer Onboarding',
    description: 'Infrastructure and deployment tools setup',
    categories: [
      {
        title: 'Cloud Platforms',
        steps: [
          {
            title: 'Install AWS CLI',
            description: 'Command line interface for Amazon Web Services',
            commands: ['brew install awscli', 'aws --version']
          },
          {
            title: 'Install Azure CLI',
            description: 'Command line interface for Microsoft Azure',
            commands: ['brew install azure-cli', 'az --version']
          },
          {
            title: 'Install Google Cloud SDK',
            description: 'Tools for Google Cloud Platform',
            commands: ['brew install --cask google-cloud-sdk', 'gcloud --version']
          }
        ]
      },
      {
        title: 'Container & Orchestration',
        steps: [
          {
            title: 'Install Docker',
            description: 'Containerization platform',
            commands: ['brew install --cask docker', 'docker --version']
          },
          {
            title: 'Install Kubernetes CLI',
            description: 'Container orchestration management',
            commands: ['brew install kubectl', 'kubectl version --client']
          },
          {
            title: 'Install Helm',
            description: 'Kubernetes package manager',
            commands: ['brew install helm', 'helm version']
          }
        ]
      },
      {
        title: 'Infrastructure as Code',
        steps: [
          {
            title: 'Install Terraform',
            description: 'Infrastructure provisioning tool',
            commands: ['brew install terraform', 'terraform --version']
          },
          {
            title: 'Install Ansible',
            description: 'Configuration management and automation',
            commands: ['brew install ansible', 'ansible --version']
          }
        ]
      }
    ]
  },
  'qa': {
    title: 'QA Engineer Onboarding',
    description: 'Testing tools and framework setup',
    categories: [
      {
        title: 'Test Automation Tools',
        steps: [
          {
            title: 'Install Selenium WebDriver',
            description: 'Browser automation for web testing',
            commands: ['pip install selenium', 'brew install chromedriver']
          },
          {
            title: 'Install Cypress',
            description: 'End-to-end testing framework',
            commands: ['npm install -g cypress', 'cypress --version']
          },
          {
            title: 'Install Playwright',
            description: 'Cross-browser testing framework',
            commands: ['npm install -g playwright', 'playwright --version']
          }
        ]
      },
      {
        title: 'API Testing Tools',
        steps: [
          {
            title: 'Install Postman',
            description: 'API development and testing platform',
            commands: ['brew install --cask postman']
          },
          {
            title: 'Install Insomnia',
            description: 'REST API client',
            commands: ['brew install --cask insomnia']
          }
        ]
      },
      {
        title: 'Performance Testing',
        steps: [
          {
            title: 'Install JMeter',
            description: 'Load testing and performance measurement',
            commands: ['brew install jmeter']
          },
          {
            title: 'Install k6',
            description: 'Modern load testing tool',
            commands: ['brew install k6']
          }
        ]
      }
    ]
  }
};