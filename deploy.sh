#!/bin/bash

# Universal Onboarding System - Production Deployment Script
# Usage: ./deploy.sh [clean|build|cpanel]

set -e

echo "🚀 Universal Onboarding System Deployment"
echo "=========================================="

# Function to clean cache and dependencies
clean_cache() {
    echo "🧹 Cleaning cache and dependencies..."
    npm cache clean --force
    rm -rf node_modules/.cache
    rm -rf .vite
    rm -rf dist
    echo "✅ Cache cleaned"
}

# Function to install dependencies
install_deps() {
    echo "📦 Installing dependencies..."
    npm ci
    echo "✅ Dependencies installed"
}

# Function to build for production
build_production() {
    echo "🔨 Building for production..."
    npm run build
    echo "✅ Production build complete"
    
    # Show build info
    echo "📊 Build Summary:"
    ls -la dist/
    echo ""
    du -sh dist/
}

# Function to prepare for cPanel deployment
prepare_cpanel() {
    echo "📋 Preparing cPanel deployment files..."
    
    # Copy .htaccess to dist folder
    cp .htaccess dist/
    
    # Create deployment instructions
    cat > dist/DEPLOYMENT_INSTRUCTIONS.txt << EOF
cPanel Deployment Instructions:
==============================

1. Upload all files from this folder to your cPanel public_html directory
2. Ensure index.html is in the root of public_html
3. The .htaccess file should be in the root of public_html
4. Verify all assets are in public_html/assets/
5. Enable HTTPS/SSL in cPanel
6. Test all routes work correctly

Files to upload:
- index.html (to public_html/)
- assets/ folder (to public_html/assets/)
- .htaccess (to public_html/)

Troubleshooting:
- If you get 404 errors, check .htaccess configuration
- If page is blank, check browser console for errors
- If assets don't load, verify file permissions in cPanel
EOF
    
    echo "✅ cPanel deployment files prepared"
    echo "📁 Files ready in dist/ folder"
}

# Main deployment logic
case "$1" in
    "clean")
        clean_cache
        ;;
    "build")
        install_deps
        build_production
        ;;
    "cpanel")
        clean_cache
        install_deps
        build_production
        prepare_cpanel
        echo ""
        echo "🎉 Ready for cPanel deployment!"
        echo "📂 Upload contents of dist/ folder to your cPanel public_html directory"
        echo "📖 See dist/DEPLOYMENT_INSTRUCTIONS.txt for detailed steps"
        ;;
    *)
        echo "Usage: $0 [clean|build|cpanel]"
        echo ""
        echo "Commands:"
        echo "  clean   - Clear all caches and build artifacts"
        echo "  build   - Install dependencies and build for production"
        echo "  cpanel  - Full deployment preparation for cPanel hosting"
        echo ""
        echo "Example: $0 cpanel"
        exit 1
        ;;
esac

echo ""
echo "✨ Deployment script completed successfully!"
