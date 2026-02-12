# Deployment Guide

This guide covers deploying your portfolio to various platforms.

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel offers the easiest deployment for React/Vite applications with automatic builds and deployments.

#### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/leonardlewa/portfolio.git
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "New Project"
   - Import your portfolio repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to your project
   - Navigate to Settings → Domains
   - Add your custom domain (e.g., leonardlewa.com)

### Option 2: Netlify

Another excellent option with similar ease of use.

#### Steps:

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

### Option 3: GitHub Pages

Free hosting directly from your GitHub repository.

#### Steps:

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update vite.config.js**
   ```javascript
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'

   export default defineConfig({
     plugins: [react()],
     base: '/portfolio/' // Replace with your repo name
   })
   ```

3. **Add deploy scripts to package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Configure GitHub Pages**
   - Go to your repository on GitHub
   - Settings → Pages
   - Source: Deploy from branch
   - Branch: gh-pages
   - Save

Your site will be available at: `https://leonardlewa.github.io/portfolio/`

## 🔧 Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Update contact information in:
  - `src/components/Footer.jsx`
  - `src/pages/Contact.jsx`
  - `README.md`

- [ ] Update GitHub repository links in:
  - `src/pages/ProjectDetail.jsx`
  - All project data

- [ ] Add actual project screenshots/images if available

- [ ] Test all links work correctly

- [ ] Verify form submission (update with actual backend if needed)

- [ ] Check mobile responsiveness

- [ ] Run production build locally to test:
  ```bash
  npm run build
  npm run preview
  ```

- [ ] Check for console errors

- [ ] Verify all pages load correctly

## 🌐 Custom Domain Setup

### For Vercel:
1. Purchase domain from registrar (Namecheap, GoDaddy, etc.)
2. In Vercel: Settings → Domains → Add domain
3. Follow DNS configuration instructions
4. Wait for DNS propagation (can take up to 48 hours)

### For Netlify:
1. Purchase domain from registrar
2. In Netlify: Domain settings → Add custom domain
3. Update nameservers or add DNS records as instructed
4. Wait for DNS propagation

## 📊 Analytics (Optional)

### Google Analytics

1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get tracking ID
3. Add to `index.html`:
   ```html
   <!-- Google Analytics -->
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   ```

## 🔒 Environment Variables

If you add backend integration for the contact form:

1. Create `.env` file (add to `.gitignore`)
2. Add variables:
   ```
   VITE_API_URL=https://your-api.com
   VITE_CONTACT_EMAIL=your@email.com
   ```
3. Access in code:
   ```javascript
   const apiUrl = import.meta.env.VITE_API_URL;
   ```
4. Set environment variables in your hosting platform

## 🐛 Troubleshooting

### Build fails
- Check Node.js version (should be v16+)
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Try `npm run build` locally

### Routes not working after deployment
- Ensure your hosting platform is configured for SPA routing
- For Netlify: Create `public/_redirects` file:
  ```
  /*    /index.html   200
  ```
- For Vercel: Create `vercel.json`:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/" }]
  }
  ```

### Images not loading
- Check image paths are correct
- Ensure images are in `public` folder or imported in components
- Verify `base` path in `vite.config.js` if using GitHub Pages

## 📱 Performance Optimization

Before deploying:

1. **Optimize images**
   - Use WebP format
   - Compress images
   - Use appropriate sizes

2. **Code splitting**
   - Vite handles this automatically
   - Consider lazy loading routes if portfolio grows

3. **Lighthouse audit**
   - Run in Chrome DevTools
   - Aim for 90+ scores in all categories

## 🔄 Continuous Deployment

Both Vercel and Netlify support automatic deployments:

- Every push to `main` branch triggers a new deployment
- Pull requests get preview deployments
- Rollback to previous versions easily

---

**Need help?** Check the documentation for your chosen platform:
- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com)
- [GitHub Pages Docs](https://docs.github.com/en/pages)
