import React from 'react';
import { Monitor, Laptop, Smartphone, User, Award, Star } from 'lucide-react';

const RoleSelector = ({ profile, onProfileChange, roleConfig }) => {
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

  const color = roleConfig?.color || 'blue';

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
        <select
          value={profile.role}
          onChange={(e) => onProfileChange({ ...profile, role: e.target.value })}
          className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-${color}-500 focus:border-transparent`}
        >
          <option value="">Select your role</option>
          <option value="ux-designer">UX Designer</option>
          <option value="ui-designer">UI Designer</option>
          <option value="product-designer">Product Designer</option>
          <option value="visual-designer">Visual Designer</option>
          <option value="design-systems">Design Systems Designer</option>
          <option value="product-manager">Product Manager</option>
          <option value="product-owner">Product Owner</option>
          <option value="ux-researcher">UX Researcher</option>
          <option value="content-designer">Content Designer</option>
          <option value="frontend">Frontend Developer</option>
          <option value="backend">Backend Developer</option>
          <option value="fullstack">Full Stack Developer</option>
          <option value="mobile">Mobile Developer</option>
          <option value="devops">DevOps Engineer</option>
          <option value="qa">QA Engineer</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
        <select
          value={profile.experience}
          onChange={(e) => onProfileChange({ ...profile, experience: e.target.value })}
          className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-${color}-500 focus:border-transparent`}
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
          onChange={(e) => onProfileChange({ ...profile, os: e.target.value })}
          className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-${color}-500 focus:border-transparent`}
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
          onChange={(e) => onProfileChange({ ...profile, name: e.target.value })}
          placeholder="Enter your name"
          className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-${color}-500 focus:border-transparent`}
        />
      </div>
    </div>
  );
};

export default RoleSelector;