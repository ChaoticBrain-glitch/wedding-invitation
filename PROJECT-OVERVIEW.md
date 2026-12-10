# 💍 Wedding Invitation Website - Project Overview

A complete, production-ready wedding invitation website built with modern web technologies.

## 🎯 Project Goals

✅ **Mobile-First**: Optimized for WhatsApp sharing and mobile viewing  
✅ **Easy to Customize**: All content in one config file  
✅ **No Backend Needed**: Static site, free hosting on Vercel  
✅ **Beautiful**: Elegant design with smooth animations  
✅ **Fast**: Optimized images, lazy loading, 90+ Lighthouse score  
✅ **Accessible**: WCAG compliant, keyboard navigation, screen reader friendly

---

## 🏗️ Architecture

### Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Great Vibes, Inter)
- **Lightbox**: yet-another-react-lightbox
- **Deployment**: Vercel (free tier)

### Why These Choices?

**Next.js 15 (App Router)**
- Server-side rendering for better SEO
- Automatic image optimization
- File-based routing
- Built-in TypeScript support
- Excellent Vercel integration

**TypeScript**
- Type safety prevents bugs
- Better IDE support
- Self-documenting code
- Easier to maintain

**Tailwind CSS**
- Utility-first (fast development)
- Mobile-first by default
- Small bundle size
- Easy to customize theme

**Framer Motion**
- Smooth, performant animations
- Scroll-triggered animations
- Respects prefers-reduced-motion
- Easy to use API

---

## 📁 File Structure Explained

```
wedding-invitation/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (fonts, metadata)
│   ├── page.tsx                  # Home page (combines all sections)
│   └── globals.css               # Global styles
│
├── components/                   # React components (each section)
│   ├── Navbar.tsx                # Sticky navigation with mobile menu
│   ├── Hero.tsx                  # Full-screen hero with countdown
│   ├── Welcome.tsx               # Welcome message section
│   ├── Events.tsx                # Events timeline with calendar buttons
│   ├── Venue.tsx                 # Venue with Google Maps
│   ├── Gallery.tsx               # Photo gallery with lightbox
│   ├── Videos.tsx                # Video gallery (local + YouTube)
│   ├── RSVP.tsx                  # RSVP form with WhatsApp integration
│   ├── Footer.tsx                # Footer with share button
│   └── MusicPlayer.tsx           # Background music player
│
├── data/
│   └── config.ts                 # 🎯 ALL EDITABLE CONTENT (single source of truth)
│
├── lib/                          # Utility functions
│   ├── utils.ts                  # Helper functions (dates, links, sharing)
│   └── images.ts                 # Server-side image loader
│
├── public/                       # Static assets
│   ├── images/
│   │   ├── hero/                 # Hero background images
│   │   ├── gallery/              # Gallery photos (auto-loaded)
│   │   ├── venue/                # Venue photos (auto-loaded)
│   │   ├── video-posters/        # Video thumbnails
│   │   └── og-image.jpg          # Social media preview (1200x630)
│   ├── videos/                   # Local video files
│   ├── audio/                    # Background music
│   └── favicon.ico               # Site icon
│
├── tailwind.config.ts            # Tailwind customization (colors, fonts)
├── next.config.ts                # Next.js configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies and scripts
```

---

## 🔄 Data Flow

### Content Management
```
data/config.ts (Edit here)
       ↓
  Components read config
       ↓
  Render on page
       ↓
  User sees content
```

### Image Management
```
Add images to /public/images/[folder]/
       ↓
lib/images.ts reads directory at build time
       ↓
Returns array of image paths
       ↓
Components display images
       ↓
Next.js optimizes images automatically
```

### Deployment Flow
```
Edit files locally
       ↓
Test with npm run dev
       ↓
Push to GitHub (git push)
       ↓
Vercel detects push
       ↓
Builds and deploys automatically
       ↓
Live in 2-3 minutes
```

---

## 🎨 Design System

### Colors (Elegant Romantic Theme)
```
Primary: #d08268 (Soft terracotta)
Accent: #fde047 (Warm yellow)
Ivory: #fffef9 (Off-white background)
Gold: #d4af37 (Accent for highlights)
Maroon: #800020 (Deep accent)
```

### Typography
```
Headings: Playfair Display (serif, elegant)
Script: Great Vibes (cursive, romantic)
Body: Inter (sans-serif, readable)
```

### Spacing
```
Mobile: 4px grid (compact, touch-friendly)
Desktop: 8px grid (more breathing room)
Sections: py-16 to py-24 (ample vertical spacing)
```

### Breakpoints
```
sm: 640px   (Large phones)
md: 768px   (Tablets)
lg: 1024px  (Laptops)
xl: 1280px  (Desktops)
2xl: 1536px (Large desktops)
```

---

## 🔧 Key Features Implementation

### 1. Countdown Timer
- **File**: `components/Hero.tsx`
- **How**: useEffect hook updates every second
- **Calculates**: Days, hours, minutes, seconds to wedding
- **Handles**: Expired date (stops showing countdown)

### 2. Photo Gallery with Lightbox
- **Files**: `components/Gallery.tsx`, `lib/images.ts`
- **How**: Reads all images from folder at build time
- **Lightbox**: yet-another-react-lightbox (swipe, zoom, keyboard)
- **Lazy Loading**: Images load as user scrolls

### 3. Add to Calendar
- **File**: `components/Events.tsx`, `lib/utils.ts`
- **How**: Generates Google Calendar link + .ics file
- **Features**: Both download and direct Google Calendar add
- **Format**: iCalendar standard (works with all calendar apps)

### 4. WhatsApp Integration
- **Files**: `components/RSVP.tsx`, `lib/utils.ts`
- **How**: wa.me links with pre-filled messages
- **Features**: Direct RSVP + Form that opens WhatsApp
- **Format**: Encoded message with guest details

### 5. Google Maps Embed
- **File**: `components/Venue.tsx`
- **How**: iframe embed from Google Maps
- **Features**: Interactive map + "Get Directions" button
- **Mobile**: Opens in Google Maps app on phones

### 6. Background Music
- **File**: `components/MusicPlayer.tsx`
- **How**: HTML5 audio with play/pause button
- **Features**: Floating button (bottom right), looping
- **UX**: Off by default, respects user's choice

### 7. Scroll Animations
- **Library**: Framer Motion
- **How**: useInView hook triggers animations when section enters viewport
- **Accessibility**: Respects prefers-reduced-motion
- **Performance**: Only animates visible elements

### 8. Responsive Images
- **How**: Next.js Image component
- **Features**: Automatic optimization, lazy loading, blur placeholders
- **Formats**: Serves WebP/AVIF when supported
- **Sizes**: Responsive sizes for different viewports

### 9. Social Sharing
- **File**: `app/layout.tsx` (metadata)
- **How**: Open Graph and Twitter Card meta tags
- **Features**: Custom preview image, title, description
- **Result**: Beautiful link previews in WhatsApp/Facebook/Twitter

### 10. Sticky Navigation
- **File**: `components/Navbar.tsx`
- **How**: Tracks scroll position, highlights active section
- **Mobile**: Hamburger menu for small screens
- **Features**: Smooth scroll to sections

---

## 🚀 Performance Optimizations

### Images
✅ Next.js automatic optimization  
✅ Lazy loading with blur placeholders  
✅ Responsive sizes (srcset)  
✅ Modern formats (WebP, AVIF)  

### Code
✅ Code splitting (automatic with Next.js)  
✅ Tree shaking (removes unused code)  
✅ Minification (production builds)  
✅ Font optimization (Google Fonts)  

### Loading
✅ Progressive enhancement  
✅ Above-the-fold priority loading  
✅ Deferred JavaScript  
✅ Preload critical assets  

### Caching
✅ Static generation (build time)  
✅ Immutable assets  
✅ CDN distribution (Vercel Edge Network)  
✅ Browser caching headers  

**Target**: Lighthouse 90+ on mobile

---

## ♿ Accessibility Features

✅ **Semantic HTML**: Proper heading hierarchy, landmarks  
✅ **Keyboard Navigation**: Tab order, focus management  
✅ **Screen Readers**: ARIA labels, alt text, descriptions  
✅ **Color Contrast**: WCAG AA compliant (4.5:1 minimum)  
✅ **Focus Indicators**: Visible focus states  
✅ **Reduced Motion**: Respects prefers-reduced-motion  
✅ **Form Labels**: All inputs have associated labels  
✅ **Link Context**: Descriptive link text (no "click here")  

**Target**: Lighthouse 90+ accessibility score

---

## 🔒 Security Considerations

✅ **HTTPS**: Enforced by Vercel  
✅ **No Sensitive Data**: No passwords, payment info  
✅ **External Links**: Use rel="noopener noreferrer"  
✅ **CSP Ready**: Can add Content Security Policy headers  
✅ **No XSS**: React escapes content automatically  
✅ **No Backend**: No server-side vulnerabilities  

---

## 📊 Analytics & Monitoring (Optional)

### Vercel Analytics (Free tier available)
- Page views
- Visitor stats
- Performance metrics
- Real user monitoring

### Google Analytics (Free)
- Detailed analytics
- User demographics
- Traffic sources
- Conversion tracking

**Setup**: Add tracking code in `app/layout.tsx`

---

## 🔄 Maintenance & Updates

### Content Updates
1. Edit `data/config.ts`
2. Test locally: `npm run dev`
3. Push to GitHub: `git push`
4. Auto-deploys in 2-3 minutes

### Image Updates
1. Add/replace images in `/public/images/`
2. Push to GitHub
3. Auto-deploys with new images

### Code Updates
1. Edit component files
2. Test locally
3. Run build: `npm run build`
4. Push to GitHub
5. Auto-deploys

**No manual deployment needed!**

---

## 💰 Cost Breakdown

### Free (Forever)
✅ Next.js (open source)  
✅ Vercel hosting (free tier)  
✅ GitHub (free for public repos)  
✅ All libraries used (open source)  

### Optional Costs
💵 Custom domain: $10-15/year  
💵 Vercel Pro (analytics, etc.): $20/month (not needed for wedding sites)  

**Total cost**: $0 to $15/year

---

## 🎓 Learning Resources

### For Beginners
- **Next.js Tutorial**: https://nextjs.org/learn
- **React Tutorial**: https://react.dev/learn
- **Tailwind CSS**: https://tailwindcss.com/docs

### For Advanced Users
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **Framer Motion**: https://www.framer.com/motion/
- **Performance Optimization**: https://web.dev/

---

## 🛠️ Extending the Project

### Add a Blog Section
1. Create `/app/blog/page.tsx`
2. Add blog posts as markdown files
3. Use `next-mdx-remote` for rendering

### Add Guest Messaging
1. Use Supabase or Firebase for backend
2. Create a guest book component
3. Store messages in database

### Add Photo Upload
1. Use Cloudinary or Uploadcare
2. Let guests upload photos
3. Display in a "Guest Photos" section

### Add RSVP Tracking
1. Use Google Sheets API or Airtable
2. Store RSVP responses
3. Admin dashboard to view responses

---

## 🐛 Common Issues & Solutions

### Build Errors
**Problem**: TypeScript errors during build  
**Solution**: Run `npm run build` locally first to catch errors

### Image Issues
**Problem**: Images not loading  
**Solution**: Check file paths, ensure images are in `/public/`

### WhatsApp Issues
**Problem**: RSVP link doesn't work  
**Solution**: Check phone number format (no + or spaces)

### Map Not Showing
**Problem**: Google Maps embed blank  
**Solution**: Use embed URL, not regular share link

### Slow Loading
**Problem**: Site loads slowly  
**Solution**: Compress images with TinyPNG, check Lighthouse

---

## 📞 Support

### Documentation
- **README.md**: Complete guide
- **CUSTOMIZATION.md**: Easy customization
- **DEPLOYMENT.md**: Step-by-step deployment
- **TESTING-CHECKLIST.md**: Comprehensive testing

### Community
- Next.js Discord: https://nextjs.org/discord
- Vercel Community: https://github.com/vercel/vercel/discussions

---

## 🎉 Success Metrics

**A successful wedding invitation should**:
- ✅ Load in under 3 seconds
- ✅ Work on all devices
- ✅ Have 90+ Lighthouse scores
- ✅ Be easy for guests to RSVP
- ✅ Show beautiful WhatsApp preview
- ✅ Be accessible to everyone

**You've got this! 💍✨**
