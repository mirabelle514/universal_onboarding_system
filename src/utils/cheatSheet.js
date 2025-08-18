import { getRoleConfig, getRoleSection } from '../data/roles/index.js';

/**
 * Generates a comprehensive cheat sheet for a specific role and experience level
 * @param {string} role - The role (e.g., 'ux-designer', 'frontend', 'product-manager')
 * @param {string} experience - Experience level ('junior', 'mid', 'senior')
 * @param {string} os - Operating system ('macos', 'windows', 'linux')
 * @param {object} roleData - Complete role data from new structure
 * @returns {string} Formatted cheat sheet content
 */
export const generateCheatSheet = (role, experience, os, roleData = null) => {
  // Use provided roleData or fetch from registry
  const roleConfig = roleData?.config || getRoleConfig(role);
  const essentialTools = roleData?.essentialTools || getRoleSection(role, 'essentialTools');
  const workEnvironment = roleData?.workEnvironment || getRoleSection(role, 'workEnvironment');
  const resources = roleData?.resources || getRoleSection(role, 'resources');
  const teamDirectory = roleData?.teamDirectory || getRoleSection(role, 'teamDirectory');
  const platformAccess = roleData?.platformAccess || getRoleSection(role, 'platformAccess');
  const securitySetup = roleData?.securitySetup || getRoleSection(role, 'securitySetup');
  
  if (!roleConfig) {
    return `# Cheat Sheet\n\nNo configuration found for role: ${role}`;
  }

  const currentDate = new Date().toLocaleDateString();
  const osName = os === 'macos' ? 'macOS' : os === 'windows' ? 'Windows' : 'Linux';
  
  let cheatSheet = `# ${roleConfig.title} Onboarding Cheat Sheet
Generated on: ${currentDate}
Experience Level: ${experience.charAt(0).toUpperCase() + experience.slice(1)}
Operating System: ${osName}
Role: ${roleConfig.description}

---

## Quick Setup Commands

Below are all the essential commands and steps for your onboarding process. 
Copy and paste these commands directly into your terminal or follow the instructions.

`;

  // Add Essential Tools section
  if (essentialTools && essentialTools.commands && essentialTools.commands[os]) {
    cheatSheet += `## 1. Essential Tools Setup\n\n`;
    
    essentialTools.commands[os].forEach((tool, index) => {
      cheatSheet += `### 1.${index + 1} ${tool.tool}\n`;
      cheatSheet += `${tool.description}\n\n`;
      
      if (tool.command) {
        cheatSheet += `**Command:**\n`;
        if (tool.command.startsWith('#')) {
          cheatSheet += `${tool.command}\n`;
        } else {
          cheatSheet += `\`\`\`bash\n${tool.command}\n\`\`\`\n`;
        }
        cheatSheet += `\n`;
      }
      
      cheatSheet += `---\n\n`;
    });
  }

  // Add Work Environment section
  if (workEnvironment && workEnvironment[os] && workEnvironment[os][experience]) {
    cheatSheet += `## 2. Work Environment Setup\n\n`;
    
    workEnvironment[os][experience].forEach((step, index) => {
      cheatSheet += `### 2.${index + 1} ${step}\n`;
      cheatSheet += `Complete this setup step for your work environment.\n\n`;
      cheatSheet += `---\n\n`;
    });
  }

  // Add Platform Access section
  if (platformAccess && platformAccess[experience]) {
    cheatSheet += `## 3. Platform Access\n\n`;
    
    if (platformAccess[experience].required) {
      cheatSheet += `### 3.1 Required Access\n`;
      platformAccess[experience].required.forEach(item => {
        cheatSheet += `- ${item}\n`;
      });
      cheatSheet += `\n`;
    }
    
    if (platformAccess[experience].optional) {
      cheatSheet += `### 3.2 Optional Access\n`;
      platformAccess[experience].optional.forEach(item => {
        cheatSheet += `- ${item}\n`;
      });
      cheatSheet += `\n`;
    }
    
    cheatSheet += `---\n\n`;
  }

  // Add Security Setup section
  if (securitySetup && securitySetup[experience]) {
    cheatSheet += `## 4. Security Setup\n\n`;
    
    if (securitySetup[experience].requirements) {
      cheatSheet += `### 4.1 Security Requirements\n`;
      securitySetup[experience].requirements.forEach(req => {
        cheatSheet += `- ${req}\n`;
      });
      cheatSheet += `\n`;
    }
    
    cheatSheet += `---\n\n`;
  }

  // Add Team Directory section
  if (teamDirectory) {
    cheatSheet += `## 5. Team Directory\n\n`;
    
    if (teamDirectory.contacts) {
      cheatSheet += `### 5.1 Key Contacts\n`;
      teamDirectory.contacts.forEach(contact => {
        cheatSheet += `- ${contact}\n`;
      });
      cheatSheet += `\n`;
    }
    
    if (teamDirectory.mentors && teamDirectory.mentors[experience]) {
      cheatSheet += `### 5.2 Assigned Mentors\n`;
      teamDirectory.mentors[experience].forEach(mentor => {
        cheatSheet += `- ${mentor}\n`;
      });
      cheatSheet += `\n`;
    }
    
    if (teamDirectory.channels) {
      cheatSheet += `### 5.3 Team Channels\n`;
      Object.entries(teamDirectory.channels).forEach(([type, channel]) => {
        cheatSheet += `- **${type.charAt(0).toUpperCase() + type.slice(1)}**: ${channel}\n`;
      });
      cheatSheet += `\n`;
    }
    
    cheatSheet += `---\n\n`;
  }

  // Add Resources section
  if (resources && resources[experience] && resources[experience][os]) {
    cheatSheet += `## 6. Learning Resources\n\n`;
    
    resources[experience][os].forEach((resource, index) => {
      cheatSheet += `${index + 1}. ${resource}\n`;
    });
    cheatSheet += `\n---\n\n`;
  }

  // Add additional sections based on experience level
  cheatSheet += `## 7. Additional Guidance\n\n`;
  
  if (experience === 'junior') {
    cheatSheet += `### Getting Started Tips\n- Take your time with each step\n- Don't hesitate to ask questions\n- Join team channels and introduce yourself\n- Set up regular check-ins with your mentor\n- Document any issues you encounter\n\n`;
  } else if (experience === 'mid') {
    cheatSheet += `### Advanced Setup Tips\n- Consider automation for repetitive tasks\n- Set up advanced development workflows\n- Contribute to team documentation\n- Share knowledge with junior team members\n- Optimize your development environment\n\n`;
  } else if (experience === 'senior') {
    cheatSheet += `### Leadership Setup Tips\n- Review and improve onboarding processes\n- Set up team collaboration tools\n- Prepare for mentoring responsibilities\n- Establish strategic planning workflows\n- Consider team-wide tool standardization\n\n`;
  }

  cheatSheet += `## Next Steps
1. Complete all setup commands above
2. Verify each tool is working correctly
3. Join relevant team channels
4. Schedule meetings with key team members
5. Review team documentation and processes
6. Set up your first project or task

## Support
If you encounter any issues:
- Check team documentation
- Ask in team chat channels
- Contact your assigned mentor
- Reach out to IT support for technical issues

---

*This cheat sheet was generated by the Universal Onboarding System*
*Keep this document handy during your first few weeks!*
`;

  return cheatSheet;
};

/**
 * Downloads the cheat sheet as a markdown file
 * @param {string} content - The cheat sheet content
 * @param {string} filename - The filename for the download
 */
export const downloadCheatSheet = (content, filename = 'onboarding-cheat-sheet.md') => {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up the URL object
  URL.revokeObjectURL(url);
};

/**
 * Generates a comprehensive cheat sheet with all commands for easy copying
 * @param {string} role - The role
 * @param {string} experience - Experience level
 * @param {string} os - Operating system
 * @param {object} roleData - Complete role data from new structure
 * @returns {string} Commands-only cheat sheet
 */
export const generateCommandsOnlyCheatSheet = (role, experience, os, roleData = null) => {
  const roleConfig = roleData?.config || getRoleConfig(role);
  const essentialTools = roleData?.essentialTools || getRoleSection(role, 'essentialTools');
  
  if (!roleConfig) {
    return `# Commands Cheat Sheet\n\nNo configuration found for role: ${role}`;
  }

  const currentDate = new Date().toLocaleDateString();
  const osName = os === 'macos' ? 'macOS' : os === 'windows' ? 'Windows' : 'Linux';
  
  let commandsSheet = `# ${roleConfig.title} - Commands Only\nGenerated: ${currentDate} | Experience: ${experience} | OS: ${osName}\n\n## All Setup Commands\nCopy and paste these commands in order:\n\n`;

  let commandCount = 1;
  
  // Add essential tools commands
  if (essentialTools && essentialTools.commands && essentialTools.commands[os]) {
    commandsSheet += `# Essential Tools Setup\n`;
    
    essentialTools.commands[os].forEach((tool) => {
      if (tool.command && !tool.command.startsWith('#')) {
        commandsSheet += `\n# ${commandCount}. ${tool.tool}\n`;
        commandsSheet += `${tool.command}\n`;
        commandCount++;
      } else if (tool.command) {
        commandsSheet += `\n${tool.command}\n`;
      }
    });
    commandsSheet += `\n`;
  }

  commandsSheet += `\n# Verification Commands\n# Run these to verify your setup:\nnode --version\nnpm --version\ngit --version\n\n# End of setup commands\n`;

  return commandsSheet;
};
