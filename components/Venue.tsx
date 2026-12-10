"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { MapPin, Navigation, ChevronLeft, ChevronRight } from "lucide-react";
import { weddingConfig } from "@/data/config";

interface VenueProps {
  venueImages: string[];
}

export default function Venue({ venueImages }: VenueProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % venueImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? venueImages.length - 1 : prev - 1,
    );
  };

  return (
    <section
      id="venue"
      ref={ref}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-primary-50/30"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-primary-800 mb-4">
            Venue
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Where our journey begins
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Venue Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Venue Name */}
            <div>
              <h3 className="font-heading text-2xl sm:text-3xl text-primary-800 mb-2">
                {weddingConfig.venue.name}
              </h3>
              <div className="flex items-start gap-2 text-gray-700">
                <MapPin className="w-5 h-5 mt-1 text-gold flex-shrink-0" />
                <p className="text-base sm:text-lg">
                  {weddingConfig.venue.address}
                </p>
              </div>
            </div>

            {/* Get Directions Button */}
            <a
              href={weddingConfig.venue.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold/90 text-white rounded-lg transition-colors font-medium shadow-md hover:shadow-lg"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </a>

            {/* Venue Images Carousel */}
            {venueImages.length > 0 && (
              <div className="relative rounded-xl overflow-hidden shadow-lg aspect-[4/3]">
                <Image
                  src={venueImages[currentImageIndex]}
                  alt={`${weddingConfig.venue.name} - Image ${currentImageIndex + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />

                {/* Navigation Buttons */}
                {venueImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Dots Indicator */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                      {venueImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            index === currentImageIndex
                              ? "bg-white w-6"
                              : "bg-white/50 hover:bg-white/75"
                          }`}
                          aria-label={`Go to image ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </motion.div>

          {/* Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="rounded-xl overflow-hidden shadow-lg aspect-[4/3] md:aspect-auto"
          >
            <iframe
              src={weddingConfig.venue.googleMapsEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map to ${weddingConfig.venue.name}`}
              className="w-full h-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
