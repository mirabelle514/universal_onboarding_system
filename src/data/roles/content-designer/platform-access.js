export const platformAccess = {
  junior: {
    required: [
      { platform: 'Figma', access: 'Editor', purpose: 'Content integration in design files', setup: 'Request editor access to design files and content layers' },
      { platform: 'Slack', access: 'Member', purpose: 'Content team communication', setup: 'Join #content-design, #design-team, #product-team channels' },
      { platform: 'Notion', access: 'Editor', purpose: 'Content documentation and style guides', setup: 'Request editor access to content workspace' },
      { platform: 'Google Workspace', access: 'Editor', purpose: 'Collaborative writing and documentation', setup: 'Request access to Docs, Sheets, and Drive' }
    ],
    optional: [
      { platform: 'Grammarly', access: 'Premium', purpose: 'Advanced writing assistance', setup: 'Request premium Grammarly account for team' },
      { platform: 'Hemingway Editor', access: 'Plus', purpose: 'Writing clarity and readability', setup: 'Request premium account for advanced features' }
    ]
  },
  mid: {
    required: [
      { platform: 'ContentKing', access: 'Editor', purpose: 'Content optimization and performance tracking', setup: 'Request editor access to content optimization platform' },
      { platform: 'Miro', access: 'Editor', purpose: 'Content strategy planning and mapping', setup: 'Request editor permissions for strategy boards' },
      { platform: 'Airtable', access: 'Creator', purpose: 'Content workflow and inventory management', setup: 'Request creator permissions for database management' },
      { platform: 'Zeplin', access: 'Reviewer', purpose: 'Design handoff and content specifications', setup: 'Request reviewer access to design handoff platform' }
    ],
    optional: [
      { platform: 'GatherContent', access: 'Editor', purpose: 'Content planning and collaboration', setup: 'Request editor access to content planning workspace' },
      { platform: 'Contentful', access: 'Editor', purpose: 'Headless CMS content management', setup: 'Request editor permissions for CMS platform' }
    ]
  },
  senior: {
    required: [
      { platform: 'Enterprise CMS Platform', access: 'Admin', purpose: 'Large-scale content management and governance', setup: 'Request admin access to enterprise content management system' },
      { platform: 'AI Content Tools', access: 'Admin', purpose: 'AI-assisted content creation and strategy', setup: 'Request admin access to AI content platforms and APIs' },
      { platform: 'Content Analytics Suite', access: 'Admin', purpose: 'Advanced content performance analysis', setup: 'Request admin access to enterprise analytics platform' },
      { platform: 'Content Automation Platform', access: 'Admin', purpose: 'Workflow automation and content operations', setup: 'Request admin permissions for automation and workflow tools' }
    ],
    optional: [
      { platform: 'Machine Learning Platform', access: 'Data Scientist', purpose: 'Predictive content analytics', setup: 'Request data scientist access to ML platforms for content analysis' },
      { platform: 'Content Governance Platform', access: 'Admin', purpose: 'Content compliance and governance', setup: 'Request admin access to governance and compliance tools' }
    ]
  }
};
