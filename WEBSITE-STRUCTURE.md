# 🗺️ Website Structure & Layout

Visual guide to what your wedding invitation website looks like.

---

## 📱 Page Layout Overview

```
┌─────────────────────────────────────┐
│         STICKY NAVBAR               │  ← Always visible (mobile: hamburger menu)
├─────────────────────────────────────┤
│                                     │
│         1. HERO SECTION             │  ← Full-screen with countdown
│      (Couple Photo Background)      │
│                                     │
│         Bride & Groom               │
│    15 February 2027 • 6:00 PM      │
│                                     │
│    [Days] [Hrs] [Min] [Sec]        │
│                                     │
├─────────────────────────────────────┤
│                                     │
│       2. WELCOME SECTION            │  ← Story/message
│                                     │
│        "Our Story Begins"           │
│      Your welcome message...        │
│                                     │
├─────────────────────────────────────┤
│                                     │
│       3. EVENTS TIMELINE            │  ← All wedding events
│                                     │
│    ┌───────────────────────┐       │
│    │  🌟 Haldi Ceremony    │       │
│    │  Date, Time, Venue    │       │
│    │  [Add to Calendar]    │       │
│    └───────────────────────┘       │
│                                     │
│    ┌───────────────────────┐       │
│    │  🎨 Mehendi Night     │       │
│    │  Date, Time, Venue    │       │
│    │  [Add to Calendar]    │       │
│    └───────────────────────┘       │
│                                     │
│    ┌───────────────────────┐       │
│    │  💕 Wedding Ceremony  │       │
│    │  Date, Time, Venue    │       │
│    │  [Add to Calendar]    │       │
│    └───────────────────────┘       │
│                                     │
│    ┌───────────────────────┐       │
│    │  🥂 Reception         │       │
│    │  Date, Time, Venue    │       │
│    │  [Add to Calendar]    │       │
│    └───────────────────────┘       │
│                                     │
├─────────────────────────────────────┤
│                                     │
│        4. VENUE SECTION             │  ← Map & directions
│                                     │
│    Venue Name & Address             │
│    [Get Directions Button]          │
│                                     │
│  ┌─────────────┐  ┌──────────────┐ │
│  │  Venue      │  │  Google Maps  │ │
│  │  Photos     │  │  Embed        │ │
│  │  Carousel   │  │  (Interactive)│ │
│  └─────────────┘  └──────────────┘ │
│                                     │
├─────────────────────────────────────┤
│                                     │
│       5. PHOTO GALLERY              │  ← Your photos
│                                     │
│    "Photo Gallery"                  │
│    Moments captured...              │
│                                     │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐          │
│  │ 1 │ │ 2 │ │ 3 │ │ 4 │          │
│  └───┘ └───┘ └───┘ └───┘          │
│  ┌───┐ ┌───┐ ┌───┐ ┌───┐          │
│  │ 5 │ │ 6 │ │ 7 │ │ 8 │          │
│  └───┘ └───┘ └───┘ └───┘          │
│                                     │
│  (Click any image → Lightbox)      │
│                                     │
├─────────────────────────────────────┤
│                                     │
│       6. VIDEO GALLERY              │  ← Videos
│                                     │
│    "Video Gallery"                  │
│    Relive the moments...            │
│                                     │
│  ┌─────────────┐  ┌─────────────┐ │
│  │   ▶ Play    │  │   ▶ Play    │ │
│  │  Pre-Wedding│  │  Save Date  │ │
│  └─────────────┘  └─────────────┘ │
│                                     │
├─────────────────────────────────────┤
│                                     │
│         7. RSVP SECTION             │  ← Guest response
│                                     │
│    "RSVP"                           │
│    Please let us know...            │
│                                     │
│  ┌───────────────┐ ┌──────────────┐│
│  │  Quick RSVP   │ │  RSVP Form   ││
│  │  via WhatsApp │ │  with Details││
│  │               │ │              ││
│  │  [WhatsApp    │ │  Name: ____  ││
│  │   Button]     │ │  Guests: __  ││
│  │               │ │  Message:__  ││
│  │               │ │  [Send via   ││
│  │               │ │   WhatsApp]  ││
│  └───────────────┘ └──────────────┘│
│                                     │
├─────────────────────────────────────┤
│                                     │
│           8. FOOTER                 │  ← Bottom of page
│                                     │
│        Bride & Groom                │
│      15 February 2027               │
│      See you there! 💕              │
│      #YourHashtag                   │
│                                     │
│    [Share on WhatsApp Button]      │
│                                     │
│    Made with ❤️ for our special day│
│                                     │
└─────────────────────────────────────┘

                 ┌────┐
                 │ 🎵 │  ← Floating music button
                 └────┘  (bottom right corner)
```

---

## 🎨 Visual Hierarchy

### Top Priority (What guests see first)
1. **Hero Image** - Beautiful couple photo
2. **Couple Names** - Large, elegant script font
3. **Date & Time** - Clear and prominent
4. **Countdown** - Creates excitement

### Secondary Focus
5. **Welcome Message** - Personal touch
6. **Events** - What's happening when
7. **Venue** - Where to go

### Supporting Content
8. **Gallery** - Visual memories
9. **Videos** - Deeper storytelling
10. **RSVP** - Easy response mechanism

---

## 📐 Responsive Layouts

### Mobile (Phone - 320px to 768px)

```
┌──────────────┐
│   NAVBAR     │  ← Hamburger menu
│   [☰] Logo   │
├──────────────┤
│              │
│    HERO      │  ← Full screen
│  (vertical)  │
│              │
├──────────────┤
│   WELCOME    │  ← Stack vertically
├──────────────┤
│   EVENTS     │  ← One column
│   [Card 1]   │
│   [Card 2]   │
│   [Card 3]   │
│   [Card 4]   │
├──────────────┤
│   VENUE      │  ← Stack vertically
│   [Photos]   │
│   [Map]      │
├──────────────┤
│   GALLERY    │  ← 2 columns
│  [1] [2]     │
│  [3] [4]     │
│  [5] [6]     │
├──────────────┤
│   VIDEOS     │  ← 1 column
│   [Video 1]  │
│   [Video 2]  │
├──────────────┤
│    RSVP      │  ← Stack vertically
│  [WhatsApp]  │
│    [Form]    │
├──────────────┤
│   FOOTER     │
└──────────────┘
      [🎵]      ← Music button
```

### Tablet (768px to 1024px)

```
┌────────────────────────┐
│      NAVBAR            │  ← Full menu visible
├────────────────────────┤
│                        │
│        HERO            │  ← Full screen
│                        │
├────────────────────────┤
│      WELCOME           │  ← Centered, wider
├────────────────────────┤
│       EVENTS           │  ← Timeline layout
│    [1]───●───[2]       │
│    [3]───●───[4]       │
├────────────────────────┤
│       VENUE            │  ← Side by side
│  [Photos] | [Map]      │
├────────────────────────┤
│      GALLERY           │  ← 3 columns
│   [1] [2] [3]          │
│   [4] [5] [6]          │
├────────────────────────┤
│       VIDEOS           │  ← 2 columns
│  [Video1] [Video2]     │
├────────────────────────┤
│        RSVP            │  ← Side by side
│ [WhatsApp] | [Form]    │
├────────────────────────┤
│       FOOTER           │
└────────────────────────┘
              [🎵]        ← Music button
```

### Desktop (1024px+)

```
┌────────────────────────────────────┐
│          NAVBAR                    │  ← Full menu
├────────────────────────────────────┤
│                                    │
│            HERO                    │  ← Full screen
│        (1920x1080)                 │
│                                    │
├────────────────────────────────────┤
│           WELCOME                  │  ← Max-width centered
│        (contained)                 │
├────────────────────────────────────┤
│           EVENTS                   │  ← Timeline with cards
│      [1]─────●─────[2]            │
│      [3]─────●─────[4]            │
├────────────────────────────────────┤
│           VENUE                    │  ← Side by side, balanced
│     [Photos] │ [Google Maps]       │
├────────────────────────────────────┤
│          GALLERY                   │  ← 4 columns
│    [1] [2] [3] [4]                │
│    [5] [6] [7] [8]                │
├────────────────────────────────────┤
│          VIDEOS                    │  ← 2 columns, larger
│   [Video 1]  │  [Video 2]         │
├────────────────────────────────────┤
│           RSVP                     │  ← Side by side
│  [WhatsApp Card] │ [Form Card]    │
├────────────────────────────────────┤
│          FOOTER                    │
└────────────────────────────────────┘
                           [🎵]       ← Music button
```

---

## 🎭 Component Breakdown

### Navbar (Sticky)
```
Mobile:  [☰] Bride & Groom
Desktop: [Home] [Story] [Events] [Venue] [Gallery] [Videos] [RSVP]
```

### Hero Section
```
┌──────────────────────────────┐
│   Background: Couple Photo   │
│   Overlay: Dark gradient     │
│                              │
│   "Save the Date"            │
│   Bride & Groom              │  ← Large script font
│   Date • Time                │
│                              │
│   [Days] [Hrs] [Min] [Sec]  │  ← Countdown boxes
│                              │
│   Venue Name & Location      │
│                              │
│   [Scroll indicator]         │  ← Animated
└──────────────────────────────┘
```

### Welcome Section
```
┌──────────────────────────────┐
│          ❤️                  │  ← Decorative icon
│   "Our Story Begins"         │  ← Heading
│   ─── ⭐ ───                 │  ← Divider
│                              │
│   Your welcome message       │  ← 2-3 lines
│   goes here with warm        │
│   invitation to guests...    │
│                              │
│   Bride & Groom              │  ← Script font
│                              │
│   ～～～～～～～～～～～～～  │  ← Floral divider
└──────────────────────────────┘
```

### Event Card
```
┌──────────────────────────────┐
│  🌟                          │  ← Icon
│                              │
│  Haldi Ceremony              │  ← Event name
│  📅 13 February 2027         │
│  🕐 10:00 AM                 │
│  📍 Bride's Residence        │
│                              │
│  "A vibrant pre-wedding      │  ← Description
│   celebration..."            │
│                              │
│  [Add to Calendar] [.ics]    │  ← Action buttons
└──────────────────────────────┘
```

### Venue Section
```
Left Side:                Right Side:
┌──────────────┐         ┌──────────────┐
│ Venue Name   │         │   Google     │
│ Address      │         │   Maps       │
│ [Get         │         │   (iframe)   │
│  Directions] │         │              │
│              │         │  Interactive │
│ [Photo       │         │  Zoom/Pan    │
│  Carousel]   │         │              │
│ [< Photo >]  │         │              │
│ ● ○ ○        │         │              │
└──────────────┘         └──────────────┘
```

### Gallery Grid
```
Mobile (2 col):    Desktop (4 col):
┌────┬────┐        ┌───┬───┬───┬───┐
│ 1  │ 2  │        │ 1 │ 2 │ 3 │ 4 │
├────┼────┤        ├───┼───┼───┼───┤
│ 3  │ 4  │        │ 5 │ 6 │ 7 │ 8 │
├────┼────┤        └───┴───┴───┴───┘
│ 5  │ 6  │
└────┴────┘

Click image → Lightbox:
┌──────────────────────────┐
│ [X]                      │
│                          │
│    [<]  Image  [>]       │
│                          │
│  Can zoom, swipe, arrow  │
└──────────────────────────┘
```

### Video Card
```
┌──────────────────────────────┐
│                              │
│      [Poster Image]          │
│                              │
│        ▶                     │  ← Play button overlay
│                              │
│  "Pre-Wedding Video"         │  ← Title
└──────────────────────────────┘

Click → Plays video with controls
```

### RSVP Section
```
Left Card:              Right Card:
┌──────────────┐       ┌──────────────┐
│ 💬           │       │ ✉️           │
│ Quick RSVP   │       │ Send Details │
│              │       │              │
│ Send quick   │       │ Name: _____  │
│ message via  │       │ Guests: ____ │
│ WhatsApp     │       │ Message: ___ │
│              │       │              │
│ [RSVP on     │       │ [Send via    │
│  WhatsApp]   │       │  WhatsApp]   │
└──────────────┘       └──────────────┘
```

### Footer
```
┌──────────────────────────────┐
│   Bride & Groom              │  ← Script font
│   15 February 2027           │
│   See you there! 💕          │
│   #YourHashtag               │
│                              │
│   [Share on WhatsApp]        │  ← Button
│                              │
│   ───────────────            │
│                              │
│   Made with ❤️ for our       │
│   special day                │
│   © 2026 Bride & Groom       │
└──────────────────────────────┘
```

---

## 🎨 Color Scheme (Elegant Romantic)

```
Primary Colors:
━━━━━━━━━━━━━
████ Ivory (#fffef9)      - Main background
████ Soft Pink (#f8ede7)  - Section backgrounds
████ Terracotta (#d08268) - Accent backgrounds

Accent Colors:
━━━━━━━━━━━━━
████ Gold (#d4af37)       - Buttons, highlights, icons
████ Maroon (#800020)     - Headings, strong accents
████ Warm Yellow (#fde047)- Subtle highlights

Text Colors:
━━━━━━━━━━━━━
████ Dark Gray (#1a1a1a)  - Body text
████ Primary 800          - Headings
████ Gray 600             - Secondary text
```

---

## 📱 Interactive Elements

### Buttons
```
Primary (Gold):
┌──────────────────┐
│  Button Text     │  ← bg-gold, white text
└──────────────────┘
   Hover: Slightly darker

Secondary:
┌──────────────────┐
│  Button Text     │  ← bg-primary, white text
└──────────────────┘
   Hover: Slightly darker
```

### Forms
```
Input Field:
┌────────────────────────────┐
│ Your Name                  │  ← Border on focus: gold
└────────────────────────────┘

Select Dropdown:
┌────────────────────────────┐
│ Number of Guests      ▼    │
└────────────────────────────┘

Textarea:
┌────────────────────────────┐
│ Message (Optional)         │
│                            │
│                            │
└────────────────────────────┘
```

### Navigation States
```
Default:    text-gray-700
Hover:      text-gold
Active:     text-gold + border-bottom
```

---

## ✨ Animations

### On Page Load
- Hero: Fade in + scale
- Text: Slide up with fade

### On Scroll
- Each section: Fade in when visible
- Images: Scale + fade
- Timeline: Slide from sides

### Interactions
- Buttons: Slight scale on hover
- Images: Scale on hover
- Lightbox: Smooth open/close
- Music button: Pulse when playing

---

## 🎯 Key Features Locations

| Feature | Section | Description |
|---------|---------|-------------|
| Countdown | Hero | Live timer to wedding |
| Navigation | Navbar | Jump to any section |
| Story | Welcome | Your message |
| Timeline | Events | All ceremonies |
| Calendar | Events | Download/add each event |
| Map | Venue | Interactive Google Maps |
| Photos | Gallery | Lightbox with zoom |
| Videos | Videos | Play local or YouTube |
| RSVP | RSVP | WhatsApp integration |
| Share | Footer | Share on WhatsApp |
| Music | Floating | Background audio |

---

**This structure ensures a logical flow: Introduction → Details → Visual Content → Action (RSVP)**

Each section is self-contained and works independently, making the site easy to navigate and understand.

🎉 **A complete, beautiful user experience!**
