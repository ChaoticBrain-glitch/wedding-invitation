"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { Play, Video as VideoIcon } from "lucide-react";
import { weddingConfig, type Video } from "@/data/config";
import { getYouTubeEmbedUrl } from "@/lib/utils";

export default function Videos() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="videos"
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
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/10 rounded-full mb-4">
            <VideoIcon className="w-8 h-8 text-gold" />
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl text-primary-800 mb-4">
            Video Gallery
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Relive the moments that led us here
          </p>
        </motion.div>

        {/* Videos Grid */}
        {weddingConfig.videos.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {weddingConfig.videos.map((video, index) => (
              <VideoCard
                key={`${video.type}-${index}`}
                video={video}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">
            No videos configured. Add videos to data/config.ts to display them here.
          </p>
        )}
      </div>
    </section>
  );
}

function VideoCard({
  video,
  index,
  isInView,
}: {
  video: Video;
  index: number;
  isInView: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const videoSrc = video.type === "youtube" ? getYouTubeEmbedUrl(video.src) : video.src;

  if (hasError) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        className="bg-gray-100 rounded-xl p-8 text-center"
      >
        <VideoIcon className="w-12 h-12 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-600">Video unavailable</p>
        <p className="text-sm text-gray-500 mt-1">{video.title}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group"
    >
      <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
        {/* Video Container */}
        <div className="relative aspect-video bg-gray-900">
          {!isPlaying ? (
            <>
              {/* Poster/Thumbnail */}
              {video.poster && (
                <Image
                  src={video.poster}
                  alt={video.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  onError={() => setHasError(true)}
                />
              )}

              {/* Play Button Overlay */}
              <button
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/50 transition-colors group cursor-pointer"
                aria-label={`Play ${video.title}`}
              >
                <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gold hover:bg-gold/90 rounded-full transition-transform group-hover:scale-110">
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white ml-1" fill="white" />
                </div>
              </button>
            </>
          ) : (
            /* Video Player */
            <>
              {video.type === "local" ? (
                <video
                  src={videoSrc}
                  controls
                  autoPlay
                  className="w-full h-full"
                  poster={video.poster}
                  onError={() => setHasError(true)}
                >
                  Your browser does not support the video tag.
                </video>
              ) : (
                <iframe
                  src={`${videoSrc}?autoplay=1&rel=0`}
                  title={video.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onError={() => setHasError(true)}
                />
              )}
            </>
          )}
        </div>

        {/* Video Title */}
        <div className="p-4 sm:p-5">
          <h3 className="font-heading text-lg sm:text-xl text-primary-800">
            {video.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}
