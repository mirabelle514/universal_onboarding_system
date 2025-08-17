# Universal Onboarding System

**Built by Mirabelle Doiron**

A comprehensive, role-based onboarding system that provides detailed step-by-step instructions for any team member, regardless of their role, experience level, or operating system.

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + Tailwind Merge + clsx
- **Icons**: Lucide React
- **Routing**: React Router DOM
- **Build Tools**: Vite + ESLint
- **Language**: JavaScript (ES6+)

## Features

- **13+ Role Support**: UX/UI Designers, Product Designers, Frontend/Backend/Full-stack Developers, Mobile Developers, DevOps Engineers, QA Engineers, Product Managers, UX Researchers, Content Designers
- **Experience-level adaptation** (Junior, Mid-level, Senior)
- **Operating system optimization** (macOS, Windows, Linux)
- **Interactive checklists** with progress tracking
- **Copy-paste functionality** for all terminal commands
- **Expandable step-by-step instructions**
- **AI chat assistant** integration ready

## How Companies Can Use This

### 1. **Quick Deployment**
```bash
git clone git@github.com:mirabelle514/universal_onboarding_system.git
cd universal_onboarding_system
npm install
npm run dev
```

### 2. **Customization for Your Company**
Edit the configuration files in `src/data/`:
- **`roleConfigs.js`** - Add/modify roles specific to your company
- **`checklistData.js`** - Customize onboarding tasks and requirements
- **`detailedInstructions.js`** - Add company-specific setup instructions

### 3. **Brand Integration**
- Update company name, logo, and colors in the configuration
- Modify the welcome messages and descriptions
- Add your company's specific tools and workflows

### 4. **Deployment Options**
```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to any static hosting (Netlify, Vercel, GitHub Pages)
```

### 5. **Integration Possibilities**
- **HR Systems**: Integrate with existing onboarding workflows
- **Chat Systems**: Connect the AI assistant to Claude, ChatGPT, or custom APIs
- **Analytics**: Track onboarding completion rates and bottlenecks
- **Single Sign-On**: Add authentication for company-specific access

## Benefits for Companies

- **Standardized Onboarding**: Consistent experience across all new hires
- **Role-Specific Guidance**: Tailored instructions for each position
- **Reduced IT Support**: Self-service setup with clear instructions
- **Cross-Platform Support**: Works regardless of employee's operating system
- **Scalable**: Easy to maintain and update as your company grows
- **Open Source**: Full control and customization capabilities

## License

MIT License - Free for commercial and personal use.