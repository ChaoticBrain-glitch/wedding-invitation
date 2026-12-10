# ⚡ Quick Start Guide

Get your wedding invitation live in 30 minutes!

## 🚀 Setup (5 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:3000

---

## ✏️ Edit Content (10 minutes)

**ONE FILE TO EDIT**: `data/config.ts`

Change:
- Couple names
- Wedding date & time
- Venue details
- Events (Haldi, Mehendi, Wedding, Reception)
- WhatsApp number for RSVP
- Welcome message

---

## 📸 Add Photos (10 minutes)

1. **Hero**: Drop image in `public/images/hero/`
2. **Gallery**: Drop 6-12 images in `public/images/gallery/`
3. **Venue**: Drop 2-3 images in `public/images/venue/`

**Compress images first**: https://tinypng.com

---

## 🗺️ Add Google Maps (3 minutes)

1. Go to Google Maps → Search venue
2. Click "Share" → "Embed a map" → Copy URL
3. Paste in `data/config.ts` → `venue.googleMapsEmbed`

---

## 🧪 Test (2 minutes)

```bash
npm run build
npm start
```

Check:
- [ ] All text is correct
- [ ] Images load
- [ ] WhatsApp RSVP link works
- [ ] Google Maps works

---

## 🌐 Deploy (Free - Vercel)

### Push to GitHub
```bash
git init
git add .
git commit -m "Wedding invitation"
git remote add origin https://github.com/YOUR_USERNAME/wedding-invitation.git
git push -u origin main
```

### Deploy on Vercel
1. Go to https://vercel.com
2. Sign in with GitHub
3. Import your repository
4. Click "Deploy"
5. Wait 2 minutes

**Done!** Share your live URL! 🎉

---

## 📱 Share with Guests

Your site is at: `https://wedding-invitation-XXXXX.vercel.app`

**WhatsApp Template**:
```
✨ You're Invited! ✨

Join us in celebrating our special day!

[Your Names]
[Date]

View invitation: [YOUR_VERCEL_URL]

Please RSVP! 💍❤️
```

---

## 🔄 Make Updates

```bash
# Edit files
npm run dev  # Test locally

# Push changes
git add .
git commit -m "Updated photos"
git push

# Vercel auto-deploys in 2 minutes!
```

---

## 📂 Project Structure

```
wedding-invitation/
├── data/config.ts              ← 🎯 Edit all content here
├── public/
│   ├── images/
│   │   ├── hero/               ← Add hero image
│   │   ├── gallery/            ← Add gallery photos
│   │   └── venue/              ← Add venue photos
│   ├── videos/                 ← Add MP4 videos (optional)
│   └── audio/                  ← Add song.mp3 (optional)
└── components/                 ← Don't edit unless you know React
```

---

## 🆘 Quick Fixes

### Images not loading?
- Check file is in `/public/images/` folder
- File format: JPG, PNG, WebP only
- Remove spaces from filename

### WhatsApp not working?
- Format: `919876543210` (country code + number, no + or spaces)
- Test: https://wa.me/YOUR_NUMBER

### Date/time wrong?
- Format: `"YYYY-MM-DD HH:MM:SS"`
- Example: `"2027-02-15 18:00:00"`

### Map not showing?
- Need **embed** URL, not regular share link
- Must start with: `https://www.google.com/maps/embed`

---

## 📚 More Help

- **Full Guide**: See `README.md`
- **Customization**: See `CUSTOMIZATION.md`
- **Testing**: See `TESTING-CHECKLIST.md`
- **Deployment**: See `DEPLOYMENT.md`

---

**You're all set! Have a beautiful wedding! 💍✨**
