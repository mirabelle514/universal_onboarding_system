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

  // Get detail level based on experience
  const getDetailLevel = (experience) => {
    const levels = {
      junior: 'comprehensive', // Detailed explanations with verification and troubleshooting
      mid: 'concise',         // Key points and essential information
      senior: 'minimal'       // Quick reference only
    };
    return levels[experience] || 'comprehensive';
  };

  // Universal step structure - same steps for all experience levels, different detail levels
  const universalSteps = {
    'ux-designer': {
      macos: [
        {
          id: 'ux-macbook-setup',
          text: 'Set up MacBook for design work',
          category: 'Device Setup',
          baseSteps: [
            {
              title: '1. System Configuration',
              commands: [
                {
                  description: 'Enable FileVault encryption',
                  action: 'System Preferences → Security & Privacy → FileVault → Turn On FileVault',
                  details: {
                    comprehensive: 'Save recovery key securely - write it down and store safely. This encrypts your entire disk to protect company data.',
                    concise: 'Save recovery key securely',
                    minimal: 'Enable disk encryption'
                  }
                },
                {
                  description: 'Configure display color profile',
                  action: 'System Preferences → Displays → Color → Calibrate',
                  details: {
                    comprehensive: 'Use built-in calibration or install company color profile if provided. This ensures accurate colors for design work.',
                    concise: 'Use company color profile if available',
                    minimal: 'Set up color management'
                  }
                },
                {
                  description: 'Set up Night Shift schedule',
                  action: 'System Preferences → Displays → Night Shift → Schedule: Custom (Never)',
                  details: {
                    comprehensive: 'Disable Night Shift for consistent color work. Color temperature changes can affect design decisions.',
                    concise: 'Disable Night Shift for color consistency',
                    minimal: 'Disable Night Shift'
                  }
                }
              ]
            },
            {
              title: '2. Design-Specific Settings',
              commands: [
                {
                  description: 'Increase cursor size for precision',
                  action: 'System Preferences → Accessibility → Display → Cursor size: Large',
                  details: {
                    comprehensive: 'Helps with precision design work, especially when working with small UI elements.',
                    concise: 'Improves design precision',
                    minimal: 'Optimize cursor for design'
                  }
                },
                {
                  description: 'Configure trackpad for design',
                  action: 'System Preferences → Trackpad → Point & Click → Tracking speed: Fast, Click: Light',
                  details: {
                    comprehensive: 'Optimize for precise design movements. Fast tracking allows for quick navigation while light click reduces hand fatigue.',
                    concise: 'Optimize for precise movements',
                    minimal: 'Configure trackpad settings'
                  }
                }
              ]
            }
          ]
        },
        {
          id: 'ux-figma-setup',
          text: 'Install and configure Figma',
          category: 'Design Tools',
          baseSteps: [
            {
              title: '1. Install Figma Desktop',
              commands: [
                {
                  description: 'Download and install Figma',
                  action: 'Go to https://www.figma.com/downloads/ and download Figma for macOS',
                  details: {
                    comprehensive: 'Desktop version provides better performance than web version and includes additional features like offline access.',
                    concise: 'Desktop version has better performance',
                    minimal: 'Install desktop app'
                  }
                },
                {
                  description: 'Sign in with company account',
                  action: 'Open Figma → Sign in with your company email',
                  details: {
                    comprehensive: 'Use single sign-on if your company has it configured. This gives you access to team files and libraries.',
                    concise: 'Use SSO if available',
                    minimal: 'Sign in with company email'
                  }
                },
                {
                  description: 'Join team workspace',
                  action: 'Accept team invitation or ask your mentor to add you to the team',
                  details: {
                    comprehensive: 'You should receive an email invitation to join the team. If not, contact your mentor or team lead.',
                    concise: 'Accept team invitation',
                    minimal: 'Join team workspace'
                  }
                }
              ]
            },
            {
              title: '2. Install Essential Plugins',
              commands: [
                {
                  description: 'Install Unsplash plugin',
                  action: 'Figma → Community → Search "Unsplash" → Install',
                  details: {
                    comprehensive: 'For placeholder images in designs. Provides high-quality stock photos directly in Figma.',
                    concise: 'For placeholder images',
                    minimal: 'Install image plugin'
                  }
                },
                {
                  description: 'Install Content Reel plugin',
                  action: 'Figma → Community → Search "Content Reel" → Install',
                  details: {
                    comprehensive: 'For generating realistic text content. Helps create more realistic prototypes with proper content length.',
                    concise: 'For realistic text content',
                    minimal: 'Install content plugin'
                  }
                },
                {
                  description: 'Install Stark accessibility plugin',
                  action: 'Figma → Community → Search "Stark" → Install',
                  details: {
                    comprehensive: 'For checking color contrast and accessibility compliance. Essential for meeting WCAG guidelines.',
                    concise: 'For accessibility checking',
                    minimal: 'Install accessibility plugin'
                  }
                },
                {
                  description: 'Install company design system',
                  action: 'Ask your mentor for the team design system file link',
                  details: {
                    comprehensive: 'This contains all company components and styles. Essential for maintaining design consistency.',
                    concise: 'Contains company components',
                    minimal: 'Get design system access'
                  }
                }
              ]
            },
            {
              title: '3. Configure Figma Preferences',
              commands: [
                {
                  description: 'Set up design preferences',
                  action: 'Figma → Preferences → Set nudge amount to 8px (or company standard)',
                  details: {
                    comprehensive: 'Aligns with your design system grid. Common values are 4px, 8px, or 16px depending on your system.',
                    concise: 'Aligns with design system grid',
                    minimal: 'Set nudge amount'
                  }
                },
                {
                  description: 'Enable snap to pixel grid',
                  action: 'Figma → View → Pixel Preview (always on)',
                  details: {
                    comprehensive: 'Ensures crisp designs at actual size. Prevents blurry edges in final implementation.',
                    concise: 'Ensures crisp designs',
                    minimal: 'Enable pixel preview'
                  }
                },
                {
                  description: 'Set default font',
                  action: 'Set Inter or company brand font as default in text tool',
                  details: {
                    comprehensive: 'Saves time by using the right font by default. Ask your team about the primary brand font.',
                    concise: 'Use company brand font',
                    minimal: 'Set default font'
                  }
                }
              ]
            }
          ]
        },
        {
          id: 'ux-adobe-setup',
          text: 'Install Adobe Creative Cloud',
          category: 'Design Tools',
          baseSteps: [
            {
              title: '1. Install Creative Cloud',
              commands: [
                {
                  description: 'Download Creative Cloud installer',
                  action: 'Go to https://creativecloud.adobe.com/apps/download/creative-cloud',
                  details: {
                    comprehensive: 'Use company license if available. Check with IT department about existing Adobe licenses.',
                    concise: 'Use company license if available',
                    minimal: 'Download installer'
                  }
                },
                {
                  description: 'Sign in with company Adobe ID',
                  action: 'Use your company Adobe account or create one with company email',
                  details: {
                    comprehensive: 'Check with IT about existing company licenses. Some companies have shared licenses or specific account requirements.',
                    concise: 'Check with IT about licenses',
                    minimal: 'Sign in with company account'
                  }
                }
              ]
            },
            {
              title: '2. Install Essential Apps',
              commands: [
                {
                  description: 'Install Photoshop',
                  action: 'Creative Cloud → Apps → Photoshop → Install',
                  details: {
                    comprehensive: 'For image editing and photo manipulation. Essential for preparing assets and editing photos for designs.',
                    concise: 'For image editing',
                    minimal: 'Install Photoshop'
                  }
                },
                {
                  description: 'Install Illustrator',
                  action: 'Creative Cloud → Apps → Illustrator → Install',
                  details: {
                    comprehensive: 'For vector graphics and icon design. Better than Figma for complex illustrations and detailed icon work.',
                    concise: 'For vector graphics',
                    minimal: 'Install Illustrator'
                  }
                },
                {
                  description: 'Install After Effects (optional)',
                  action: 'Creative Cloud → Apps → After Effects → Install',
                  details: {
                    comprehensive: 'For motion graphics and animations. Only install if your role involves creating animated prototypes or marketing materials.',
                    concise: 'For motion graphics',
                    minimal: 'Install if needed'
                  }
                }
              ]
            }
          ]
        },
        {
          id: 'ux-collaboration',
          text: 'Set up collaboration tools',
          category: 'Collaboration',
          baseSteps: [
            {
              title: '1. Design Collaboration',
              commands: [
                {
                  description: 'Install Miro',
                  action: 'Download Miro app from https://miro.com/apps/',
                  details: {
                    comprehensive: 'For collaborative whiteboarding and workshops. Essential for user journey mapping and brainstorming sessions.',
                    concise: 'For whiteboarding and workshops',
                    minimal: 'Install Miro'
                  }
                },
                {
                  description: 'Join team Miro workspace',
                  action: 'Accept invitation to company Miro team',
                  details: {
                    comprehensive: 'Contains templates and existing project boards. You\'ll find user journey templates and workshop formats here.',
                    concise: 'Contains templates and boards',
                    minimal: 'Join team workspace'
                  }
                },
                {
                  description: 'Set up Notion access',
                  action: 'Join company Notion workspace for design documentation',
                  details: {
                    comprehensive: 'Where design specs and research are documented. This is your central hub for design documentation and research findings.',
                    concise: 'Central design documentation hub',
                    minimal: 'Access design docs'
                  }
                }
              ]
            }
          ]
        }
      ],
      windows: [
        {
          id: 'ux-windows-setup',
          text: 'Set up Windows for design work',
          category: 'Device Setup',
          baseSteps: [
            {
              title: '1. Display Configuration',
              commands: [
                {
                  description: 'Configure display scaling',
                  action: 'Settings → System → Display → Scale: 100% (for design accuracy)',
                  details: {
                    comprehensive: 'Higher scaling can affect design precision and how designs appear in browsers.',
                    concise: 'Affects design precision',
                    minimal: 'Set to 100%'
                  }
                },
                {
                  description: 'Set up color profile',
                  action: 'Settings → System → Display → Advanced display settings → Color management',
                  details: {
                    comprehensive: 'Install company color profile or use sRGB for consistent colors across devices.',
                    concise: 'Use company color profile',
                    minimal: 'Configure color profile'
                  }
                },
                {
                  description: 'Disable Night Light',
                  action: 'Settings → System → Display → Night light: Off',
                  details: {
                    comprehensive: 'Prevents color temperature changes during design work that could affect color decisions.',
                    concise: 'Prevents color temperature changes',
                    minimal: 'Disable Night Light'
                  }
                }
              ]
            }
          ]
        }
      ],
      linux: [
        {
          id: 'ux-linux-setup',
          text: 'Set up Linux for design work',
          category: 'Device Setup',
          baseSteps: [
            {
              title: '1. Install Design Tools',
              commands: [
                {
                  description: 'Update system packages',
                  command: 'sudo apt update && sudo apt upgrade -y',
                  details: {
                    comprehensive: 'Ensures you have the latest security updates and package versions.',
                    concise: 'Get latest updates',
                    minimal: 'Update system'
                  }
                },
                {
                  description: 'Install GIMP',
                  command: 'sudo apt install gimp',
                  details: {
                    comprehensive: 'Open-source alternative to Photoshop for image editing and photo manipulation.',
                    concise: 'Alternative to Photoshop',
                    minimal: 'Install GIMP'
                  }
                },
                {
                  description: 'Install Inkscape',
                  command: 'sudo apt install inkscape',
                  details: {
                    comprehensive: 'Vector graphics editor, alternative to Illustrator for creating icons and vector illustrations.',
                    concise: 'Alternative to Illustrator',
                    minimal: 'Install Inkscape'
                  }
                }
              ]
            }
          ]
        }
      ]
    },

    'frontend': {
      macos: [
        {
          id: 'fe-macbook-setup',
          text: 'Set up MacBook with security and development basics',
          category: 'Device Setup',
          baseSteps: [
            {
              title: '1. Initial Setup and Security',
              commands: [
                {
                  description: 'Enable FileVault (disk encryption)',
                  action: 'Go to System Preferences → Security & Privacy → FileVault → Turn On FileVault',
                  details: {
                    comprehensive: 'This will encrypt your entire disk. Save the recovery key safely! Essential for protecting company data.',
                    concise: 'Save recovery key safely',
                    minimal: 'Enable disk encryption'
                  }
                },
                {
                  description: 'Enable Gatekeeper',
                  action: 'Go to System Preferences → Security & Privacy → General → Allow apps downloaded from: App Store and identified developers',
                  details: {
                    comprehensive: 'Prevents malicious software from running. Only allows trusted applications.',
                    concise: 'Prevents malicious software',
                    minimal: 'Enable Gatekeeper'
                  }
                },
                {
                  description: 'Set up automatic lock',
                  action: 'Go to System Preferences → Security & Privacy → General → Require password: immediately',
                  details: {
                    comprehensive: 'Locks your computer immediately when you step away, protecting company data.',
                    concise: 'Auto-lock for security',
                    minimal: 'Enable auto-lock'
                  }
                }
              ]
            }
          ]
        },
        {
          id: 'fe-homebrew-install',
          text: 'Install Homebrew package manager',
          category: 'Development Environment',
          baseSteps: [
            {
              title: '1. Install Homebrew',
              commands: [
                {
                  description: 'Open Terminal and run the Homebrew installation script',
                  command: '/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"',
                  details: {
                    comprehensive: 'This will download and install Homebrew. Enter your password when prompted. Essential package manager for macOS development.',
                    concise: 'Enter password when prompted',
                    minimal: 'Run installation script'
                  }
                },
                {
                  description: 'Add Homebrew to your PATH (if on Apple Silicon Mac)',
                  command: 'echo \'export PATH="/opt/homebrew/bin:$PATH"\' >> ~/.zshrc',
                  details: {
                    comprehensive: 'This ensures Homebrew commands are available in your terminal. Required for Apple Silicon Macs.',
                    concise: 'Required for Apple Silicon Macs',
                    minimal: 'Add to PATH'
                  }
                },
                {
                  description: 'Reload your shell configuration',
                  command: 'source ~/.zshrc',
                  details: {
                    comprehensive: 'Applies the PATH changes immediately without restarting terminal.',
                    concise: 'Applies PATH changes',
                    minimal: 'Reload shell'
                  }
                },
                {
                  description: 'Verify Homebrew installation',
                  command: 'brew --version',
                  expectedOutput: 'Homebrew 4.x.x',
                  details: {
                    comprehensive: 'Should show Homebrew version. If command not found, restart terminal and try again.',
                    concise: 'Should show version',
                    minimal: 'Verify installation'
                  }
                }
              ]
            }
          ]
        },
        {
          id: 'fe-node-installation',
          text: 'Install Node.js and npm',
          category: 'Development Environment',
          baseSteps: [
            {
              title: '1. Install Node.js via Homebrew',
              commands: [
                {
                  description: 'Install the latest LTS version of Node.js',
                  command: 'brew install node',
                  details: {
                    comprehensive: 'This installs both Node.js and npm. LTS version ensures stability for production work.',
                    concise: 'Installs Node.js and npm',
                    minimal: 'Install Node.js'
                  }
                },
                {
                  description: 'Verify Node.js installation',
                  command: 'node --version',
                  expectedOutput: 'v18.x.x or v20.x.x',
                  details: {
                    comprehensive: 'Should show Node.js version. Current LTS versions are 18.x or 20.x.',
                    concise: 'Should show LTS version',
                    minimal: 'Check version'
                  }
                },
                {
                  description: 'Verify npm installation',
                  command: 'npm --version',
                  expectedOutput: '9.x.x or 10.x.x',
                  details: {
                    comprehensive: 'npm comes bundled with Node.js. Version should be 9.x or higher.',
                    concise: 'Comes with Node.js',
                    minimal: 'Check npm version'
                  }
                }
              ]
            },
            {
              title: '2. Configure npm',
              commands: [
                {
                  description: 'Set your npm registry (if using private registry)',
                  command: 'npm config set registry https://registry.npmjs.org/',
                  details: {
                    comprehensive: 'Replace with your company registry if applicable. Some companies use private npm registries.',
                    concise: 'Use company registry if applicable',
                    minimal: 'Set registry'
                  }
                },
                {
                  description: 'Set npm author info',
                  command: 'npm config set init.author.name "Your Name"',
                  details: {
                    comprehensive: 'Sets default author name for new packages. Use your full name.',
                    concise: 'Use your full name',
                    minimal: 'Set author name'
                  }
                },
                {
                  description: 'Set npm author email',
                  command: 'npm config set init.author.email "your.email@company.com"',
                  details: {
                    comprehensive: 'Use your company email address for package authorship.',
                    concise: 'Use company email',
                    minimal: 'Set author email'
                  }
                },
                {
                  description: 'Install global packages',
                  command: 'npm install -g create-react-app typescript eslint prettier',
                  details: {
                    comprehensive: 'Essential global tools for React development. These provide project scaffolding and code quality tools.',
                    concise: 'Essential React development tools',
                    minimal: 'Install global tools'
                  }
                }
              ]
            }
          ]
        },
        {
          id: 'fe-vscode-setup',
          text: 'Install and configure VS Code',
          category: 'Development Tools',
          baseSteps: [
            {
              title: '1. Install VS Code',
              commands: [
                {
                  description: 'Install VS Code via Homebrew',
                  command: 'brew install --cask visual-studio-code',
                  details: {
                    comprehensive: 'This installs VS Code as a GUI application. Most popular code editor for frontend development.',
                    concise: 'Popular frontend code editor',
                    minimal: 'Install VS Code'
                  }
                },
                {
                  description: 'Enable code command in terminal',
                  action: 'Open VS Code → Command Palette (Cmd+Shift+P) → Type "Shell Command: Install \'code\' command in PATH"',
                  details: {
                    comprehensive: 'Allows you to open files and directories in VS Code from terminal using `code` command.',
                    concise: 'Enables terminal integration',
                    minimal: 'Enable terminal command'
                  }
                },
                {
                  description: 'Verify installation',
                  command: 'code --version',
                  expectedOutput: 'Version number and commit hash',
                  details: {
                    comprehensive: 'Should display version number and commit hash. If not found, restart terminal.',
                    concise: 'Should show version info',
                    minimal: 'Check installation'
                  }
                }
              ]
            },
            {
              title: '2. Install Essential Extensions',
              commands: [
                {
                  description: 'Install ES7+ React/Redux/React-Native snippets',
                  command: 'code --install-extension dsznajder.es7-react-js-snippets',
                  details: {
                    comprehensive: 'Provides helpful code snippets for React development like rfc, rafc, etc.',
                    concise: 'React code snippets',
                    minimal: 'React snippets'
                  }
                },
                {
                  description: 'Install Prettier Code Formatter',
                  command: 'code --install-extension esbenp.prettier-vscode',
                  details: {
                    comprehensive: 'Automatically formats your code to maintain consistent style across the team.',
                    concise: 'Code formatting',
                    minimal: 'Install Prettier'
                  }
                },
                {
                  description: 'Install ESLint',
                  command: 'code --install-extension dbaeumer.vscode-eslint',
                  details: {
                    comprehensive: 'Identifies and fixes JavaScript code quality issues and potential bugs.',
                    concise: 'Code quality checking',
                    minimal: 'Install ESLint'
                  }
                },
                {
                  description: 'Install Auto Rename Tag',
                  command: 'code --install-extension formulahendry.auto-rename-tag',
                  details: {
                    comprehensive: 'Automatically renames paired HTML/JSX tags when you edit one.',
                    concise: 'Auto-renames paired tags',
                    minimal: 'Tag auto-rename'
                  }
                },
                {
                  description: 'Install GitLens',
                  command: 'code --install-extension eamodio.gitlens',
                  details: {
                    comprehensive: 'Enhances Git capabilities with blame annotations, commit history, and repository insights.',
                    concise: 'Enhanced Git features',
                    minimal: 'Install GitLens'
                  }
                },
                {
                  description: 'Install Tailwind CSS IntelliSense',
                  command: 'code --install-extension bradlc.vscode-tailwindcss',
                  details: {
                    comprehensive: 'Provides autocomplete, syntax highlighting, and linting for Tailwind CSS classes.',
                    concise: 'Tailwind CSS support',
                    minimal: 'Tailwind extension'
                  }
                }
              ]
            }
          ]
        }
      ]
    }
  };

  // Get steps with experience-appropriate detail levels
  const getStepsWithDetails = (baseSteps, experience) => {
    const detailLevel = getDetailLevel(experience);
    
    return baseSteps.map(step => ({
      ...step,
      details: {
        overview: step.details?.overview || '',
        steps: step.baseSteps.map(stepGroup => ({
          ...stepGroup,
          commands: stepGroup.commands.map(cmd => ({
            ...cmd,
            note: cmd.details?.[detailLevel] || cmd.note || ''
          }))
        }))
      }
    }));
  };

  const currentRole = roleConfigs[profile.role];
  const baseSteps = universalSteps[profile.role]?.[profile.os] || [];
  const currentChecklist = getStepsWithDetails(baseSteps, profile.experience);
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
            <div className="bg-green-50 border border-green-200 p-3 rounded text-sm mb-2">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-green-900">Expected: {expectedOutput}</span>
              </div>
            </div>
          )}
          {note && (
            <p className="text-sm text-gray-600 mt-2">{note}</p>
          )}
        </div>
      </div>
    </div>
  );

  if (!profile.role) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Select Your Role</h3>
          <p className="text-gray-600">Choose your role to see a detailed onboarding checklist</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          {Object.entries(roleConfigs).map(([roleKey, role]) => {
            const IconComponent = getIconComponent(role.icon);
            const colors = {
              blue: 'bg-blue-500 text-white',
              green: 'bg-green-500 text-white', 
              purple: 'bg-purple-500 text-white',
              orange: 'bg-orange-500 text-white',
              red: 'bg-red-500 text-white',
              indigo: 'bg-indigo-500 text-white',
              pink: 'bg-pink-500 text-white',
              teal: 'bg-teal-500 text-white',
              yellow: 'bg-yellow-500 text-white',
              gray: 'bg-gray-500 text-white'
            };
            
            return (
              <button
                key={roleKey}
                onClick={() => setProfile(prev => ({ ...prev, role: roleKey }))}
                className={`p-6 rounded-lg text-left transition-all duration-200 hover:scale-105 ${colors[role.color] || colors.blue}`}
              >
                <IconComponent className="w-8 h-8 mb-3" />
                <h3 className="font-semibold text-lg mb-2">{role.title}</h3>
                <p className="text-sm opacity-90">{role.description}</p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setProfile(prev => ({ ...prev, role: '' }))}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            ← Back to Role Selection
          </button>
          
          <div className="flex space-x-2">
            <button
              onClick={handleDownloadCheatSheet}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Cheat Sheet</span>
            </button>
            <button
              onClick={handleDownloadCommandsOnly}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Commands Only</span>
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-4 mb-6">
          {currentRole && (
            <>
              {(() => {
                const IconComponent = getIconComponent(currentRole.icon);
                const colors = {
                  blue: 'bg-blue-500',
                  green: 'bg-green-500', 
                  purple: 'bg-purple-500',
                  orange: 'bg-orange-500',
                  red: 'bg-red-500',
                  indigo: 'bg-indigo-500',
                  pink: 'bg-pink-500',
                  teal: 'bg-teal-500',
                  yellow: 'bg-yellow-500',
                  gray: 'bg-gray-500'
                };
                
                return (
                  <div className={`p-3 rounded-lg ${colors[currentRole.color] || colors.blue} text-white`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                );
              })()}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{currentRole.title} Onboarding</h1>
                <p className="text-gray-600">{currentRole.description}</p>
              </div>
            </>
          )}
        </div>

        {/* Profile Configuration */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
            <select
              value={profile.experience}
              onChange={(e) => setProfile(prev => ({ ...prev, experience: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="junior">Junior</option>
              <option value="mid">Mid-level</option>
              <option value="senior">Senior</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Operating System</label>
            <select
              value={profile.os}
              onChange={(e) => setProfile(prev => ({ ...prev, os: e.target.value }))}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
            <span className="text-sm text-gray-600">{progress}% Complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-6">
        {categories.map(category => {
          const categoryItems = currentChecklist.filter(item => item.category === category);
          const categoryProgress = getProgress(categoryItems);
          
          return (
            <div key={category} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-600">{categoryProgress}%</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${categoryProgress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="divide-y divide-gray-200">
                {categoryItems.map(item => (
                  <div key={item.id} className="p-6">
                    <div className="flex items-start space-x-4">
                      <button
                        onClick={() => handleCheck(item.id)}
                        className="mt-1 flex-shrink-0"
                      >
                        {checkedItems.has(item.id) ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-400 hover:text-gray-600" />
                        )}
                      </button>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className={`text-lg font-medium ${checkedItems.has(item.id) ? 'text-green-700 line-through' : 'text-gray-900'}`}>
                            {item.text}
                          </h4>
                          <button
                            onClick={() => toggleExpanded(item.id)}
                            className="ml-4 p-1 hover:bg-gray-100 rounded"
                          >
                            {expandedItems.has(item.id) ? (
                              <ChevronDown className="w-5 h-5 text-gray-500" />
                            ) : (
                              <ChevronRight className="w-5 h-5 text-gray-500" />
                            )}
                          </button>
                        </div>
                        
                        {expandedItems.has(item.id) && item.details && (
                          <div className="mt-4 space-y-4">
                            {item.details.overview && (
                              <p className="text-gray-700 bg-blue-50 p-3 rounded-lg border-l-4 border-blue-400">
                                {item.details.overview}
                              </p>
                            )}
                            
                            {item.details.steps?.map((step, stepIndex) => (
                              <div key={stepIndex} className="space-y-3">
                                <h5 className="font-semibold text-gray-800 border-b border-gray-200 pb-2">
                                  {step.title}
                                </h5>
                                <div className="space-y-3">
                                  {step.commands?.map((cmd, cmdIndex) => (
                                    <CommandBlock key={cmdIndex} {...cmd} />
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Completion Message */}
      {progress === 100 && (
        <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6 text-center">
          <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-green-900 mb-2">Congratulations!</h3>
          <p className="text-green-700">You've completed your {currentRole?.title} onboarding checklist!</p>
        </div>
      )}
    </div>
  );
};

export default DetailedOnboardingChecklist;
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

  // Get steps with experience-appropriate detail levels
  const getStepsWithDetails = (baseSteps, experience) => {
    const detailLevel = getDetailLevel(experience);
    
    return baseSteps.map(step => ({
      ...step,
      details: {
        overview: step.details?.overview || '',
        steps: step.baseSteps.map(stepGroup => ({
          ...stepGroup,
          commands: stepGroup.commands.map(cmd => ({
            ...cmd,
            note: cmd.details?.[detailLevel] || cmd.note || ''
          }))
        }))
      }
    }));
  };

  const currentRole = roleConfigs[profile.role];
  const baseSteps = universalSteps[profile.role]?.[profile.os] || [];
  const currentChecklist = getStepsWithDetails(baseSteps, profile.experience);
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
                <p><strong>Tip:</strong> Download the cheat sheet to have all commands and instructions available offline during your setup process.</p>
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