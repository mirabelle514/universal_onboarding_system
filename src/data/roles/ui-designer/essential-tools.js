export const essentialTools = {
  junior: {
    primary: [
      { name: 'Figma', category: 'UI Design & Prototyping', commands: { macos: 'open -a Figma', windows: 'start figma', linux: 'figma-linux' } },
      { name: 'Sketch', category: 'UI Design', commands: { macos: 'open -a Sketch', windows: 'Not available', linux: 'Not available' } },
      { name: 'Adobe Photoshop', category: 'Image Editing', commands: { macos: 'open -a "Adobe Photoshop 2024"', windows: 'start photoshop', linux: 'gimp' } },
      { name: 'Adobe Illustrator', category: 'Vector Graphics', commands: { macos: 'open -a "Adobe Illustrator 2024"', windows: 'start illustrator', linux: 'inkscape' } }
    ],
    secondary: [
      { name: 'Slack', category: 'Team Communication', commands: { macos: 'open -a Slack', windows: 'start slack', linux: 'slack' } },
      { name: 'Chrome', category: 'Web Browser', commands: { macos: 'open -a "Google Chrome"', windows: 'start chrome', linux: 'google-chrome' } },
      { name: 'Sip', category: 'Color Picker', commands: { macos: 'open -a Sip', windows: 'colorpic', linux: 'gpick' } }
    ],
    advanced: [
      { name: 'Adobe XD', category: 'UX/UI Design', commands: { macos: 'open -a "Adobe XD"', windows: 'start "Adobe XD"', linux: 'Web-based platform' } },
      { name: 'InVision', category: 'Prototyping', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ]
  },
  mid: {
    primary: [
      { name: 'Principle', category: 'Animation & Interaction', commands: { macos: 'open -a Principle', windows: 'Not available', linux: 'Not available' } },
      { name: 'Zeplin', category: 'Design Handoff', commands: { macos: 'open -a Zeplin', windows: 'start zeplin', linux: 'Web-based platform' } },
      { name: 'Abstract', category: 'Version Control', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'After Effects', category: 'Motion Graphics', commands: { macos: 'open -a "Adobe After Effects 2024"', windows: 'start aftereffects', linux: 'blender' } }
    ],
    secondary: [
      { name: 'IconJar', category: 'Icon Management', commands: { macos: 'open -a IconJar', windows: 'iconedit2', linux: 'Web-based alternatives' } },
      { name: 'Lottie', category: 'Animation Export', commands: { macos: 'After Effects plugin', windows: 'After Effects plugin', linux: 'Web-based tools' } },
      { name: 'Marvel', category: 'Prototyping', commands: { macos: 'Web-based platform', windows: 'Web-based platform', linux: 'Web-based platform' } }
    ],
    advanced: [
      { name: 'Framer', category: 'Advanced Prototyping', commands: { macos: 'open -a Framer', windows: 'Web-based platform', linux: 'Web-based platform' } },
      { name: 'ProtoPie', category: 'Interactive Prototyping', commands: { macos: 'open -a ProtoPie', windows: 'start protopie', linux: 'Web-based alternatives' } }
    ]
  },
  senior: {
    primary: [
      { name: 'Design Operations Platform', category: 'Design Management', commands: { macos: 'Enterprise design tools', windows: 'Enterprise design tools', linux: 'Enterprise design tools' } },
      { name: 'Advanced Design System Tools', category: 'System Management', commands: { macos: 'Design system platforms', windows: 'Design system platforms', linux: 'Design system platforms' } },
      { name: 'UI Analytics Suite', category: 'Design Analytics', commands: { macos: 'Analytics platforms', windows: 'Power BI Premium', linux: 'Open source analytics' } },
      { name: 'Advanced Animation Suite', category: 'Motion Design', commands: { macos: 'Professional animation tools', windows: 'Professional animation tools', linux: 'Blender + plugins' } }
    ],
    secondary: [
      { name: 'Design Automation Tools', category: 'Workflow Automation', commands: { macos: 'Automation platforms', windows: 'Power Automate Premium', linux: 'Open source automation' } },
      { name: 'Advanced Collaboration Platform', category: 'Team Management', commands: { macos: 'Enterprise collaboration', windows: 'Microsoft 365 Premium', linux: 'Open source collaboration' } }
    ],
    advanced: [
      { name: 'AI Design Tools', category: 'AI-Assisted Design', commands: { macos: 'AI design platforms', windows: 'Azure AI Design', linux: 'Open source AI tools' } },
      { name: 'Design Infrastructure', category: 'Scalable Design Systems', commands: { macos: 'Design infrastructure', windows: 'Cloud design infrastructure', linux: 'Docker/Kubernetes design stack' } }
    ]
  }
};
