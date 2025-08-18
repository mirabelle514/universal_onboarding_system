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

## Quick Start

### **Development**
```bash
git clone git@github.com:mirabelle514/universal_onboarding_system.git
cd universal_onboarding_system
npm install
npm run dev
```

### **Production Deployment (One Command)**
```bash
# For cPanel hosting
./deploy.sh cpanel

# For other hosting platforms
./deploy.sh build
```

## How Companies Can Use This

### 1. **Customization for Your Company**
Edit the configuration files in `src/data/`:
- **`roleConfigs.js`** - Add/modify roles specific to your company
- **`checklistData.js`** - Customize onboarding tasks and requirements
- **`detailedInstructions.js`** - Add company-specific setup instructions

### 2. **Brand Integration**
- Update company name, logo, and colors in the configuration
- Modify the welcome messages and descriptions
- Add your company's specific tools and workflows

### 3. **Production Deployment**

#### **Standard Build Commands**
```bash
# Clean install dependencies
npm ci

# Clear cache (if needed)
npm cache clean --force
rm -rf node_modules/.cache
rm -rf dist

# Build for production
npm run build

# Preview production build locally
npm run preview
```

#### **cPanel Deployment**
```bash
# 1. Build the project
npm run build

# 2. Upload dist/ folder contents to public_html/
# - Upload all files from dist/ to your cPanel public_html directory
# - Ensure index.html is in the root of public_html
# - Upload assets/ folder to public_html/assets/

# 3. Configure .htaccess for React Router (create in public_html/)
echo 'Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]' > .htaccess
```

#### **Cache Management**
```bash
# Clear all caches before deployment
npm cache clean --force
rm -rf node_modules/.cache
rm -rf .vite
rm -rf dist

# Reinstall and rebuild
npm ci
npm run build
```

#### **Deploy to Static Hosting**
```bash
# Netlify
npm run build && npx netlify deploy --prod --dir=dist

# Vercel
npm run build && npx vercel --prod

# GitHub Pages
npm run build && npx gh-pages -d dist
```

### 4. **Integration Possibilities**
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

## Production Deployment Checklist

### **Pre-Deployment**
- [ ] Update company configuration in `src/config/company.js`
- [ ] Set environment variables in `.env.production`
- [ ] Test build locally with `npm run preview`
- [ ] Clear all caches

### **cPanel Deployment Steps**
1. **Build**: Run `npm run build`
2. **Upload**: Copy `dist/` contents to `public_html/`
3. **Configure**: Add `.htaccess` for React Router
4. **Test**: Verify all routes work correctly
5. **SSL**: Ensure HTTPS is enabled in cPanel

### **Performance Optimization**
```bash
# Analyze bundle size
npm run build -- --analyze

# Check for unused dependencies
npx depcheck

# Optimize images (if any)
npx imagemin-cli src/assets/**/* --out-dir=dist/assets
```

### **Troubleshooting**
- **404 errors**: Check `.htaccess` configuration
- **Blank page**: Check browser console for errors
- **Assets not loading**: Verify file paths and permissions
- **Build fails**: Clear cache and reinstall dependencies

## License

MIT License - Free for commercial and personal use.