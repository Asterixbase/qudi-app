#!/bin/bash
# Qudi — GitHub repo setup script
# Run this from inside the qudi-app folder after downloading

echo "🔐 Authenticating with GitHub..."
gh auth login

echo ""
echo "📦 Creating repo: qudi-app"
gh repo create qudi-app --public --description "Qudi — Digital susu circle platform for Ghana, West Africa & UK diaspora" --source . --remote origin --push

echo ""
echo "✅ Done! Your repo is live at:"
gh repo view --web
