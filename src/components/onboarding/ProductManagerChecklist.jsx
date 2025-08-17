import React, { useState } from 'react';
import { CheckCircle, Circle, Monitor, Laptop, Smartphone, User, Award, Star, BarChart3, Target, Users } from 'lucide-react';

const ProductManagerChecklist = () => {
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
        { id: 'device-sso-mac', text: 'Device, SSO/2FA provisioning', category: 'Device Setup' },
        { id: 'product-tools-mac', text: 'Jira, Miro, Trello accounts setup', category: 'Product Tools' },
        { id: 'requirements-access', text: 'Access product requirement docs', category: 'Documentation' },
        { id: 'team-communication', text: 'Join team communication channels (Teams, Slack)', category: 'Communication' },
        { id: 'mentor-intro', text: 'Intro meeting with product mentor', category: 'Mentorship' },
        { id: 'onboarding-materials', text: 'Review onboarding videos and documentation', category: 'Learning' },
        { id: 'user-story-training', text: 'Start with assisting on requirement gathering/user story writing', category: 'Getting Started' },
        { id: 'analytics-basics', text: 'Set up Google Analytics and basic metrics access', category: 'Analytics' },
        { id: 'stakeholder-mapping', text: 'Learn about key stakeholders and their roles', category: 'Stakeholder Management' },
        { id: 'product-overview', text: 'Complete product overview and market positioning training', category: 'Product Knowledge' }
      ],
      windows: [
        { id: 'device-sso-win', text: 'Device, SSO/2FA provisioning for Windows', category: 'Device Setup' },
        { id: 'product-tools-win', text: 'Install Jira, Microsoft Project, Teams integration', category: 'Product Tools' },
        { id: 'sharepoint-access', text: 'Access SharePoint/OneDrive product documentation', category: 'Documentation' },
        { id: 'teams-setup', text: 'Configure Microsoft Teams for cross-functional collaboration', category: 'Communication' },
        { id: 'mentor-intro-win', text: 'Schedule introduction with product mentor', category: 'Mentorship' },
        { id: 'training-modules', text: 'Complete Windows-based training modules', category: 'Learning' },
        { id: 'requirements-training', text: 'Begin requirement gathering and story writing exercises', category: 'Getting Started' }
      ],
      linux: [
        { id: 'device-sso-linux', text: 'Linux device setup with SSO/2FA', category: 'Device Setup' },
        { id: 'opensource-tools', text: 'Set up open-source product management tools', category: 'Product Tools' },
        { id: 'documentation-linux', text: 'Access product docs via web-based platforms', category: 'Documentation' },
        { id: 'communication-linux', text: 'Join Matrix/Slack channels for team communication', category: 'Communication' },
        { id: 'mentor-pairing', text: 'Pair with product mentor for Linux workflow', category: 'Mentorship' },
        { id: 'learning-path', text: 'Follow Linux-friendly learning path for PM skills', category: 'Learning' },
        { id: 'agile-basics', text: 'Start with basic agile and scrum participation', category: 'Getting Started' }
      ]
    },
    mid: {
      macos: [
        { id: 'jira-admin-mac', text: 'Additional permissions in Jira/Trello/Miro (project admin, reporting)', category: 'Advanced Access' },
        { id: 'sprint-management', text: 'Manage sprints/planning sessions', category: 'Project Management' },
        { id: 'analytics-advanced', text: 'Set up advanced analytics and reporting dashboards', category: 'Analytics' },
        { id: 'stakeholder-leadership', text: 'Lead stakeholder meetings and requirement sessions', category: 'Leadership' },
        { id: 'roadmap-planning', text: 'Contribute to product roadmap planning and prioritization', category: 'Strategic Planning' },
        { id: 'cross-functional-lead', text: 'Lead cross-functional product initiatives', category: 'Leadership' },
        { id: 'user-research-coord', text: 'Coordinate user research and feedback sessions', category: 'User Research' }
      ],
      windows: [
        { id: 'advanced-tools-win', text: 'Access advanced Microsoft Project and Power BI', category: 'Advanced Tools' },
        { id: 'stakeholder-mgmt-win', text: 'Manage complex stakeholder relationships', category: 'Stakeholder Management' },
        { id: 'roadmap-ownership', text: 'Take ownership of feature roadmaps', category: 'Strategic Planning' }
      ],
      linux: [
        { id: 'opensource-leadership', text: 'Lead open-source product initiatives', category: 'Leadership' },
        { id: 'community-building', text: 'Build product community and user feedback loops', category: 'Community' },
        { id: 'data-analysis-linux', text: 'Master data analysis with Linux-native tools', category: 'Analytics' }
      ]
    },
    senior: {
      macos: [
        { id: 'roadmap-ownership-senior', text: 'Build/own product roadmaps, analytics integration', category: 'Strategic Ownership' },
        { id: 'cross-team-access', text: 'Cross-team access and strategic tool configuration', category: 'Advanced Access' },
        { id: 'product-onboarding-lead', text: 'Lead product onboarding for others', category: 'Leadership' },
        { id: 'business-strategy', text: 'Drive business strategy and product vision', category: 'Strategy' },
        { id: 'executive-reporting', text: 'Create executive-level reports and presentations', category: 'Executive Communication' },
        { id: 'market-analysis', text: 'Lead competitive analysis and market research', category: 'Market Research' },
        { id: 'product-metrics', text: 'Define and own key product metrics and KPIs', category: 'Metrics & KPIs' },
        { id: 'team-development', text: 'Mentor and develop junior product managers', category: 'Team Development' }
      ],
      windows: [
        { id: 'enterprise-strategy', text: 'Drive enterprise product strategy', category: 'Strategy' },
        { id: 'executive-communication', text: 'Lead executive communication and reporting', category: 'Executive Communication' },
        { id: 'organizational-change', text: 'Drive organizational product changes', category: 'Organizational Leadership' }
      ],
      linux: [
        { id: 'opensource-strategy', text: 'Drive open-source product strategy', category: 'Strategy' },
        { id: 'technical-product-mgmt', text: 'Lead technical product management initiatives', category: 'Technical Leadership' },
        { id: 'innovation-leadership', text: 'Drive product innovation and experimentation', category: 'Innovation' }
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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 rounded-lg">
                <BarChart3 className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Product Manager Onboarding</h1>
                <p className="text-gray-600 mt-1">Build products that users love and businesses need</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">{progress}%</div>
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Profile Summary */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              {getExperienceIcon(profile.experience)}
              <span className="capitalize">{profile.experience} PM</span>
            </div>
            <div className="flex items-center space-x-1">
              {getOSIcon(profile.os)}
              <span className="capitalize">{profile.os}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Target className="w-4 h-4" />
              <span>Product Track</span>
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
                    <span className="text-sm font-medium text-green-600">{categoryProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-300"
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
                              ? 'bg-green-50 border-green-200' 
                              : 'bg-white border-gray-200 hover:border-green-200'
                          }`}
                          onClick={() => handleCheck(item.id)}
                        >
                          <div className="flex-shrink-0 mt-0.5">
                            {isChecked ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <Circle className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${isChecked ? 'text-green-900 line-through' : 'text-gray-900'}`}>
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

        {/* PM Resources */}
        <div className="mt-6 bg-green-50 rounded-xl p-6 border border-green-200">
          <h3 className="text-lg font-semibold text-green-900 mb-4">Product Manager Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <BarChart3 className="w-5 h-5 text-green-600" />
                <h4 className="font-medium text-green-900">Analytics & Metrics</h4>
              </div>
              <p className="text-sm text-green-700">KPI dashboards, user analytics, and success metrics</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="w-5 h-5 text-green-600" />
                <h4 className="font-medium text-green-900">Product Strategy</h4>
              </div>
              <p className="text-sm text-green-700">Roadmap planning, prioritization, and vision setting</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <Users className="w-5 h-5 text-green-600" />
                <h4 className="font-medium text-green-900">Stakeholder Management</h4>
              </div>
              <p className="text-sm text-green-700">Cross-functional collaboration and communication</p>
            </div>
          </div>
        </div>

        {/* Completion Message */}
        {progress === 100 && (
          <div className="mt-6 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-6 text-white">
            <h2 className="text-2xl font-bold mb-2">🎯 Ready to Ship Great Products!</h2>
            <p className="text-lg">You've completed your Product Manager onboarding!</p>
            <p className="text-sm mt-2 opacity-90">Time to build something amazing, {profile.name || 'product leader'}!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductManagerChecklist;