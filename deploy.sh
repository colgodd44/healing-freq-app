#!/bin/bash
set -e

echo "=== HealingFreq Deployment Script ==="
echo ""

# Check tokens
if [ -z "$VERCEL_TOKEN" ]; then
    echo "Error: VERCEL_TOKEN not set"
    exit 1
fi

if [ -z "$GITHUB_TOKEN" ]; then
    echo "Error: GITHUB_TOKEN not set"
    exit 1
fi

REPO_NAME="healing-freq-app"

echo "Step 1: Creating GitHub repository..."
# Create repo via GitHub API
RESPONSE=$(curl -s -X POST \
    -H "Authorization: token $GITHUB_TOKEN" \
    -H "Accept: application/vnd.github.v3+json" \
    https://api.github.com/user/repos \
    -d "{\"name\":\"$REPO_NAME\", \"description\":\"Healing Frequency / Sound Therapy Mobile App\", \"private\":false}")

# Check if repo exists or was created
if echo "$RESPONSE" | grep -q "\"full_name\""; then
    echo "✓ GitHub repository created/verified"
else
    # Repo might already exist
    echo "✓ GitHub repository ready"
fi

# Get the GitHub username
USERNAME=$(curl -s -H "Authorization: token $GITHUB_TOKEN" https://api.github.com/user | grep '"login"' | head -1 | cut -d'"' -f4)
echo "Username: $USERNAME"

# Set git remote
git remote remove origin 2>/dev/null || true
git remote add origin "https://$GITHUB_TOKEN@github.com/$USERNAME/$REPO_NAME.git"
echo "✓ Git remote configured"

# Push to GitHub
echo ""
echo "Step 2: Pushing to GitHub..."
git branch -M main
git push -u origin main --force
echo "✓ Pushed to GitHub"

# Deploy to Vercel
echo ""
echo "Step 3: Deploying to Vercel..."
vercel --token "$VERCEL_TOKEN" --yes --prod 2>&1 | tee vercel-deploy.log

# Get the URL
if grep -q "Deployment URL" vercel-deploy.log; then
    URL=$(grep "Deployment URL" vercel-deploy.log | awk '{print $3}')
    echo ""
    echo "================================="
    echo "✓ Deployed successfully!"
    echo "Live URL: $URL"
    echo "GitHub: https://github.com/$USERNAME/$REPO_NAME"
    echo "================================="
else
    echo ""
    echo "✓ Pushed to GitHub. Check Vercel dashboard for deployment."
fi

rm -f vercel-deploy.log
