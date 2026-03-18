import React from 'react';
import { Play, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { ButtonWithIcon } from './button-with-icon';

interface HeroProps {
  title: string;
  overview: string;
  backdrop: string;
  logo?: string;
  onViewWallpapers?: () => void;
  onDownloadAll?: () => void;
}

export const HeroCinematic = ({ 
  title, 
  overview, 
  backdrop, 
  logo,
  onViewWallpapers,
  onDownloadAll 
}: HeroProps) => {
  return (
    <section className="relative h-[70vh] sm:h-[85vh] w-full flex items-end overflow-hidden">
      {/* Background Image with Zoom */}
      <div className="absolute inset-0">
        <img
          src={backdrop}
          alt={title}
          className="object-cover w-full h-full animate-slow-zoom"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        {/* Cinematic Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full px-4 sm:px-6 md:px-12 pb-12 sm:pb-16 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Title Logo or Text */}
          {logo ? (
            <img
              src={logo}
              alt={title}
              className="max-h-24 md:max-h-32 object-contain mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
              referrerPolicy="no-referrer"
            />
          ) : (
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 drop-shadow-lg">
              {title}
            </h1>
          )}

          {/* Overview */}
          <p className="max-w-xl text-white/80 text-sm md:text-base leading-relaxed line-clamp-3 mb-8 drop-shadow-md">
            {overview}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <ButtonWithIcon
              label="View Wallpapers"
              icon={<Play size={16} fill="currentColor" />}
              onClick={onViewWallpapers}
              variant="default"
            />
            
            <ButtonWithIcon
              label="Download All"
              icon={<Download size={16} />}
              onClick={onDownloadAll}
              variant="glass"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
