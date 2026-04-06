# Push to GitHub — Quick Setup

## Option A: One-click (requires gh CLI)

```bash
cd qudi-app
chmod +x setup-github.sh
./setup-github.sh
```

## Option B: Manual

```bash
# 1. Create repo on GitHub
gh repo create qudi-app --public -d "Qudi — Digital susu circle platform"

# 2. Push
cd qudi-app
git remote add origin https://github.com/YOUR_USERNAME/qudi-app.git
git push -u origin main
```

## Option C: Web + terminal

1. Go to https://github.com/new
2. Name: `qudi-app`
3. Description: `Qudi — Digital susu circle platform for Ghana, West Africa & UK diaspora`
4. Public
5. Do NOT initialise with README (we already have one)
6. Create
7. Then run:

```bash
cd qudi-app
git remote add origin https://github.com/YOUR_USERNAME/qudi-app.git
git branch -M main
git push -u origin main
```
