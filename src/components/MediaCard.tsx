import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { tmdbService } from '@/src/services/tmdb';
import { cn } from '@/src/lib/utils';
import { MorphingSquare } from '@/src/components/ui/morphing-square';

interface MediaCardProps {
  media: any;
  type?: 'movie' | 'tv' | 'person';
  className?: string;
}

export const MediaCard: React.FC<MediaCardProps> = ({ media, type = 'movie', className }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const title = media.title || media.name;
  const imagePath = media.poster_path || media.profile_path || media.backdrop_path;
  const imageUrl = tmdbService.getImageUrl(imagePath, 'w342');

  return (
    <Link to={`/detail/${type}/${media.id}`} className="block">
      <div
        className={cn(
          "relative w-full aspect-[2/3] rounded-2xl overflow-hidden bg-white/5 group cursor-pointer transition-all duration-300 md:hover:scale-105 md:hover:-translate-y-1 shadow-lg md:hover:shadow-2xl",
          className
        )}
      >
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/5">
            <MorphingSquare className="scale-75 opacity-50" />
          </div>
        )}
        <img
          src={imageUrl ?? undefined}
          alt={title}
          className={cn(
            "object-cover w-full h-full transition-all duration-500 group-hover:scale-110",
            isLoaded ? "opacity-100" : "opacity-0"
          )}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          referrerPolicy="no-referrer"
        />
        {/* Cinematic Overlay */}
        <div className="absolute inset-0 transition-opacity opacity-0 bg-black/40 group-hover:opacity-100" />
        <div className="absolute bottom-0 left-0 right-0 p-4 transition-all translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
          <p className="text-sm font-bold truncate text-white">{title}</p>
        </div>
      </div>
    </Link>
  );
};
