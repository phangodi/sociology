# ⚡ Quick Start Guide

## Get Running in 3 Minutes

### Step 1: Open Terminal/Command Prompt
Navigate to the project folder:
```bash
cd c:\Users\hpeti\Downloads\WindSurf\Sociology-app2\sociology-react-app
```

### Step 2: Install Dependencies (First Time Only)
```bash
npm install
```
*This takes 1-2 minutes*

### Step 3: Start Development Server
```bash
npm start
```
*Opens automatically at http://localhost:3000*

---

## Deploy to Netlify in 5 Minutes

### Option 1: Drag & Drop (Easiest!)

1. **Build:**
   ```bash
   npm run build
   ```

2. **Deploy:**
   - Go to [netlify.com](https://www.netlify.com) (sign up free)
   - Drag the `build` folder onto their site
   - Done! Get your live URL

### Option 2: GitHub + Auto-Deploy

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Connect in Netlify:**
   - Import from GitHub
   - Build command: `npm run build`
   - Publish directory: `build`
   - Click Deploy

---

## File Structure Overview

```
sociology-react-app/
├── src/
│   ├── data/chaptersData.js    ← Edit content here
│   ├── components/              ← Reusable UI parts
│   ├── pages/                   ← Home & Chapter pages
│   └── App.jsx                  ← Main app with routing
├── public/
│   └── logo.svg                 ← Your logo
├── package.json                 ← Dependencies
└── netlify.toml                 ← Deployment config
```

---

## Common Commands

| Command | What it does |
|---------|-------------|
| `npm start` | Run locally at localhost:3000 |
| `npm run build` | Create production build |
| `npm test` | Run tests (if any) |
| `npx serve -s build` | Test production build locally |

---

## Need Help?

- **Full deployment guide:** See `DEPLOYMENT.md`
- **Detailed README:** See `README.md`
- **Stuck?** Check troubleshooting section in DEPLOYMENT.md

---

🎉 **You're ready to go!** Just run `npm start` and start coding.
