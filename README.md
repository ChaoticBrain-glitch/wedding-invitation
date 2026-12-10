# 💍 Wedding Invitation Website

A beautiful, mobile-first single-page wedding invitation website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Mobile-First Design**: Optimized for viewing on smartphones (WhatsApp links)
- **Countdown Timer**: Live countdown to your special day
- **Photo Gallery**: Responsive masonry grid with lightbox (swipe, zoom, keyboard navigation)
- **Video Gallery**: Local MP4 and YouTube/Vimeo support with click-to-play
- **Event Timeline**: Beautiful timeline of wedding events with "Add to Calendar" buttons
- **Google Maps Integration**: Venue location with directions
- **RSVP System**: WhatsApp and Google Form integration
- **Background Music**: Optional with play/pause control
- **Social Sharing**: Share invitation on WhatsApp
- **Smooth Animations**: Scroll-triggered animations with Framer Motion
- **SEO Optimized**: Open Graph and Twitter Card meta tags
- **Accessible**: Semantic HTML, ARIA labels, keyboard navigation
- **Performance**: Optimized images, lazy loading, Lighthouse 90+ score

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production

```bash
npm run build
npm start
```

## 📝 Customization Guide

### Edit Wedding Details

All content is centralized in one file for easy editing:

**File**: `/data/config.ts`

This file contains:

- Couple names
- Wedding date & time
- Venue details
- Events timeline
- Welcome message
- RSVP details (WhatsApp number, Google Form link)
- Video links
- Footer message
- Meta tags for social sharing

Simply edit this file - no code changes needed elsewhere!

### Add Photos

#### Hero Image

1. Add your photo to `/public/images/hero/`
2. Recommended size: 1920x1080px or higher
3. The first image found will be used automatically

#### Gallery Photos

1. Drop images into `/public/images/gallery/`
2. Recommended size: 800x800px or higher (square format works best)
3. All images are automatically loaded and sorted by filename
4. No code changes needed!

#### Venue Photos

1. Add images to `/public/images/venue/`
2. Recommended size: 1200x800px (landscape orientation)
3. These appear in the venue carousel

#### Tips for Photos:

- **Format**: JPG or PNG (JPG recommended for smaller file sizes)
- **Compression**: Use tools like [TinyPNG](https://tinypng.com/) or [Squoosh](https://squoosh.app/) to compress images
- **File size**: Aim for under 500KB per image for fast loading
- **Naming**: Use descriptive names like `couple-sunset.jpg`, `ceremony-venue.jpg`

### Add Videos

Videos are configured in `/data/config.ts`:

```typescript
videos: [
  {
    type: "local", // For videos in /public/videos/
    src: "/videos/prewedding.mp4",
    title: "Our Pre-Wedding Story",
    poster: "/images/video-posters/prewedding-poster.jpg",
  },
  {
    type: "youtube", // For YouTube videos
    src: "https://www.youtube.com/embed/VIDEO_ID",
    title: "Save the Date",
    poster: "/images/video-posters/savethedate-poster.jpg",
  },
];
```

#### Local Videos:

1. Place MP4 files in `/public/videos/`
2. Add entry to `videos` array in config.ts
3. Create a poster image (thumbnail) in `/public/images/video-posters/`

#### YouTube/Vimeo:

1. Get the embed URL from YouTube (Share → Embed)
2. Add entry to `videos` array with `type: "youtube"`
3. Optional: Add a custom poster image

### Background Music

1. Place your MP3 file at `/public/audio/song.mp3`
2. Enable/disable in `/data/config.ts`:
   ```typescript
   music: {
     enabled: true,  // Set to false to disable
     src: "/audio/song.mp3",
   }
   ```

**Recommendations**:

- Soft instrumental or romantic song
- 2-5 minutes duration (it loops)
- Keep file size under 5MB
- Check licensing requirements

### RSVP Configuration

#### WhatsApp RSVP:

1. In `/data/config.ts`, set your WhatsApp number:
   ```typescript
   rsvp: {
     whatsappNumber: "919876543210",  // Country code + number (no + or spaces)
     whatsappMessage: "Hello! I would like to RSVP...",
   }
   ```

#### Google Form RSVP:

1. Create a Google Form for RSVP
2. Add the form URL in config:
   ```typescript
   rsvp: {
     googleFormLink: "https://forms.google.com/...",
   }
   ```

### Customize Colors & Theme

Edit `/tailwind.config.ts` to change colors:

```typescript
colors: {
  primary: { /* Your primary color shades */ },
  accent: { /* Your accent color shades */ },
  ivory: '#fffef9',
  gold: '#d4af37',
  maroon: '#800020',
}
```

Pre-configured themes:

- **Elegant Romantic** (current): Ivory, gold, soft pink
- **Royal Traditional**: Maroon, gold, cream
- **Minimal Modern**: White, grey, black accents

### Google Maps Setup

1. Go to [Google Maps](https://maps.google.com)
2. Search for your venue
3. Click "Share" → "Embed a map"
4. Copy the iframe src URL
5. Paste in `/data/config.ts`:
   ```typescript
   venue: {
     googleMapsEmbed: "https://www.google.com/maps/embed?pb=...",
   }
   ```

### Social Media Preview

1. Create a 1200x630px image for social sharing
2. Save as `/public/images/og-image.jpg`
3. Update in `/data/config.ts`:
   ```typescript
   meta: {
     image: "/images/og-image.jpg",
   }
   ```

## 🌐 Deployment on Vercel

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Wedding invitation website"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/wedding-invitation.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [Vercel](https://vercel.com)
2. Sign up / Log in with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"
7. Wait 2-3 minutes for deployment
8. Your site is live! 🎉

### Step 3: Custom Domain (Optional)

1. Buy a domain (e.g., from Namecheap, GoDaddy, Google Domains)
2. In Vercel dashboard, go to your project
3. Settings → Domains
4. Add your custom domain
5. Follow Vercel's DNS configuration instructions
6. Wait for DNS propagation (5 minutes - 48 hours)

**Recommended domains**: `MadhumatiwedsCharan.com`, `Madhumati-Charan-wedding.com`

## 📱 Testing Checklist

Before sharing with guests, test:

- [ ] **Mobile Layout**: View on actual phone or use Chrome DevTools mobile view
- [ ] **Hero Section**: Countdown timer working, correct date/time
- [ ] **Gallery**: All images loading, lightbox opens, swipe works
- [ ] **Videos**: Click to play works, poster images show
- [ ] **Events**: "Add to Calendar" buttons work (.ics download and Google Calendar)
- [ ] **Venue**: Google Maps embed shows, "Get Directions" opens
- [ ] **RSVP**: WhatsApp link opens with pre-filled message
- [ ] **Music**: Play/pause button works (test with and without user interaction)
- [ ] **Navigation**: Smooth scrolling, active section highlighting
- [ ] **Share**: WhatsApp share button works
- [ ] **Link Preview**: Share link on WhatsApp - preview image and text show correctly
- [ ] **Accessibility**: Tab navigation works, screen reader friendly
- [ ] **Performance**: Run Lighthouse test (aim for 90+ on mobile)

### How to Test WhatsApp Preview:

1. Deploy your site
2. Send the link to yourself on WhatsApp
3. Check if the preview shows:
   - Correct title
   - Your OG image (1200x630px)
   - Wedding date and venue

If preview doesn't show, check:

- OG image exists at `/public/images/og-image.jpg`
- Meta tags in `/data/config.ts` are correct
- Wait 5-10 minutes for WhatsApp to cache new preview

## 🛠️ Project Structure

```
wedding-invitation/
├── app/
│   ├── layout.tsx          # Root layout with fonts & metadata
│   ├── page.tsx             # Main page (combines all sections)
│   └── globals.css          # Global styles
├── components/
│   ├── Navbar.tsx           # Sticky navigation bar
│   ├── Hero.tsx             # Hero section with countdown
│   ├── Welcome.tsx          # Welcome message
│   ├── Events.tsx           # Events timeline
│   ├── Venue.tsx            # Venue with map
│   ├── Gallery.tsx          # Photo gallery with lightbox
│   ├── Videos.tsx           # Video gallery
│   ├── RSVP.tsx             # RSVP form
│   ├── Footer.tsx           # Footer with share button
│   └── MusicPlayer.tsx      # Background music player
├── data/
│   └── config.ts            # 🎯 ALL EDITABLE CONTENT HERE
├── lib/
│   ├── utils.ts             # Utility functions
│   └── images.ts            # Image loader (server-side)
├── public/
│   ├── images/
│   │   ├── hero/            # Hero background image
│   │   ├── gallery/         # Gallery photos
│   │   ├── venue/           # Venue photos
│   │   ├── video-posters/   # Video thumbnails
│   │   └── og-image.jpg     # Social media preview (1200x630)
│   ├── videos/              # Local video files (.mp4)
│   ├── audio/
│   │   └── song.mp3         # Background music
│   └── favicon.ico          # Site icon
├── tailwind.config.ts       # Tailwind CSS configuration
├── next.config.ts           # Next.js configuration
└── package.json             # Dependencies
```

## 🎨 Design Customization

### Change Fonts

Edit `app/layout.tsx`:

```typescript
import { Cormorant_Garamond, Poppins, Dancing_Script } from "next/font/google";

const heading = Cormorant_Garamond({
  weight: ["400", "700"],
  subsets: ["latin"],
});
const body = Poppins({ weight: ["400", "600"], subsets: ["latin"] });
const script = Dancing_Script({ weight: "400", subsets: ["latin"] });
```

Available script fonts: Great Vibes, Dancing Script, Parisienne, Allura, Sacramento

### Adjust Animations

Animations use Framer Motion and respect `prefers-reduced-motion`.

To disable animations completely, edit components and remove `motion.*` and animation props.

## 🐛 Troubleshooting

### Images Not Loading

- Check file paths are correct (case-sensitive on Linux servers)
- Ensure images are in `/public` directory
- Verify image formats (JPG, PNG, WebP, AVIF)
- Check file sizes (compress large images)

### Countdown Not Working

- Verify `dateTime` format in config: `"YYYY-MM-DD HH:MM:SS"`
- Check timezone (uses visitor's local timezone)
- Test in production build: `npm run build && npm start`

### Music Not Playing

- Chrome/Safari block autoplay - user must click play button
- Check file exists at `/public/audio/song.mp3`
- Verify file format is MP3
- Check file isn't corrupted

### WhatsApp Link Not Working

- Remove all spaces and special characters from phone number
- Include country code without + symbol
- Format: "919876543210" (India example)

### Videos Not Loading

- For local videos: check file exists in `/public/videos/`
- For YouTube: ensure URL is embed format, not watch format
- Create poster images for better UX

## 📦 Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Smooth animations
- **yet-another-react-lightbox** - Image lightbox with zoom
- **Lucide React** - Beautiful icons
- **Google Fonts** - Web fonts (Playfair Display, Great Vibes, Inter)

## 📄 License

This project is open source and available for personal use. Feel free to customize it for your wedding!

## 💝 Credits

Made with ❤️ for celebrating love and togetherness.

---

## 🎉 Final Steps Before Launch

1. ✅ Update all content in `/data/config.ts`
2. ✅ Replace all placeholder images
3. ✅ Add your videos
4. ✅ Test on mobile device
5. ✅ Test all links (RSVP, Maps, Calendar)
6. ✅ Check WhatsApp link preview
7. ✅ Deploy to Vercel
8. ✅ Share with family and friends!

**Have a beautiful wedding! 💍✨**
