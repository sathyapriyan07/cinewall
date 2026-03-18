import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/src/lib/utils";
import { ChevronRight, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { tmdbService } from "@/src/services/tmdb";

interface FeatureItem {
  id: number;
  label: string;
  image: string;
  description: string;
  type: string;
}

interface FeatureCarouselProps {
  items: any[];
  className?: string;
}

const ActiveLogo = ({ type, id, title }: { type: string; id: number; title: string }) => {
  const { data: images } = useQuery({
    queryKey: ['mediaLogos', type, id],
    queryFn: () => tmdbService.getImages(type as any, id),
    staleTime: 1000 * 60 * 60, // 1 hour
  });

  const logo = images?.logos?.find((l: any) => l.iso_639_1 === 'en') || images?.logos?.[0];
  const logoUrl = logo ? tmdbService.getImageUrl(logo.file_path, 'w500') : null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4 }}
        className="min-h-[64px] md:min-h-[96px] flex items-center"
      >
        {logoUrl ? (
          <img
            src={logoUrl}
            alt={title}
            className="max-h-16 md:max-h-24 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
            referrerPolicy="no-referrer"
          />
        ) : (
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
            {title}
          </h2>
        )}
      </motion.div>
    </AnimatePresence>
  );
};

export const FeatureCarousel = ({ items, className }: FeatureCarouselProps) => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const features: FeatureItem[] = items.slice(0, 8).map((item) => ({
    id: item.id,
    label: item.title || item.name,
    image: `https://image.tmdb.org/t/p/original${item.backdrop_path}`,
    description: item.overview,
    type: item.media_type || (item.title ? "movie" : "tv"),
  }));

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered, features.length]);

  if (features.length === 0) return null;

  const currentFeature = features[activeIndex];

  return (
    <div
      className={cn(
        "relative w-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex flex-col lg:flex-row overflow-hidden rounded-3xl bg-black/20 border border-white/5",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left Panel: Navigation & Info */}
      <div className="w-full lg:w-1/3 p-8 md:p-12 flex flex-col justify-between z-20 bg-black/60 backdrop-blur-xl border-r border-white/5">
        <div className="space-y-6">
          <span className="text-xs text-emerald-500 font-bold uppercase tracking-widest">
            Featured Media
          </span>
          
          <div className="space-y-6">
            <ActiveLogo 
              type={currentFeature.type} 
              id={currentFeature.id} 
              title={currentFeature.label} 
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <p className="text-white/60 text-sm md:text-base leading-relaxed line-clamp-3">
                  {currentFeature.description}
                </p>
                
                <button
                  onClick={() => navigate(`/detail/${currentFeature.type}/${currentFeature.id}`)}
                  className="flex items-center space-x-2 px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-all active:scale-95 group"
                >
                  <Play size={18} fill="currentColor" />
                  <span>View</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Chips Navigation */}
        <div className="mt-12 flex flex-wrap gap-2">
          {features.map((feature, index) => (
            <button
              key={feature.id}
              onClick={() => setActiveIndex(index)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold transition-all duration-300",
                activeIndex === index
                  ? "bg-white text-black shadow-lg scale-105"
                  : "bg-white/5 text-white/40 hover:text-white hover:bg-white/10"
              )}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel: Cinematic Image */}
      <div className="relative flex-1 h-[300px] lg:h-auto overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img
              src={currentFeature.image}
              alt={currentFeature.label}
              className="w-full h-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            {/* Cinematic Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent lg:hidden" />
          </motion.div>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10 z-30">
          <motion.div
            key={activeIndex}
            initial={{ width: "0%" }}
            animate={{ width: isHovered ? "0%" : "100%" }}
            transition={{ duration: 6, ease: "linear" }}
            className="h-full bg-emerald-500"
          />
        </div>
      </div>
    </div>
  );
};
