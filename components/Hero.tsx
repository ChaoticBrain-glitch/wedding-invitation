"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { weddingConfig } from "@/data/config";
import { calculateTimeRemaining, type TimeRemaining } from "@/lib/utils";

interface HeroProps {
  heroImage: string;
}

export default function Hero({ heroImage }: HeroProps) {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isExpired: false,
  });

  // Update countdown every second
  useEffect(() => {
    const updateCountdown = () => {
      setTimeRemaining(
        calculateTimeRemaining(weddingConfig.weddingDate.dateTime),
      );
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src={heroImage}
          alt={`${weddingConfig.couple.bride} and ${weddingConfig.couple.groom}`}
          fill
          priority
          className="object-cover w-full h-full"
          quality={90}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      {/* Content */}
      <div className="relative h-full w-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl w-full"
        >
          {/* Save the Date */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-ivory/90 text-sm sm:text-base uppercase tracking-widest mb-6 font-body"
          >
            Save the Date
          </motion.p>

          {/* Couple Names */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-script text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ivory mb-4 leading-tight"
          >
            {weddingConfig.couple.bride}
            <span className="text-gold mx-2 sm:mx-4">&amp;</span>
            {weddingConfig.couple.groom}
          </motion.h1>

          {/* Wedding Date */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center justify-center gap-2 text-ivory/90 mb-8"
          >
            <Calendar className="w-5 h-5" />
            <p className="text-lg sm:text-xl font-heading">
              {weddingConfig.weddingDate.date} •{" "}
              {weddingConfig.weddingDate.time}
            </p>
          </motion.div>

          {/* Countdown Timer */}
          {!timeRemaining.isExpired && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mb-12"
            >
              <CountdownItem value={timeRemaining.days} label="Days" />
              <CountdownItem value={timeRemaining.hours} label="Hours" />
              <CountdownItem value={timeRemaining.minutes} label="Minutes" />
              <CountdownItem value={timeRemaining.seconds} label="Seconds" />
            </motion.div>
          )}

          {/* Venue */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-ivory/90 text-base sm:text-lg font-body max-w-2xl mx-auto"
          >
            {weddingConfig.venue.name}
            <br />
            {weddingConfig.venue.address.split(",").slice(-2).join(",")}
          </motion.p>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-ivory/50 rounded-full flex items-start justify-center p-2"
          >
            <motion.div className="w-1.5 h-1.5 bg-ivory/50 rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Countdown Item Component
function CountdownItem({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center bg-white/10 backdrop-blur-md rounded-lg px-4 sm:px-6 py-3 sm:py-4 min-w-[80px] sm:min-w-[100px]">
      <span className="text-3xl sm:text-4xl font-bold text-ivory font-heading">
        {value.toString().padStart(2, "0")}
      </span>
      <span className="text-xs sm:text-sm text-ivory/80 uppercase tracking-wide mt-1">
        {label}
      </span>
    </div>
  );
}
