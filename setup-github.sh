#!/bin/bash
# Quick script to set up GitHub and push to Vercel

echo "🚀 Evos AI - GitHub & Vercel Setup"
echo ""

# Check if remote exists
if git remote -v | grep -q "origin"; then
    echo "✅ GitHub remote already configured"
    git remote -v
    echo ""
    echo "Ready to push! Run: git push"
else
    echo "📝 No GitHub remote found"
    echo ""
    echo "Step 1: Create a new repository on GitHub"
    echo "   → Go to: https://github.com/new"
    echo "   → Repository name: evosai-next"
    echo "   → Make it PUBLIC (required for free Vercel)"
    echo "   → DON'T initialize with README, .gitignore, or license"
    echo "   → Click 'Create repository'"
    echo ""
    read -p "Enter your GitHub username: " GITHUB_USER
    
    if [ -z "$GITHUB_USER" ]; then
        echo "❌ GitHub username required"
        exit 1
    fi
    
    echo ""
    echo "Step 2: Adding GitHub remote..."
    git remote add origin https://github.com/${GITHUB_USER}/evosai-next.git
    
    echo "✅ Remote added!"
    echo ""
    echo "Step 3: Pushing to GitHub..."
    git push -u origin main
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ Successfully pushed to GitHub!"
        echo ""
        echo "Step 4: Deploy to Vercel"
        echo "   → Go to: https://vercel.com"
        echo "   → Sign up/Login with GitHub"
        echo "   → Click 'Add New Project'"
        echo "   → Import: ${GITHUB_USER}/evosai-next"
        echo "   → Add env var: NEXT_PUBLIC_API_URL = http://localhost:3000"
        echo "   → Click 'Deploy'"
        echo ""
        echo "🎉 You'll get a shareable link in 2-3 minutes!"
    else
        echo "❌ Push failed. Make sure:"
        echo "   1. Repository exists on GitHub"
        echo "   2. You have push access"
        echo "   3. You're authenticated (git config user.name/email)"
    fi
fi

