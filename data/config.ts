// ============================================
// WEDDING INVITATION - ALL EDITABLE CONTENT
// ============================================
// Edit this file to customize your wedding invitation.
// No code changes needed elsewhere!

export const weddingConfig = {
  // === COUPLE DETAILS ===
  couple: {
    bride: "Madhumati",
    groom: "Charan",
    // This will show as "Madhumati & Charan"
  },

  // === WEDDING DATE & TIME ===
  weddingDate: {
    date: "14 December 2026",
    time: "12:05 PM",
    // For countdown timer (format: YYYY-MM-DD HH:mm:ss)
    dateTime: "2026-12-14 12:05:00",
  },

  // === MAIN VENUE ===
  venue: {
    name: "Grama Vokkaliga Samudaya Bhavana",
    address: "Kumta, Karnataka",
    googleMapsLink: "https://maps.app.goo.gl/suWKxq1B4bcwWugc9",
    // Get embed link: Google Maps → Share → Embed a map → Copy HTML
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3863.768247688345!2d74.43500277510314!3d14.440515186027119!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbc2643a9818ee7%3A0x67dc7bf5217103bf!2sGrama%20Vokkaliga%20Samudaya%20Bhavana%2C%20Kumta!5e0!3m2!1sen!2sin!4v1796922183663!5m2!1sen!2sin",
  },

  // === EVENTS TIMELINE ===
  events: [
    {
      name: "Haldi Ceremony",
      date: "13 December 2026",
      time: "5:00 PM",
      venue: "Groom's Residence, Hannemata, Kumta",
      description: "A vibrant pre-wedding celebration with turmeric blessings",
      icon: "sparkles", // lucide-react icon name
    },
    {
      name: "Mehendi Night",
      date: "13 December 2026",
      time: "5:00 PM",
      venue: "Groom's Residence, Hannemata, Kumta",
      description: "An evening of intricate henna art, music, and dance",
      icon: "palette",
    },
    {
      name: "Wedding Ceremony",
      date: "14 December 2026",
      time: "12:05 PM",
      venue: "Grama Vokkaliga Samudaya Bhavana, Kumta",
      description: "Join us as we exchange vows and begin our forever",
      icon: "heart",
    },
    {
      name: "Reception",
      date: "14 December 2026",
      time: "7:00 PM",
      venue: "Grama Vokkaliga Samudaya Bhavana, Kumta",
      description: "Celebrate with us over dinner, drinks, and dancing",
      icon: "champagne-glasses",
    },
  ],

  // === WELCOME MESSAGE ===
  welcome: {
    title: "Our Journey Together",
    message:
      "With the blessings of our families and the love in our hearts, I invite you to join us in celebrating the beginning of our forever. As I take this beautiful step in my life, your presence will make our special day truly complete and create memories that we will cherish for a lifetime.",
  },

  // === RSVP DETAILS ===
  rsvp: {
    // Option 1: WhatsApp (remove country code +, just numbers)
    whatsappNumber: "919876543210",
    whatsappMessage:
      "Hello! I would like to RSVP for Charan & Madhumati's wedding. Looking forward to celebrating with you!",

    // Option 2: Google Form (paste your form URL here)
    googleFormLink: "", // Leave empty to use WhatsApp only
  },

  // === VIDEOS ===
  videos: [
    {
      type: "local" as const,
      src: "/videos/prewedding.mp4",
      title: "Our Pre-Wedding Story",
      poster: "/images/video-posters/prewedding-poster.jpg",
    },
    {
      type: "youtube" as const,
      src: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with your YouTube video ID
      title: "Save the Date",
      poster: "/images/video-posters/savethedate-poster.jpg",
    },
    // Add more videos here:
    // {
    //   type: "local",
    //   src: "/videos/proposal.mp4",
    //   title: "The Proposal",
    //   poster: "/images/video-posters/proposal-poster.jpg",
    // },
  ],

  // === BACKGROUND MUSIC ===
  music: {
    enabled: true, // Set to false to disable background music
    src: "/audio/song.mp3",
    // Recommended: a soft instrumental or romantic song (MP3 format)
  },

  // === FOOTER MESSAGE ===
  footer: {
    message: "See you there! 💕",
    hashtag: "#MadhumatiWeddingCharan",
  },

  // === META TAGS (for link previews) ===
  meta: {
    title: "Madhumati & Charan - Wedding Invitation",
    description:
      "Join us in celebrating our special day on 14 December 2026 at Grama Vokkaliga Samudaya Bhavana, Kumta",
    image: "/images/og-image.jpg", // 1200x630px image for social media preview
  },

  // === THEME & DESIGN ===
  theme: {
    style: "elegant-romantic", // elegant-romantic | royal-traditional | minimal-modern
    primaryColor: "primary", // matches tailwind.config.ts colors
  },
};

// === TYPE DEFINITIONS ===
export type WeddingConfig = typeof weddingConfig;
export type Event = (typeof weddingConfig.events)[0];
export type Video = (typeof weddingConfig.videos)[0];
