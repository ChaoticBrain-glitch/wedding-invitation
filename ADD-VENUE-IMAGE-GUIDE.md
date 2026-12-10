# 📸 How to Add Venue Images

Your venue: **Grama Vokkaliga Samudaya Bhavana, Kumta**

---

## 🎯 Quick Steps

### 1. Get Venue Images from Google Maps

**Your venue link**: https://maps.app.goo.gl/hQyE81RzYeSDaWR3A

**How to get images:**

**Option A: Screenshot**
1. Open the Google Maps link
2. Take a screenshot of the venue
3. Crop to show just the building/venue
4. Save as `venue-1.jpg`

**Option B: Save Google Street View**
1. Open the Google Maps link
2. Click on the venue photos (if available)
3. Right-click on the photo
4. Select "Save image as..."
5. Save as `venue-1.jpg`

**Option C: Visit Venue and Take Photos**
- Take 2-3 photos of the venue exterior
- Take photos of the main hall/event space
- Landscape orientation works best (1200x800px)

---

## 2. Optimize Images (Important!)

**Use these free tools:**

### TinyPNG (Easiest)
1. Go to https://tinypng.com
2. Drag and drop your venue image
3. Wait for compression (usually 50-70% smaller!)
4. Click "Download"
5. Rename to `venue-1.jpg`

### Squoosh (More Control)
1. Go to https://squoosh.app
2. Upload your venue image
3. Adjust quality slider (aim for 80-85%)
4. Keep file size under 500KB
5. Download optimized image
6. Rename to `venue-1.jpg`

**Target specs:**
- Format: JPG (recommended) or PNG
- Size: 1200x800px (landscape) or similar
- File size: Under 500KB (smaller = faster loading)

---

## 3. Add Images to Project

**Folder location:**
```
/Users/vishnu/Desktop/wedding-invitation/public/images/venue/
```

**Steps:**
1. Open Finder
2. Navigate to: `wedding-invitation/public/images/venue/`
3. Delete the placeholder files:
   - `venue-1.jpg`
   - `venue-2.jpg`
   - `venue-3.jpg`
4. Copy your optimized images into this folder
5. Name them:
   - `venue-1.jpg` (main exterior)
   - `venue-2.jpg` (hall/interior - optional)
   - `venue-3.jpg` (another angle - optional)

**You can add 1-5 images** - they'll automatically appear in a carousel!

---

## 4. Verify on Website

1. Open http://localhost:3000
2. Scroll to "Venue" section
3. You should see your venue images!
4. Click arrows to navigate through images
5. Images should load quickly and look sharp

---

## 📷 Image Tips

### Good Venue Photos:
✅ Clear view of building exterior
✅ Well-lit (daytime or good lighting)
✅ Shows entrance or main area
✅ Landscape orientation (horizontal)
✅ No clutter in foreground
✅ Sharp focus

### Avoid:
❌ Blurry or dark photos
❌ Too much empty space
❌ People in the foreground
❌ Very large file sizes (over 1MB)

---

## 🎨 Recommended Images

**For your venue, try to get:**

1. **Venue Exterior** (Main building front view)
   - Shows the entrance
   - Full building visible
   - Good for guests to recognize

2. **Event Hall** (Interior)
   - Main ceremony/reception area
   - Shows seating arrangement
   - Gives guests an idea of the space

3. **Venue Details** (Optional)
   - Decorated area
   - Stage or mandap
   - Parking area

---

## 🔍 If You Don't Have Photos Yet

**Temporary options:**

1. **Use Google Maps photos**
   - Often available on Google Maps listing
   - Look for "Photos" section in the maps link
   - Right-click and save

2. **Contact the venue**
   - Ask for official photos
   - Request high-resolution images
   - They often have professional photos

3. **Keep placeholders for now**
   - Current placeholders work fine
   - Add real photos closer to wedding date
   - Website still looks good with placeholders

---

## 📁 File Naming

**Important: Use these exact names**
```
venue-1.jpg    ← First image (required)
venue-2.jpg    ← Second image (optional)
venue-3.jpg    ← Third image (optional)
venue-4.jpg    ← Fourth image (optional)
venue-5.jpg    ← Fifth image (optional)
```

The website automatically loads ALL images in the `/venue/` folder and sorts them by filename!

---

## 🚨 Troubleshooting

**Problem: Image doesn't appear**
- Check file is in correct folder: `public/images/venue/`
- Check filename extension: `.jpg` or `.png` (lowercase)
- Try refreshing browser (Cmd+Shift+R on Mac)

**Problem: Image looks blurry**
- Original image was too small
- Use larger image (1200px+ width)
- Don't upscale small images

**Problem: Page loads slowly**
- Image file is too large
- Compress using TinyPNG or Squoosh
- Target: under 500KB per image

**Problem: Image is sideways**
- Rotate image before uploading
- Use Preview (Mac) or Paint (Windows)
- Save in correct orientation

---

## ✅ Final Checklist

Before adding images:
- [ ] Downloaded venue photos
- [ ] Compressed/optimized images
- [ ] Renamed to venue-1.jpg, venue-2.jpg, etc.
- [ ] File sizes under 500KB each
- [ ] Images are landscape orientation
- [ ] Images are clear and sharp

After adding images:
- [ ] Copied to `/public/images/venue/` folder
- [ ] Deleted old placeholder files
- [ ] Refreshed browser (http://localhost:3000)
- [ ] Venue section shows new images
- [ ] Carousel navigation works
- [ ] Images load quickly

---

## 🎉 You're Done!

Once you add your venue images:
- They'll automatically appear in the venue carousel
- Guests can click through multiple photos
- Images will be optimized for fast loading
- Mobile and desktop both work perfectly

**No code changes needed - just drop the images in the folder!** 📸✨

---

## Need Help?

If you're stuck, you have two options:

1. **Keep the placeholders** - They work fine until you have real photos
2. **Use a single image** - Just add `venue-1.jpg` and that's enough!

The website looks great either way! 🎊
