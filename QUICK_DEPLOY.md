# Quick Deploy to Vercel (Preview Link)

## Step 1: Push to GitHub

```bash
cd /Users/bharjana/Documents/GitHub/evosai-next

# Initialize git if needed
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Evos AI frontend"

# Create a new repo on GitHub (github.com/new)
# Then add remote and push:
git remote add origin https://github.com/YOUR_USERNAME/evosai-next.git
git branch -M main
git push -u origin main
```

## Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Add New Project"
3. Import your GitHub repository (`evosai-next`)
4. Vercel will auto-detect Next.js settings

## Step 3: Configure Environment Variables

In Vercel project settings → Environment Variables, add:

```
NEXT_PUBLIC_API_URL = http://localhost:3000
```

(Or your backend URL if it's already deployed)

## Step 4: Deploy

- Vercel will auto-deploy on every push to `main`
- You'll get a preview link like: `https://evosai-next-xxx.vercel.app`
- Share this link!

## Step 5: Custom Domain (Optional)

- Go to Project Settings → Domains
- Add your domain: `evosai.ca`
- Follow DNS instructions

## Notes

- Preview deployments are free
- Each push creates a new preview URL
- Production URL is stable
- Backend needs to allow CORS for your Vercel domain

