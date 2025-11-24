# EVOS AI - Frontend (Next.js)

## Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Frontend will run on: **http://localhost:3001**

Backend should run on: **http://localhost:3000**

### 3. Environment Variables

Create `.env.local` (already created):
```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### 4. Run Both Services

**Terminal 1 - Backend:**
```bash
cd /Users/bharjana/Documents/GitHub/evosai
MODEL_PROVIDER=openai npm run dev:staging
```

**Terminal 2 - Frontend:**
```bash
cd /Users/bharjana/Documents/GitHub/evosai-next
npm run dev
```

### 5. Access the App

- **Frontend**: http://localhost:3001
- **Backend**: http://localhost:3000

## Troubleshooting

### Port Already in Use
If port 3001 is in use, kill the process:
```bash
lsof -tiTCP:3001 | xargs kill -9
```

### Backend Not Responding
1. Check backend is running: `curl http://localhost:3000/healthz`
2. Check CORS configuration includes `http://localhost:3001`

### Safari Connection Issues
1. Make sure backend is running first
2. Use `localhost` not a custom domain for local testing
3. Check browser console for CORS errors
