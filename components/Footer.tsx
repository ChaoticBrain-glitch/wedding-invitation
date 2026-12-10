"use client";

import { Heart, Share2 } from "lucide-react";
import { weddingConfig } from "@/data/config";
import { shareOnWhatsApp } from "@/lib/utils";

export default function Footer() {
  const handleShare = () => {
    const url = window.location.href;
    const text = `Join us in celebrating ${weddingConfig.couple.bride} & ${weddingConfig.couple.groom}'s wedding on ${weddingConfig.weddingDate.date}!`;
    shareOnWhatsApp(url, text);
  };

  return (
    <footer className="bg-gradient-to-b from-primary-800 to-primary-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Couple Names */}
        <h2 className="font-script text-4xl sm:text-5xl mb-4">
          {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
        </h2>

        {/* Date */}
        <p className="text-primary-100 text-lg mb-2">
          {weddingConfig.weddingDate.date}
        </p>

        {/* Footer Message */}
        <p className="text-xl sm:text-2xl font-heading mb-6">
          {weddingConfig.footer.message}
        </p>

        {/* Hashtag */}
        {weddingConfig.footer.hashtag && (
          <p className="text-gold text-lg mb-8">
            {weddingConfig.footer.hashtag}
          </p>
        )}

        {/* Share Button */}
        <button
          onClick={handleShare}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg transition-colors font-medium"
        >
          <Share2 className="w-5 h-5" />
          Share on WhatsApp
        </button>

        {/* Divider */}
        <div className="my-8 border-t border-white/20" />

        {/* Copyright */}
        <div className="flex items-center justify-center gap-2 text-primary-200 text-sm">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-gold fill-gold" />
          <span>for our special day</span>
        </div>
        <p className="text-primary-300 text-xs mt-2">
          © {new Date().getFullYear()} {weddingConfig.couple.bride} &amp;{" "}
          {weddingConfig.couple.groom}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
