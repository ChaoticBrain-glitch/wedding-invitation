# 💌 Invitation Card Download Feature

A downloadable invitation card has been added to your website!

---

## ✨ What's New

Your website now has a **"Download Invitation"** section where guests can:
- 📥 **Download** the invitation card as an image
- 📤 **Share** the invitation directly (on mobile devices)
- 👀 **Preview** the invitation card before downloading

---

## 📍 Where to Find It

**On the Website:**
- Section: "Download Invitation"
- Location: Between "Videos" and "RSVP" sections
- Navigation: Click "Invitation" in the navbar

**URL**: http://localhost:3000#invitation-card

---

## 🎨 Current Invitation Card

**Dummy card includes:**
- ✅ Couple names: Charan & Madhumati
- ✅ Wedding date: 14 December 2026, 12:05 PM
- ✅ Venue: Grama Vokkaliga Samudaya Bhavana, Kumta
- ✅ All events listed (Haldi, Mehendi, Wedding, Reception)
- ✅ Elegant design with golden borders
- ✅ Format: 3:4 aspect ratio (1200x1600px)

---

## 🔄 How to Replace with Your Design

### Step 1: Create Your Invitation Card

**Recommended Specifications:**
- **Size**: 1200x1600 pixels (3:4 ratio - portrait)
- **Format**: JPG or PNG
- **File Size**: Under 2MB (compressed)
- **Orientation**: Portrait (vertical)

**Design Tips:**
- Include couple names prominently
- Show wedding date and time clearly
- Add venue information
- Use readable fonts
- Keep important text away from edges
- Ensure good contrast for readability

### Step 2: Design Tools You Can Use

**Free Online Tools:**
1. **Canva** (https://canva.com)
   - Search "Wedding Invitation" templates
   - Customize with your details
   - Download as JPG (High quality)

2. **Adobe Express** (https://express.adobe.com)
   - Free wedding invitation templates
   - Easy customization
   - Download as JPG

3. **PosterMyWall** (https://postermywall.com)
   - Wedding invitation templates
   - Free downloads available

**Professional Options:**
- Hire a designer on Fiverr/Upwork
- Use Adobe Photoshop/Illustrator
- Ask your wedding decorator

### Step 3: Optimize Your Image

**Before adding to website:**
1. Go to https://tinypng.com or https://squoosh.app
2. Upload your invitation card
3. Compress it (target: under 1MB)
4. Download optimized version

### Step 4: Add to Website

1. **Rename your file** to: `invitation-card.jpg`

2. **Replace the dummy image:**
   - Navigate to: `/Users/vishnu/Desktop/wedding-invitation/public/images/`
   - Delete the existing `invitation-card.jpg`
   - Copy your new `invitation-card.jpg` into this folder

3. **Refresh your browser:**
   - Open http://localhost:3000
   - Scroll to "Download Invitation" section
   - Your new card should appear!

**No code changes needed!** ✨

---

## 📱 Features

### Download Button
- Downloads the invitation card to device
- Automatically names file: `Charan-Madhumati-Wedding-Invitation.jpg`
- Works on all devices (desktop, mobile, tablet)

### Share Button
- **Mobile devices**: Opens native share menu (WhatsApp, SMS, Email, etc.)
- **Desktop**: Falls back to download
- Shares the actual image file

### Preview
- Hover over card to see "Click to download" message
- Click anywhere on card to download
- Responsive on all screen sizes

---

## 🎯 Best Practices

### Design Guidelines

**DO:**
✅ Use high contrast colors  
✅ Keep text readable from distance  
✅ Include all essential information  
✅ Use your wedding theme colors  
✅ Add decorative elements (borders, flowers)  
✅ Include both English and regional language (if needed)  

**DON'T:**
❌ Use very small fonts  
❌ Overcrowd with too much text  
❌ Use low-resolution images  
❌ Forget to include venue details  
❌ Use very light text on light background  

### Content to Include

**Essential:**
- Couple names
- Wedding date and time
- Venue name and location
- Brief event schedule

**Optional:**
- Parents' names
- Family names
- Reception details
- Dress code
- Phone number for RSVP
- Wedding hashtag
- Decorative elements (mandala, flowers, etc.)

---

## 📏 Template Sizes

**Portrait (Recommended):**
- 1200 x 1600 px (3:4 ratio) - Current
- 1080 x 1920 px (9:16 ratio) - Instagram Story size
- 2480 x 3508 px (A4 size for printing)

**Square:**
- 1080 x 1080 px (Instagram post)
- 1200 x 1200 px

**Landscape:**
- 1600 x 1200 px (4:3 ratio)

---

## 🔧 Troubleshooting

### Image doesn't appear
- Check file name is exactly: `invitation-card.jpg` (lowercase)
- Ensure file is in `/public/images/` folder
- Refresh browser with Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

### Image looks blurry
- Original resolution too low
- Use at least 1200x1600px
- Don't upscale small images

### Download not working
- Check browser's download settings
- Try different browser
- File might be blocked by popup blocker

### Share not working
- Share API only works on mobile devices
- On desktop, it automatically downloads instead
- Ensure HTTPS is enabled (Vercel deployment)

---

## 🎨 Sample Content for Your Card

```
✨ You're Invited ✨

CHARAN & MADHUMATI

Together with their families
invite you to celebrate their wedding

Date: 14 December 2026
Time: 12:05 PM

Venue:
Grama Vokkaliga Samudaya Bhavana
Kumta, Karnataka

Wedding Events:
📅 Haldi & Mehendi - 13 Dec, 5:00 PM
    Groom's Residence, Hannemata

💍 Wedding Ceremony - 14 Dec, 12:05 PM
    Grama Vokkaliga Samudaya Bhavana

🥂 Reception - 14 Dec, 7:00 PM
    Grama Vokkaliga Samudaya Bhavana

Please join us in celebrating this special day
#MadhumatiWeddingCharan
```

---

## 🌟 Advanced: Multiple Language Cards

If you want cards in different languages:

1. Create multiple versions:
   - `invitation-card.jpg` (English)
   - `invitation-card-kannada.jpg` (Kannada)
   - `invitation-card-hindi.jpg` (Hindi)

2. Modify the component to show multiple cards
   (Requires editing `/components/InvitationCard.tsx`)

---

## 📱 Testing

**Before sharing with guests:**
- [ ] Image loads correctly on website
- [ ] Download button works
- [ ] File downloads with correct name
- [ ] Image quality is good (not blurry)
- [ ] All text is readable
- [ ] Colors look correct
- [ ] Test on mobile device
- [ ] Test share button (mobile only)
- [ ] Image size is reasonable (under 2MB)

---

## ✅ Quick Checklist

Replace dummy invitation:
- [ ] Design your invitation card
- [ ] Size: 1200x1600px (portrait)
- [ ] Format: JPG
- [ ] Compress image (under 1MB)
- [ ] Rename to: `invitation-card.jpg`
- [ ] Replace file in: `/public/images/`
- [ ] Refresh browser and test
- [ ] Download and verify quality
- [ ] Test on mobile device

---

## 🎉 You're Done!

Your guests can now:
1. Visit your website
2. Navigate to "Download Invitation" section
3. Click "Download" to save the card
4. Click "Share" to share directly (mobile)
5. Forward the invitation to others

**Perfect for sharing on WhatsApp, Facebook, Instagram, and email!** 💌✨

---

**Need Help?**

The invitation card section is fully functional with the dummy card. You can:
- Keep the dummy for now and replace later
- Replace immediately with your design
- Add multiple language versions

The website looks great either way! 🎊
