import React, { useState } from 'react';
import { CheckCircle, Circle, Monitor, Smartphone, Laptop, User, Award, Star } from 'lucide-react';

const UXDesignerChecklist = () => {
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
        { id: 'macbook-setup', text: 'Receive pre-configured MacBook, Apple ID, SSO invitation', category: 'Device Setup' },
        { id: 'security-basic', text: 'Enable FileVault and Gatekeeper', category: 'Security' },
        { id: 'mentor-walkthrough', text: 'Walkthrough with assigned mentor', category: 'Mentorship' },
        { id: 'design-tools', text: 'Install Figma, Sketch, Adobe Creative Cloud, ProtoPie', category: 'Tools' },
        { id: 'communication', text: 'Join Slack/Teams channels and design rituals', category: 'Communication' },
        { id: 'documentation', text: 'Access onboarding docs; pair with mentor for shadowing', category: 'Documentation' },
        { id: 'workspace', text: 'Join Google Drive/Notion workspace', category: 'Collaboration' },
        { id: 'security-training', text: 'Complete security training and configure 2FA', category: 'Security' },
        { id: 'first-tasks', text: 'Start with assigned prototyping/feedback tasks', category: 'Getting Started' }
      ],
      windows: [
        { id: 'windows-setup', text: 'Receive configured laptop, SSO/Active Directory logins', category: 'Device Setup' },
        { id: 'security-windows', text: 'Enable BitLocker, Windows Defender', category: 'Security' },
        { id: 'design-tools-win', text: 'Install Figma, Adobe XD, Axure RP, ProtoPie', category: 'Tools' },
        { id: 'teams-setup', text: 'Join Microsoft Teams, email lists, design onboarding groups', category: 'Communication' },
        { id: 'onedrive-access', text: 'Access onboarding/mentorship folders (OneDrive, Notion)', category: 'Documentation' },
        { id: 'security-2fa', text: 'Complete security training, set 2FA', category: 'Security' },
        { id: 'workshops', text: 'Participate in onboarding workshops, feedback sessions', category: 'Getting Started' }
      ],
      linux: [
        { id: 'linux-setup', text: 'Issue Linux laptop (pre-encrypted home, ufw/firewall on)', category: 'Device Setup' },
        { id: 'ssh-config', text: 'Configure SSH keys, dotfiles (e.g., .vimrc, .bashrc)', category: 'Configuration' },
        { id: 'foss-tools', text: 'Figma web, GIMP, Inkscape installed', category: 'Tools' },
        { id: 'notion-access', text: 'Access onboarding docs in Notion', category: 'Documentation' },
        { id: 'foss-workspace', text: 'Join open-source prototyping workspace, communication channel (Mattermost/Slack)', category: 'Communication' },
        { id: 'security-modules', text: 'Complete security/privacy modules', category: 'Security' },
        { id: 'mentorship-pairing', text: 'Participate in mentorship pairing, feedback loops', category: 'Mentorship' }
      ]
    },
    mid: {
      macos: [
        { id: 'feature-ownership', text: 'Take ownership of features/screens', category: 'Responsibility' },
        { id: 'plugin-access', text: 'Install plugins/custom scripts with elevated privileges', category: 'Tools' },
        { id: 'lead-brainstorms', text: 'Lead brainstorming sessions', category: 'Leadership' },
        { id: 'advanced-integrations', text: 'Configure advanced integrations (Zeplin, Storybook, API tokens)', category: 'Tools' },
        { id: 'workflow-automation', text: 'Set up personal workflow automations', category: 'Optimization' },
        { id: 'cross-functional', text: 'Lead cross-functional design initiatives', category: 'Leadership' }
      ],
      windows: [
        { id: 'feature-ownership-win', text: 'Take ownership of features/screens', category: 'Responsibility' },
        { id: 'advanced-tools-win', text: 'Install advanced design tools and plugins', category: 'Tools' },
        { id: 'team-leadership', text: 'Lead design team initiatives', category: 'Leadership' },
        { id: 'workflow-optimization', text: 'Optimize team workflows and processes', category: 'Optimization' }
      ],
      linux: [
        { id: 'foss-leadership', text: 'Lead open-source design initiatives', category: 'Leadership' },
        { id: 'advanced-foss', text: 'Master advanced FOSS design tools', category: 'Tools' },
        { id: 'community-building', text: 'Build design community within organization', category: 'Leadership' }
      ]
    },
    senior: {
      macos: [
        { id: 'design-systems', text: 'Own design systems and processes', category: 'Ownership' },
        { id: 'admin-privileges', text: 'Full admin privileges for design tools', category: 'Access' },
        { id: 'run-critiques', text: 'Run design critiques and strategic sessions', category: 'Leadership' },
        { id: 'enterprise-integrations', text: 'Set up enterprise-level integrations', category: 'Tools' },
        { id: 'automation-leadership', text: 'Lead workflow automation initiatives', category: 'Strategy' },
        { id: 'mentor-onboarding', text: 'Responsible for onboarding and mentoring juniors', category: 'Mentorship' },
        { id: 'strategic-planning', text: 'Drive strategic design planning and vision', category: 'Strategy' }
      ],
      windows: [
        { id: 'system-ownership-win', text: 'Own design systems and enterprise processes', category: 'Ownership' },
        { id: 'strategic-leadership-win', text: 'Lead strategic design initiatives', category: 'Strategy' },
        { id: 'enterprise-setup-win', text: 'Configure enterprise-level design infrastructure', category: 'Tools' }
      ],
      linux: [
        { id: 'foss-strategy', text: 'Drive open-source design strategy', category: 'Strategy' },
        { id: 'technical-leadership', text: 'Provide technical design leadership', category: 'Leadership' },
        { id: 'innovation-lab', text: 'Lead design innovation and experimentation', category: 'Innovation' }
      ]
    }
  };

  const currentChecklist = checklists[profile.experience]?.[profile.os] || [];
  const progress = getProgress(currentChecklist);

  const getOSIcon = (os) => {
    switch(os) {
      case 'macos': return <Monitor className="w-4 h-4" />;
      case 'windows': return <Laptop className="w-4 h-4" />;
      case 'linux': return <Smartphone className="w-4 h-4" />;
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
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">UX Designer Onboarding</h1>
              <p className="text-gray-600 mt-1">Complete your personalized onboarding checklist</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-600">{progress}%</div>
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Profile Summary */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              {getExperienceIcon(profile.experience)}
              <span className="capitalize">{profile.experience} Level</span>
            </div>
            <div className="flex items-center space-x-1">
              {getOSIcon(profile.os)}
              <span className="capitalize">{profile.os}</span>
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
                    <span className="text-sm font-medium text-purple-600">{categoryProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-purple-500 h-2 rounded-full transition-all duration-300"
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
                              ? 'bg-purple-50 border-purple-200' 
                              : 'bg-white border-gray-200 hover:border-purple-200'
                          }`}
                          onClick={() => handleCheck(item.id)}
                        >
                          <div className="flex-shrink-0 mt-0.5">
                            {isChecked ? (
                              <CheckCircle className="w-5 h-5 text-purple-600" />
                            ) : (
                              <Circle className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${isChecked ? 'text-purple-900 line-through' : 'text-gray-900'}`}>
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

        {/* Completion Message */}
        {progress === 100 && (
          <div className="mt-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">🎉 Congratulations!</h2>
            <p className="text-lg">You've completed your UX Designer onboarding checklist!</p>
            <p className="text-sm mt-2 opacity-90">Welcome to the team, {profile.name || 'new team member'}!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UXDesignerChecklist;