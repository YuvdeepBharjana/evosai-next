# Deployment Guide for Evos AI

## Quick Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   cd /Users/bharjana/Documents/GitHub/evosai-next
   vercel
   ```

3. **Set Environment Variables**:
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add: `NEXT_PUBLIC_API_URL` = `https://api.evosai.ca` (or your backend URL)

4. **Add Custom Domain**:
   - Vercel Dashboard → Your Project → Settings → Domains
   - Add: `evosai.ca` and `www.evosai.ca`

## Manual Deployment

### 1. Build the project:
```bash
cd /Users/bharjana/Documents/GitHub/evosai-next
npm run build
```

### 2. Set environment variables:
Create `.env.production`:
```bash
NEXT_PUBLIC_API_URL=https://api.evosai.ca
```

### 3. Deploy to your hosting provider:

**For Vercel:**
- Push to GitHub
- Connect repo to Vercel
- Add environment variables
- Deploy

**For Netlify:**
- Push to GitHub
- Connect repo to Netlify
- Build command: `npm run build`
- Publish directory: `.next`
- Add environment variables

**For AWS/Other:**
- Build: `npm run build`
- Start: `npm start`
- Serve on port 3001 (or configure your server)

## Backend Deployment

Make sure your backend is deployed and accessible at your API URL. Update CORS settings to allow your frontend domain.

## Post-Deployment Checklist

- [ ] Frontend deployed and accessible
- [ ] Backend API URL configured correctly
- [ ] Environment variables set
- [ ] Custom domain configured
- [ ] SSL certificate active (HTTPS)
- [ ] CORS configured on backend
- [ ] Test login flow
- [ ] Test chat functionality
- [ ] Test onboarding flow

