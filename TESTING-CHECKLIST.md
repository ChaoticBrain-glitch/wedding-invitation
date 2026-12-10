# ✅ Wedding Invitation - Testing Checklist

Use this checklist before sharing your invitation with guests.

## 📱 Mobile Testing (Most Important!)

Test on actual mobile devices - this is how most guests will view it.

### iPhone Testing
- [ ] Safari browser - all sections load
- [ ] Chrome browser - all sections load
- [ ] Portrait orientation - looks good
- [ ] Landscape orientation - looks good
- [ ] Text is readable (not too small)
- [ ] Buttons are tappable (not too small)
- [ ] Images load quickly
- [ ] Animations are smooth (or disabled if prefer-reduced-motion)

### Android Testing
- [ ] Chrome browser - all sections load
- [ ] Other browsers - all sections load
- [ ] Portrait orientation - looks good
- [ ] Landscape orientation - looks good
- [ ] Text is readable
- [ ] Buttons are tappable
- [ ] Images load quickly
- [ ] Animations are smooth

## 🖥️ Desktop Testing

- [ ] Chrome - full functionality
- [ ] Firefox - full functionality
- [ ] Safari (Mac) - full functionality
- [ ] Edge - full functionality
- [ ] Text is readable at all sizes
- [ ] Layout looks balanced
- [ ] No horizontal scrolling

## 🎯 Functionality Testing

### Navigation
- [ ] Navbar appears and is sticky
- [ ] Clicking navbar links scrolls to correct section
- [ ] Active section highlights in navbar
- [ ] Mobile hamburger menu opens/closes
- [ ] All navbar links work on mobile
- [ ] Smooth scrolling works
- [ ] Scroll indicator animates on hero

### Hero Section
- [ ] Hero image loads
- [ ] Hero image is centered and not pixelated
- [ ] Couple names display correctly
- [ ] Wedding date displays correctly
- [ ] Countdown timer shows correct time remaining
- [ ] Countdown updates every second
- [ ] Countdown shows days/hours/minutes/seconds
- [ ] Venue information displays

### Welcome Section
- [ ] Welcome message displays
- [ ] Animations trigger on scroll
- [ ] Text is centered and readable
- [ ] Couple names in script font

### Events Section
- [ ] All 4 events display (or your number)
- [ ] Event names, dates, times correct
- [ ] Event venues correct
- [ ] Event descriptions show
- [ ] Icons display for each event
- [ ] Timeline layout looks good
- [ ] "Add to Calendar" button works
- [ ] Google Calendar opens with correct info
- [ ] .ics file downloads with correct info
- [ ] .ics file opens in calendar app

### Venue Section
- [ ] Venue name displays
- [ ] Full address displays
- [ ] Google Maps embed shows location
- [ ] Can interact with map (zoom, pan)
- [ ] "Get Directions" button opens Google Maps
- [ ] Opens in new tab
- [ ] Shows correct location
- [ ] Venue photos display (if added)
- [ ] Venue photo carousel works
- [ ] Previous/next buttons work
- [ ] Dots indicator shows current photo

### Gallery Section
- [ ] All gallery images display
- [ ] Images are not pixelated
- [ ] Grid layout looks good on all devices
- [ ] Clicking image opens lightbox
- [ ] Lightbox shows full-size image
- [ ] Can navigate next/previous in lightbox
- [ ] Can swipe in lightbox (mobile)
- [ ] Can zoom in lightbox
- [ ] Can close lightbox (X button, ESC key, click outside)
- [ ] Keyboard navigation works (arrow keys)
- [ ] Image loading is smooth

### Videos Section
- [ ] All videos display
- [ ] Video posters/thumbnails show
- [ ] Play button appears on hover
- [ ] Clicking play button plays video
- [ ] Video controls work (play/pause/volume)
- [ ] Local videos load and play
- [ ] YouTube videos load and play
- [ ] Videos don't autoplay with sound
- [ ] Can fullscreen videos
- [ ] Videos work on mobile

### RSVP Section
- [ ] RSVP section displays
- [ ] "RSVP on WhatsApp" button works
- [ ] Opens WhatsApp with pre-filled message
- [ ] Message has correct content
- [ ] Message goes to correct number
- [ ] Form fields work (name, guests, message)
- [ ] "Send via WhatsApp" form button works
- [ ] Form opens WhatsApp with filled details
- [ ] Google Form link works (if added)
- [ ] All buttons are clickable on mobile

### Footer
- [ ] Couple names display
- [ ] Wedding date displays
- [ ] Footer message displays
- [ ] Hashtag displays (if set)
- [ ] "Share on WhatsApp" button works
- [ ] Share opens WhatsApp with invitation link
- [ ] Copyright year is current

### Music Player
- [ ] Music button appears (bottom right)
- [ ] Clicking button plays music
- [ ] Music loops continuously
- [ ] Pause button works
- [ ] Music doesn't autoplay
- [ ] Button tooltip shows on hover
- [ ] Music plays smoothly without stuttering
- [ ] Music stops when paused

## 🔗 Link Testing

### WhatsApp Preview
- [ ] Send link to yourself on WhatsApp
- [ ] Preview image shows (og-image.jpg)
- [ ] Preview title is correct
- [ ] Preview description is correct
- [ ] Preview looks professional
- [ ] Click link opens website correctly

### Social Sharing
- [ ] Share on WhatsApp works
- [ ] Shared link includes message
- [ ] Link preview appears in shared message
- [ ] Recipients can open link

### External Links
- [ ] All "Get Directions" links work
- [ ] All "Add to Calendar" links work
- [ ] All WhatsApp links work
- [ ] All Google Form links work (if used)
- [ ] All video links work
- [ ] All external links open in new tab

## 🎨 Visual Testing

### Design & Layout
- [ ] Color scheme looks good
- [ ] Fonts are readable
- [ ] Spacing is consistent
- [ ] No text overflow
- [ ] No layout shifts when loading
- [ ] Images are sharp (not blurry)
- [ ] No missing images (broken image icons)

### Animations
- [ ] Scroll animations trigger at right time
- [ ] Animations are smooth (not janky)
- [ ] Countdown numbers update smoothly
- [ ] Hover effects work on desktop
- [ ] No animations if user prefers reduced motion
- [ ] Loading states look good

### Responsive Design
- [ ] Looks good on phone (320px - 480px)
- [ ] Looks good on tablet (768px - 1024px)
- [ ] Looks good on laptop (1024px - 1440px)
- [ ] Looks good on large desktop (1440px+)
- [ ] No horizontal scrolling at any size
- [ ] Text scales appropriately

## ♿ Accessibility Testing

### Keyboard Navigation
- [ ] Can tab through all interactive elements
- [ ] Focus indicators are visible
- [ ] Can activate buttons with Enter/Space
- [ ] Can close lightbox with ESC
- [ ] Can navigate lightbox with arrow keys
- [ ] Skip links work (if implemented)

### Screen Reader
- [ ] Images have alt text
- [ ] Buttons have aria-labels
- [ ] Sections have proper headings (h1, h2, etc.)
- [ ] Form inputs have labels
- [ ] Links describe destination
- [ ] No "click here" or vague link text

### Color & Contrast
- [ ] Text is readable (good contrast)
- [ ] Links are distinguishable
- [ ] Buttons are obvious
- [ ] Focus states are visible
- [ ] No important info conveyed by color alone

## ⚡ Performance Testing

### Loading Speed
- [ ] Initial page load is fast (< 3 seconds)
- [ ] Images load progressively (blur-up)
- [ ] No long loading spinners
- [ ] Smooth scrolling (no lag)
- [ ] Animations don't cause jank
- [ ] Videos don't slow down page

### Lighthouse Scores
Run Lighthouse in Chrome DevTools:

- [ ] Performance: 90+ on mobile
- [ ] Accessibility: 90+
- [ ] Best Practices: 90+
- [ ] SEO: 90+

### Network Testing
- [ ] Test on 4G/LTE connection
- [ ] Test on 3G connection (if possible)
- [ ] Images load on slow connections
- [ ] Site remains usable on slow connections

## 📝 Content Testing

### Accuracy
- [ ] Bride's name is correct (spelling)
- [ ] Groom's name is correct (spelling)
- [ ] Wedding date is correct
- [ ] Wedding time is correct
- [ ] Venue name is correct
- [ ] Venue address is correct
- [ ] All event dates are correct
- [ ] All event times are correct
- [ ] All event venues are correct
- [ ] WhatsApp number is correct
- [ ] No typos in any text
- [ ] No placeholder text remains

### Completeness
- [ ] All sections have content (no "Lorem ipsum")
- [ ] All images are replaced (no placeholder images)
- [ ] All videos are added (or section hidden)
- [ ] Welcome message is personalized
- [ ] Footer message is personalized
- [ ] Meta tags are updated
- [ ] OG image is updated

## 🌐 Cross-Browser Testing

### Desktop Browsers
- [ ] Chrome (Windows/Mac/Linux)
- [ ] Firefox (Windows/Mac/Linux)
- [ ] Safari (Mac only)
- [ ] Edge (Windows/Mac)

### Mobile Browsers
- [ ] Safari (iOS)
- [ ] Chrome (iOS)
- [ ] Chrome (Android)
- [ ] Samsung Internet (Android)
- [ ] Firefox (iOS/Android)

## 🔒 Security & Privacy

- [ ] No sensitive information exposed
- [ ] HTTPS enabled (Vercel does this automatically)
- [ ] No console errors
- [ ] No broken resources (404s)
- [ ] External links use rel="noopener noreferrer"

## 🎉 Final Checks

- [ ] Tested on at least 2 different phones
- [ ] Tested on at least 2 different browsers
- [ ] Shared link with family member for feedback
- [ ] All links work
- [ ] All buttons work
- [ ] All images load
- [ ] Countdown is accurate
- [ ] RSVP goes to correct number
- [ ] Site loads fast
- [ ] No errors in browser console

---

## 📊 Testing Tools

### Mobile Testing
- **BrowserStack**: https://www.browserstack.com/ (free trial)
- **Chrome DevTools**: Press F12 → Toggle device toolbar
- **Responsive Viewer**: Chrome extension

### Performance
- **Lighthouse**: Built into Chrome DevTools (F12 → Lighthouse)
- **PageSpeed Insights**: https://pagespeed.web.dev/
- **GTmetrix**: https://gtmetrix.com/

### Accessibility
- **WAVE**: https://wave.webaim.org/
- **axe DevTools**: Browser extension
- **Lighthouse Accessibility**: Built into Chrome

### Image Compression
- **TinyPNG**: https://tinypng.com/
- **Squoosh**: https://squoosh.app/
- **ImageOptim**: https://imageoptim.com/ (Mac)

### Link Testing
- **WhatsApp Link Validator**: https://wa.me/YOUR_NUMBER
- **Open Graph Debugger**: https://www.opengraph.xyz/
- **Facebook Sharing Debugger**: https://developers.facebook.com/tools/debug/

---

## ✅ Sign-Off

**Tested By**: ___________________  
**Date**: ___________________  
**Device Used**: ___________________  
**Browser Used**: ___________________  

**Ready to Launch**: ☐ YES  ☐ NO

**Notes / Issues Found**:
________________________________
________________________________
________________________________

---

**Once everything is checked, you're ready to share with guests! 🎉💍**
