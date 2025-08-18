// src/components/onboarding/DetailedOnboardingChecklist.jsx
import React, { useState } from 'react';
import { 
  CheckCircle, 
  Circle, 
  Monitor, 
  Laptop, 
  Smartphone, 
  User, 
  Award, 
  Star, 
  Code, 
  Palette, 
  BarChart3, 
  ChevronDown, 
  ChevronRight, 
  Copy, 
  ExternalLink, 
  Settings, 
  Shield, 
  Users,
  Download,
  FileText 
} from 'lucide-react';
import { copyToClipboard } from '../../utils/clipboard';
import { generateCheatSheet, downloadCheatSheet, generateCommandsOnlyCheatSheet } from '../../utils/cheatSheet';
import { roleConfigs, getRoleConfig, getRoleSection } from '../../data/roles/index.js';

const DetailedOnboardingChecklist = () => {
  const [profile, setProfile] = useState({
    role: '',
    experience: 'junior',
    os: 'macos',
    name: ''
  });
  
  const [checkedItems, setCheckedItems] = useState(new Set());
  const [expandedItems, setExpandedItems] = useState(new Set());

  const handleCheck = (itemId) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(itemId)) {
      newChecked.delete(itemId);
    } else {
      newChecked.add(itemId);
    }
    setCheckedItems(newChecked);
  };

  const toggleExpanded = (itemId) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const handleDownloadCheatSheet = () => {
    if (!profile.role) return;
    
    const roleData = {
      config: getRoleConfig(profile.role),
      essentialTools: getRoleSection(profile.role, 'essentialTools'),
      workEnvironment: getRoleSection(profile.role, 'workEnvironment'),
      resources: getRoleSection(profile.role, 'resources'),
      documentation: getRoleSection(profile.role, 'documentation'),
      teamDirectory: getRoleSection(profile.role, 'teamDirectory'),
      collaborationSetup: getRoleSection(profile.role, 'collaborationSetup'),
      platformAccess: getRoleSection(profile.role, 'platformAccess'),
      securitySetup: getRoleSection(profile.role, 'securitySetup'),
      teamWorkflow: getRoleSection(profile.role, 'teamWorkflow')
    };
    
    const cheatSheetContent = generateCheatSheet(profile.role, profile.experience, profile.os, roleData);
    const filename = `${profile.role}-${profile.experience}-${profile.os}-cheat-sheet.md`;
    downloadCheatSheet(cheatSheetContent, filename);
  };

  const handleDownloadCommandsOnly = () => {
    if (!profile.role) return;
    
    const roleData = {
      config: getRoleConfig(profile.role),
      essentialTools: getRoleSection(profile.role, 'essentialTools')
    };
    
    const commandsContent = generateCommandsOnlyCheatSheet(profile.role, profile.experience, profile.os, roleData);
    const filename = `${profile.role}-${profile.experience}-${profile.os}-commands.md`;
    downloadCheatSheet(commandsContent, filename);
  };


  const getProgress = (items) => {
    const totalItems = items.length;
    const completedItems = items.filter(item => checkedItems.has(item.id)).length;
    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  };

  // Get icon component from string name
  const getIconComponent = (iconName) => {
    const iconMap = {
      'Palette': Palette,
      'Code': Code,
      'Smartphone': Smartphone,
      'BarChart3': BarChart3,
      'Users': Users,
      'User': User,
      'FileText': FileText,
      'Settings': Settings,
      'Shield': Shield
    };
    return iconMap[iconName] || Users;
  };

  // Comprehensive detailed checklist database
  const detailedChecklists = {
    'ux-designer': {
      junior: {
        macos: [
          {
            id: 'ux-macbook-setup',
            text: 'Set up MacBook for design work',
            category: 'Device Setup',
            details: {
              overview: 'Configure your MacBook with design-optimized settings and color management for accurate design work.',
              steps: [
                {
                  title: '1. System Configuration',
                  commands: [
                    {
                      description: 'Enable FileVault encryption',
                      action: 'System Preferences → Security & Privacy → FileVault → Turn On FileVault',
                      note: 'Save recovery key securely - write it down and store safely'
                    },
                    {
                      description: 'Configure display color profile',
                      action: 'System Preferences → Displays → Color → Calibrate',
                      note: 'Use built-in calibration or install company color profile if provided'
                    },
                    {
                      description: 'Set up Night Shift schedule',
                      action: 'System Preferences → Displays → Night Shift → Schedule: Custom (Never)',
                      note: 'Disable Night Shift for consistent color work'
                    }
                  ]
                },
                {
                  title: '2. Design-Specific Settings',
                  commands: [
                    {
                      description: 'Increase cursor size for precision',
                      action: 'System Preferences → Accessibility → Display → Cursor size: Large',
                      note: 'Helps with precision design work'
                    },
                    {
                      description: 'Configure trackpad for design',
                      action: 'System Preferences → Trackpad → Point & Click → Tracking speed: Fast, Click: Light',
                      note: 'Optimize for precise design movements'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'ux-figma-setup',
            text: 'Install and configure Figma',
            category: 'Design Tools',
            details: {
              overview: 'Set up Figma as your primary design tool with team libraries and plugins.',
              steps: [
                {
                  title: '1. Install Figma Desktop',
                  commands: [
                    {
                      description: 'Download and install Figma',
                      action: 'Go to https://www.figma.com/downloads/ and download Figma for macOS',
                      note: 'Desktop version provides better performance than web version'
                    },
                    {
                      description: 'Sign in with company account',
                      action: 'Open Figma → Sign in with your company email',
                      note: 'Use single sign-on if your company has it configured'
                    },
                    {
                      description: 'Join team workspace',
                      action: 'Accept team invitation or ask your mentor to add you to the team',
                      note: 'You should receive an email invitation to join the team'
                    }
                  ]
                },
                {
                  title: '2. Install Essential Plugins',
                  commands: [
                    {
                      description: 'Install Unsplash plugin',
                      action: 'Figma → Community → Search "Unsplash" → Install',
                      note: 'For placeholder images in designs'
                    },
                    {
                      description: 'Install Content Reel plugin',
                      action: 'Figma → Community → Search "Content Reel" → Install',
                      note: 'For generating realistic text content'
                    },
                    {
                      description: 'Install Stark accessibility plugin',
                      action: 'Figma → Community → Search "Stark" → Install',
                      note: 'For checking color contrast and accessibility'
                    },
                    {
                      description: 'Install company design system',
                      action: 'Ask your mentor for the team design system file link',
                      note: 'This contains all company components and styles'
                    }
                  ]
                },
                {
                  title: '3. Configure Figma Preferences',
                  commands: [
                    {
                      description: 'Set up design preferences',
                      action: 'Figma → Preferences → Set nudge amount to 8px (or company standard)',
                      note: 'Aligns with your design system grid'
                    },
                    {
                      description: 'Enable snap to pixel grid',
                      action: 'Figma → View → Pixel Preview (always on)',
                      note: 'Ensures crisp designs at actual size'
                    },
                    {
                      description: 'Set default font',
                      action: 'Set Inter or company brand font as default in text tool',
                      note: 'Saves time by using the right font by default'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'ux-adobe-setup',
            text: 'Install Adobe Creative Cloud',
            category: 'Design Tools',
            details: {
              overview: 'Set up Adobe Creative Cloud with essential apps for design work.',
              steps: [
                {
                  title: '1. Install Creative Cloud',
                  commands: [
                    {
                      description: 'Download Creative Cloud installer',
                      action: 'Go to https://creativecloud.adobe.com/apps/download/creative-cloud',
                      note: 'Use company license if available'
                    },
                    {
                      description: 'Sign in with company Adobe ID',
                      action: 'Use your company Adobe account or create one with company email',
                      note: 'Check with IT about existing company licenses'
                    }
                  ]
                },
                {
                  title: '2. Install Essential Apps',
                  commands: [
                    {
                      description: 'Install Photoshop',
                      action: 'Creative Cloud → Apps → Photoshop → Install',
                      note: 'For image editing and photo manipulation'
                    },
                    {
                      description: 'Install Illustrator',
                      action: 'Creative Cloud → Apps → Illustrator → Install',
                      note: 'For vector graphics and icon design'
                    },
                    {
                      description: 'Install After Effects (optional)',
                      action: 'Creative Cloud → Apps → After Effects → Install',
                      note: 'For motion graphics and animations'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'ux-collaboration',
            text: 'Set up collaboration tools',
            category: 'Collaboration',
            details: {
              overview: 'Configure tools for design collaboration, feedback, and version control.',
              steps: [
                {
                  title: '1. Design Collaboration',
                  commands: [
                    {
                      description: 'Install Miro',
                      action: 'Download Miro app from https://miro.com/apps/',
                      note: 'For collaborative whiteboarding and workshops'
                    },
                    {
                      description: 'Join team Miro workspace',
                      action: 'Accept invitation to company Miro team',
                      note: 'Contains templates and existing project boards'
                    },
                    {
                      description: 'Set up Notion access',
                      action: 'Join company Notion workspace for design documentation',
                      note: 'Where design specs and research are documented'
                    }
                  ]
                }
              ]
            }
          }
        ],
        windows: [
          {
            id: 'ux-windows-setup',
            text: 'Set up Windows for design work',
            category: 'Device Setup',
            details: {
              overview: 'Configure Windows with design-optimized settings and color management.',
              steps: [
                {
                  title: '1. Display Configuration',
                  commands: [
                    {
                      description: 'Configure display scaling',
                      action: 'Settings → System → Display → Scale: 100% (for design accuracy)',
                      note: 'Higher scaling can affect design precision'
                    },
                    {
                      description: 'Set up color profile',
                      action: 'Settings → System → Display → Advanced display settings → Color management',
                      note: 'Install company color profile or use sRGB'
                    },
                    {
                      description: 'Disable Night Light',
                      action: 'Settings → System → Display → Night light: Off',
                      note: 'Prevents color temperature changes during design work'
                    }
                  ]
                }
              ]
            }
          }
        ],
        linux: [
          {
            id: 'ux-linux-setup',
            text: 'Set up Linux for design work',
            category: 'Device Setup',
            details: {
              overview: 'Configure Linux system for design work with open-source tools.',
              steps: [
                {
                  title: '1. Install Design Tools',
                  commands: [
                    {
                      description: 'Update system packages',
                      command: 'sudo apt update && sudo apt upgrade -y'
                    },
                    {
                      description: 'Install GIMP',
                      command: 'sudo apt install gimp',
                      note: 'Open-source alternative to Photoshop'
                    },
                    {
                      description: 'Install Inkscape',
                      command: 'sudo apt install inkscape',
                      note: 'Vector graphics editor, alternative to Illustrator'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      mid: {
        macos: [
          {
            id: 'ux-advanced-figma',
            text: 'Set up advanced Figma workflow',
            category: 'Design Tools',
            details: {
              overview: 'Configure advanced Figma features for efficient design workflow including component libraries and design tokens.',
              steps: [
                {
                  title: '1. Advanced Component Setup',
                  commands: [
                    {
                      description: 'Set up component variants',
                      action: 'Create component variants for buttons, inputs, and cards in your design system',
                      note: 'Use properties like size, state, and theme for comprehensive variants'
                    },
                    {
                      description: 'Configure auto-layout',
                      action: 'Apply auto-layout to all components for responsive behavior',
                      note: 'Ensures components adapt to content changes automatically'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      senior: {
        macos: [
          {
            id: 'ux-design-system',
            text: 'Lead design system architecture',
            category: 'Design Systems',
            details: {
              overview: 'Establish and maintain comprehensive design system architecture for team scalability.',
              steps: [
                {
                  title: '1. Design Token Strategy',
                  commands: [
                    {
                      description: 'Define design token hierarchy',
                      action: 'Create semantic tokens for colors, typography, spacing, and elevation',
                      note: 'Use tools like Style Dictionary for token management'
                    }
                  ]
                }
              ]
            }
          }
        ]
      }
    },

    'frontend': {
      junior: {
        macos: [
          {
            id: 'fe-macbook-setup',
            text: 'Set up MacBook with security and development basics',
            category: 'Device Setup',
            details: {
              overview: 'Configure your MacBook with essential security settings and prepare for development work.',
              steps: [
                {
                  title: '1. Initial Setup and Security',
                  commands: [
                    {
                      description: 'Enable FileVault (disk encryption)',
                      action: 'Go to System Preferences → Security & Privacy → FileVault → Turn On FileVault',
                      note: 'This will encrypt your entire disk. Save the recovery key safely!'
                    },
                    {
                      description: 'Enable Gatekeeper',
                      action: 'Go to System Preferences → Security & Privacy → General → Allow apps downloaded from: App Store and identified developers'
                    },
                    {
                      description: 'Set up automatic lock',
                      action: 'Go to System Preferences → Security & Privacy → General → Require password: immediately'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'fe-homebrew-install',
            text: 'Install Homebrew package manager',
            category: 'Development Environment',
            details: {
              overview: 'Homebrew is the essential package manager for macOS that will help you install development tools.',
              steps: [
                {
                  title: '1. Install Homebrew',
                  commands: [
                    {
                      description: 'Open Terminal and run the Homebrew installation script',
                      command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"',
                      note: 'This will download and install Homebrew. Enter your password when prompted.'
                    },
                    {
                      description: 'Add Homebrew to your PATH (if on Apple Silicon Mac)',
                      command: 'echo \'export PATH="/opt/homebrew/bin:$PATH"\' >> ~/.zshrc',
                      note: 'This ensures Homebrew commands are available in your terminal'
                    },
                    {
                      description: 'Reload your shell configuration',
                      command: 'source ~/.zshrc'
                    },
                    {
                      description: 'Verify Homebrew installation',
                      command: 'brew --version',
                      expectedOutput: 'Homebrew 4.x.x'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'fe-node-installation',
            text: 'Install Node.js and npm',
            category: 'Development Environment',
            details: {
              overview: 'Install Node.js runtime and npm package manager for JavaScript development.',
              steps: [
                {
                  title: '1. Install Node.js via Homebrew',
                  commands: [
                    {
                      description: 'Install the latest LTS version of Node.js',
                      command: 'brew install node',
                      note: 'This installs both Node.js and npm'
                    },
                    {
                      description: 'Verify Node.js installation',
                      command: 'node --version',
                      expectedOutput: 'v18.x.x or v20.x.x'
                    },
                    {
                      description: 'Verify npm installation',
                      command: 'npm --version',
                      expectedOutput: '9.x.x or 10.x.x'
                    }
                  ]
                },
                {
                  title: '2. Configure npm',
                  commands: [
                    {
                      description: 'Set your npm registry (if using private registry)',
                      command: 'npm config set registry https://registry.npmjs.org/',
                      note: 'Replace with your company registry if applicable'
                    },
                    {
                      description: 'Set npm author info',
                      command: 'npm config set init.author.name "Your Name"'
                    },
                    {
                      description: 'Set npm author email',
                      command: 'npm config set init.author.email "your.email@company.com"'
                    },
                    {
                      description: 'Install global packages',
                      command: 'npm install -g create-react-app typescript eslint prettier',
                      note: 'Essential global tools for React development'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'fe-vscode-setup',
            text: 'Install and configure VS Code',
            category: 'Development Tools',
            details: {
              overview: 'Set up Visual Studio Code with essential extensions for frontend development.',
              steps: [
                {
                  title: '1. Install VS Code',
                  commands: [
                    {
                      description: 'Install VS Code via Homebrew',
                      command: 'brew install --cask visual-studio-code',
                      note: 'This installs VS Code as a GUI application'
                    },
                    {
                      description: 'Enable code command in terminal',
                      action: 'Open VS Code → Command Palette (Cmd+Shift+P) → Type "Shell Command: Install \'code\' command in PATH"'
                    },
                    {
                      description: 'Verify installation',
                      command: 'code --version',
                      expectedOutput: 'Version number and commit hash'
                    }
                  ]
                },
                {
                  title: '2. Install Essential Extensions',
                  commands: [
                    {
                      description: 'Install ES7+ React/Redux/React-Native snippets',
                      command: 'code --install-extension dsznajder.es7-react-js-snippets'
                    },
                    {
                      description: 'Install Prettier Code Formatter',
                      command: 'code --install-extension esbenp.prettier-vscode'
                    },
                    {
                      description: 'Install ESLint',
                      command: 'code --install-extension dbaeumer.vscode-eslint'
                    },
                    {
                      description: 'Install Auto Rename Tag',
                      command: 'code --install-extension formulahendry.auto-rename-tag'
                    },
                    {
                      description: 'Install GitLens',
                      command: 'code --install-extension eamodio.gitlens'
                    },
                    {
                      description: 'Install Tailwind CSS IntelliSense',
                      command: 'code --install-extension bradlc.vscode-tailwindcss'
                    }
                  ]
                },
                {
                  title: '3. Configure VS Code Settings',
                  commands: [
                    {
                      description: 'Create VS Code settings directory',
                      command: 'mkdir -p ~/.vscode'
                    },
                    {
                      description: 'Add recommended settings',
                      codeBlock: `{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "emmet.includeLanguages": {
    "javascript": "javascriptreact"
  },
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "files.autoSave": "onFocusChange",
  "terminal.integrated.defaultProfile.osx": "zsh",
  "editor.wordWrap": "on",
  "editor.minimap.enabled": false,
  "editor.fontFamily": "JetBrains Mono, Menlo, Monaco, 'Courier New', monospace",
  "editor.fontSize": 14,
  "editor.lineHeight": 1.5
}`,
                      note: 'Copy this JSON into your VS Code settings.json file'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'fe-git-configuration',
            text: 'Configure Git and GitHub access',
            category: 'Version Control',
            details: {
              overview: 'Set up Git with your identity and configure SSH access to GitHub.',
              steps: [
                {
                  title: '1. Install and Configure Git',
                  commands: [
                    {
                      description: 'Install Git (if not already installed)',
                      command: 'brew install git'
                    },
                    {
                      description: 'Set your Git username',
                      command: 'git config --global user.name "Your Full Name"',
                      note: 'Use your real name as it appears in company directory'
                    },
                    {
                      description: 'Set your Git email',
                      command: 'git config --global user.email "your.email@company.com"',
                      note: 'Use your company email address'
                    },
                    {
                      description: 'Set default branch name',
                      command: 'git config --global init.defaultBranch main'
                    },
                    {
                      description: 'Enable credential helper',
                      command: 'git config --global credential.helper osxkeychain'
                    },
                    {
                      description: 'Set default editor to VS Code',
                      command: 'git config --global core.editor "code --wait"'
                    }
                  ]
                },
                {
                  title: '2. Generate SSH Key for GitHub',
                  commands: [
                    {
                      description: 'Generate new SSH key',
                      command: 'ssh-keygen -t ed25519 -C "your.email@company.com"',
                      note: 'Press Enter to accept default file location, set a passphrase when prompted'
                    },
                    {
                      description: 'Start SSH agent',
                      command: 'eval "$(ssh-agent -s)"'
                    },
                    {
                      description: 'Create SSH config file',
                      command: 'touch ~/.ssh/config'
                    },
                    {
                      description: 'Add SSH config',
                      codeBlock: `Host github.com
  AddKeysToAgent yes
  UseKeychain yes
  IdentityFile ~/.ssh/id_ed25519`,
                      note: 'Add this content to ~/.ssh/config file'
                    },
                    {
                      description: 'Add SSH key to agent',
                      command: 'ssh-add --apple-use-keychain ~/.ssh/id_ed25519'
                    },
                    {
                      description: 'Copy public key to clipboard',
                      command: 'pbcopy < ~/.ssh/id_ed25519.pub',
                      note: 'This copies your public key - you\'ll paste this into GitHub'
                    }
                  ]
                },
                {
                  title: '3. Add SSH Key to GitHub',
                  commands: [
                    {
                      description: 'Go to GitHub SSH settings',
                      action: 'Open https://github.com/settings/ssh and click "New SSH key"'
                    },
                    {
                      description: 'Add your key',
                      action: 'Paste your public key and give it a title like "Work MacBook"'
                    },
                    {
                      description: 'Test SSH connection',
                      command: 'ssh -T git@github.com',
                      expectedOutput: 'Hi username! You\'ve successfully authenticated...'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'fe-repo-access',
            text: 'Clone team repositories and set up project',
            category: 'Project Setup',
            details: {
              overview: 'Get access to the team repositories and set up your local development environment.',
              steps: [
                {
                  title: '1. Create Development Directory',
                  commands: [
                    {
                      description: 'Create a projects directory',
                      command: 'mkdir -p ~/Developer/projects'
                    },
                    {
                      description: 'Navigate to projects directory',
                      command: 'cd ~/Developer/projects'
                    }
                  ]
                },
                {
                  title: '2. Clone Main Repository',
                  commands: [
                    {
                      description: 'Clone the main project repository',
                      command: 'git clone git@github.com:your-company/main-project.git',
                      note: 'Replace with your actual repository URL'
                    },
                    {
                      description: 'Navigate to project directory',
                      command: 'cd main-project'
                    },
                    {
                      description: 'Install project dependencies',
                      command: 'npm install',
                      note: 'This may take a few minutes to download all packages'
                    }
                  ]
                },
                {
                  title: '3. Set Up Development Environment',
                  commands: [
                    {
                      description: 'Copy environment variables template',
                      command: 'cp .env.example .env.local',
                      note: 'Ask your teammate for the actual environment variables'
                    },
                    {
                      description: 'Start development server',
                      command: 'npm run dev',
                      expectedOutput: 'Local server running on http://localhost:3000'
                    },
                    {
                      description: 'Open project in VS Code',
                      command: 'code .',
                      note: 'This opens the current directory in VS Code'
                    }
                  ]
                }
              ]
            }
          }
        ],
        windows: [
          {
            id: 'fe-windows-setup',
            text: 'Set up Windows development environment',
            category: 'Device Setup',
            details: {
              overview: 'Configure Windows with essential security and development tools.',
              steps: [
                {
                  title: '1. Enable BitLocker',
                  commands: [
                    {
                      description: 'Open BitLocker settings',
                      action: 'Go to Settings → Update & Security → Device encryption → Turn on'
                    },
                    {
                      description: 'Save recovery key',
                      action: 'Save the BitLocker recovery key to your Microsoft account or print it'
                    }
                  ]
                },
                {
                  title: '2. Install Windows Terminal',
                  commands: [
                    {
                      description: 'Install from Microsoft Store',
                      action: 'Open Microsoft Store and search for "Windows Terminal"'
                    },
                    {
                      description: 'Set as default terminal',
                      action: 'Settings → Apps → Default apps → Terminal → Windows Terminal'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'fe-chocolatey-install',
            text: 'Install Chocolatey package manager',
            category: 'Development Environment',
            details: {
              overview: 'Install Chocolatey to easily manage development tools on Windows.',
              steps: [
                {
                  title: '1. Install Chocolatey',
                  commands: [
                    {
                      description: 'Open PowerShell as Administrator',
                      action: 'Right-click Start → Windows PowerShell (Admin)'
                    },
                    {
                      description: 'Set execution policy',
                      command: 'Set-ExecutionPolicy Bypass -Scope Process -Force'
                    },
                    {
                      description: 'Install Chocolatey',
                      command: '[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString(\'https://community.chocolatey.org/install.ps1\'))'
                    },
                    {
                      description: 'Verify installation',
                      command: 'choco --version',
                      expectedOutput: 'Chocolatey v1.x.x'
                    }
                  ]
                }
              ]
            }
          }
        ],
        linux: [
          {
            id: 'fe-linux-setup',
            text: 'Set up Linux development environment',
            category: 'Device Setup',
            details: {
              overview: 'Configure Linux system with security and development essentials.',
              steps: [
                {
                  title: '1. System Updates',
                  commands: [
                    {
                      description: 'Update package lists',
                      command: 'sudo apt update'
                    },
                    {
                      description: 'Upgrade system packages',
                      command: 'sudo apt upgrade -y'
                    },
                    {
                      description: 'Install essential packages',
                      command: 'sudo apt install -y curl git build-essential'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      mid: {
        macos: [
          {
            id: 'fe-advanced-tooling',
            text: 'Set up advanced development tooling',
            category: 'Development Tools',
            details: {
              overview: 'Configure advanced development tools for improved productivity and code quality.',
              steps: [
                {
                  title: '1. Advanced VS Code Setup',
                  commands: [
                    {
                      description: 'Install advanced extensions',
                      command: 'code --install-extension ms-vscode.vscode-typescript-next --install-extension bradlc.vscode-tailwindcss --install-extension ms-vscode.vscode-json',
                      note: 'Enhanced TypeScript support and additional tooling'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      senior: {
        macos: [
          {
            id: 'fe-architecture-setup',
            text: 'Configure project architecture tools',
            category: 'Architecture',
            details: {
              overview: 'Set up tools for managing large-scale frontend architecture and team collaboration.',
              steps: [
                {
                  title: '1. Monorepo Tools',
                  commands: [
                    {
                      description: 'Install Nx or Lerna',
                      command: 'npm install -g @nrwl/cli',
                      note: 'For managing multiple frontend projects and shared libraries'
                    }
                  ]
                }
              ]
            }
          }
        ]
      }
    },

    'product-manager': {
      junior: {
        macos: [
          {
            id: 'pm-device-setup',
            text: 'Set up MacBook for product management',
            category: 'Device Setup',
            details: {
              overview: 'Configure your MacBook for productive product management work with focus on collaboration and data analysis.',
              steps: [
                {
                  title: '1. Security and Privacy',
                  commands: [
                    {
                      description: 'Enable FileVault encryption',
                      action: 'System Preferences → Security & Privacy → FileVault → Turn On FileVault',
                      note: 'Protects sensitive product and customer data'
                    },
                    {
                      description: 'Set up automatic screen lock',
                      action: 'System Preferences → Security & Privacy → General → Require password: 5 minutes',
                      note: 'Balances security with productivity'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'pm-analytics-setup',
            text: 'Set up analytics and data tools',
            category: 'Analytics Tools',
            details: {
              overview: 'Configure essential analytics tools for data-driven product decisions.',
              steps: [
                {
                  title: '1. Google Analytics Setup',
                  commands: [
                    {
                      description: 'Access Google Analytics',
                      action: 'Go to https://analytics.google.com/ and sign in with company Google account',
                      note: 'Ask your mentor for access to specific property views'
                    },
                    {
                      description: 'Install Google Analytics browser extension',
                      action: 'Add "Google Analytics Debugger" extension to Chrome',
                      note: 'Helps debug tracking and understand data collection'
                    },
                    {
                      description: 'Set up custom dashboard',
                      action: 'Create custom dashboard with key metrics: Sessions, Users, Bounce Rate, Goal Completions',
                      note: 'Focus on metrics relevant to your product area'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'pm-project-management',
            text: 'Set up project management tools',
            category: 'Project Management',
            details: {
              overview: 'Configure project management and collaboration tools for effective product development.',
              steps: [
                {
                  title: '1. Jira Configuration',
                  commands: [
                    {
                      description: 'Access Jira instance',
                      action: 'Go to your company Jira URL and log in with SSO',
                      note: 'Ask IT for the correct Jira instance URL'
                    },
                    {
                      description: 'Join relevant projects',
                      action: 'Request access to product team projects from Jira admin',
                      note: 'You\'ll need access to projects you\'ll be managing'
                    },
                    {
                      description: 'Set up personal dashboard',
                      action: 'Jira → Dashboards → Create dashboard with: Assigned to me, Created by me, Recently updated',
                      note: 'Helps track your work and team progress'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      mid: {
        macos: [
          {
            id: 'pm-advanced-analytics',
            text: 'Set up advanced product analytics',
            category: 'Analytics Tools',
            details: {
              overview: 'Configure advanced analytics tools for deeper product insights and data-driven decisions.',
              steps: [
                {
                  title: '1. Advanced Analytics Setup',
                  commands: [
                    {
                      description: 'Set up Mixpanel or Amplitude',
                      action: 'Configure event tracking and user journey analysis',
                      note: 'For detailed user behavior analytics'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      senior: {
        macos: [
          {
            id: 'pm-strategy-tools',
            text: 'Configure strategic planning tools',
            category: 'Strategy Tools',
            details: {
              overview: 'Set up tools for product strategy, roadmapping, and stakeholder management.',
              steps: [
                {
                  title: '1. Strategic Planning Setup',
                  commands: [
                    {
                      description: 'Set up ProductPlan or Roadmunk',
                      action: 'Configure product roadmap visualization and stakeholder sharing',
                      note: 'For strategic roadmap communication'
                    }
                  ]
                }
              ]
            }
          }
        ]
      }
    },

    'devops': {
      junior: {
        macos: [
          {
            id: 'devops-terminal-setup',
            text: 'Configure advanced terminal environment',
            category: 'Development Environment',
            details: {
              overview: 'Set up a powerful terminal environment for infrastructure management and automation.',
              steps: [
                {
                  title: '1. Install iTerm2',
                  commands: [
                    {
                      description: 'Install iTerm2',
                      command: 'brew install --cask iterm2',
                      note: 'Superior terminal with better features than default Terminal'
                    },
                    {
                      description: 'Install Oh My Zsh',
                      command: 'sh -c "$(curl -fsSL https://raw.github.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"',
                      note: 'Framework for managing Zsh configuration'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'devops-docker-setup',
            text: 'Install and configure Docker',
            category: 'Container Tools',
            details: {
              overview: 'Set up Docker for containerization and local development environments.',
              steps: [
                {
                  title: '1. Install Docker Desktop',
                  commands: [
                    {
                      description: 'Install Docker Desktop',
                      command: 'brew install --cask docker',
                      note: 'Includes Docker Engine, CLI, and Compose'
                    },
                    {
                      description: 'Start Docker Desktop',
                      action: 'Launch Docker Desktop from Applications folder',
                      note: 'You\'ll see Docker icon in menu bar when running'
                    },
                    {
                      description: 'Verify Docker installation',
                      command: 'docker --version && docker-compose --version',
                      expectedOutput: 'Docker version 20.x.x and docker-compose version 2.x.x'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'devops-cloud-cli',
            text: 'Install cloud provider CLI tools',
            category: 'Cloud Tools',
            details: {
              overview: 'Install command-line tools for major cloud providers.',
              steps: [
                {
                  title: '1. AWS CLI',
                  commands: [
                    {
                      description: 'Install AWS CLI v2',
                      command: 'brew install awscli',
                      note: 'Version 2 is the current recommended version'
                    },
                    {
                      description: 'Verify installation',
                      command: 'aws --version',
                      expectedOutput: 'aws-cli/2.x.x'
                    },
                    {
                      description: 'Configure AWS CLI',
                      command: 'aws configure',
                      note: 'Ask your mentor for AWS access keys and default region'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      mid: {
        macos: [
          {
            id: 'devops-kubernetes-setup',
            text: 'Set up Kubernetes development tools',
            category: 'Container Orchestration',
            details: {
              overview: 'Configure Kubernetes tools for container orchestration and cluster management.',
              steps: [
                {
                  title: '1. Install kubectl and tools',
                  commands: [
                    {
                      description: 'Install kubectl',
                      command: 'brew install kubectl',
                      note: 'Kubernetes command-line tool'
                    },
                    {
                      description: 'Install Helm',
                      command: 'brew install helm',
                      note: 'Package manager for Kubernetes'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      senior: {
        macos: [
          {
            id: 'devops-infrastructure-as-code',
            text: 'Set up Infrastructure as Code tools',
            category: 'Infrastructure',
            details: {
              overview: 'Configure tools for managing infrastructure through code and automation.',
              steps: [
                {
                  title: '1. Install Terraform and Ansible',
                  commands: [
                    {
                      description: 'Install Terraform',
                      command: 'brew install terraform',
                      note: 'Infrastructure provisioning tool'
                    },
                    {
                      description: 'Install Ansible',
                      command: 'brew install ansible',
                      note: 'Configuration management and automation'
                    }
                  ]
                }
              ]
            }
          }
        ]
      }
    },

    'qa': {
      junior: {
        macos: [
          {
            id: 'qa-testing-environment',
            text: 'Set up testing environment',
            category: 'Testing Environment',
            details: {
              overview: 'Configure comprehensive testing environment for manual and automated testing.',
              steps: [
                {
                  title: '1. Browser Setup',
                  commands: [
                    {
                      description: 'Install multiple browsers',
                      command: 'brew install --cask google-chrome firefox',
                      note: 'Test across different browser engines'
                    },
                    {
                      description: 'Install Chrome extensions for testing',
                      action: 'Install: React Developer Tools, Vue.js devtools, Axe DevTools, WAVE',
                      note: 'Essential for debugging and accessibility testing'
                    }
                  ]
                }
              ]
            }
          },
          {
            id: 'qa-automation-tools',
            text: 'Install test automation tools',
            category: 'Automation Tools',
            details: {
              overview: 'Set up tools for automated testing including browser automation and API testing.',
              steps: [
                {
                  title: '1. Selenium Setup',
                  commands: [
                    {
                      description: 'Install Python for automation',
                      command: 'brew install python',
                      note: 'Python is commonly used for test automation'
                    },
                    {
                      description: 'Install pip packages for testing',
                      command: 'pip3 install selenium pytest requests beautifulsoup4',
                      note: 'Core packages for web automation and testing'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      mid: {
        macos: [
          {
            id: 'qa-automation-framework',
            text: 'Set up test automation framework',
            category: 'Test Automation',
            details: {
              overview: 'Configure comprehensive test automation framework for efficient testing workflows.',
              steps: [
                {
                  title: '1. Advanced Testing Tools',
                  commands: [
                    {
                      description: 'Install Cypress for E2E testing',
                      command: 'npm install -g cypress',
                      note: 'Modern end-to-end testing framework'
                    },
                    {
                      description: 'Install Playwright',
                      command: 'npm install -g @playwright/test',
                      note: 'Cross-browser automation library'
                    }
                  ]
                }
              ]
            }
          }
        ]
      },
      senior: {
        macos: [
          {
            id: 'qa-test-strategy',
            text: 'Establish comprehensive test strategy',
            category: 'Test Strategy',
            details: {
              overview: 'Set up tools and processes for test strategy, planning, and quality metrics.',
              steps: [
                {
                  title: '1. Test Management Tools',
                  commands: [
                    {
                      description: 'Configure test management platform',
                      action: 'Set up TestRail, Zephyr, or similar for test case management',
                      note: 'For comprehensive test planning and execution tracking'
                    }
                  ]
                }
              ]
            }
          }
        ]
      }
    }
  };

  const currentRole = roleConfigs[profile.role];
  const currentChecklist = detailedChecklists[profile.role]?.[profile.experience]?.[profile.os] || [];
  const progress = getProgress(currentChecklist);

  const categories = [...new Set(currentChecklist.map(item => item.category))];

  const CommandBlock = ({ command, description, note, action, codeBlock, expectedOutput }) => (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-3">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-900 mb-2">{description}</p>
          {command && (
            <div className="bg-gray-900 text-green-400 p-3 rounded font-mono text-sm mb-2 relative">
              <span className="text-gray-500">$ </span>{command}
              <button
                onClick={() => copyToClipboard(command)}
                className="absolute top-2 right-2 p-1 hover:bg-gray-700 rounded"
                title="Copy command"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          )}
          {codeBlock && (
            <div className="bg-gray-900 text-gray-100 p-3 rounded font-mono text-sm mb-2 relative overflow-x-auto">
              <pre className="whitespace-pre-wrap">{codeBlock}</pre>
              <button
                onClick={() => copyToClipboard(codeBlock)}
                className="absolute top-2 right-2 p-1 hover:bg-gray-700 rounded"
                title="Copy code"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          )}
          {action && (
            <div className="bg-blue-50 border border-blue-200 p-3 rounded text-sm mb-2">
              <div className="flex items-center space-x-2">
                <ExternalLink className="w-4 h-4 text-blue-600" />
                <span className="text-blue-900">{action}</span>
              </div>
            </div>
          )}
          {expectedOutput && (
            <div className="bg-green-50 border border-green-200 p-2 rounded text-sm">
              <span className="text-green-700">Expected output: </span>
              <code className="text-green-800">{expectedOutput}</code>
            </div>
          )}
          {note && (
            <p className="text-sm text-gray-600 mt-2">
              <span className="font-medium">Note:</span> {note}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  const colorClasses = {
    purple: { bg: 'from-purple-50 via-white to-blue-50', accent: 'purple', gradient: 'from-purple-500 to-blue-500' },
    blue: { bg: 'from-blue-50 via-white to-green-50', accent: 'blue', gradient: 'from-blue-500 to-green-500' },
    green: { bg: 'from-green-50 via-white to-blue-50', accent: 'green', gradient: 'from-green-500 to-blue-500' },
    orange: { bg: 'from-orange-50 via-white to-red-50', accent: 'orange', gradient: 'from-orange-500 to-red-500' },
    red: { bg: 'from-red-50 via-white to-pink-50', accent: 'red', gradient: 'from-red-500 to-pink-500' },
    gray: { bg: 'from-gray-50 via-white to-gray-50', accent: 'gray', gradient: 'from-gray-500 to-gray-600' }
  };

  const colors = colorClasses[currentRole?.color || 'gray'];
  const RoleIcon = currentRole ? getIconComponent(currentRole.icon) : Users;

  return (
    <div className={`min-h-screen bg-gradient-to-br ${colors.bg}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className={`p-3 rounded-lg ${
                colors.accent === 'purple' ? 'bg-purple-100' :
                colors.accent === 'blue' ? 'bg-blue-100' :
                colors.accent === 'green' ? 'bg-green-100' :
                colors.accent === 'orange' ? 'bg-orange-100' :
                colors.accent === 'red' ? 'bg-red-100' :
                'bg-gray-100'
              }`}>
                <RoleIcon className={`w-8 h-8 ${
                  colors.accent === 'purple' ? 'text-purple-600' :
                  colors.accent === 'blue' ? 'text-blue-600' :
                  colors.accent === 'green' ? 'text-green-600' :
                  colors.accent === 'orange' ? 'text-orange-600' :
                  colors.accent === 'red' ? 'text-red-600' :
                  'text-gray-600'
                }`} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {currentRole?.title || 'Universal'} Onboarding
                </h1>
                <p className="text-gray-600 mt-1">Step-by-step instructions with exact commands</p>
              </div>
            </div>
            {profile.role && (
              <div className="text-right">
                <div className={`text-2xl font-bold ${
                  colors.accent === 'purple' ? 'text-purple-600' :
                  colors.accent === 'blue' ? 'text-blue-600' :
                  colors.accent === 'green' ? 'text-green-600' :
                  colors.accent === 'orange' ? 'text-orange-600' :
                  colors.accent === 'red' ? 'text-red-600' :
                  'text-gray-600'
                }`}>{progress}%</div>
                <div className="text-sm text-gray-500">Complete</div>
              </div>
            )}
          </div>

          {/* Profile Selection */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
              <select
                value={profile.role}
                onChange={(e) => setProfile(prev => ({ ...prev, role: e.target.value }))}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent ${
                  colors.accent === 'purple' ? 'focus:ring-purple-500' :
                  colors.accent === 'blue' ? 'focus:ring-blue-500' :
                  colors.accent === 'green' ? 'focus:ring-green-500' :
                  colors.accent === 'orange' ? 'focus:ring-orange-500' :
                  colors.accent === 'red' ? 'focus:ring-red-500' :
                  'focus:ring-gray-500'
                }`}
              >
                <option value="">Select your role</option>
                <option value="ux-designer">UX Designer</option>
                <option value="ui-designer">UI Designer</option>
                <option value="product-designer">Product Designer</option>
                <option value="frontend">Frontend Developer</option>
                <option value="backend">Backend Developer</option>
                <option value="fullstack">Full Stack Developer</option>
                <option value="product-manager">Product Manager</option>
                <option value="devops">DevOps Engineer</option>
                <option value="qa">QA Engineer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
              <select
                value={profile.experience}
                onChange={(e) => setProfile(prev => ({ ...prev, experience: e.target.value }))}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent ${
                  colors.accent === 'purple' ? 'focus:ring-purple-500' :
                  colors.accent === 'blue' ? 'focus:ring-blue-500' :
                  colors.accent === 'green' ? 'focus:ring-green-500' :
                  colors.accent === 'orange' ? 'focus:ring-orange-500' :
                  colors.accent === 'red' ? 'focus:ring-red-500' :
                  'focus:ring-gray-500'
                }`}
              >
                <option value="junior">Junior (0-2 years)</option>
                <option value="mid">Mid-level (2-5 years)</option>
                <option value="senior">Senior (5+ years)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Operating System</label>
              <select
                value={profile.os}
                onChange={(e) => setProfile(prev => ({ ...prev, os: e.target.value }))}
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent ${
                  colors.accent === 'purple' ? 'focus:ring-purple-500' :
                  colors.accent === 'blue' ? 'focus:ring-blue-500' :
                  colors.accent === 'green' ? 'focus:ring-green-500' :
                  colors.accent === 'orange' ? 'focus:ring-orange-500' :
                  colors.accent === 'red' ? 'focus:ring-red-500' :
                  'focus:ring-gray-500'
                }`}
              >
                <option value="macos">macOS</option>
                <option value="windows">Windows</option>
                <option value="linux">Linux</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your name"
                className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent ${
                  colors.accent === 'purple' ? 'focus:ring-purple-500' :
                  colors.accent === 'blue' ? 'focus:ring-blue-500' :
                  colors.accent === 'green' ? 'focus:ring-green-500' :
                  colors.accent === 'orange' ? 'focus:ring-orange-500' :
                  colors.accent === 'red' ? 'focus:ring-red-500' :
                  'focus:ring-gray-500'
                }`}
              />
            </div>
          </div>

          {/* Progress Bar and Download Buttons */}
          {profile.role && (
            <div className="space-y-4">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`bg-gradient-to-r ${colors.gradient} h-3 rounded-full transition-all duration-300`}
                  style={{ width: `${progress}%` }}
                />
              </div>
              
              {/* Cheat Sheet Download Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleDownloadCheatSheet}
                  className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    colors.accent === 'purple' ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' :
                    colors.accent === 'blue' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' :
                    colors.accent === 'green' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                    colors.accent === 'orange' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' :
                    colors.accent === 'red' ? 'bg-red-100 text-red-700 hover:bg-red-200' :
                    'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Complete Cheat Sheet
                </button>
                
                <button
                  onClick={handleDownloadCommandsOnly}
                  className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    colors.accent === 'purple' ? 'bg-purple-50 text-purple-600 hover:bg-purple-100 border border-purple-200' :
                    colors.accent === 'blue' ? 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200' :
                    colors.accent === 'green' ? 'bg-green-50 text-green-600 hover:bg-green-100 border border-green-200' :
                    colors.accent === 'orange' ? 'bg-orange-50 text-orange-600 hover:bg-orange-100 border border-orange-200' :
                    colors.accent === 'red' ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200' :
                    'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Download Commands Only
                </button>
              </div>
              
              <div className="text-sm text-gray-600">
                <p><strong>💡 Tip:</strong> Download the cheat sheet to have all commands and instructions available offline during your setup process.</p>
              </div>
            </div>
          )}
        </div>

        {/* Detailed Checklist */}
        {profile.role ? (
          <div className="space-y-6">
            {categories.map((category) => {
              const categoryItems = currentChecklist.filter(item => item.category === category);
              const categoryProgress = getProgress(categoryItems);
              
              return (
                <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                  <div className="p-4 bg-gray-50 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                      <span className={`text-sm font-medium ${
                        colors.accent === 'purple' ? 'text-purple-600' :
                        colors.accent === 'blue' ? 'text-blue-600' :
                        colors.accent === 'green' ? 'text-green-600' :
                        colors.accent === 'orange' ? 'text-orange-600' :
                        colors.accent === 'red' ? 'text-red-600' :
                        'text-gray-600'
                      }`}>{categoryProgress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          colors.accent === 'purple' ? 'bg-purple-500' :
                          colors.accent === 'blue' ? 'bg-blue-500' :
                          colors.accent === 'green' ? 'bg-green-500' :
                          colors.accent === 'orange' ? 'bg-orange-500' :
                          colors.accent === 'red' ? 'bg-red-500' :
                          'bg-gray-500'
                        }`}
                        style={{ width: `${categoryProgress}%` }}
                      />
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="space-y-4">
                      {categoryItems.map((item) => {
                        const isChecked = checkedItems.has(item.id);
                        const isExpanded = expandedItems.has(item.id);
                        
                        return (
                          <div
                            key={item.id}
                            className={`border rounded-lg transition-all ${
                              isChecked 
                                ? `${
                                    colors.accent === 'purple' ? 'bg-purple-50 border-purple-200' :
                                    colors.accent === 'blue' ? 'bg-blue-50 border-blue-200' :
                                    colors.accent === 'green' ? 'bg-green-50 border-green-200' :
                                    colors.accent === 'orange' ? 'bg-orange-50 border-orange-200' :
                                    colors.accent === 'red' ? 'bg-red-50 border-red-200' :
                                    'bg-gray-50 border-gray-200'
                                  }` 
                                : 'bg-white border-gray-200'
                            }`}
                          >
                            <div className="p-4">
                              <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 mt-0.5">
                                  <button
                                    onClick={() => handleCheck(item.id)}
                                    className="focus:outline-none"
                                  >
                                    {isChecked ? (
                                      <CheckCircle className={`w-5 h-5 ${
                                        colors.accent === 'purple' ? 'text-purple-600' :
                                        colors.accent === 'blue' ? 'text-blue-600' :
                                        colors.accent === 'green' ? 'text-green-600' :
                                        colors.accent === 'orange' ? 'text-orange-600' :
                                        colors.accent === 'red' ? 'text-red-600' :
                                        'text-gray-600'
                                      }`} />
                                    ) : (
                                      <Circle className="w-5 h-5 text-gray-400" />
                                    )}
                                  </button>
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <p className={`text-sm font-medium ${
                                      isChecked ? `line-through ${
                                        colors.accent === 'purple' ? 'text-purple-900' :
                                        colors.accent === 'blue' ? 'text-blue-900' :
                                        colors.accent === 'green' ? 'text-green-900' :
                                        colors.accent === 'orange' ? 'text-orange-900' :
                                        colors.accent === 'red' ? 'text-red-900' :
                                        'text-gray-900'
                                      }` : 'text-gray-900'
                                    }`}>
                                      {item.text}
                                    </p>
                                    <button
                                      onClick={() => toggleExpanded(item.id)}
                                      className="ml-2 p-1 hover:bg-gray-100 rounded"
                                    >
                                      {isExpanded ? (
                                        <ChevronDown className="w-4 h-4 text-gray-600" />
                                      ) : (
                                        <ChevronRight className="w-4 h-4 text-gray-600" />
                                      )}
                                    </button>
                                  </div>
                                  
                                  {isExpanded && item.details && (
                                    <div className={`mt-4 pl-4 border-l-2 ${
                                      colors.accent === 'purple' ? 'border-purple-200' :
                                      colors.accent === 'blue' ? 'border-blue-200' :
                                      colors.accent === 'green' ? 'border-green-200' :
                                      colors.accent === 'orange' ? 'border-orange-200' :
                                      colors.accent === 'red' ? 'border-red-200' :
                                      'border-gray-200'
                                    }`}>
                                      <div className="mb-4">
                                        <h4 className="font-medium text-gray-900 mb-2">Overview</h4>
                                        <p className="text-sm text-gray-600">{item.details.overview}</p>
                                      </div>
                                      
                                      {item.details.steps.map((step, stepIndex) => (
                                        <div key={stepIndex} className="mb-6">
                                          <h5 className="font-medium text-gray-900 mb-3">{step.title}</h5>
                                          {step.commands.map((cmd, cmdIndex) => (
                                            <CommandBlock key={cmdIndex} {...cmd} />
                                          ))}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Help Section */}
            <div className="mt-6 bg-yellow-50 rounded-xl p-6 border border-yellow-200">
              <h3 className="text-lg font-semibold text-yellow-900 mb-4">Need Help?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-medium text-yellow-900 mb-2">Stuck on a Step?</h4>
                  <p className="text-sm text-yellow-700">
                    Don't worry! Reach out to your mentor or post in your team Slack channel. 
                    Include the specific step you're on and any error messages.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-medium text-yellow-900 mb-2">Command Not Working?</h4>
                  <p className="text-sm text-yellow-700">
                    Copy the exact error message and search our team wiki or ask in Slack. 
                    Many common issues have documented solutions.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-lg border border-yellow-200">
                  <h4 className="font-medium text-yellow-900 mb-2">📄 Use Your Cheat Sheet!</h4>
                  <p className="text-sm text-yellow-700">
                    Downloaded your cheat sheet? Keep it handy for quick reference to all commands 
                    and steps without needing to stay on this page.
                  </p>
                </div>
              </div>
            </div>

            {/* Completion Message */}
            {progress === 100 && (
              <div className={`mt-6 bg-gradient-to-r ${colors.gradient} rounded-xl p-6 text-white`}>
                <h2 className="text-2xl font-bold mb-2">🎉 Setup Complete!</h2>
                <p className="text-lg">You're ready to start your {currentRole?.title} journey!</p>
                <p className="text-sm mt-2 opacity-90">
                  Excellent work following all the steps, {profile.name || 'team member'}! 
                  Your environment is fully configured.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <Users className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Select Your Role</h3>
            <p className="text-gray-600">Choose your role above to see detailed step-by-step onboarding instructions</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailedOnboardingChecklist;