# 📚 Lara's Sociology Studies - React App

A modern React application for sociology study materials, fully configured for Netlify deployment with PWA support and custom icons.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd sociology-react-app
npm install
```

### 2. Run Locally

```bash
npm start
```

Visit **http://localhost:3000**

### 4. Build for Production

```bash
npm run build
```

## 🌐 Deploy to Netlify

**✅ Your app is fully configured and ready to deploy!**

See **`NETLIFY_DEPLOYMENT.md`** for complete deployment instructions.

### Quick Deploy Options:

**Option A: Git + Netlify Dashboard (Recommended)**
```bash
git add .
git commit -m "Deploy to Netlify"
git push
```
Then connect your repository at [app.netlify.com](https://app.netlify.com)

**Option B: Netlify CLI**
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

**Option C: Drag & Drop**
```bash
npm run build
```
Drag the `build` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

## 📁 Project Structure

```
sociology-react-app/
├── public/                    # Static files
│   ├── favicon.ico           # Browser icon
│   ├── apple-touch-icon.png  # iOS home screen icon
│   ├── android-chrome-*.png  # Android icons
│   ├── manifest.json         # PWA config
│   └── _redirects            # Netlify routing
├── src/
│   ├── components/           # Reusable components
│   ├── pages/               # Page components
│   ├── data/                # Chapter content
│   ├── App.jsx              # Main app
│   └── index.js             # Entry point
├── netlify.toml              # Netlify config (enhanced)
├── package.json              # Dependencies
└── NETLIFY_DEPLOYMENT.md     # Deployment guide
```

## 🎨 Customization

### Add New Chapters

Edit `src/data/chaptersData.js` and add:

```javascript
{
  id: 8,
  title: "New Chapter",
  subtitle: "Subtitle",
  content: [...]
}
```

### Change Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary-blue: #0891b2;
  --primary-green: #84cc16;
}
```

## 🐛 Troubleshooting

**Blank page after deployment?**
- Ensure `netlify.toml` is committed to your repo
- Check build logs in Netlify dashboard

**Module errors?**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Icons not showing?**
- Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
- Verify icons are in `public` folder
- Check browser console for 404 errors

**Need more help?**
- See `NETLIFY_DEPLOYMENT.md` for detailed troubleshooting
- Check `PRE_DEPLOY_CHECKLIST.md` for deployment readiness

## 📊 Features

✅ 7 comprehensive sociology chapters
✅ Responsive design (mobile, tablet, desktop)
✅ React Router navigation with SPA routing
✅ **PWA support** - Install to home screen (iOS & Android)
✅ **Custom icons** - Favicon, Apple Touch Icon, Android icons
✅ **Optimized performance** - Caching headers, security headers
✅ **Netlify ready** - Complete deployment configuration
✅ **Link preview icons** - Show custom icon when sharing

## 📱 PWA Features

Users can install your app to their home screen:
- **iOS**: Safari → Share → "Add to Home Screen"
- **Android**: Chrome → Menu → "Add to Home Screen"
- **Desktop**: Install button in browser address bar

Custom icons will appear when:
- Saving to home screen
- Sharing links via text/social media
- Browsing in browser tabs

## 📝 License

© 2025 Lara's Sociology Studies
