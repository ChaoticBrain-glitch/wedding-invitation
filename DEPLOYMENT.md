# 🚀 Deployment Guide - Vercel (Free Plan)

This guide walks you through deploying your wedding invitation to Vercel for free.

## Prerequisites

- [ ] Website is fully customized and tested
- [ ] All images are added and compressed
- [ ] All links work (WhatsApp, Maps, Calendar)
- [ ] GitHub account (create at https://github.com if you don't have one)
- [ ] Vercel account (create at https://vercel.com - free, sign in with GitHub)

---

## Step 1: Push to GitHub

### 1.1 Install Git (if not already installed)

**Mac**: Git is usually pre-installed. Check by opening Terminal and typing:

```bash
git --version
```

**Windows**: Download from https://git-scm.com/

### 1.2 Initialize Git Repository

Open Terminal (Mac) or Command Prompt (Windows) and navigate to your project:

```bash
cd /Users/vishnu/Desktop/wedding-invitation
```

Then initialize git:

```bash
git init
git add .
git commit -m "Initial commit: Wedding invitation website"
```

### 1.3 Create GitHub Repository

1. Go to https://github.com
2. Click the **"+"** button (top right) → **"New repository"**
3. Repository name: `wedding-invitation` (or any name you like)
4. Description: "Our wedding invitation website"
5. Keep it **Public** (or Private if you want)
6. **DO NOT** check "Add a README file"
7. Click **"Create repository"**

### 1.4 Push Code to GitHub

GitHub will show you commands. Copy and run them:

```bash
git remote add origin https://github.com/YOUR_USERNAME/wedding-invitation.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

**Enter your GitHub credentials when prompted.**

✅ Your code is now on GitHub!

---

## Step 2: Deploy on Vercel

### 2.1 Sign Up for Vercel

1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Choose **"Continue with GitHub"**
4. Authorize Vercel to access your GitHub account
5. Click **"Import Project"** or **"Add New..."** → **"Project"**

### 2.2 Import Your Repository

1. Find your `wedding-invitation` repository in the list
2. Click **"Import"**
3. Vercel will auto-detect Next.js settings:
   - Framework Preset: **Next.js**
   - Build Command: `npm run build`
   - Output Directory: `.next`
4. **Leave all settings as default**
5. Click **"Deploy"**

### 2.3 Wait for Deployment

- Deployment takes 2-3 minutes
- You'll see a build log with progress
- When done, you'll see: **"Congratulations! Your site is live!"** 🎉

### 2.4 Get Your Live URL

Your site will be at:

```
https://wedding-invitation-XXXXX.vercel.app
```

Click **"Visit"** to see your live site!

✅ Your wedding invitation is now live!

---

## Step 3: Test Your Live Site

Before sharing with guests:

1. [ ] Open the Vercel URL on your phone
2. [ ] Test all links (RSVP, Maps, Calendar)
3. [ ] Check gallery lightbox
4. [ ] Test video playback
5. [ ] Share link on WhatsApp - check preview

---

## Step 4: Custom Domain (Optional)

Want a custom URL like `Madhumati-Charan-wedding.com` instead of `vercel.app`?

### 4.1 Buy a Domain

**Domain Registrars** (starting from $10-15/year):

- **Namecheap**: https://www.namecheap.com (recommended, easy to use)
- **GoDaddy**: https://www.godaddy.com
- **Google Domains**: https://domains.google.com
- **Porkbun**: https://porkbun.com (cheap!)

**Recommended domain names**:

- `yournames-wedding.com`
- `yourlastname-wedding.com`
- `yourlastname2027.com`
- `weddingofyournames.com`

**Tip**: `.com` domains are most recognizable, but `.in`, `.co`, `.me` also work great!

### 4.2 Connect Domain to Vercel

1. In Vercel dashboard, go to your project
2. Click **"Settings"** → **"Domains"**
3. Enter your domain name (e.g., `Madhumati-Charan-wedding.com`)
4. Click **"Add"**

### 4.3 Update DNS Settings

Vercel will show you DNS records to add. Two options:

**Option A: Nameservers (Easiest - Recommended)**

1. In Vercel, choose "Use Vercel Nameservers"
2. Vercel gives you nameserver addresses like:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`
3. Go to your domain registrar (Namecheap/GoDaddy/etc.)
4. Find "Nameservers" or "DNS Settings"
5. Change nameservers to Vercel's nameservers
6. Save changes

**Option B: A Record (More control)**

1. In Vercel, it shows an A record IP like `76.76.21.21`
2. Go to your domain registrar
3. Add an A record:
   - Type: `A`
   - Name: `@` (or leave blank)
   - Value: `76.76.21.21` (use the IP Vercel shows)
   - TTL: `3600` (or lowest available)
4. Add another A record (if shown by Vercel)
5. Save changes

### 4.4 Wait for DNS Propagation

- DNS changes can take **5 minutes to 48 hours** (usually under 1 hour)
- Vercel will verify automatically
- You'll see ✅ **"Valid Configuration"** when ready

✅ Your custom domain is now live!

**Share**: `https://Madhumati-Charan-wedding.com` 💍

---

## Step 5: Update Website After Deployment

Need to change text, add photos, or fix something?

### 5.1 Make Changes Locally

1. Edit files on your computer
2. Test locally: `npm run dev`
3. Make sure everything works

### 5.2 Push Changes to GitHub

```bash
git add .
git commit -m "Updated gallery photos"
git push
```

### 5.3 Automatic Deployment

- Vercel automatically detects changes on GitHub
- Rebuilds and deploys in 2-3 minutes
- No manual action needed!

**Check deployment status**: Go to Vercel dashboard → your project → "Deployments"

---

## Troubleshooting

### "Build Failed" Error

**Check the build log for errors**:

1. Go to Vercel dashboard
2. Click on the failed deployment
3. Check the error message

**Common fixes**:

- Missing image files: Add all images to `/public/images/`
- TypeScript errors: Run `npm run build` locally to catch errors first
- Missing dependencies: Check `package.json`

### Domain Not Working

**Check DNS settings**:

- Use https://dnschecker.org to check propagation
- Make sure nameservers or A records are correct
- Wait up to 24 hours for full propagation

**Vercel shows "Invalid Configuration"**:

- Double-check DNS records match Vercel's requirements
- Try removing and re-adding the domain in Vercel

### Images Not Loading

**Check file paths**:

- Files must be in `/public/` directory
- Paths are case-sensitive
- Use forward slashes: `/images/photo.jpg`

**Check image formats**:

- Supported: JPG, PNG, WebP, AVIF, GIF
- Compress large images (< 500KB each)

### WhatsApp Preview Not Showing

**Force WhatsApp to refresh**:

1. Update `/data/config.ts` meta tags
2. Push changes to GitHub (triggers redeploy)
3. Wait 5 minutes
4. Clear WhatsApp cache (share link to yourself again)
5. WhatsApp may take up to 24 hours to show new preview

**Check Open Graph tags**:

- Use https://www.opengraph.xyz/ to test your URL
- Make sure OG image exists at `/public/images/og-image.jpg`
- Image must be exactly 1200x630px
- Image must be under 1MB

### Slow Loading

**Optimize images**:

- Use https://tinypng.com/ to compress
- Target sizes:
  - Hero: < 500KB
  - Gallery: < 300KB each
  - Venue: < 400KB

**Check Lighthouse score**:

1. Open site in Chrome
2. Press F12 → Lighthouse tab
3. Run audit
4. Aim for 90+ on Performance

---

## Vercel Dashboard Overview

### Key Sections:

**1. Deployments**

- See all deployments (every git push creates one)
- Check build logs
- Rollback to previous version if needed

**2. Settings → Environment Variables**

- Add API keys or secrets (if needed in future)
- Not needed for basic setup

**3. Analytics** (Optional - Paid)

- See visitor stats
- Page views, top pages
- Free for first 1000 visits/month

**4. Domains**

- Manage custom domains
- Add/remove domains
- Check DNS status

---

## Deployment Checklist

Before sharing with guests:

- [ ] Site is deployed successfully on Vercel
- [ ] Live URL works (vercel.app domain)
- [ ] All sections load correctly
- [ ] All images load
- [ ] All links work (RSVP, Maps, Calendar)
- [ ] Mobile layout looks good
- [ ] WhatsApp link preview shows correctly
- [ ] Custom domain connected (if using one)
- [ ] DNS propagated (custom domain accessible)
- [ ] Tested on multiple devices
- [ ] Shared with 1-2 family members for feedback

---

## 🎉 Congratulations!

Your wedding invitation is now live and accessible to anyone with the link!

### Next Steps:

1. **Copy your URL**: `https://your-site.vercel.app`
2. **Share on WhatsApp**: Send to family and friends
3. **Share on other platforms**: Email, SMS, social media
4. **Monitor RSVPs**: Check your WhatsApp for guest responses

### Sharing Message Template:

```
✨ You're Invited! ✨

Join us in celebrating our special day!

Madhumati & Charan
15 February 2027

View our digital invitation: https://your-site.vercel.app

Please RSVP by clicking the link. We can't wait to celebrate with you! 💍❤️

#MadhumatiWeddingCharan
```

---

## Need Help?

- **Vercel Docs**: https://vercel.com/docs
- **Vercel Support**: https://vercel.com/support
- **Next.js Docs**: https://nextjs.org/docs

**Have a beautiful wedding! 💍✨**
