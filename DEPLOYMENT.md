# Deployment Guide for LEO AI Fashion

## Quick Deploy to Vercel (Recommended)

### Option 1: Deploy via Vercel Dashboard

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: LEO AI Fashion website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Your site will be live!**
   - You'll get a URL like: `https://leo-ai-fashion.vercel.app`
   - Custom domain can be added in project settings

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

## Alternative Deployment Options

### Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect GitHub and select repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy"

### Deploy to Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository
4. Railway will auto-detect Next.js
5. Click "Deploy"

### Deploy to Your Own Server

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

3. **Use PM2 for process management**
   ```bash
   npm install -g pm2
   pm2 start npm --name "leo-ai-fashion" -- start
   pm2 save
   pm2 startup
   ```

4. **Configure Nginx as reverse proxy**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

## Environment Variables

No environment variables are required for basic functionality. If you add API integrations in the future, add them in your deployment platform's environment settings.

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Test image upload functionality
- [ ] Test color advisor form
- [ ] Verify all social media links work
- [ ] Test on mobile devices
- [ ] Check page load speed
- [ ] Verify SEO meta tags
- [ ] Test contact buttons (Instagram, WhatsApp, Location)

## Monitoring & Analytics

Consider adding:
- Google Analytics
- Vercel Analytics (built-in)
- Sentry for error tracking
- Hotjar for user behavior

## Support

For deployment issues:
- Vercel: [vercel.com/docs](https://vercel.com/docs)
- Next.js: [nextjs.org/docs](https://nextjs.org/docs)

## Contact

- Instagram: [@leo.ai.fashion](https://www.instagram.com/leo.ai.fashion?igsh=ZHRldmx1MnY5N3B6)
- WhatsApp: [Contact Us](https://wa.link/hj4mls)
