"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Download, Share2 } from "lucide-react";
import { weddingConfig } from "@/data/config";

export default function InvitationCard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleDownload = () => {
    // Create a link element and trigger download
    const link = document.createElement("a");
    link.href = "/images/invitation-card.jpg";
    link.download = `${weddingConfig.couple.groom}-${weddingConfig.couple.bride}-Wedding-Invitation.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    // Check if Web Share API is available
    if (navigator.share) {
      try {
        const response = await fetch("/images/invitation-card.jpg");
        const blob = await response.blob();
        const file = new File([blob], "wedding-invitation.jpg", {
          type: "image/jpeg",
        });

        await navigator.share({
          title: `${weddingConfig.couple.groom} & ${weddingConfig.couple.bride} Wedding Invitation`,
          text: `You're invited to our wedding on ${weddingConfig.weddingDate.date}!`,
          files: [file],
        });
      } catch (error) {
        console.log("Error sharing:", error);
        // Fallback to download
        handleDownload();
      }
    } else {
      // Fallback to download if sharing is not supported
      handleDownload();
    }
  };

  return (
    <section
      id="invitation-card"
      ref={ref}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-full"
    >
      <div className="max-w-4xl mx-auto w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-primary-800 mb-4">
            Download Invitation
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Save or share our wedding invitation card
          </p>
        </motion.div>

        {/* Invitation Card Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-2xl mx-auto"
        >
          {/* Card Image */}
          <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-gold/20">
            <Image
              src="/images/invitation-card.jpg"
              alt="Wedding Invitation Card"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
              priority
            />
            
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
              <p className="text-white text-lg font-semibold">
                Click to download
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            {/* Download Button */}
            <button
              onClick={handleDownload}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold hover:bg-gold/90 text-white rounded-lg transition-colors font-medium shadow-md hover:shadow-lg"
            >
              <Download className="w-5 h-5" />
              Download Invitation
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-700 hover:bg-primary-800 text-white rounded-lg transition-colors font-medium shadow-md hover:shadow-lg"
            >
              <Share2 className="w-5 h-5" />
              Share Invitation
            </button>
          </motion.div>

          {/* Info Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-6 text-center text-gray-600 text-sm"
          >
            Download and share this invitation card with your friends and family
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
