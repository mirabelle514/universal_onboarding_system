import React, { useState } from 'react';
import { 
  User, 
  Monitor, 
  Code, 
  GitBranch, 
  Settings, 
  CheckCircle, 
  ChevronRight, 
  MessageCircle, 
  Download,
  Play,
  Users,
  Building,
  Laptop,
  Terminal,
  Database,
  Globe,
  Shield
} from 'lucide-react';

// Configuration object - companies can customize this
const ONBOARDING_CONFIG = {
  company: {
    name: "Your Company",
    logo: "YC",
    primaryColor: "#3B82F6",
    description: "Welcome to our team!"
  },
  steps: [
    {
      id: 'profile',
      title: 'Team Member Profile',
      description: 'Set up your profile and role preferences',
      icon: User,
      category: 'Setup'
    },
    {
      id: 'environment',
      title: 'Work Environment',
      description: 'Configure your workspace and tools',
      icon: Monitor,
      category: 'Setup'
    },
    {
      id: 'tools',
      title: 'Essential Tools',
      description: 'Install and configure role-specific tools',
      icon: Code,
      category: 'Tools'
    },
    {
      id: 'collaboration',
      title: 'Collaboration Setup',
      description: 'Set up version control and project management',
      icon: GitBranch,
      category: 'Workflow'
    },
    {
      id: 'platform',
      title: 'Platform Access',
      description: 'Access team platforms and design systems',
      icon: Database,
      category: 'Access'
    },
    {
      id: 'security',
      title: 'Security Setup',
      description: 'Configure security tools and access',
      icon: Shield,
      category: 'Security'
    },
    {
      id: 'workflow',
      title: 'Team Workflow',
      description: 'Learn our processes and methodologies',
      icon: Users,
      category: 'Process'
    }
  ],
  techStack: {
    languages: ['JavaScript', 'TypeScript', 'Python', 'HTML', 'CSS'],
    frameworks: ['React', 'Vue.js', 'Angular', 'Node.js', 'Django'],
    skills: ['User Research', 'Prototyping', 'Design Systems', 'Frontend Development', 'API Design'],
    methodologies: ['Agile', 'Design Thinking', 'Lean UX', 'Scrum', 'Kanban']
  },
  techStackTools: {
    designTools: ['Figma', 'Sketch', 'Adobe Creative Suite', 'Framer'],
    devTools: ['VS Code', 'Git', 'Docker', 'Terminal'],
    collaboration: ['Slack', 'Notion', 'Jira', 'Miro', 'FigJam'],
    platforms: ['GitHub', 'Confluence', 'Linear', 'Asana']
  }
};

const UniversalOnboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [userProfile, setUserProfile] = useState({
    name: '',
    role: '',
    experience: '',
    os: '',
    preferredTools: []
  });
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      type: 'assistant',
      message: `Welcome to ${ONBOARDING_CONFIG.company.name}! I'm here to help you through the onboarding process. Whether you're a designer, developer, product manager, or any other role, I can guide you through your setup. What can I help you with?`
    }
  ]);
  const [showSection, setShowSection] = useState(null);
  const [chatInput, setChatInput] = useState('');

  const handleStepComplete = (stepId) => {
    setCompletedSteps(prev => new Set([...prev, stepId]));
  };

  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { type: 'user', message: userMessage }]);

    // Simulate AI response - in real implementation, this would call Claude API
    setTimeout(() => {
      const responses = [
        "I can help you with that! Let me guide you through the process for your role.",
        "That's a great question. Here's what I recommend based on your position...",
        "I see you're working on that step. Here are some role-specific tips to help you succeed.",
        "No problem! This is a common question during onboarding for your type of role.",
        "Let me provide some guidance tailored to your workflow and tools."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      setChatMessages(prev => [...prev, { 
        type: 'assistant', 
        message: `${randomResponse} For specific help with "${userMessage}", you might want to check our documentation or ask your team lead.`
      }]);
    }, 1000);
  };

  const getDetailedContent = (section, userProfile) => {
    const { role, experience, os } = userProfile;
    
    // Comprehensive content database
    const contentDatabase = {
      resources: {
        'ux-designer': {
          junior: {
            macos: ['UX Fundamentals Course', 'Design Thinking Bootcamp', 'Figma Basics Tutorial', 'User Research 101', 'macOS Design Tools Guide'],
            windows: ['UX Fundamentals Course', 'Design Thinking Bootcamp', 'Figma Basics Tutorial', 'User Research 101', 'Windows Design Setup Guide'],
            linux: ['UX Fundamentals Course', 'Design Thinking Bootcamp', 'Figma Web Tutorial', 'User Research 101', 'Linux Design Workflow Guide']
          },
          mid: {
            macos: ['Advanced UX Methods', 'Research Operations', 'Accessibility Guidelines', 'Design Systems Fundamentals', 'macOS Productivity Setup'],
            windows: ['Advanced UX Methods', 'Research Operations', 'Accessibility Guidelines', 'Design Systems Fundamentals', 'Windows Productivity Setup'],
            linux: ['Advanced UX Methods', 'Research Operations', 'Accessibility Guidelines', 'Design Systems Fundamentals', 'Linux Productivity Setup']
          },
          senior: {
            macos: ['UX Leadership Guide', 'Strategic Design Thinking', 'Team Management Resources', 'Design Org Building', 'Advanced macOS Workflow'],
            windows: ['UX Leadership Guide', 'Strategic Design Thinking', 'Team Management Resources', 'Design Org Building', 'Advanced Windows Workflow'],
            linux: ['UX Leadership Guide', 'Strategic Design Thinking', 'Team Management Resources', 'Design Org Building', 'Advanced Linux Workflow']
          }
        },
        'ui-designer': {
          junior: {
            macos: ['UI Design Fundamentals', 'Visual Design Principles', 'Figma UI Basics', 'Design Systems 101', 'macOS Creative Setup'],
            windows: ['UI Design Fundamentals', 'Visual Design Principles', 'Figma UI Basics', 'Design Systems 101', 'Windows Creative Setup'],
            linux: ['UI Design Fundamentals', 'Visual Design Principles', 'GIMP/Inkscape Tutorial', 'Design Systems 101', 'Linux Creative Workflow']
          },
          mid: {
            macos: ['Advanced UI Patterns', 'Component Design', 'Design System Mastery', 'Advanced Figma', 'macOS Design Optimization'],
            windows: ['Advanced UI Patterns', 'Component Design', 'Design System Mastery', 'Advanced Figma', 'Windows Design Optimization'],
            linux: ['Advanced UI Patterns', 'Component Design', 'Open Source Design Tools', 'Cross-platform Design', 'Linux Design Workflow']
          },
          senior: {
            macos: ['UI Leadership', 'Design System Strategy', 'Team Management', 'Advanced Prototyping', 'Executive macOS Setup'],
            windows: ['UI Leadership', 'Design System Strategy', 'Team Management', 'Advanced Prototyping', 'Executive Windows Setup'],
            linux: ['UI Leadership', 'Design System Strategy', 'Team Management', 'Advanced Linux Tools', 'Executive Linux Setup']
          }
        },
        'product-designer': {
          junior: {
            macos: ['Product Design Basics', 'User-Centered Design', 'Prototyping Fundamentals', 'Analytics Introduction', 'macOS Product Tools'],
            windows: ['Product Design Basics', 'User-Centered Design', 'Prototyping Fundamentals', 'Analytics Introduction', 'Windows Product Tools'],
            linux: ['Product Design Basics', 'User-Centered Design', 'Web-based Prototyping', 'Analytics Introduction', 'Linux Product Workflow']
          },
          mid: {
            macos: ['Advanced Product Strategy', 'User Research Methods', 'A/B Testing', 'Product Analytics', 'macOS Advanced Setup'],
            windows: ['Advanced Product Strategy', 'User Research Methods', 'A/B Testing', 'Product Analytics', 'Windows Advanced Setup'],
            linux: ['Advanced Product Strategy', 'User Research Methods', 'A/B Testing', 'Product Analytics', 'Linux Advanced Setup']
          },
          senior: {
            macos: ['Product Leadership', 'Strategic Design', 'Cross-functional Leadership', 'Business Impact', 'Executive macOS Tools'],
            windows: ['Product Leadership', 'Strategic Design', 'Cross-functional Leadership', 'Business Impact', 'Executive Windows Tools'],
            linux: ['Product Leadership', 'Strategic Design', 'Cross-functional Leadership', 'Business Impact', 'Executive Linux Tools']
          }
        },
        'visual-designer': {
          junior: {
            macos: ['Visual Design Fundamentals', 'Typography Basics', 'Color Theory', 'Adobe Creative Suite', 'macOS Creative Apps'],
            windows: ['Visual Design Fundamentals', 'Typography Basics', 'Color Theory', 'Adobe Creative Suite', 'Windows Creative Apps'],
            linux: ['Visual Design Fundamentals', 'Typography Basics', 'Color Theory', 'GIMP/Inkscape Mastery', 'Linux Creative Tools']
          },
          mid: {
            macos: ['Advanced Typography', 'Brand Systems', 'Motion Graphics', 'Advanced Adobe', 'macOS Creative Workflow'],
            windows: ['Advanced Typography', 'Brand Systems', 'Motion Graphics', 'Advanced Adobe', 'Windows Creative Workflow'],
            linux: ['Advanced Typography', 'Brand Systems', 'Open Source Motion', 'Blender/Inkscape Advanced', 'Linux Creative Mastery']
          },
          senior: {
            macos: ['Creative Direction', 'Brand Strategy', 'Team Leadership', 'Client Management', 'Professional macOS Setup'],
            windows: ['Creative Direction', 'Brand Strategy', 'Team Leadership', 'Client Management', 'Professional Windows Setup'],
            linux: ['Creative Direction', 'Brand Strategy', 'Team Leadership', 'Open Source Strategy', 'Professional Linux Setup']
          }
        },
        'design-systems': {
          junior: {
            macos: ['Design Systems Basics', 'Component Theory', 'Design Tokens', 'Figma Libraries', 'macOS Dev Tools'],
            windows: ['Design Systems Basics', 'Component Theory', 'Design Tokens', 'Figma Libraries', 'Windows Dev Tools'],
            linux: ['Design Systems Basics', 'Component Theory', 'Design Tokens', 'Web Components', 'Linux Dev Environment']
          },
          mid: {
            macos: ['Advanced Components', 'System Architecture', 'Documentation', 'Storybook Mastery', 'macOS Advanced Dev'],
            windows: ['Advanced Components', 'System Architecture', 'Documentation', 'Storybook Mastery', 'Windows Advanced Dev'],
            linux: ['Advanced Components', 'System Architecture', 'Documentation', 'Open Source Systems', 'Linux Advanced Dev']
          },
          senior: {
            macos: ['System Strategy', 'Governance', 'Scale Management', 'Team Leadership', 'Architecture macOS'],
            windows: ['System Strategy', 'Governance', 'Scale Management', 'Team Leadership', 'Architecture Windows'],
            linux: ['System Strategy', 'Governance', 'Scale Management', 'Team Leadership', 'Architecture Linux']
          }
        },
        'frontend': {
          junior: {
            macos: ['JavaScript Fundamentals', 'React Basics', 'HTML/CSS Guide', 'Git for Beginners', 'macOS Terminal Guide'],
            windows: ['JavaScript Fundamentals', 'React Basics', 'HTML/CSS Guide', 'Git for Beginners', 'Windows Terminal Setup'],
            linux: ['JavaScript Fundamentals', 'React Basics', 'HTML/CSS Guide', 'Git for Beginners', 'Linux Development Setup']
          },
          mid: {
            macos: ['Advanced React Patterns', 'Testing Best Practices', 'Performance Optimization', 'Build Tools Mastery', 'macOS Dev Environment'],
            windows: ['Advanced React Patterns', 'Testing Best Practices', 'Performance Optimization', 'Build Tools Mastery', 'Windows Dev Environment'],
            linux: ['Advanced React Patterns', 'Testing Best Practices', 'Performance Optimization', 'Build Tools Mastery', 'Linux Dev Environment']
          },
          senior: {
            macos: ['Architecture Patterns', 'Team Leadership', 'Code Review Guidelines', 'Technical Decision Making', 'Advanced macOS Setup'],
            windows: ['Architecture Patterns', 'Team Leadership', 'Code Review Guidelines', 'Technical Decision Making', 'Advanced Windows Setup'],
            linux: ['Architecture Patterns', 'Team Leadership', 'Code Review Guidelines', 'Technical Decision Making', 'Advanced Linux Setup']
          }
        },
        'backend': {
          junior: {
            macos: ['Backend Fundamentals', 'API Design Basics', 'Database Fundamentals', 'Node.js/Python Basics', 'macOS Server Setup'],
            windows: ['Backend Fundamentals', 'API Design Basics', 'Database Fundamentals', 'Node.js/Python Basics', 'Windows Server Setup'],
            linux: ['Backend Fundamentals', 'API Design Basics', 'Database Fundamentals', 'Node.js/Python Basics', 'Linux Server Environment']
          },
          mid: {
            macos: ['Advanced API Design', 'Database Optimization', 'Microservices', 'Testing Strategies', 'macOS DevOps Tools'],
            windows: ['Advanced API Design', 'Database Optimization', 'Microservices', 'Testing Strategies', 'Windows DevOps Tools'],
            linux: ['Advanced API Design', 'Database Optimization', 'Microservices', 'Testing Strategies', 'Linux DevOps Environment']
          },
          senior: {
            macos: ['System Architecture', 'Technical Leadership', 'Performance at Scale', 'Team Management', 'Advanced macOS Tools'],
            windows: ['System Architecture', 'Technical Leadership', 'Performance at Scale', 'Team Management', 'Advanced Windows Tools'],
            linux: ['System Architecture', 'Technical Leadership', 'Performance at Scale', 'Team Management', 'Advanced Linux Administration']
          }
        },
        'fullstack': {
          junior: {
            macos: ['Full Stack Fundamentals', 'Frontend + Backend Basics', 'Database Integration', 'Development Workflow', 'macOS Full Stack Setup'],
            windows: ['Full Stack Fundamentals', 'Frontend + Backend Basics', 'Database Integration', 'Development Workflow', 'Windows Full Stack Setup'],
            linux: ['Full Stack Fundamentals', 'Frontend + Backend Basics', 'Database Integration', 'Development Workflow', 'Linux Full Stack Environment']
          },
          mid: {
            macos: ['Advanced Full Stack', 'System Integration', 'DevOps Basics', 'Performance Optimization', 'macOS Advanced Development'],
            windows: ['Advanced Full Stack', 'System Integration', 'DevOps Basics', 'Performance Optimization', 'Windows Advanced Development'],
            linux: ['Advanced Full Stack', 'System Integration', 'DevOps Basics', 'Performance Optimization', 'Linux Advanced Development']
          },
          senior: {
            macos: ['Full Stack Architecture', 'Technical Leadership', 'System Design', 'Team Mentoring', 'Professional macOS Setup'],
            windows: ['Full Stack Architecture', 'Technical Leadership', 'System Design', 'Team Mentoring', 'Professional Windows Setup'],
            linux: ['Full Stack Architecture', 'Technical Leadership', 'System Design', 'Team Mentoring', 'Professional Linux Setup']
          }
        },
        'mobile': {
          junior: {
            macos: ['Mobile Development Basics', 'iOS Development', 'React Native', 'Mobile UI/UX', 'Xcode Setup'],
            windows: ['Mobile Development Basics', 'Android Development', 'React Native', 'Mobile UI/UX', 'Android Studio Setup'],
            linux: ['Mobile Development Basics', 'Android Development', 'React Native', 'Cross-platform Tools', 'Linux Mobile Environment']
          },
          mid: {
            macos: ['Advanced iOS', 'App Store Optimization', 'Performance Tuning', 'Testing Strategies', 'macOS Mobile Dev'],
            windows: ['Advanced Android', 'Play Store Optimization', 'Performance Tuning', 'Testing Strategies', 'Windows Mobile Dev'],
            linux: ['Cross-platform Advanced', 'App Deployment', 'Performance Tuning', 'Testing on Linux', 'Linux Mobile Development']
          },
          senior: {
            macos: ['Mobile Architecture', 'Team Leadership', 'Technical Strategy', 'Platform Expertise', 'Advanced iOS Tools'],
            windows: ['Mobile Architecture', 'Team Leadership', 'Technical Strategy', 'Platform Expertise', 'Advanced Android Tools'],
            linux: ['Mobile Architecture', 'Team Leadership', 'Technical Strategy', 'Cross-platform Strategy', 'Advanced Linux Mobile']
          }
        },
        'devops': {
          junior: {
            macos: ['DevOps Fundamentals', 'CI/CD Basics', 'Docker Introduction', 'Cloud Basics', 'macOS DevOps Tools'],
            windows: ['DevOps Fundamentals', 'CI/CD Basics', 'Docker Introduction', 'Cloud Basics', 'Windows DevOps Tools'],
            linux: ['DevOps Fundamentals', 'CI/CD Basics', 'Docker Introduction', 'Cloud Basics', 'Linux Administration']
          },
          mid: {
            macos: ['Advanced CI/CD', 'Infrastructure as Code', 'Monitoring', 'Security', 'macOS Automation'],
            windows: ['Advanced CI/CD', 'Infrastructure as Code', 'Monitoring', 'Security', 'Windows Automation'],
            linux: ['Advanced CI/CD', 'Infrastructure as Code', 'Monitoring', 'Security', 'Linux System Administration']
          },
          senior: {
            macos: ['DevOps Leadership', 'Platform Engineering', 'Strategic Planning', 'Team Management', 'Enterprise macOS'],
            windows: ['DevOps Leadership', 'Platform Engineering', 'Strategic Planning', 'Team Management', 'Enterprise Windows'],
            linux: ['DevOps Leadership', 'Platform Engineering', 'Strategic Planning', 'Team Management', 'Enterprise Linux']
          }
        },
        'qa': {
          junior: {
            macos: ['QA Fundamentals', 'Manual Testing', 'Test Planning', 'Bug Reporting', 'macOS Testing Tools'],
            windows: ['QA Fundamentals', 'Manual Testing', 'Test Planning', 'Bug Reporting', 'Windows Testing Tools'],
            linux: ['QA Fundamentals', 'Manual Testing', 'Test Planning', 'Bug Reporting', 'Linux Testing Environment']
          },
          mid: {
            macos: ['Test Automation', 'Performance Testing', 'API Testing', 'Advanced QA', 'macOS Automation Tools'],
            windows: ['Test Automation', 'Performance Testing', 'API Testing', 'Advanced QA', 'Windows Automation Tools'],
            linux: ['Test Automation', 'Performance Testing', 'API Testing', 'Advanced QA', 'Linux Testing Automation']
          },
          senior: {
            macos: ['QA Leadership', 'Testing Strategy', 'Quality Engineering', 'Team Management', 'Enterprise macOS Testing'],
            windows: ['QA Leadership', 'Testing Strategy', 'Quality Engineering', 'Team Management', 'Enterprise Windows Testing'],
            linux: ['QA Leadership', 'Testing Strategy', 'Quality Engineering', 'Team Management', 'Enterprise Linux Testing']
          }
        },
        'product-manager': {
          junior: {
            macos: ['Product Management 101', 'Analytics Basics', 'User Story Writing', 'Agile Fundamentals', 'macOS Productivity Apps'],
            windows: ['Product Management 101', 'Analytics Basics', 'User Story Writing', 'Agile Fundamentals', 'Windows Productivity Apps'],
            linux: ['Product Management 101', 'Analytics Basics', 'User Story Writing', 'Agile Fundamentals', 'Linux Productivity Apps']
          },
          mid: {
            macos: ['Advanced Product Strategy', 'Data-Driven Decisions', 'Roadmap Planning', 'Stakeholder Management', 'macOS Business Tools'],
            windows: ['Advanced Product Strategy', 'Data-Driven Decisions', 'Roadmap Planning', 'Stakeholder Management', 'Windows Business Tools'],
            linux: ['Advanced Product Strategy', 'Data-Driven Decisions', 'Roadmap Planning', 'Stakeholder Management', 'Linux Business Tools']
          },
          senior: {
            macos: ['Product Leadership', 'Strategic Planning', 'Team Building', 'Business Development', 'Executive macOS Setup'],
            windows: ['Product Leadership', 'Strategic Planning', 'Team Building', 'Business Development', 'Executive Windows Setup'],
            linux: ['Product Leadership', 'Strategic Planning', 'Team Building', 'Business Development', 'Executive Linux Setup']
          }
        },
        'product-owner': {
          junior: {
            macos: ['Product Owner Basics', 'Scrum Fundamentals', 'Backlog Management', 'User Stories', 'macOS Agile Tools'],
            windows: ['Product Owner Basics', 'Scrum Fundamentals', 'Backlog Management', 'User Stories', 'Windows Agile Tools'],
            linux: ['Product Owner Basics', 'Scrum Fundamentals', 'Backlog Management', 'User Stories', 'Linux Agile Tools']
          },
          mid: {
            macos: ['Advanced Scrum', 'Stakeholder Management', 'Product Vision', 'Sprint Planning', 'macOS Product Tools'],
            windows: ['Advanced Scrum', 'Stakeholder Management', 'Product Vision', 'Sprint Planning', 'Windows Product Tools'],
            linux: ['Advanced Scrum', 'Stakeholder Management', 'Product Vision', 'Sprint Planning', 'Linux Product Tools']
          },
          senior: {
            macos: ['Product Ownership Leadership', 'Strategic Vision', 'Team Coaching', 'Business Alignment', 'Executive macOS'],
            windows: ['Product Ownership Leadership', 'Strategic Vision', 'Team Coaching', 'Business Alignment', 'Executive Windows'],
            linux: ['Product Ownership Leadership', 'Strategic Vision', 'Team Coaching', 'Business Alignment', 'Executive Linux']
          }
        },
        'ux-researcher': {
          junior: {
            macos: ['UX Research Basics', 'Research Methods', 'Data Collection', 'Interview Techniques', 'macOS Research Tools'],
            windows: ['UX Research Basics', 'Research Methods', 'Data Collection', 'Interview Techniques', 'Windows Research Tools'],
            linux: ['UX Research Basics', 'Research Methods', 'Data Collection', 'Interview Techniques', 'Linux Research Tools']
          },
          mid: {
            macos: ['Advanced Research Methods', 'Quantitative Analysis', 'Research Operations', 'Insight Communication', 'macOS Data Analysis'],
            windows: ['Advanced Research Methods', 'Quantitative Analysis', 'Research Operations', 'Insight Communication', 'Windows Data Analysis'],
            linux: ['Advanced Research Methods', 'Quantitative Analysis', 'Research Operations', 'Insight Communication', 'Linux Data Analysis']
          },
          senior: {
            macos: ['Research Leadership', 'Strategic Research', 'Team Management', 'Research Strategy', 'Advanced macOS Research'],
            windows: ['Research Leadership', 'Strategic Research', 'Team Management', 'Research Strategy', 'Advanced Windows Research'],
            linux: ['Research Leadership', 'Strategic Research', 'Team Management', 'Research Strategy', 'Advanced Linux Research']
          }
        },
        'content-designer': {
          junior: {
            macos: ['Content Design Basics', 'UX Writing', 'Style Guides', 'Content Strategy', 'macOS Writing Tools'],
            windows: ['Content Design Basics', 'UX Writing', 'Style Guides', 'Content Strategy', 'Windows Writing Tools'],
            linux: ['Content Design Basics', 'UX Writing', 'Style Guides', 'Content Strategy', 'Linux Writing Tools']
          },
          mid: {
            macos: ['Advanced Content Strategy', 'Information Architecture', 'Content Operations', 'Voice & Tone', 'macOS Content Tools'],
            windows: ['Advanced Content Strategy', 'Information Architecture', 'Content Operations', 'Voice & Tone', 'Windows Content Tools'],
            linux: ['Advanced Content Strategy', 'Information Architecture', 'Content Operations', 'Voice & Tone', 'Linux Content Tools']
          },
          senior: {
            macos: ['Content Leadership', 'Strategic Content', 'Team Management', 'Content Governance', 'Professional macOS Writing'],
            windows: ['Content Leadership', 'Strategic Content', 'Team Management', 'Content Governance', 'Professional Windows Writing'],
            linux: ['Content Leadership', 'Strategic Content', 'Team Management', 'Content Governance', 'Professional Linux Writing']
          }
        }
      },
      
      documentation: {
        'ux-designer': {
          all: ['Design System Documentation', 'User Research Repository', 'Accessibility Standards', 'Design Process Guide', 'Handoff Documentation'],
          junior: ['Getting Started Guide', 'Design Critique Guidelines', 'Basic Research Methods', 'Tool Setup Instructions'],
          mid: ['Advanced Research Methods', 'Design Ops Processes', 'Cross-functional Collaboration', 'Quality Standards'],
          senior: ['Design Leadership Handbook', 'Strategic Planning Guide', 'Team Management Docs', 'Design Governance']
        },
        'ui-designer': {
          all: ['Design System Library', 'Component Documentation', 'Brand Guidelines', 'UI Patterns Guide', 'Design Handoff Process'],
          junior: ['UI Basics Guide', 'Component Usage', 'Design System Intro', 'Tool Guidelines'],
          mid: ['Advanced UI Patterns', 'System Contribution', 'Cross-team Collaboration', 'Quality Assurance'],
          senior: ['UI Strategy Guide', 'System Architecture', 'Team Leadership', 'Design Direction']
        },
        'product-designer': {
          all: ['Product Design Process', 'User Research Methods', 'Design Strategy Guide', 'Product Requirements', 'Success Metrics'],
          junior: ['Product Design Basics', 'Research Participation', 'Design Process', 'Collaboration Guide'],
          mid: ['Advanced Product Methods', 'Strategy Development', 'Cross-functional Leadership', 'Metrics Analysis'],
          senior: ['Product Design Leadership', 'Strategic Vision', 'Team Management', 'Business Impact']
        },
        'frontend': {
          all: ['Component Library', 'API Documentation', 'Code Style Guide', 'Development Workflow', 'Deployment Guide'],
          junior: ['Development Setup', 'Code Review Process', 'Basic Git Workflow', 'Testing Guidelines'],
          mid: ['Architecture Guidelines', 'Performance Standards', 'Advanced Git Workflow', 'Build Optimization'],
          senior: ['Technical Leadership', 'Architecture Decisions', 'Code Review Leadership', 'Technical Strategy']
        },
        'backend': {
          all: ['API Documentation', 'Database Schema', 'Architecture Guide', 'Security Standards', 'Deployment Process'],
          junior: ['Backend Basics', 'API Guidelines', 'Database Basics', 'Security Fundamentals'],
          mid: ['Advanced Architecture', 'Performance Optimization', 'Security Best Practices', 'Monitoring'],
          senior: ['System Architecture', 'Technical Leadership', 'Strategic Planning', 'Team Guidance']
        },
        'product-manager': {
          all: ['Product Requirements Template', 'Feature Specification Guide', 'Analytics Dashboard', 'User Feedback Process'],
          junior: ['PM Basics Guide', 'Stakeholder Communication', 'Agile Process Guide', 'Requirements Writing'],
          mid: ['Strategic Planning Guide', 'Advanced Analytics', 'Cross-team Collaboration', 'Product Metrics'],
          senior: ['Product Leadership', 'Business Strategy', 'Team Management', 'Executive Communication']
        },
        'devops': {
          all: ['Infrastructure Documentation', 'CI/CD Pipelines', 'Monitoring Setup', 'Security Protocols', 'Deployment Procedures'],
          junior: ['DevOps Basics', 'Infrastructure Overview', 'Basic Monitoring', 'Security Fundamentals'],
          mid: ['Advanced Infrastructure', 'Automation Scripts', 'Performance Monitoring', 'Security Implementation'],
          senior: ['Platform Strategy', 'Infrastructure Leadership', 'Strategic Planning', 'Team Management']
        }
      },
      
      teamDirectory: {
        'ux-designer': {
          contacts: ['Design Team Lead', 'UX Researchers', 'Product Designers', 'Frontend Developers', 'Product Managers'],
          mentors: {
            junior: ['Senior UX Designer', 'Design Team Lead'],
            mid: ['Principal Designer', 'Design Director'],
            senior: ['Design Director', 'VP of Design']
          },
          collaborators: ['Product Team', 'Engineering Team', 'Research Team', 'Content Team']
        },
        'ui-designer': {
          contacts: ['Design Team Lead', 'Design System Team', 'Product Designers', 'Frontend Developers', 'Brand Team'],
          mentors: {
            junior: ['Senior UI Designer', 'Design Team Lead'],
            mid: ['Principal Designer', 'Design Director'],
            senior: ['Design Director', 'VP of Design']
          },
          collaborators: ['Design Team', 'Engineering Team', 'Brand Team', 'Product Team']
        },
        'frontend': {
          contacts: ['Tech Lead', 'Senior Developers', 'Backend Team', 'Design Team', 'QA Team'],
          mentors: {
            junior: ['Senior Frontend Developer', 'Tech Lead'],
            mid: ['Principal Engineer', 'Engineering Manager'],
            senior: ['Engineering Manager', 'VP of Engineering']
          },
          collaborators: ['Backend Team', 'Design Team', 'Product Team', 'DevOps Team']
        },
        'backend': {
          contacts: ['Tech Lead', 'Senior Backend Developers', 'DevOps Team', 'Database Team', 'Security Team'],
          mentors: {
            junior: ['Senior Backend Developer', 'Tech Lead'],
            mid: ['Principal Engineer', 'Engineering Manager'],
            senior: ['Engineering Manager', 'VP of Engineering']
          },
          collaborators: ['Frontend Team', 'DevOps Team', 'Data Team', 'Security Team']
        },
        'product-manager': {
          contacts: ['Product Team', 'Engineering Team', 'Design Team', 'Sales Team', 'Marketing Team'],
          mentors: {
            junior: ['Senior Product Manager', 'Product Lead'],
            mid: ['Principal PM', 'Director of Product'],
            senior: ['Director of Product', 'VP of Product']
          },
          collaborators: ['All Cross-functional Teams', 'Executive Team', 'Customer Success']
        },
        'devops': {
          contacts: ['Platform Team', 'Engineering Teams', 'Security Team', 'Infrastructure Team', 'SRE Team'],
          mentors: {
            junior: ['Senior DevOps Engineer', 'Platform Lead'],
            mid: ['Principal Engineer', 'Platform Director'],
            senior: ['Platform Director', 'VP of Engineering']
          },
          collaborators: ['All Engineering Teams', 'Security Team', 'Data Team', 'IT Team']
        }
      },
      
      workEnvironment: {
        'ux-designer': {
          macos: {
            junior: ['Install Figma Desktop', 'Setup Adobe Creative Cloud', 'Configure macOS for Design', 'Install Sketch', 'Setup Color Profiles'],
            mid: ['Advanced Figma Setup', 'Plugin Management', 'Workflow Automation', 'Advanced Color Management', 'Typography Management'],
            senior: ['Team Template Setup', 'Design System Management', 'Advanced Prototyping Setup', 'Collaboration Tools', 'Presentation Tools']
          },
          windows: {
            junior: ['Install Figma Desktop', 'Setup Adobe Creative Cloud', 'Configure Windows for Design', 'Install Design Tools', 'Setup Display Profiles'],
            mid: ['Advanced Design Setup', 'Workflow Optimization', 'Cross-platform Compatibility', 'Advanced Typography', 'Plugin Management'],
            senior: ['Team Management Tools', 'Design System Setup', 'Advanced Workflows', 'Presentation Setup', 'Collaboration Platforms']
          },
          linux: {
            junior: ['Web-based Figma Setup', 'GIMP/Inkscape Installation', 'Configure Linux for Design', 'Color Management', 'Font Installation'],
            mid: ['Advanced FOSS Tools', 'Workflow Optimization', 'Cross-platform Design', 'Typography Management', 'Collaboration Setup'],
            senior: ['Team Tool Management', 'Open Source Design Systems', 'Advanced Linux Workflows', 'Presentation Tools', 'Remote Collaboration']
          }
        },
        'ui-designer': {
          macos: {
            junior: ['Install Figma Desktop', 'Adobe Creative Suite', 'Sketch Setup', 'macOS Design Environment', 'Font Management'],
            mid: ['Advanced Design Tools', 'Component Libraries', 'Design System Setup', 'Prototyping Tools', 'Collaboration Platforms'],
            senior: ['Design Leadership Tools', 'Advanced Prototyping', 'Team Collaboration Setup', 'Design Review Tools', 'Strategic Planning Tools']
          },
          windows: {
            junior: ['Install Figma Desktop', 'Adobe Creative Suite', 'Windows Design Setup', 'Typography Tools', 'Color Management'],
            mid: ['Advanced Design Environment', 'Cross-platform Tools', 'Design System Management', 'Prototyping Setup', 'Team Collaboration'],
            senior: ['Leadership Platforms', 'Advanced Design Tools', 'Team Management Setup', 'Strategic Design Tools', 'Enterprise Solutions']
          },
          linux: {
            junior: ['Figma Web App', 'GIMP/Inkscape', 'Linux Design Environment', 'Open Source Tools', 'Font Configuration'],
            mid: ['Advanced FOSS Design', 'Cross-platform Workflow', 'Open Source Design Systems', 'Collaboration Tools', 'Productivity Setup'],
            senior: ['FOSS Design Leadership', 'Open Source Strategy', 'Team Coordination Tools', 'Advanced Linux Design', 'Strategic Planning']
          }
        },
        'product-designer': {
          macos: {
            junior: ['Figma + Analytics Setup', 'User Research Tools', 'Prototyping Environment', 'macOS Productivity', 'Collaboration Tools'],
            mid: ['Advanced Product Tools', 'Data Analysis Setup', 'A/B Testing Tools', 'Advanced Prototyping', 'Cross-team Collaboration'],
            senior: ['Strategic Product Tools', 'Executive Dashboards', 'Advanced Analytics', 'Leadership Platforms', 'Business Intelligence']
          },
          windows: {
            junior: ['Figma + Analytics Setup', 'User Research Tools', 'Windows Productivity', 'Prototyping Tools', 'Team Communication'],
            mid: ['Advanced Product Environment', 'Data Analysis Tools', 'Cross-platform Setup', 'Advanced Analytics', 'Strategic Tools'],
            senior: ['Executive Product Suite', 'Strategic Planning Tools', 'Advanced Analytics', 'Leadership Platforms', 'Business Tools']
          },
          linux: {
            junior: ['Web-based Product Tools', 'Open Source Analytics', 'Linux Productivity', 'Collaboration Setup', 'Research Tools'],
            mid: ['Advanced FOSS Product Tools', 'Data Analysis on Linux', 'Cross-platform Productivity', 'Advanced Collaboration', 'Strategic Setup'],
            senior: ['FOSS Product Leadership', 'Strategic Linux Tools', 'Advanced Analytics', 'Executive Setup', 'Enterprise Linux']
          }
        },
        'frontend': {
          macos: {
            junior: ['Install Homebrew', 'Setup Node.js/npm', 'Install VS Code', 'Configure Git', 'Setup Browser DevTools'],
            mid: ['Advanced Dev Environment', 'Docker Setup', 'Build Tool Configuration', 'Testing Environment', 'Performance Tools'],
            senior: ['Team Environment Setup', 'CI/CD Configuration', 'Advanced Tooling', 'Monitoring Setup', 'Architecture Tools']
          },
          windows: {
            junior: ['Install Node.js', 'Setup VS Code', 'Configure Git', 'Install WSL', 'Setup Browser Tools'],
            mid: ['Advanced Windows Dev Setup', 'Docker Desktop', 'Build Tools', 'Testing Frameworks', 'Performance Monitoring'],
            senior: ['Team Development Setup', 'CI/CD Integration', 'Advanced WSL Setup', 'Monitoring Tools', 'Architecture Planning']
          },
          linux: {
            junior: ['Package Manager Setup', 'Node.js Installation', 'VS Code Setup', 'Git Configuration', 'Terminal Setup'],
            mid: ['Advanced Linux Dev Environment', 'Container Setup', 'Build Optimization', 'Testing Infrastructure', 'Performance Tools'],
            senior: ['Team Environment Management', 'CI/CD Setup', 'Advanced Linux Tools', 'Monitoring Infrastructure', 'System Architecture']
          }
        },
        'backend': {
          macos: {
            junior: ['Homebrew Setup', 'Database Installation', 'API Development Tools', 'Terminal Configuration', 'IDE Setup'],
            mid: ['Advanced Server Environment', 'Container Management', 'Database Optimization', 'API Testing Tools', 'Monitoring Setup'],
            senior: ['Infrastructure Management', 'Advanced Database Tools', 'System Architecture Tools', 'Performance Monitoring', 'Security Tools']
          },
          windows: {
            junior: ['Package Manager Setup', 'Database Installation', 'IDE Configuration', 'WSL for Development', 'API Tools'],
            mid: ['Advanced Development Environment', 'Container Setup', 'Database Management', 'Testing Infrastructure', 'Monitoring Tools'],
            senior: ['Enterprise Development Setup', 'Advanced Infrastructure', 'System Architecture', 'Performance Tools', 'Security Management']
          },
          linux: {
            junior: ['Server Environment Setup', 'Database Installation', 'Development Tools', 'System Configuration', 'API Development'],
            mid: ['Advanced Server Setup', 'Container Orchestration', 'Database Optimization', 'Infrastructure Tools', 'Monitoring Systems'],
            senior: ['Enterprise Server Management', 'Advanced Infrastructure', 'System Architecture', 'Performance Optimization', 'Security Infrastructure']
          }
        },
        'devops': {
          macos: {
            junior: ['Terminal Setup', 'Docker Installation', 'Cloud CLI Tools', 'Git Configuration', 'Basic Automation'],
            mid: ['Infrastructure as Code', 'CI/CD Tools', 'Monitoring Setup', 'Container Orchestration', 'Security Tools'],
            senior: ['Platform Engineering', 'Advanced Infrastructure', 'Enterprise Tools', 'Strategic Planning Tools', 'Team Management']
          },
          windows: {
            junior: ['PowerShell Setup', 'Docker Desktop', 'Cloud Tools', 'WSL Configuration', 'Basic Scripts'],
            mid: ['Advanced Windows DevOps', 'Infrastructure Automation', 'CI/CD Setup', 'Monitoring Tools', 'Security Implementation'],
            senior: ['Enterprise Windows DevOps', 'Platform Strategy', 'Advanced Automation', 'Team Tools', 'Strategic Infrastructure']
          },
          linux: {
            junior: ['Linux Administration', 'Container Setup', 'Cloud CLI', 'System Configuration', 'Basic Automation'],
            mid: ['Advanced Linux DevOps', 'Infrastructure Automation', 'Container Orchestration', 'Monitoring Systems', 'Security Hardening'],
            senior: ['Enterprise Linux Infrastructure', 'Platform Engineering', 'Advanced Automation', 'Strategic Tools', 'Team Leadership']
          }
        }
      },
      
      essentialTools: {
        'ux-designer': {
          primary: ['Figma', 'Miro/Mural', 'Notion', 'Slack'],
          secondary: ['UserTesting', 'Hotjar', 'Google Analytics', 'Maze'],
          advanced: ['Principle', 'Framer', 'After Effects', 'Abstract'],
          byExperience: {
            junior: ['Figma basics', 'Miro collaboration', 'Basic prototyping', 'User interview tools'],
            mid: ['Advanced Figma', 'User testing tools', 'Analytics integration', 'Advanced prototyping'],
            senior: ['Design system tools', 'Advanced prototyping', 'Team collaboration platforms', 'Strategic planning tools']
          }
        },
        'ui-designer': {
          primary: ['Figma', 'Adobe Creative Suite', 'Sketch', 'InVision'],
          secondary: ['Principle', 'Framer', 'Zeplin', 'Abstract'],
          advanced: ['After Effects', 'Cinema 4D', 'Lottie', 'Rive'],
          byExperience: {
            junior: ['Basic design tools', 'Component libraries', 'Simple animations', 'Style guides'],
            mid: ['Advanced design tools', 'Complex animations', 'Design systems', 'Prototyping mastery'],
            senior: ['Strategic design tools', 'Advanced animation', 'Team design systems', 'Creative direction tools']
          }
        },
        'product-designer': {
          primary: ['Figma', 'Miro', 'Google Analytics', 'Notion'],
          secondary: ['Hotjar', 'Mixpanel', 'UserTesting', 'Amplitude'],
          advanced: ['Tableau', 'Looker', 'A/B Testing Tools', 'Customer Feedback Platforms'],
          byExperience: {
            junior: ['Basic design tools', 'Analytics viewing', 'User research basics', 'Simple prototyping'],
            mid: ['Advanced design tools', 'Data analysis', 'User testing', 'Product planning'],
            senior: ['Strategic design tools', 'Advanced analytics', 'Business intelligence', 'Executive reporting']
          }
        },
        'visual-designer': {
          primary: ['Adobe Creative Suite', 'Figma', 'Sketch', 'Canva Pro'],
          secondary: ['After Effects', 'Cinema 4D', 'Procreate', 'Webflow'],
          advanced: ['Blender', 'Houdini', 'TouchDesigner', 'Unreal Engine'],
          byExperience: {
            junior: ['Basic creative tools', 'Typography tools', 'Color management', 'Simple layouts'],
            mid: ['Advanced creative suite', 'Motion graphics', 'Brand systems', '3D basics'],
            senior: ['Creative direction tools', 'Advanced 3D/motion', 'Brand strategy tools', 'Creative leadership']
          }
        },
        'design-systems': {
          primary: ['Figma', 'Storybook', 'GitHub', 'VS Code'],
          secondary: ['Design Tokens Studio', 'Chromatic', 'Zeroheight', 'Abstract'],
          advanced: ['Style Dictionary', 'Lerna', 'Nx', 'Turborepo'],
          byExperience: {
            junior: ['Component libraries', 'Design tokens', 'Version control', 'Documentation tools'],
            mid: ['Advanced components', 'Token automation', 'Build systems', 'Testing tools'],
            senior: ['System architecture', 'Governance tools', 'Advanced automation', 'Strategic planning']
          }
        },
        'frontend': {
          primary: ['VS Code', 'Git', 'Node.js', 'Chrome DevTools'],
          secondary: ['Webpack/Vite', 'Jest/Testing Library', 'Prettier/ESLint'],
          advanced: ['Docker', 'Storybook', 'Cypress', 'Performance Tools'],
          byExperience: {
            junior: ['Basic IDE setup', 'Version control basics', 'Simple debugging', 'Basic testing'],
            mid: ['Advanced debugging', 'Testing frameworks', 'Build tools', 'Performance optimization'],
            senior: ['Architecture tools', 'Performance monitoring', 'Team development tools', 'Strategic planning']
          }
        },
        'backend': {
          primary: ['VS Code/IntelliJ', 'Git', 'Postman', 'Database Tools'],
          secondary: ['Docker', 'Kubernetes', 'Monitoring Tools', 'API Documentation'],
          advanced: ['Terraform', 'Ansible', 'Prometheus', 'Grafana'],
          byExperience: {
            junior: ['Basic IDE', 'API testing', 'Database basics', 'Version control'],
            mid: ['Advanced development', 'Container management', 'Monitoring setup', 'Infrastructure basics'],
            senior: ['Infrastructure as code', 'Advanced monitoring', 'System architecture', 'Team leadership tools']
          }
        },
        'fullstack': {
          primary: ['VS Code', 'Git', 'Node.js', 'Database Tools'],
          secondary: ['Docker', 'Postman', 'Testing Frameworks', 'Build Tools'],
          advanced: ['Kubernetes', 'CI/CD Tools', 'Monitoring', 'Performance Tools'],
          byExperience: {
            junior: ['Full stack IDE', 'Basic deployment', 'Simple testing', 'Version control'],
            mid: ['Advanced development', 'Container management', 'Testing automation', 'Performance tuning'],
            senior: ['Architecture tools', 'DevOps integration', 'System design', 'Team coordination']
          }
        },
        'mobile': {
          primary: ['Xcode/Android Studio', 'Git', 'Figma (dev mode)', 'Device Testing'],
          secondary: ['Firebase', 'TestFlight/Play Console', 'Charles Proxy', 'React Native Debugger'],
          advanced: ['Fastlane', 'CodePush', 'Flipper', 'Performance Profilers'],
          byExperience: {
            junior: ['Platform IDEs', 'Basic debugging', 'Simple testing', 'Version control'],
            mid: ['Advanced debugging', 'Performance tools', 'CI/CD integration', 'Testing automation'],
            senior: ['Architecture tools', 'Release management', 'Performance optimization', 'Team coordination']
          }
        },
        'devops': {
          primary: ['Terminal', 'Git', 'Docker', 'Cloud CLI'],
          secondary: ['Kubernetes', 'Terraform', 'Ansible', 'Jenkins'],
          advanced: ['Prometheus', 'Grafana', 'ELK Stack', 'Service Mesh'],
          byExperience: {
            junior: ['Basic CLI tools', 'Container basics', 'Simple automation', 'Version control'],
            mid: ['Infrastructure tools', 'Advanced containers', 'CI/CD pipelines', 'Monitoring setup'],
            senior: ['Platform engineering', 'Advanced orchestration', 'Strategic infrastructure', 'Team leadership']
          }
        },
        'qa': {
          primary: ['Testing Frameworks', 'Bug Tracking', 'Browser Testing', 'API Testing'],
          secondary: ['Selenium', 'Cypress', 'Postman', 'Performance Testing'],
          advanced: ['Load Testing', 'Security Testing', 'Mobile Testing', 'Automation Frameworks'],
          byExperience: {
            junior: ['Manual testing tools', 'Bug reporting', 'Basic automation', 'Test planning'],
            mid: ['Advanced automation', 'Performance testing', 'API testing', 'CI/CD integration'],
            senior: ['Testing strategy', 'Quality engineering', 'Team leadership', 'Test architecture']
          }
        },
        'product-manager': {
          primary: ['Jira/Linear', 'Notion/Confluence', 'Google Analytics', 'Slack'],
          secondary: ['Mixpanel/Amplitude', 'Figma (viewing)', 'Zoom', 'Google Workspace'],
          advanced: ['Tableau/Looker', 'A/B Testing Tools', 'Customer Feedback Platforms'],
          byExperience: {
            junior: ['Basic project management', 'Analytics viewing', 'Communication tools', 'Documentation'],
            mid: ['Advanced analytics', 'A/B testing', 'Customer feedback analysis', 'Strategic planning'],
            senior: ['Strategic planning tools', 'Advanced data analysis', 'Executive reporting', 'Business intelligence']
          }
        },
        'product-owner': {
          primary: ['Jira', 'Confluence', 'Azure DevOps', 'Slack'],
          secondary: ['Miro', 'Google Analytics', 'User Story Tools', 'Sprint Planning'],
          advanced: ['Advanced Analytics', 'Customer Journey Tools', 'Business Intelligence'],
          byExperience: {
            junior: ['Basic agile tools', 'Backlog management', 'User story writing', 'Team communication'],
            mid: ['Advanced agile practices', 'Stakeholder management', 'Data-driven decisions', 'Cross-team collaboration'],
            senior: ['Strategic product ownership', 'Advanced analytics', 'Business alignment', 'Leadership tools']
          }
        },
        'ux-researcher': {
          primary: ['UserTesting', 'Maze', 'Google Analytics', 'Survey Tools'],
          secondary: ['Hotjar', 'Dovetail', 'Calendly', 'Recording Software'],
          advanced: ['Statistical Analysis', 'Eye Tracking', 'Biometric Tools', 'Advanced Analytics'],
          byExperience: {
            junior: ['Basic research tools', 'Survey platforms', 'Interview software', 'Data collection'],
            mid: ['Advanced research methods', 'Data analysis tools', 'Research operations', 'Insight synthesis'],
            senior: ['Strategic research tools', 'Advanced analytics', 'Research leadership', 'Business impact tools']
          }
        },
        'content-designer': {
          primary: ['Figma', 'Google Docs', 'Notion', 'Grammarly'],
          secondary: ['Hemingway Editor', 'Content Management', 'Translation Tools', 'Style Guides'],
          advanced: ['Content Analytics', 'A/B Testing', 'Localization Platforms', 'Voice & Tone Tools'],
          byExperience: {
            junior: ['Basic writing tools', 'Style guides', 'Simple CMS', 'Collaboration tools'],
            mid: ['Advanced content tools', 'Analytics integration', 'Content operations', 'Cross-team collaboration'],
            senior: ['Content strategy tools', 'Advanced analytics', 'Content leadership', 'Business impact tools']
          }
        }
      },
      
      collaborationSetup: {
        'ux-designer': {
          tools: ['Figma Teams', 'Miro Boards', 'Slack Channels', 'Design Critique Sessions'],
          workflow: {
            junior: ['Join design critiques', 'Pair with senior designers', 'Regular feedback sessions', 'Learn design process'],
            mid: ['Lead design reviews', 'Cross-functional collaboration', 'Mentoring juniors', 'Process improvement'],
            senior: ['Facilitate design processes', 'Strategic planning sessions', 'Team leadership', 'Stakeholder management']
          },
          processes: ['Design Review Process', 'Handoff to Development', 'User Testing Coordination', 'Stakeholder Presentations']
        },
        'ui-designer': {
          tools: ['Figma Libraries', 'Component Reviews', 'Design System Meetings', 'Brand Guidelines'],
          workflow: {
            junior: ['Component creation', 'Design system learning', 'Style guide adherence', 'Feedback incorporation'],
            mid: ['System contribution', 'Cross-team design', 'Quality assurance', 'Design standards'],
            senior: ['System governance', 'Design direction', 'Team leadership', 'Strategic planning']
          },
          processes: ['Component Review', 'Design System Updates', 'Brand Compliance', 'Developer Handoff']
        },
        'product-designer': {
          tools: ['Product Planning', 'User Research Sessions', 'Cross-functional Meetings', 'Analytics Reviews'],
          workflow: {
            junior: ['Research participation', 'Design execution', 'Stakeholder feedback', 'Process learning'],
            mid: ['Research leadership', 'Product strategy input', 'Cross-team collaboration', 'Impact measurement'],
            senior: ['Strategic planning', 'Product vision', 'Team leadership', 'Executive communication']
          },
          processes: ['Product Discovery', 'Design Strategy', 'Impact Measurement', 'Stakeholder Alignment']
        },
        'visual-designer': {
          tools: ['Creative Reviews', 'Brand Meetings', 'Asset Management', 'Creative Collaboration'],
          workflow: {
            junior: ['Creative execution', 'Brand guideline adherence', 'Feedback incorporation', 'Asset creation'],
            mid: ['Creative direction input', 'Brand evolution', 'Cross-campaign work', 'Quality leadership'],
            senior: ['Creative strategy', 'Brand leadership', 'Team direction', 'Client management']
          },
          processes: ['Creative Review', 'Brand Evolution', 'Asset Management', 'Campaign Coordination']
        },
        'design-systems': {
          tools: ['Component Libraries', 'Documentation Platforms', 'Developer Meetings', 'Design Reviews'],
          workflow: {
            junior: ['Component development', 'Documentation writing', 'System learning', 'Feedback integration'],
            mid: ['System architecture', 'Cross-team coordination', 'Governance participation', 'Training delivery'],
            senior: ['System strategy', 'Governance leadership', 'Technical direction', 'Organizational change']
          },
          processes: ['System Governance', 'Component Review', 'Documentation Management', 'Training Coordination']
        },
        'frontend': {
          tools: ['GitHub/GitLab', 'Slack/Teams', 'Code Review Tools', 'CI/CD Pipelines'],
          workflow: {
            junior: ['Pair programming', 'Code review participation', 'Daily standups', 'Learning sessions'],
            mid: ['Code review leadership', 'Technical discussions', 'Cross-team collaboration', 'Architecture input'],
            senior: ['Architecture decisions', 'Technical leadership', 'Strategic planning', 'Team mentoring']
          },
          processes: ['Git Workflow', 'Code Review Standards', 'Deployment Process', 'Technical Documentation']
        },
        'backend': {
          tools: ['API Documentation', 'Database Reviews', 'Architecture Meetings', 'Security Reviews'],
          workflow: {
            junior: ['API development', 'Code reviews', 'Database work', 'Learning sessions'],
            mid: ['System design', 'Performance optimization', 'Security implementation', 'Cross-team collaboration'],
            senior: ['Architecture leadership', 'Technical strategy', 'Team mentoring', 'System planning']
          },
          processes: ['API Design Review', 'Database Schema Review', 'Security Assessment', 'Performance Review']
        },
        'fullstack': {
          tools: ['Full Stack Reviews', 'System Integration', 'Cross-team Coordination', 'End-to-end Testing'],
          workflow: {
            junior: ['Full stack development', 'Integration work', 'Testing participation', 'Learning coordination'],
            mid: ['System integration leadership', 'Cross-team coordination', 'Architecture contribution', 'Mentoring'],
            senior: ['Full stack architecture', 'System strategy', 'Technical leadership', 'Team coordination']
          },
          processes: ['Integration Planning', 'System Architecture', 'End-to-end Testing', 'Performance Optimization']
        },
        'mobile': {
          tools: ['Platform Reviews', 'App Store Coordination', 'Device Testing', 'Release Management'],
          workflow: {
            junior: ['Platform development', 'Testing participation', 'Release support', 'Learning sessions'],
            mid: ['Platform optimization', 'Release coordination', 'Performance tuning', 'Cross-platform work'],
            senior: ['Mobile strategy', 'Platform leadership', 'Technical direction', 'Team coordination']
          },
          processes: ['Platform Review', 'Release Management', 'Performance Testing', 'Store Optimization']
        },
        'devops': {
          tools: ['Infrastructure Planning', 'Deployment Coordination', 'Monitoring Setup', 'Security Implementation'],
          workflow: {
            junior: ['Infrastructure support', 'Deployment assistance', 'Monitoring setup', 'Learning automation'],
            mid: ['Infrastructure design', 'Deployment leadership', 'Monitoring optimization', 'Security implementation'],
            senior: ['Platform strategy', 'Infrastructure leadership', 'Strategic planning', 'Team coordination']
          },
          processes: ['Infrastructure Planning', 'Deployment Strategy', 'Monitoring Implementation', 'Security Review']
        },
        'qa': {
          tools: ['Test Planning', 'Quality Reviews', 'Automation Coordination', 'Release Testing'],
          workflow: {
            junior: ['Test execution', 'Bug reporting', 'Automation learning', 'Quality participation'],
            mid: ['Test leadership', 'Automation development', 'Quality coordination', 'Process improvement'],
            senior: ['Quality strategy', 'Testing leadership', 'Process design', 'Team coordination']
          },
          processes: ['Test Planning', 'Quality Review', 'Automation Strategy', 'Release Coordination']
        },
        'product-manager': {
          tools: ['Product Planning Tools', 'Analytics Dashboards', 'Communication Platforms', 'Documentation Systems'],
          workflow: {
            junior: ['Stakeholder meetings', 'Feature planning', 'Progress tracking', 'Process learning'],
            mid: ['Cross-functional leadership', 'Strategic planning', 'Data analysis', 'Team coordination'],
            senior: ['Product strategy', 'Executive communication', 'Team coordination', 'Strategic direction']
          },
          processes: ['Feature Planning', 'Stakeholder Communication', 'Progress Tracking', 'Success Measurement']
        },
        'product-owner': {
          tools: ['Agile Planning', 'Backlog Management', 'Sprint Coordination', 'Stakeholder Communication'],
          workflow: {
            junior: ['Backlog grooming', 'Sprint planning', 'Stakeholder updates', 'Process learning'],
            mid: ['Backlog strategy', 'Cross-team coordination', 'Stakeholder management', 'Process optimization'],
            senior: ['Product ownership strategy', 'Agile leadership', 'Strategic alignment', 'Team coaching']
          },
          processes: ['Backlog Management', 'Sprint Planning', 'Stakeholder Alignment', 'Agile Coaching']
        },
        'ux-researcher': {
          tools: ['Research Planning', 'Study Coordination', 'Insight Sharing', 'Research Operations'],
          workflow: {
            junior: ['Study execution', 'Data collection', 'Insight reporting', 'Method learning'],
            mid: ['Study leadership', 'Research strategy', 'Insight synthesis', 'Stakeholder education'],
            senior: ['Research strategy', 'Organizational impact', 'Team leadership', 'Strategic planning']
          },
          processes: ['Research Planning', 'Study Execution', 'Insight Communication', 'Research Operations']
        },
        'content-designer': {
          tools: ['Content Planning', 'Editorial Reviews', 'Brand Alignment', 'Content Operations'],
          workflow: {
            junior: ['Content creation', 'Editorial participation', 'Brand learning', 'Process adherence'],
            mid: ['Content strategy', 'Editorial leadership', 'Brand evolution', 'Cross-team collaboration'],
            senior: ['Content leadership', 'Strategic planning', 'Brand direction', 'Team coordination']
          },
          processes: ['Content Planning', 'Editorial Review', 'Brand Governance', 'Content Operations']
        }
      },
      
      platformAccess: {
        'ux-designer': {
          required: ['Design System Platform', 'User Research Tools', 'Analytics Dashboard', 'Collaboration Tools'],
          byLevel: {
            junior: ['Basic design tool access', 'Research viewing permissions', 'Team communication', 'Learning resources'],
            mid: ['Advanced tool access', 'Research creation permissions', 'Cross-team platforms', 'Analytics access'],
            senior: ['Admin access to design tools', 'Full research permissions', 'Strategic planning platforms', 'Executive dashboards']
          },
          integrations: ['Figma to Dev Handoff', 'Research to Analytics', 'Design to Documentation', 'User Testing Integration']
        },
        'ui-designer': {
          required: ['Design System Platform', 'Component Library', 'Brand Asset Management', 'Design Review Tools'],
          byLevel: {
            junior: ['Component library access', 'Brand guideline viewing', 'Basic design tools', 'Feedback platforms'],
            mid: ['Component creation access', 'Brand asset management', 'Advanced design tools', 'Review leadership'],
            senior: ['System administration', 'Brand strategy access', 'Design direction tools', 'Strategic planning']
          },
          integrations: ['Design System to Development', 'Brand to Design Tools', 'Component to Documentation', 'Review to Approval']
        },
        'product-designer': {
          required: ['Product Analytics', 'User Research Platform', 'Design Tools', 'Product Planning'],
          byLevel: {
            junior: ['Basic analytics access', 'Research participation', 'Design tool access', 'Planning viewing'],
            mid: ['Advanced analytics', 'Research leadership', 'Full design access', 'Planning contribution'],
            senior: ['Executive analytics', 'Research strategy', 'Design leadership', 'Strategic planning']
          },
          integrations: ['Analytics to Design', 'Research to Product', 'Design to Development', 'Product to Business']
        },
        'visual-designer': {
          required: ['Creative Asset Management', 'Brand Platform', 'Design Tools', 'Review Systems'],
          byLevel: {
            junior: ['Asset viewing access', 'Brand guideline access', 'Basic creative tools', 'Review participation'],
            mid: ['Asset creation access', 'Brand contribution', 'Advanced creative tools', 'Review leadership'],
            senior: ['Asset management admin', 'Brand strategy access', 'Creative direction tools', 'Strategic oversight']
          },
          integrations: ['Asset to Brand Management', 'Creative to Marketing', 'Design to Production', 'Brand to Guidelines']
        },
        'design-systems': {
          required: ['Component Library Platform', 'Documentation System', 'Version Control', 'Design Token Management'],
          byLevel: {
            junior: ['Component viewing', 'Documentation access', 'Basic version control', 'Token viewing'],
            mid: ['Component creation', 'Documentation editing', 'Advanced version control', 'Token management'],
            senior: ['System administration', 'Documentation strategy', 'Repository management', 'Architecture planning']
          },
          integrations: ['Components to Development', 'Tokens to Design Tools', 'Documentation to Teams', 'Version Control to Release']
        },
        'frontend': {
          required: ['Code Repository', 'CI/CD Platform', 'Monitoring Tools', 'Documentation Platform'],
          byLevel: {
            junior: ['Basic repository access', 'Development environment', 'Communication tools', 'Documentation viewing'],
            mid: ['Deployment permissions', 'Advanced monitoring', 'Code review tools', 'Documentation editing'],
            senior: ['Admin repository access', 'Infrastructure management', 'Strategic planning tools', 'Architecture oversight']
          },
          integrations: ['Git to CI/CD', 'Monitoring to Alerting', 'Documentation to Deployment', 'Code to Production']
        },
        'backend': {
          required: ['Code Repository', 'Database Management', 'API Documentation', 'Infrastructure Tools'],
          byLevel: {
            junior: ['Basic repository access', 'Database viewing', 'API documentation access', 'Basic infrastructure'],
            mid: ['Database management', 'API creation access', 'Infrastructure configuration', 'Monitoring access'],
            senior: ['Infrastructure administration', 'Database strategy', 'API architecture', 'System oversight']
          },
          integrations: ['Database to Applications', 'APIs to Frontend', 'Infrastructure to Deployment', 'Monitoring to Operations']
        },
        'fullstack': {
          required: ['Full Stack Repository', 'Database Access', 'Deployment Platforms', 'Monitoring Systems'],
          byLevel: {
            junior: ['Basic full access', 'Limited database access', 'Development deployment', 'Basic monitoring'],
            mid: ['Advanced full access', 'Database management', 'Staging deployment', 'Advanced monitoring'],
            senior: ['Administrative access', 'Database architecture', 'Production deployment', 'System oversight']
          },
          integrations: ['Frontend to Backend', 'Database to API', 'Development to Production', 'Monitoring to Analytics']
        },
        'mobile': {
          required: ['App Store Platforms', 'Mobile Analytics', 'Device Testing', 'Release Management'],
          byLevel: {
            junior: ['Development access', 'Basic analytics', 'Device testing access', 'Release viewing'],
            mid: ['Store management', 'Advanced analytics', 'Testing coordination', 'Release coordination'],
            senior: ['Store administration', 'Strategic analytics', 'Testing strategy', 'Release strategy']
          },
          integrations: ['Development to Store', 'Analytics to Product', 'Testing to Release', 'Performance to Optimization']
        },
        'devops': {
          required: ['Infrastructure Platforms', 'CI/CD Systems', 'Monitoring Dashboards', 'Security Tools'],
          byLevel: {
            junior: ['Basic infrastructure access', 'CI/CD viewing', 'Monitoring access', 'Security basics'],
            mid: ['Infrastructure management', 'CI/CD configuration', 'Advanced monitoring', 'Security implementation'],
            senior: ['Platform administration', 'Infrastructure strategy', 'Monitoring strategy', 'Security architecture']
          },
          integrations: ['Infrastructure to Applications', 'CI/CD to Deployment', 'Monitoring to Alerting', 'Security to Compliance']
        },
        'qa': {
          required: ['Test Management Platform', 'Bug Tracking', 'Automation Tools', 'Quality Dashboards'],
          byLevel: {
            junior: ['Test execution access', 'Bug reporting', 'Basic automation', 'Quality viewing'],
            mid: ['Test management', 'Bug triage', 'Automation development', 'Quality analysis'],
            senior: ['Testing strategy', 'Quality leadership', 'Automation architecture', 'Quality oversight']
          },
          integrations: ['Testing to Development', 'Bugs to Resolution', 'Automation to CI/CD', 'Quality to Release']
        },
        'product-manager': {
          required: ['Analytics Platform', 'Customer Feedback Tools', 'Planning Software', 'Communication Tools'],
          byLevel: {
            junior: ['Basic analytics access', 'Feature planning tools', 'Team communication', 'Feedback viewing'],
            mid: ['Advanced analytics', 'Customer research tools', 'Cross-functional platforms', 'Feedback analysis'],
            senior: ['Executive dashboards', 'Strategic planning tools', 'Business intelligence', 'Strategic communication']
          },
          integrations: ['Analytics to Planning', 'Feedback to Development', 'Planning to Execution', 'Communication to Alignment']
        },
        'product-owner': {
          required: ['Agile Planning Tools', 'Backlog Management', 'Sprint Tracking', 'Stakeholder Communication'],
          byLevel: {
            junior: ['Basic agile tools', 'Backlog viewing', 'Sprint participation', 'Team communication'],
            mid: ['Advanced agile tools', 'Backlog management', 'Sprint leadership', 'Stakeholder management'],
            senior: ['Agile strategy tools', 'Product ownership', 'Strategic planning', 'Executive communication']
          },
          integrations: ['Planning to Development', 'Backlog to Sprint', 'Communication to Alignment', 'Strategy to Execution']
        },
        'ux-researcher': {
          required: ['Research Platform', 'Data Collection Tools', 'Analysis Software', 'Insight Sharing'],
          byLevel: {
            junior: ['Research participation', 'Data collection access', 'Basic analysis', 'Report viewing'],
            mid: ['Research leadership', 'Advanced analysis', 'Insight creation', 'Strategic input'],
            senior: ['Research strategy', 'Advanced analytics', 'Organizational insights', 'Executive reporting']
          },
          integrations: ['Research to Product', 'Data to Insights', 'Analysis to Strategy', 'Insights to Action']
        },
        'content-designer': {
          required: ['Content Management System', 'Editorial Tools', 'Brand Guidelines', 'Analytics Platform'],
          byLevel: {
            junior: ['Content creation access', 'Editorial participation', 'Brand guideline viewing', 'Basic analytics'],
            mid: ['Content management', 'Editorial leadership', 'Brand contribution', 'Content analytics'],
            senior: ['Content strategy', 'Editorial oversight', 'Brand strategy', 'Strategic analytics']
          },
          integrations: ['Content to Product', 'Editorial to Brand', 'Guidelines to Creation', 'Analytics to Strategy']
        }
      },
      
      securitySetup: {
        'ux-designer': {
          requirements: ['2FA Setup', 'Design File Access Control', 'User Data Protection', 'NDA Compliance'],
          procedures: {
            junior: ['Basic security training', 'Password management', 'File sharing guidelines', 'Privacy basics'],
            mid: ['Advanced security practices', 'User data handling', 'Cross-team security', 'Compliance training'],
            senior: ['Security leadership', 'Compliance oversight', 'Team security management', 'Risk assessment']
          },
          tools: ['Password Manager', 'VPN Access', 'Secure File Sharing', 'Compliance Tools']
        },
        'ui-designer': {
          requirements: ['2FA Setup', 'Asset Protection', 'Brand Security', 'Design System Access'],
          procedures: {
            junior: ['Basic asset security', 'Brand protection training', 'Access control basics', 'Security awareness'],
            mid: ['Advanced asset management', 'Brand security practices', 'System security', 'Team security'],
            senior: ['Security strategy', 'Brand protection leadership', 'System security management', 'Risk oversight']
          },
          tools: ['Asset Management Security', 'Brand Protection Tools', 'Access Control', 'Security Monitoring']
        },
        'product-designer': {
          requirements: ['2FA Setup', 'Product Data Security', 'User Privacy', 'Analytics Security'],
          procedures: {
            junior: ['Product data basics', 'User privacy training', 'Analytics security', 'Compliance basics'],
            mid: ['Advanced data security', 'Privacy implementation', 'Security practices', 'Cross-team compliance'],
            senior: ['Data security strategy', 'Privacy leadership', 'Security governance', 'Risk management']
          },
          tools: ['Data Protection Tools', 'Privacy Management', 'Analytics Security', 'Compliance Monitoring']
        },
        'frontend': {
          requirements: ['Code Repository Security', 'Environment Access', 'API Key Management', 'Deployment Security'],
          procedures: {
            junior: ['Basic security training', 'SSH key setup', 'Environment guidelines', 'Security basics'],
            mid: ['Advanced security practices', 'Key management', 'Security reviews', 'Secure coding'],
            senior: ['Security architecture', 'Team security leadership', 'Compliance management', 'Risk assessment']
          },
          tools: ['SSH Keys', 'Environment Management', 'Security Scanners', 'Access Control']
        },
        'backend': {
          requirements: ['Server Security', 'Database Protection', 'API Security', 'Infrastructure Security'],
          procedures: {
            junior: ['Server security basics', 'Database security training', 'API security fundamentals', 'Security awareness'],
            mid: ['Advanced server security', 'Database encryption', 'API security implementation', 'Security monitoring'],
            senior: ['Security architecture', 'Infrastructure security', 'Security strategy', 'Compliance leadership']
          },
          tools: ['Server Security Tools', 'Database Encryption', 'API Security', 'Infrastructure Monitoring']
        },
        'devops': {
          requirements: ['Infrastructure Security', 'Deployment Security', 'Monitoring Security', 'Compliance Management'],
          procedures: {
            junior: ['Infrastructure security basics', 'Deployment security training', 'Monitoring setup', 'Compliance awareness'],
            mid: ['Advanced infrastructure security', 'Secure deployment practices', 'Security monitoring', 'Compliance implementation'],
            senior: ['Security architecture', 'Infrastructure security strategy', 'Compliance leadership', 'Risk management']
          },
          tools: ['Infrastructure Security', 'Deployment Security', 'Security Monitoring', 'Compliance Tools']
        },
        'product-manager': {
          requirements: ['Data Access Security', 'Customer Privacy', 'Business Intelligence Security', 'Communication Security'],
          procedures: {
            junior: ['Basic data security', 'Privacy training', 'Communication guidelines', 'Security awareness'],
            mid: ['Advanced data handling', 'Privacy compliance', 'Security awareness', 'Cross-team security'],
            senior: ['Security strategy', 'Compliance leadership', 'Risk management', 'Executive security']
          },
          tools: ['Data Access Controls', 'Privacy Tools', 'Secure Communication', 'Compliance Monitoring']
        },
        'qa': {
          requirements: ['Test Data Security', 'Environment Security', 'Bug Report Security', 'Quality Security'],
          procedures: {
            junior: ['Test data security basics', 'Environment security training', 'Secure bug reporting', 'Security awareness'],
            mid: ['Advanced test security', 'Environment management', 'Security testing', 'Compliance testing'],
            senior: ['Security testing strategy', 'Quality security leadership', 'Compliance oversight', 'Risk assessment']
          },
          tools: ['Test Data Protection', 'Environment Security', 'Secure Bug Tracking', 'Security Testing Tools']
        }
      },
      
      teamWorkflow: {
        'ux-designer': {
          process: 'User-Centered Design Process',
          phases: ['Research', 'Ideation', 'Design', 'Testing', 'Implementation'],
          responsibilities: {
            junior: ['Execute design tasks', 'Participate in research', 'Learn from feedback', 'Support senior designers'],
            mid: ['Lead design projects', 'Conduct user research', 'Mentor junior designers', 'Drive design decisions'],
            senior: ['Design strategy', 'Process optimization', 'Team leadership', 'Stakeholder management']
          },
          ceremonies: ['Design Critiques', 'User Testing Sessions', 'Stakeholder Reviews', 'Sprint Planning']
        },
        'ui-designer': {
          process: 'Visual Design Process',
          phases: ['Analysis', 'Concept', 'Design', 'Review', 'Implementation'],
          responsibilities: {
            junior: ['Execute visual designs', 'Follow design systems', 'Participate in reviews', 'Learn brand guidelines'],
            mid: ['Lead visual projects', 'Contribute to design systems', 'Guide junior designers', 'Drive visual decisions'],
            senior: ['Visual strategy', 'Design system evolution', 'Team leadership', 'Brand evolution']
          },
          ceremonies: ['Design Reviews', 'System Updates', 'Brand Reviews', 'Quality Assurance']
        },
        'product-designer': {
          process: 'Product Design Process',
          phases: ['Discovery', 'Definition', 'Design', 'Testing', 'Launch'],
          responsibilities: {
            junior: ['Execute product designs', 'Support research activities', 'Learn product thinking', 'Collaborate with teams'],
            mid: ['Lead product features', 'Drive design strategy', 'Coordinate cross-functional work', 'Measure impact'],
            senior: ['Product design strategy', 'Cross-functional leadership', 'Business impact', 'Team development']
          },
          ceremonies: ['Product Reviews', 'Cross-functional Planning', 'Impact Reviews', 'Strategy Sessions']
        },
        'frontend': {
          process: 'Agile Development Process',
          phases: ['Planning', 'Development', 'Testing', 'Review', 'Deployment'],
          responsibilities: {
            junior: ['Code implementation', 'Testing participation', 'Code review learning', 'Bug fixes'],
            mid: ['Feature leadership', 'Code review conducting', 'Technical decisions', 'Architecture input'],
            senior: ['Architecture decisions', 'Team mentoring', 'Technical strategy', 'Cross-team coordination']
          },
          ceremonies: ['Daily Standups', 'Sprint Planning', 'Code Reviews', 'Retrospectives']
        },
        'backend': {
          process: 'Backend Development Process',
          phases: ['Analysis', 'Design', 'Implementation', 'Testing', 'Deployment'],
          responsibilities: {
            junior: ['API implementation', 'Database work', 'Testing participation', 'Documentation'],
            mid: ['System design', 'Performance optimization', 'Security implementation', 'Code leadership'],
            senior: ['Architecture leadership', 'Technical strategy', 'System optimization', 'Team mentoring']
          },
          ceremonies: ['Architecture Reviews', 'Performance Reviews', 'Security Reviews', 'Technical Planning']
        },
        'devops': {
          process: 'Infrastructure Management Process',
          phases: ['Planning', 'Implementation', 'Monitoring', 'Optimization', 'Scaling'],
          responsibilities: {
            junior: ['Infrastructure support', 'Monitoring setup', 'Basic automation', 'Documentation'],
            mid: ['Infrastructure design', 'Advanced automation', 'Performance optimization', 'Security implementation'],
            senior: ['Platform strategy', 'Infrastructure leadership', 'Strategic planning', 'Team development']
          },
          ceremonies: ['Infrastructure Planning', 'Performance Reviews', 'Security Reviews', 'Platform Strategy']
        },
        'product-manager': {
          process: 'Product Development Lifecycle',
          phases: ['Discovery', 'Planning', 'Development', 'Launch', 'Optimization'],
          responsibilities: {
            junior: ['Feature specification', 'Progress tracking', 'Stakeholder communication', 'Market research'],
            mid: ['Product strategy', 'Cross-functional leadership', 'Data analysis', 'Roadmap planning'],
            senior: ['Product vision', 'Strategic planning', 'Executive communication', 'Business strategy']
          },
          ceremonies: ['Product Planning', 'Stakeholder Reviews', 'Launch Reviews', 'Strategy Sessions']
        },
        'qa': {
          process: 'Quality Assurance Process',
          phases: ['Planning', 'Design', 'Execution', 'Analysis', 'Reporting'],
          responsibilities: {
            junior: ['Test execution', 'Bug reporting', 'Test case creation', 'Quality participation'],
            mid: ['Test leadership', 'Automation development', 'Quality analysis', 'Process improvement'],
            senior: ['Quality strategy', 'Testing leadership', 'Process design', 'Quality governance']
          },
          ceremonies: ['Test Planning', 'Quality Reviews', 'Automation Reviews', 'Release Planning']
        }
      }
    };

    // Helper function to get role-specific content
    const getRoleContent = (section, role, experience, os) => {
      const roleData = contentDatabase[section]?.[role];
      if (!roleData) return null;

      // For resources and workEnvironment, use nested structure
      if (section === 'resources' || section === 'workEnvironment') {
        return roleData[experience]?.[os] || roleData[experience]?.all || [];
      }

      // For other sections, combine general and experience-specific content
      const general = roleData.all || [];
      const specific = roleData[experience] || [];
      const byLevel = roleData.byLevel?.[experience] || [];
      
      return {
        general,
        specific,
        byLevel,
        ...roleData
      };
    };

    return getRoleContent(section, role, experience, os);
  };

  const StepContent = ({ step }) => {
    const contentData = getDetailedContent(step.id, userProfile);

    const stepContent = {
      profile: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                value={userProfile.name}
                onChange={(e) => setUserProfile(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
              <select
                value={userProfile.role}
                onChange={(e) => setUserProfile(prev => ({ ...prev, role: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                value={userProfile.experience}
                onChange={(e) => setUserProfile(prev => ({ ...prev, experience: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select experience level</option>
                <option value="junior">Junior (0-2 years)</option>
                <option value="mid">Mid-level (2-5 years)</option>
                <option value="senior">Senior (5+ years)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Operating System</label>
              <select
                value={userProfile.os}
                onChange={(e) => setUserProfile(prev => ({ ...prev, os: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select your OS</option>
                <option value="macos">macOS</option>
                <option value="windows">Windows</option>
                <option value="linux">Linux</option>
              </select>
            </div>
          </div>
        </div>
      ),
      
      environment: (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Work Environment Setup</h3>
            <div className="space-y-4">
              {contentData && (
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-medium text-gray-800 mb-2">Role-Specific Environment Setup</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {contentData.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="bg-blue-50 p-4 rounded border border-blue-200">
                <h4 className="font-medium text-blue-800 mb-2">Universal Setup</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Install team communication tools</li>
                  <li>• Set up password manager access</li>
                  <li>• Configure calendar and email</li>
                  <li>• Install VPN if required</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ),
      
      tools: (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Essential Tools</h3>
            <div className="space-y-4">
              {contentData && (
                <>
                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium text-gray-800 mb-2">Primary Tools</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {contentData.primary?.map((tool, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium text-gray-800 mb-2">Experience Level Focus</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {contentData.byExperience?.[userProfile.experience]?.map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ),
      
      collaboration: (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Collaboration Setup</h3>
            <div className="space-y-4">
              {contentData && (
                <>
                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium text-gray-800 mb-2">Collaboration Tools</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {contentData.tools?.map((tool, index) => (
                        <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
                    <h4 className="font-medium text-yellow-800 mb-2">Your Workflow Responsibilities</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      {contentData.workflow?.[userProfile.experience]?.map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ),
      
      platform: (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Platform Access</h3>
            <div className="space-y-4">
              {contentData && (
                <>
                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium text-gray-800 mb-2">Required Platform Access</h4>
                    <ul className="text-sm text-gray-600 space-y-2">
                      {contentData.required?.map((platform, index) => (
                        <li key={index} className="flex items-center">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                          {platform}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-purple-50 p-4 rounded border border-purple-200">
                    <h4 className="font-medium text-purple-800 mb-2">Access Level: {userProfile.experience}</h4>
                    <ul className="text-sm text-purple-700 space-y-1">
                      {contentData.byLevel?.[userProfile.experience]?.map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ),
      
      security: (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Security Setup</h3>
            <div className="space-y-4">
              {contentData && (
                <>
                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium text-gray-800 mb-2">Security Requirements</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {contentData.requirements?.map((req, index) => (
                        <li key={index}>• {req}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-red-50 p-4 rounded border border-red-200">
                    <h4 className="font-medium text-red-800 mb-2">Experience Level Procedures</h4>
                    <ul className="text-sm text-red-700 space-y-1">
                      {contentData.procedures?.[userProfile.experience]?.map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      ),
      
      workflow: (
        <div className="space-y-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">Team Workflow</h3>
            <div className="space-y-4">
              {contentData && (
                <>
                  <div className="bg-white p-4 rounded border">
                    <h4 className="font-medium text-gray-800 mb-2">{contentData.process}</h4>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {contentData.phases?.map((phase, index) => (
                        <span key={index} className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-sm">
                          {phase}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded border border-green-200">
                    <h4 className="font-medium text-green-800 mb-2">Your Responsibilities ({userProfile.experience})</h4>
                    <ul className="text-sm text-green-700 space-y-1">
                      {contentData.responsibilities?.[userProfile.experience]?.map((item, index) => (
                        <li key={index}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded border border-blue-200">
                    <h4 className="font-medium text-blue-800 mb-2">Team Ceremonies</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {contentData.ceremonies?.map((ceremony, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                          {ceremony}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )
    };

    return stepContent[step.id] || (
      <div className="space-y-4">
        <p className="text-gray-600">Configuration for this step can be customized based on your team's specific needs.</p>
        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-medium text-blue-900 mb-2">Customization Example:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Add your specific tools and platforms</li>
            <li>• Include company-specific setup instructions</li>
            <li>• Integrate with your existing systems</li>
            <li>• Add role-specific requirements</li>
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{ONBOARDING_CONFIG.company.logo}</span>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">{ONBOARDING_CONFIG.company.name}</h1>
                <p className="text-sm text-gray-500">Team Onboarding</p>
              </div>
            </div>
            <button
              onClick={() => setShowChat(!showChat)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              AI Assistant
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden sticky top-24">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Onboarding Steps</h2>
                <p className="text-sm text-gray-500 mt-1">Complete all steps to finish onboarding</p>
              </div>
              <div className="p-2">
                {ONBOARDING_CONFIG.steps.map((step, index) => {
                  const Icon = step.icon;
                  const isCompleted = completedSteps.has(step.id);
                  const isCurrent = index === currentStep;
                  
                  return (
                    <button
                      key={step.id}
                      onClick={() => setCurrentStep(index)}
                      className={`w-full flex items-center p-3 rounded-lg text-left transition-colors ${
                        isCurrent 
                          ? 'bg-blue-50 border border-blue-200' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        isCompleted 
                          ? 'bg-green-100 text-green-600' 
                          : isCurrent 
                            ? 'bg-blue-100 text-blue-600' 
                            : 'bg-gray-100 text-gray-400'
                      }`}>
                        {isCompleted ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <Icon className="w-4 h-4" />
                        )}
                      </div>
                      <div className="ml-3 flex-1">
                        <p className={`text-sm font-medium ${
                          isCurrent ? 'text-blue-900' : 'text-gray-900'
                        }`}>
                          {step.title}
                        </p>
                        <p className="text-xs text-gray-500">{step.category}</p>
                      </div>
                      {isCurrent && <ChevronRight className="w-4 h-4 text-blue-600" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      {ONBOARDING_CONFIG.steps[currentStep]?.title}
                    </h1>
                    <p className="text-gray-600 mt-1">
                      {ONBOARDING_CONFIG.steps[currentStep]?.description}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-500">
                      Step {currentStep + 1} of {ONBOARDING_CONFIG.steps.length}
                    </span>
                    <div className="w-32 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${((currentStep + 1) / ONBOARDING_CONFIG.steps.length) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <StepContent step={ONBOARDING_CONFIG.steps[currentStep]} />
                
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                  <button
                    onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                    disabled={currentStep === 0}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleStepComplete(ONBOARDING_CONFIG.steps[currentStep].id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Mark Complete
                    </button>
                    <button
                      onClick={() => setCurrentStep(Math.min(ONBOARDING_CONFIG.steps.length - 1, currentStep + 1))}
                      disabled={currentStep === ONBOARDING_CONFIG.steps.length - 1}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => setShowSection(showSection === 'resources' ? null : 'resources')}
                className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow text-left"
              >
                <div className="flex items-center space-x-3">
                  <Download className="w-5 h-5 text-blue-600" />
                  <div>
                    <h3 className="font-medium text-gray-900">Resources</h3>
                    <p className="text-sm text-gray-500">Role-specific learning materials</p>
                  </div>
                </div>
              </button>
              
              <button
                onClick={() => setShowSection(showSection === 'documentation' ? null : 'documentation')}
                className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow text-left"
              >
                <div className="flex items-center space-x-3">
                  <Globe className="w-5 h-5 text-green-600" />
                  <div>
                    <h3 className="font-medium text-gray-900">Documentation</h3>
                    <p className="text-sm text-gray-500">Team processes and guides</p>
                  </div>
                </div>
              </button>
              
              <button
                onClick={() => setShowSection(showSection === 'teamDirectory' ? null : 'teamDirectory')}
                className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow text-left"
              >
                <div className="flex items-center space-x-3">
                  <Users className="w-5 h-5 text-purple-600" />
                  <div>
                    <h3 className="font-medium text-gray-900">Team Directory</h3>
                    <p className="text-sm text-gray-500">Your team contacts and mentors</p>
                  </div>
                </div>
              </button>
            </div>

            {/* Expanded Section Content */}
            {showSection && userProfile.role && userProfile.experience && userProfile.os && (
              <div className="mt-6 bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold text-gray-900 capitalize">{showSection}</h2>
                  <button
                    onClick={() => setShowSection(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
                
                {(() => {
                  const sectionData = getDetailedContent(showSection, userProfile);
                  
                  if (showSection === 'resources') {
                    return (
                      <div className="space-y-4">
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <h3 className="font-medium text-blue-900 mb-2">
                            Resources for {userProfile.role?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())} 
                            ({userProfile.experience} level, {userProfile.os})
                          </h3>
                          <ul className="text-sm text-blue-800 space-y-1">
                            {sectionData?.map((resource, index) => (
                              <li key={index} className="flex items-center">
                                <Download className="w-3 h-3 mr-2" />
                                {resource}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  }
                  
                  if (showSection === 'documentation') {
                    return (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-gray-50 p-4 rounded-lg">
                            <h3 className="font-medium text-gray-900 mb-2">General Documentation</h3>
                            <ul className="text-sm text-gray-600 space-y-1">
                              {sectionData?.general?.map((doc, index) => (
                                <li key={index}>• {doc}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-green-50 p-4 rounded-lg">
                            <h3 className="font-medium text-green-900 mb-2">{userProfile.experience} Level Docs</h3>
                            <ul className="text-sm text-green-700 space-y-1">
                              {sectionData?.specific?.map((doc, index) => (
                                <li key={index}>• {doc}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  
                  if (showSection === 'teamDirectory') {
                    return (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="bg-purple-50 p-4 rounded-lg">
                            <h3 className="font-medium text-purple-900 mb-2">Key Contacts</h3>
                            <ul className="text-sm text-purple-700 space-y-1">
                              {sectionData?.contacts?.map((contact, index) => (
                                <li key={index}>• {contact}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-orange-50 p-4 rounded-lg">
                            <h3 className="font-medium text-orange-900 mb-2">Your Mentors</h3>
                            <ul className="text-sm text-orange-700 space-y-1">
                              {sectionData?.mentors?.[userProfile.experience]?.map((mentor, index) => (
                                <li key={index}>• {mentor}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-indigo-50 p-4 rounded-lg">
                            <h3 className="font-medium text-indigo-900 mb-2">Collaborators</h3>
                            <ul className="text-sm text-indigo-700 space-y-1">
                              {sectionData?.collaborators?.map((collab, index) => (
                                <li key={index}>• {collab}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  
                  return null;
                })()}
              </div>
            )}

            {showSection && (!userProfile.role || !userProfile.experience || !userProfile.os) && (
              <div className="mt-6 bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                <p className="text-yellow-800 text-sm">
                  Please complete your profile (role, experience level, and operating system) to see personalized content.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Chat Assistant */}
      {showChat && (
        <div className="fixed bottom-4 right-4 w-80 h-96 bg-white rounded-lg shadow-lg border border-gray-200 flex flex-col z-50">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900">AI Assistant</h3>
              <button
                onClick={() => setShowChat(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {chatMessages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    msg.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                placeholder="Ask for help..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={sendChatMessage}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UniversalOnboarding;