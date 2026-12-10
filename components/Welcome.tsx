"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { weddingConfig } from "@/data/config";
import { Heart } from "lucide-react";

export default function Welcome() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="welcome"
      ref={ref}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-ivory to-primary-50/30 overflow-hidden w-full"
    >
      <div className="max-w-4xl mx-auto text-center w-full">
        {/* Decorative Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="relative">
            <Heart className="w-12 h-12 text-gold fill-gold" />
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-gold" />
            <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-gold" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-gold" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-gold" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading text-3xl sm:text-4xl md:text-5xl text-primary-800 mb-6"
        >
          {weddingConfig.welcome.title}
        </motion.h2>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
          <svg
            className="w-6 h-6 text-gold"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" />
          </svg>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        {/* Welcome Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed font-body max-w-3xl mx-auto"
        >
          {weddingConfig.welcome.message}
        </motion.p>

        {/* Couple Names in Script */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="font-script text-4xl sm:text-5xl text-gold mt-12"
        >
          {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
        </motion.p>

        {/* Decorative Floral SVG */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12"
        >
          <svg
            className="w-full max-w-md mx-auto h-12 text-gold/30"
            viewBox="0 0 400 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 25 Q 50 10, 100 25 T 200 25 T 300 25 T 400 25"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
            />
            <circle cx="100" cy="25" r="3" fill="currentColor" />
            <circle cx="200" cy="25" r="4" fill="currentColor" />
            <circle cx="300" cy="25" r="3" fill="currentColor" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
