"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { weddingConfig, type Event } from "@/data/config";
import {
  Sparkles,
  Palette,
  Heart,
  Wine,
  Calendar,
  MapPin,
  Download,
} from "lucide-react";
import {
  generateGoogleCalendarLink,
  generateICSFile,
  downloadICS,
  toGoogleCalendarDate,
} from "@/lib/utils";

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  sparkles: Sparkles,
  palette: Palette,
  heart: Heart,
  "champagne-glasses": Wine,
};

export default function Events() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="events"
      ref={ref}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-full"
    >
      <div className="max-w-6xl mx-auto w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-primary-800 mb-4">
            Wedding Events
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Join us in celebrating these special moments
          </p>
        </motion.div>

        {/* Events Timeline */}
        <div className="relative">
          {/* Timeline Line (hidden on mobile) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gold/50 via-gold to-gold/50 transform -translate-x-1/2" />

          {/* Event Cards */}
          <div className="space-y-8 sm:space-y-12">
            {weddingConfig.events.map((event, index) => (
              <EventCard
                key={event.name}
                event={event}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EventCard({
  event,
  index,
  isInView,
}: {
  event: Event;
  index: number;
  isInView: boolean;
}) {
  const isEven = index % 2 === 0;
  const Icon = iconMap[event.icon] || Heart;

  const handleAddToCalendar = () => {
    const startDateTime = `${event.date} ${event.time}`;
    const endDate = new Date(startDateTime);
    endDate.setHours(endDate.getHours() + 3); // Assume 3-hour event

    const calendarLink = generateGoogleCalendarLink(
      `${weddingConfig.couple.bride} & ${weddingConfig.couple.groom} - ${event.name}`,
      toGoogleCalendarDate(startDateTime),
      toGoogleCalendarDate(endDate.toISOString()),
      event.venue,
      event.description,
    );

    window.open(calendarLink, "_blank");
  };

  const handleDownloadICS = () => {
    const startDateTime = `${event.date} ${event.time}`;
    const endDate = new Date(startDateTime);
    endDate.setHours(endDate.getHours() + 3);

    const icsContent = generateICSFile(
      `${weddingConfig.couple.bride} & ${weddingConfig.couple.groom} - ${event.name}`,
      startDateTime,
      endDate.toISOString(),
      event.venue,
      event.description,
    );

    downloadICS(
      `${event.name.toLowerCase().replace(/\s+/g, "-")}.ics`,
      icsContent,
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`relative md:flex md:items-center ${
        isEven ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Card Content */}
      <div className={`md:w-5/12 ${isEven ? "md:pr-8" : "md:pl-8"}`}>
        <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow border border-primary-200">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gold rounded-full mb-4">
            <Icon className="w-7 h-7 text-white" />
          </div>

          {/* Event Name */}
          <h3 className="font-heading text-2xl sm:text-3xl text-primary-800 mb-3">
            {event.name}
          </h3>

          {/* Date & Time */}
          <div className="flex items-start gap-2 text-gray-700 mb-2">
            <Calendar className="w-5 h-5 mt-0.5 text-gold flex-shrink-0" />
            <p className="text-base sm:text-lg">
              {event.date} • {event.time}
            </p>
          </div>

          {/* Venue */}
          <div className="flex items-start gap-2 text-gray-700 mb-4">
            <MapPin className="w-5 h-5 mt-0.5 text-gold flex-shrink-0" />
            <p className="text-sm sm:text-base">{event.venue}</p>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm sm:text-base mb-6 italic">
            {event.description}
          </p>

          {/* Add to Calendar Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleAddToCalendar}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gold hover:bg-gold/90 text-white rounded-lg transition-colors text-sm font-medium"
            >
              <Calendar className="w-4 h-4" />
              Add to Calendar
            </button>
            <button
              onClick={handleDownloadICS}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-700 hover:bg-primary-800 text-white rounded-lg transition-colors text-sm font-medium"
            >
              <Download className="w-4 h-4" />
              Download .ics
            </button>
          </div>
        </div>
      </div>

      {/* Timeline Dot (desktop only) */}
      <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-6 bg-gold rounded-full border-4 border-white shadow-lg" />
      </div>

      {/* Spacer for the other side */}
      <div className="hidden md:block md:w-5/12" />
    </motion.div>
  );
}
