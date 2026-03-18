import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/src/lib/utils";

interface ThreeDMarqueeProps {
  images: string[];
  className?: string;
  speed?: number;
  reverse?: boolean;
}

export const ThreeDMarquee = ({
  images,
  className,
  speed = 40,
  reverse = false,
}: ThreeDMarqueeProps) => {
  // Duplicate images for seamless loop
  const duplicatedImages = [...images, ...images];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden h-[300px] sm:h-[400px] md:h-[500px] flex items-center",
        className
      )}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        className="flex gap-4 sm:gap-8 px-4"
        initial={{ x: reverse ? "-50%" : "0%" }}
        animate={{ x: reverse ? "0%" : "-50%" }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {duplicatedImages.map((src, index) => (
          <motion.div
            key={index}
            className="relative flex-shrink-0 w-[280px] sm:w-[400px] md:w-[500px] aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
            style={{
              transform: "rotateY(-15deg) rotateX(5deg)",
              filter: "blur(0.3px)",
            }}
            whileHover={{ 
              scale: 1.05, 
              rotateY: 0, 
              rotateX: 0,
              zIndex: 50,
              transition: { duration: 0.4 }
            }}
          >
            <img
              src={src}
              alt={`Wallpaper ${index}`}
              className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
          </motion.div>
        ))}
      </motion.div>

      {/* Cinematic Overlays */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
    </div>
  );
};
