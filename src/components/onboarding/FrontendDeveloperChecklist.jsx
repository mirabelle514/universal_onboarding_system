import React, { useState } from 'react';
import { CheckCircle, Circle, Monitor, Laptop, Smartphone, User, Award, Star, Code, Terminal, GitBranch } from 'lucide-react';

const FrontendDeveloperChecklist = () => {
  const [profile, setProfile] = useState({
    experience: 'junior',
    os: 'macos',
    name: ''
  });
  
  const [checkedItems, setCheckedItems] = useState(new Set());

  const handleCheck = (itemId) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(itemId)) {
      newChecked.delete(itemId);
    } else {
      newChecked.add(itemId);
    }
    setCheckedItems(newChecked);
  };

  const getProgress = (items) => {
    const totalItems = items.length;
    const completedItems = items.filter(item => checkedItems.has(item.id)).length;
    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  };

  const checklists = {
    junior: {
      macos: [
        { id: 'macbook-dev-setup', text: 'Receive MacBook, setup MDM, FileVault', category: 'Device Setup' },
        { id: 'dev-tools-mac', text: 'Configure VS Code, GitHub Desktop, Docker', category: 'Development Tools' },
        { id: 'repo-access', text: 'Onboard to code repo (GitHub/GitLab), receive team permissions', category: 'Code Repository' },
        { id: 'communication-dev', text: 'Join dev Slack/Teams, weekly standup invites', category: 'Communication' },
        { id: 'documentation-access', text: 'Access Notion/Wiki for coding standards', category: 'Documentation' },
        { id: 'hello-world', text: 'Running "hello world" builds and pair programming sessions', category: 'Getting Started' },
        { id: 'security-dev', text: 'Complete security onboarding, set 2FA', category: 'Security' },
        { id: 'homebrew-setup', text: 'Install Homebrew and essential CLI tools', category: 'Development Environment' },
        { id: 'node-setup', text: 'Install Node.js, npm, and configure package managers', category: 'Development Environment' },
        { id: 'git-config', text: 'Configure Git with SSH keys and commit signing', category: 'Version Control' }
      ],
      windows: [
        { id: 'windows-dev-setup', text: 'Win laptop, AD, BitLocker, install VS Code, Docker, GitHub', category: 'Device Setup' },
        { id: 'wsl-config', text: 'WSL configuration if needed', category: 'Development Environment' },
        { id: 'project-boards', text: 'Join project Boards (Azure DevOps/Jira)', category: 'Project Management' },
        { id: 'dev-communication', text: 'Setup dev communication and Kanban access', category: 'Communication' },
        { id: 'codebase-access', text: 'Access codebase and coding guidelines', category: 'Code Repository' },
        { id: 'chocolatey-setup', text: 'Install Chocolatey package manager', category: 'Development Environment' },
        { id: 'windows-terminal', text: 'Configure Windows Terminal and PowerShell', category: 'Development Environment' },
        { id: 'nodejs-windows', text: 'Install Node.js and configure development environment', category: 'Development Environment' }
      ],
      linux: [
        { id: 'linux-dev-setup', text: 'Linux workstation, full-disk encryption, ufw enabled', category: 'Device Setup' },
        { id: 'dev-tools-linux', text: 'Install VS Code, Git, Vim, Docker', category: 'Development Tools' },
        { id: 'ssh-repo-access', text: 'SSH key-based access to code repos', category: 'Code Repository' },
        { id: 'matrix-slack', text: 'Join Matrix/Slack dev threads', category: 'Communication' },
        { id: 'clone-starter', text: 'Pre-clone starter code, access Wiki', category: 'Getting Started' },
        { id: 'package-manager', text: 'Configure package manager (apt, yum, pacman)', category: 'Development Environment' },
        { id: 'terminal-setup', text: 'Configure Zsh, Oh My Zsh, and terminal environment', category: 'Development Environment' },
        { id: 'nodejs-linux', text: 'Install Node.js via package manager or nvm', category: 'Development Environment' }
      ]
    },
    mid: {
      macos: [
        { id: 'independent-pushes', text: 'Independent code pushes, module ownership', category: 'Code Ownership' },
        { id: 'local-ci-build', text: 'Setup local/CI build for owned modules', category: 'Build Systems' },
        { id: 'integration-access', text: 'Integration/plugin access', category: 'Advanced Tools' },
        { id: 'advanced-debugging', text: 'Master advanced debugging and performance tools', category: 'Development Skills' },
        { id: 'testing-frameworks', text: 'Lead testing strategy and framework setup', category: 'Quality Assurance' },
        { id: 'code-review-lead', text: 'Lead code reviews and mentor junior developers', category: 'Leadership' },
        { id: 'architecture-input', text: 'Provide input on system architecture decisions', category: 'Architecture' }
      ],
      windows: [
        { id: 'module-ownership-win', text: 'Take ownership of key modules and features', category: 'Code Ownership' },
        { id: 'advanced-windows-dev', text: 'Master advanced Windows development workflows', category: 'Development Skills' },
        { id: 'ci-cd-windows', text: 'Configure CI/CD pipelines for Windows environment', category: 'Build Systems' },
        { id: 'performance-optimization', text: 'Lead performance optimization initiatives', category: 'Optimization' }
      ],
      linux: [
        { id: 'linux-expertise', text: 'Become Linux development environment expert', category: 'Development Skills' },
        { id: 'container-orchestration', text: 'Master container orchestration and deployment', category: 'DevOps' },
        { id: 'opensource-contribution', text: 'Contribute to open-source projects and tools', category: 'Community' }
      ]
    },
    senior: {
      macos: [
        { id: 'repo-admin', text: 'Repo admin/setup CI pipelines', category: 'Infrastructure' },
        { id: 'system-architecture', text: 'Full system, release, and access management', category: 'Architecture' },
        { id: 'mentor-juniors', text: 'Mentor juniors, run code reviews', category: 'Mentorship' },
        { id: 'technical-strategy', text: 'Drive technical strategy and architectural decisions', category: 'Strategy' },
        { id: 'platform-architecture', text: 'Design and implement platform architecture', category: 'Architecture' },
        { id: 'team-leadership', text: 'Lead technical teams and cross-functional initiatives', category: 'Leadership' },
        { id: 'innovation-leadership', text: 'Drive innovation and technical excellence', category: 'Innovation' }
      ],
      windows: [
        { id: 'enterprise-architecture', text: 'Lead enterprise-level architecture decisions', category: 'Architecture' },
        { id: 'platform-strategy', text: 'Drive platform strategy and technical vision', category: 'Strategy' },
        { id: 'technical-leadership-win', text: 'Provide technical leadership across organization', category: 'Leadership' }
      ],
      linux: [
        { id: 'opensource-leadership', text: 'Lead open-source initiatives and community building', category: 'Community' },
        { id: 'infrastructure-architecture', text: 'Design large-scale infrastructure solutions', category: 'Architecture' },
        { id: 'technical-evangelism', text: 'Drive technical evangelism and best practices', category: 'Leadership' }
      ]
    }
  };

  const currentChecklist = checklists[profile.experience]?.[profile.os] || [];
  const progress = getProgress(currentChecklist);

  const getOSIcon = (os) => {
    switch(os) {
      case 'macos': return <Monitor className="w-4 h-4" />;
      case 'windows': return <Laptop className="w-4 h-4" />;
      case 'linux': return <Terminal className="w-4 h-4" />;
      default: return <Monitor className="w-4 h-4" />;
    }
  };

  const getExperienceIcon = (exp) => {
    switch(exp) {
      case 'junior': return <User className="w-4 h-4" />;
      case 'mid': return <Award className="w-4 h-4" />;
      case 'senior': return <Star className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  const categories = [...new Set(currentChecklist.map(item => item.category))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Code className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Frontend Developer Onboarding</h1>
                <p className="text-gray-600 mt-1">Set up your development environment and join the team</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{progress}%</div>
              <div className="text-sm text-gray-500">Complete</div>
            </div>
          </div>

          {/* Profile Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
              <select
                value={profile.experience}
                onChange={(e) => setProfile(prev => ({ ...prev, experience: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Profile Summary */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              {getExperienceIcon(profile.experience)}
              <span className="capitalize">{profile.experience} Developer</span>
            </div>
            <div className="flex items-center space-x-1">
              {getOSIcon(profile.os)}
              <span className="capitalize">{profile.os}</span>
            </div>
            <div className="flex items-center space-x-1">
              <GitBranch className="w-4 h-4" />
              <span>Frontend Track</span>
            </div>
            {profile.name && (
              <div className="flex items-center space-x-1">
                <User className="w-4 h-4" />
                <span>{profile.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-6">
          {categories.map((category) => {
            const categoryItems = currentChecklist.filter(item => item.category === category);
            const categoryProgress = getProgress(categoryItems);
            
            return (
              <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-4 bg-gray-50 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                    <span className="text-sm font-medium text-blue-600">{categoryProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${categoryProgress}%` }}
                    />
                  </div>
                </div>
                <div className="p-4">
                  <div className="space-y-3">
                    {categoryItems.map((item) => {
                      const isChecked = checkedItems.has(item.id);
                      return (
                        <div
                          key={item.id}
                          className={`flex items-start space-x-3 p-3 rounded-lg border transition-all cursor-pointer ${
                            isChecked 
                              ? 'bg-blue-50 border-blue-200' 
                              : 'bg-white border-gray-200 hover:border-blue-200'
                          }`}
                          onClick={() => handleCheck(item.id)}
                        >
                          <div className="flex-shrink-0 mt-0.5">
                            {isChecked ? (
                              <CheckCircle className="w-5 h-5 text-blue-600" />
                            ) : (
                              <Circle className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${isChecked ? 'text-blue-900 line-through' : 'text-gray-900'}`}>
                              {item.text}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Links */}
        <div className="mt-6 bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Developer Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">Code Standards</h4>
              <p className="text-sm text-blue-700">ESLint, Prettier, and team coding guidelines</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">Development Workflow</h4>
              <p className="text-sm text-blue-700">Git flow, PR process, and deployment procedures</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-900 mb-2">Team Documentation</h4>
              <p className="text-sm text-blue-700">API docs, component library, and team wiki</p>
            </div>
          </div>
        </div>

        {/* Completion Message */}
        {progress === 100 && (
          <div className="mt-6 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">🚀 Welcome to the Dev Team!</h2>
            <p className="text-lg">You've completed your Frontend Developer onboarding!</p>
            <p className="text-sm mt-2 opacity-90">Ready to ship some code, {profile.name || 'new developer'}?</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FrontendDeveloperChecklist;