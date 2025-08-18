// Company Configuration
// Customize this file with your company's branding and information

export const companyConfig = {
  // Basic Company Information
  name: "Your Company Name",
  shortName: "YCN", // Used for logo placeholder
  description: "Welcome to our amazing team!",
  
  // Branding
  branding: {
    primaryColor: "#3B82F6",
    secondaryColor: "#10B981",
    accentColor: "#F59E0B",
    logo: "/logo.png", // Place your logo in public/logo.png
    favicon: "/favicon.ico",
    
    // Color themes for different roles
    roleColors: {
      design: "#8B5CF6", // Purple for design roles
      engineering: "#3B82F6", // Blue for engineering roles
      product: "#10B981", // Green for product roles
      operations: "#F59E0B", // Orange for operations roles
      qa: "#EF4444", // Red for QA roles
      leadership: "#6B7280" // Gray for leadership roles
    }
  },

  // Company Culture & Values
  culture: {
    values: [
      "Innovation and Creativity",
      "Collaboration and Teamwork", 
      "Continuous Learning",
      "Customer Focus",
      "Quality and Excellence"
    ],
    workStyle: "hybrid", // "remote", "office", "hybrid"
    timezone: "PST", // Primary company timezone
  },

  // Contact Information
  contacts: {
    hr: {
      name: "HR Team",
      email: "hr@yourcompany.com",
      slack: "#hr-help"
    },
    it: {
      name: "IT Support",
      email: "it@yourcompany.com",
      slack: "#it-support"
    },
    onboarding: {
      name: "Onboarding Team",
      email: "onboarding@yourcompany.com",
      slack: "#new-hires"
    }
  },

  // Company Tools & Platforms
  tools: {
    communication: ["Slack", "Microsoft Teams", "Zoom"],
    projectManagement: ["Jira", "Linear", "Asana", "Notion"],
    development: ["GitHub", "GitLab", "Bitbucket"],
    design: ["Figma", "Adobe Creative Suite", "Sketch"],
    documentation: ["Confluence", "Notion", "GitBook"],
    analytics: ["Google Analytics", "Mixpanel", "Amplitude"]
  },

  // Office Locations (if applicable)
  locations: [
    {
      name: "Headquarters",
      address: "123 Main St, San Francisco, CA 94105",
      timezone: "PST",
      type: "main"
    },
    {
      name: "Remote",
      address: "Distributed Team",
      timezone: "Various",
      type: "remote"
    }
  ],

  // Onboarding Specific Settings
  onboarding: {
    welcomeMessage: "Welcome to our team! We're excited to have you join us on this journey.",
    completionReward: "Congratulations! You're all set up and ready to make an impact!",
    estimatedTimeByRole: {
      "ux-designer": "2-3 hours",
      "frontend": "3-4 hours", 
      "backend": "3-4 hours",
      "product-manager": "2-3 hours",
      "devops": "4-5 hours",
      "qa": "2-3 hours"
    },
    mentorshipProgram: true,
    buddySystem: true
  },

  // Integration Settings
  integrations: {
    slack: {
      enabled: false,
      webhookUrl: import.meta.env.VITE_SLACK_WEBHOOK_URL
    },
    email: {
      enabled: false,
      apiKey: import.meta.env.VITE_EMAIL_API_KEY
    },
    analytics: {
      enabled: false,
      trackingId: import.meta.env.VITE_ANALYTICS_TRACKING_ID
    }
  }
};
