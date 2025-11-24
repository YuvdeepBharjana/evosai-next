#!/bin/bash
# Quick domain setup script for EVOS AI frontend

echo "=== EVOS AI Frontend Domain Setup ==="
echo ""
read -p "Enter your backend API URL (e.g., https://api.evosai.com): " BACKEND_API_URL

if [ -z "$BACKEND_API_URL" ]; then
  BACKEND_API_URL="http://localhost:3000"
fi

echo ""
echo "Updating .env.production..."
echo ""

# Create or update .env.production
cat > .env.production << EOF
# Production Environment Variables
VITE_API_URL=${BACKEND_API_URL}
EOF

echo "✅ Frontend API URL configured to: ${BACKEND_API_URL}"
echo ""
echo "Next steps:"
echo "1. Deploy frontend to your domain"
echo "2. Make sure backend CORS includes your frontend domain"
echo ""

