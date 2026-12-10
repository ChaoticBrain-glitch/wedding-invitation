# 🎨 Quick Customization Guide

This is a simplified guide for non-technical users to customize the wedding invitation.

## Step 1: Edit Wedding Details (5 minutes)

Open the file: `data/config.ts`

This file has ALL the text content. Find and replace:

### Couple Names

```typescript
couple: {
  bride: "Madhumati",  // ← Change this
  groom: "Charan",   // ← Change this
}
```

### Wedding Date

```typescript
weddingDate: {
  date: "14 December 2026",           // ← Display date
  time: "12:05 PM",                    // ← Display time
  dateTime: "2026-12-14 12:05:00",   // ← Format: YYYY-MM-DD HH:MM:SS
}
```

### Venue

```typescript
venue: {
  name: "The Grand Palace Hotel",          // ← Venue name
  address: "123 MG Road, Bangalore...",    // ← Full address
  googleMapsLink: "https://...",           // ← Google Maps link
  googleMapsEmbed: "https://...",          // ← Embed URL (see Step 4)
}
```

### Events (Edit all 4 events)

```typescript
{
  name: "Haldi Ceremony",           // ← Event name
  date: "13 February 2027",         // ← Event date
  time: "10:00 AM",                 // ← Event time
  venue: "Bride's Residence...",    // ← Event venue
  description: "A vibrant...",      // ← Short description
  icon: "sparkles",                 // ← Icon (sparkles, palette, heart, champagne-glasses)
}
```

### RSVP WhatsApp

```typescript
rsvp: {
  whatsappNumber: "919876543210",   // ← Your WhatsApp number (no + or spaces)
  whatsappMessage: "Hello! I...",   // ← Pre-filled message
  googleFormLink: "",               // ← Optional Google Form URL
}
```

### Welcome Message

```typescript
welcome: {
  title: "Our Story Begins",        // ← Section title
  message: "With joy in our...",    // ← Your welcome message (2-3 lines)
}
```

### Footer

```typescript
footer: {
  message: "See you there! 💕",     // ← Footer message
  hashtag: "#MadhumatiWeddingCharan",    // ← Wedding hashtag
}
```

## Step 2: Add Your Photos (10 minutes)

### Hero Image (Main background)

1. Choose your best couple photo (landscape orientation)
2. Rename it to anything (e.g., `hero-photo.jpg`)
3. Put it in: `public/images/hero/`
4. Delete the placeholder file

**Size**: 1920x1080px or higher  
**Format**: JPG (recommended)

### Gallery Photos

1. Select 6-12 of your best photos
2. Rename them in order: `01-photo.jpg`, `02-photo.jpg`, etc.
3. Put all in: `public/images/gallery/`
4. Delete placeholder files

**Size**: 800x800px (square) or higher  
**Format**: JPG

### Venue Photos

1. Get 2-3 photos of your venue
2. Put them in: `public/images/venue/`
3. Delete placeholder files

**Size**: 1200x800px (landscape)

### Social Preview Image

1. Create a 1200x630px image with:
   - Couple names
   - Wedding date
   - Nice background
2. Save as: `public/images/og-image.jpg`

**Use Canva** (free) to create this easily!

## Step 3: Compress Images (5 minutes)

Large images = slow website. Compress them first!

### Free Tools:

- **TinyPNG**: https://tinypng.com/ (easiest)
- **Squoosh**: https://squoosh.app/ (more control)

### Target Sizes:

- Hero image: under 500KB
- Gallery images: under 300KB each
- Venue images: under 400KB each

## Step 4: Add Google Maps (5 minutes)

1. Go to [Google Maps](https://maps.google.com)
2. Search for your venue
3. Click **"Share"** button
4. Click **"Embed a map"** tab
5. Click **"Copy HTML"**
6. You'll see something like: `<iframe src="https://www.google.com/maps/embed?pb=..."></iframe>`
7. Copy the **src URL only** (the part inside quotes after `src=`)
8. Paste in `data/config.ts` → `venue.googleMapsEmbed`

For the regular link:

1. Click "Share" → "Send a link" → Copy
2. Paste in `data/config.ts` → `venue.googleMapsLink`

## Step 5: Add Videos (Optional - 10 minutes)

### Option A: YouTube Video

1. Upload your video to YouTube
2. Click "Share" → "Embed"
3. Copy the URL from: `<iframe src="URL_HERE" ...>`
4. Add to `data/config.ts`:

```typescript
{
  type: "youtube",
  src: "PASTE_URL_HERE",
  title: "Pre-Wedding Video",
  poster: "/images/video-posters/poster.jpg",
}
```

### Option B: Local Video File

1. Convert video to MP4 format
2. Keep file size under 50MB
3. Put in: `public/videos/`
4. Add to config:

```typescript
{
  type: "local",
  src: "/videos/your-video.mp4",
  title: "Our Story",
  poster: "/images/video-posters/poster.jpg",
}
```

## Step 6: Add Background Music (Optional - 5 minutes)

1. Get an MP3 file of your song (under 5MB)
2. Rename it to: `song.mp3`
3. Put in: `public/audio/`

To disable music:

```typescript
music: {
  enabled: false,  // ← Change to false
}
```

## Step 7: Get WhatsApp Number Format

Your WhatsApp number format: **Country code + Number (no + or spaces)**

Examples:

- India: `919876543210` (91 + 10-digit number)
- USA: `12025551234` (1 + 10-digit number)
- UK: `447700900123` (44 + number without leading 0)

Test it here: https://wa.me/YOUR_NUMBER

## Step 8: Test Everything

Before sharing:

1. ✅ All names and dates are correct
2. ✅ All images load properly
3. ✅ Click gallery images - lightbox opens
4. ✅ Click "Get Directions" - opens Google Maps
5. ✅ Click "Add to Calendar" - downloads .ics file
6. ✅ Click "RSVP on WhatsApp" - opens WhatsApp with message
7. ✅ Share link on WhatsApp - preview shows correctly
8. ✅ Test on your phone (most important!)

## Need Help?

### Common Issues:

**Images not showing?**

- Check file names (no spaces, use hyphens)
- File format must be: .jpg, .png, .webp
- File must be in correct folder

**WhatsApp link not working?**

- Remove all spaces from phone number
- Include country code
- Remove + symbol
- Test: https://wa.me/YOUR_NUMBER

**Date/time wrong?**

- Format must be: "YYYY-MM-DD HH:MM:SS"
- Example: "2027-02-15 18:00:00"
- Use 24-hour format (18:00 = 6:00 PM)

**Map not showing?**

- Get embed URL (not regular share link)
- Must start with: https://www.google.com/maps/embed

---

## 🎉 You're Done!

After customizing:

1. Run: `npm run build` (wait 2 minutes)
2. Run: `npm start`
3. Open: http://localhost:3000
4. Test everything
5. Deploy to Vercel (see README.md)

**Congratulations! Your wedding invitation is ready! 💍✨**
