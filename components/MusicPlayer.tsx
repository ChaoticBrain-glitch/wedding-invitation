"use client";

import { useState, useRef, useEffect } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "@/data/config";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Don't render if music is disabled
  if (!weddingConfig.music.enabled) {
    return null;
  }

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((error) => {
          console.error("Audio playback failed:", error);
          setHasError(true);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleError = () => {
    setHasError(true);
    console.error("Failed to load audio file");
  };

  if (hasError) {
    return null;
  }

  return (
    <>
      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={weddingConfig.music.src}
        loop
        onError={handleError}
        preload="none"
      />

      {/* Floating Music Button */}
      <button
        onClick={togglePlay}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gold hover:bg-gold/90 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center group"
        aria-label={isPlaying ? "Pause music" : "Play music"}
        title={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying ? (
          <Volume2 className="w-6 h-6 animate-pulse" />
        ) : (
          <VolumeX className="w-6 h-6" />
        )}

        {/* Tooltip */}
        <span className="absolute bottom-16 right-0 bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          {isPlaying ? "Pause music" : "Play music"}
        </span>

        {/* Animated ring when playing */}
        {isPlaying && (
          <span className="absolute inset-0 rounded-full border-2 border-gold animate-ping opacity-75" />
        )}
      </button>
    </>
  );
}
