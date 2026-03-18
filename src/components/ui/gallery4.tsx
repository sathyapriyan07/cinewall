import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MorphingSquare } from "@/src/components/ui/morphing-square";
import { cn } from "@/src/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/src/components/ui/carousel";

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  type: "movie" | "tv" | "person";
}

interface Gallery4Props {
  title?: string;
  items: GalleryItem[];
}

export const Gallery4 = ({ title, items }: Gallery4Props) => {
  const navigate = useNavigate();
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  if (!items || items.length === 0) return null;

  return (
    <section className="w-full py-6 sm:py-8 px-4 sm:px-6 md:px-12 overflow-x-hidden">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        {title && (
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {title}
          </h2>
        )}
      </div>

      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {items.map((item) => (
            <CarouselItem
              key={item.id}
              className="pl-4 basis-auto"
            >
              <div 
                onClick={() => navigate(`/detail/${item.type}/${item.id}`)}
                className="group relative cursor-pointer w-[120px] sm:w-[140px] md:w-[180px] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[2/3] relative rounded-2xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 bg-white/5">
                  {!loadedImages[item.id] && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <MorphingSquare className="scale-50 opacity-30" />
                    </div>
                  )}
                  <img
                    src={item.image}
                    alt={item.title}
                    className={cn(
                      "w-full h-full object-cover transition duration-500 group-hover:scale-110",
                      loadedImages[item.id] ? "opacity-100" : "opacity-0"
                    )}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onLoad={() => setLoadedImages(prev => ({ ...prev, [item.id]: true }))}
                  />

                  {/* Cinematic Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Title Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-xs sm:text-sm font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0 transition-transform">
                    <p className="line-clamp-2 drop-shadow-md">
                      {item.title}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation Arrows - Hidden on mobile, visible on hover on desktop */}
        <div className="hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
          <CarouselPrevious className="-left-6 bg-black/50 border-white/10 hover:bg-black/80" />
          <CarouselNext className="-right-6 bg-black/50 border-white/10 hover:bg-black/80" />
        </div>
      </Carousel>
    </section>
  );
};
