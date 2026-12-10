"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MessageCircle, Users, Mail, Send } from "lucide-react";
import { weddingConfig } from "@/data/config";
import { formatWhatsAppLink } from "@/lib/utils";

export default function RSVP() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: "",
    guests: "1",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const whatsappMessage = `Hello! I would like to RSVP for the wedding of ${weddingConfig.couple.bride} & ${weddingConfig.couple.groom}.

Name: ${formData.name}
Number of Guests: ${formData.guests}
${formData.message ? `Message: ${formData.message}` : ""}

Looking forward to celebrating with you! 🎉`;

    const whatsappLink = formatWhatsAppLink(
      weddingConfig.rsvp.whatsappNumber,
      whatsappMessage
    );

    window.open(whatsappLink, "_blank");
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const directWhatsAppLink = formatWhatsAppLink(
    weddingConfig.rsvp.whatsappNumber,
    weddingConfig.rsvp.whatsappMessage
  );

  return (
    <section
      id="rsvp"
      ref={ref}
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary-50/30 to-white"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-primary-800 mb-4">
            RSVP
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            We would be honored by your presence. Please let us know if you can make it!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Quick RSVP Button */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-br from-green-50 to-green-100/50 rounded-2xl p-6 sm:p-8 shadow-lg border border-green-200"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-green-500 rounded-full mb-4">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-heading text-2xl text-primary-800 mb-3">
              Quick RSVP via WhatsApp
            </h3>
            <p className="text-gray-700 mb-6">
              Send us a quick message on WhatsApp to confirm your attendance.
            </p>
            <a
              href={directWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors font-medium shadow-md hover:shadow-lg w-full justify-center"
            >
              <MessageCircle className="w-5 h-5" />
              RSVP on WhatsApp
            </a>

            {/* Google Form Link (if provided) */}
            {weddingConfig.rsvp.googleFormLink && (
              <>
                <div className="my-4 text-center text-gray-500 text-sm">or</div>
                <a
                  href={weddingConfig.rsvp.googleFormLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium shadow-md hover:shadow-lg w-full justify-center"
                >
                  <Mail className="w-5 h-5" />
                  Fill RSVP Form
                </a>
              </>
            )}
          </motion.div>

          {/* RSVP Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gold rounded-full mb-4">
              <Send className="w-7 h-7 text-white" />
            </div>
            <h3 className="font-heading text-2xl text-primary-800 mb-3">
              Send Your Details
            </h3>
            <p className="text-gray-700 mb-6">
              Fill in your details and we&apos;ll send them via WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-shadow"
                  placeholder="John Doe"
                />
              </div>

              {/* Number of Guests */}
              <div>
                <label
                  htmlFor="guests"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Number of Guests *
                </label>
                <select
                  id="guests"
                  name="guests"
                  required
                  value={formData.guests}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-shadow"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Message (Optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gold focus:border-transparent transition-shadow resize-none"
                  placeholder="Any dietary restrictions or special requests?"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-gold hover:bg-gold/90 text-white rounded-lg transition-colors font-medium shadow-md hover:shadow-lg"
              >
                <MessageCircle className="w-5 h-5" />
                Send via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 text-gray-600">
            <Users className="w-5 h-5 text-gold" />
            <p className="text-sm sm:text-base">
              Please RSVP by{" "}
              <span className="font-semibold text-primary-800">
                {new Date(weddingConfig.weddingDate.dateTime).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
