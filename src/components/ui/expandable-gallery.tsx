import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/src/lib/utils";
import { Download, X, Maximize2 } from "lucide-react";
import { saveAs } from "file-saver";

interface Photo {
  id: string;
  src: string;
  alt: string;
  rotation: number;
  x: number;
  y: number;
  zIndex: number;
}

interface ExpandableGalleryProps {
  images: { id: string; url: string }[];
  title?: string;
}

export const ExpandableGallery = ({ images, title = "Browse Wallpapers" }: ExpandableGalleryProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Limit to 12 images for performance as requested
  const displayImages = images.slice(0, 12);

  const photos: Photo[] = displayImages.map((img, index) => ({
    id: img.id,
    src: img.url,
    alt: "wallpaper",
    rotation: index === 0 ? -10 : index === 1 ? 0 : 10,
    x: index === 0 ? -80 : index === 1 ? 0 : 80,
    y: index === 0 ? 10 : index === 1 ? -10 : 5,
    zIndex: 10 + index,
  }));

  const handleDownload = (url: string, id: string) => {
    saveAs(url, `wallpaper-${id}.jpg`);
  };

  return (
    <section className="py-12 px-4 sm:px-6 md:px-12 lg:px-16 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            {title}
          </h2>
          <p className="text-white/40 max-w-md">
            Cinematic high-resolution wallpapers for your devices. Expand the stack to browse the full collection.
          </p>
        </div>

        <div className="relative min-h-[300px] md:min-h-[450px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isExpanded ? (
              <motion.div
                key="stack"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="relative cursor-pointer group"
                onClick={() => setIsExpanded(true)}
              >
                {/* Stack Preview (First 3 images) */}
                {photos.slice(0, 3).map((photo, index) => (
                  <motion.div
                    key={photo.id}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-64 sm:w-64 sm:h-80 md:w-72 md:h-96 rounded-2xl md:rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                    style={{ zIndex: photo.zIndex }}
                    initial={{ 
                      rotate: photo.rotation, 
                      x: photo.x, 
                      y: photo.y 
                    }}
                    whileHover={{ 
                      rotate: photo.rotation * 0.5, 
                      x: photo.x * 1.2, 
                      y: photo.y * 1.2,
                      scale: 1.05
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:brightness-110 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                    {index === 2 && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-white/10 backdrop-blur-md p-4 rounded-full border border-white/20">
                          <Maximize2 className="text-white w-8 h-8" />
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <div className="flex justify-end mb-6">
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-all border border-white/10"
                  >
                    <X size={20} />
                    <span className="text-sm font-medium">Close Gallery</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {photos.map((photo, index) => (
                    <motion.div
                      key={photo.id}
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ 
                        opacity: 1, 
                        y: 0, 
                        scale: 1,
                        transition: { delay: index * 0.05 } 
                      }}
                      className="relative aspect-[3/4] rounded-2xl overflow-hidden group border border-white/5 shadow-lg"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <button
                          onClick={() => handleDownload(photo.src, photo.id)}
                          className="flex items-center justify-center space-x-2 w-full py-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-xl text-white text-xs font-bold transition-all border border-white/20"
                        >
                          <Download size={14} />
                          <span>Download</span>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
