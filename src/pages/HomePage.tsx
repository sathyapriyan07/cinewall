import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { tmdbService } from '@/src/services/tmdb';
import { HeroCinematic } from '@/src/components/ui/hero-cinematic';
import { Gallery4, GalleryItem } from '@/src/components/ui/gallery4';
import { MorphingSquare } from '@/src/components/ui/morphing-square';
import { DisplayCards } from '@/src/components/ui/display-cards';
import { ThreeDMarquee } from '@/src/components/ui/3d-marquee';
import { FeatureCarousel } from '@/src/components/ui/feature-carousel';
import { AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeroSection = ({ media }: { media: any }) => {
  const navigate = useNavigate();
  const { data: images } = useQuery({
    queryKey: ['mediaImages', media?.id],
    queryFn: () => tmdbService.getImages(media?.media_type || 'movie', media?.id),
    enabled: !!media?.id,
  });

  if (!media) return null;

  const logo = images?.logos?.find((l: any) => l.iso_639_1 === 'en') || images?.logos?.[0];
  const logoUrl = logo ? tmdbService.getImageUrl(logo.file_path, 'original') : undefined;
  const backdropUrl = tmdbService.getImageUrl(media.backdrop_path, 'original') || 'https://picsum.photos/seed/movie/1920/1080';

  return (
    <HeroCinematic
      title={media.title || media.name}
      overview={media.overview}
      backdrop={backdropUrl}
      logo={logoUrl}
      onViewWallpapers={() => navigate(`/detail/${media.media_type || 'movie'}/${media.id}`)}
      onDownloadAll={() => console.log('Download all wallpapers')}
    />
  );
};

const HomePage = () => {
  const { data: trending, isLoading: trendingLoading, error: trendingError } = useQuery({
    queryKey: ['trending'],
    queryFn: () => tmdbService.getTrending('movie', 'day'),
    retry: false,
  });

  const { data: popularTV, isLoading: tvLoading } = useQuery({
    queryKey: ['popularTV'],
    queryFn: () => tmdbService.getPopular('tv'),
    retry: false,
  });

  const { data: popularPeople, isLoading: peopleLoading } = useQuery({
    queryKey: ['popularPeople'],
    queryFn: () => tmdbService.getPopular('person'),
    retry: false,
  });

  const { data: nowPlaying, isLoading: nowPlayingLoading } = useQuery({
    queryKey: ['nowPlaying'],
    queryFn: () => tmdbService.getNowPlaying('movie'),
    retry: false,
  });

  const mapToGalleryItems = (media: any[], type?: "movie" | "tv" | "person"): GalleryItem[] => {
    return media.map((item) => ({
      id: item.id.toString(),
      title: item.title || item.name,
      image: tmdbService.getImageUrl(item.poster_path || item.profile_path, 'w500') || 'https://picsum.photos/seed/movie/500/750',
      type: type || item.media_type || "movie",
    }));
  };

  const isAuthError = (trendingError as any)?.response?.status === 401;

  if (trendingLoading || tvLoading || peopleLoading || nowPlayingLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <MorphingSquare message="Fetching Cinematic Content" />
      </div>
    );
  }

  if (isAuthError) {
    return (
      <div className="flex flex-col items-center justify-center h-screen px-6 text-center">
        <AlertCircle className="w-16 h-16 mb-6 text-red-500" />
        <h1 className="mb-4 text-3xl font-bold">TMDB API Key Required</h1>
        <p className="max-w-md mb-8 text-white/60">
          To display cinematic wallpapers, you need to provide a TMDB API Key. 
          Please set the <code className="px-2 py-1 bg-white/10 rounded">TMDB_API_KEY</code> 
          environment variable in the AI Studio Secrets panel.
        </p>
        <a 
          href="https://www.themoviedb.org/settings/api" 
          target="_blank" 
          rel="noopener noreferrer"
          className="px-8 py-3 font-semibold text-black bg-white rounded-xl hover:bg-white/90"
        >
          Get API Key
        </a>
      </div>
    );
  }

  const featured = trending?.[0];

  const marqueeImages = nowPlaying
    ?.filter((item: any) => item.backdrop_path)
    .slice(0, 12)
    .map((item: any) => tmdbService.getImageUrl(item.backdrop_path, 'w780')) || [];

  const highlightCards = [
    {
      title: "Trending",
      description: "Top trending wallpapers right now",
      image: tmdbService.getImageUrl(trending?.[0]?.backdrop_path, 'w780') || 'https://picsum.photos/seed/trending/780/440',
      path: "/explore?type=movie&query=trending"
    },
    {
      title: "Popular",
      description: "Most downloaded wallpapers",
      image: tmdbService.getImageUrl(popularTV?.[0]?.backdrop_path, 'w780') || 'https://picsum.photos/seed/popular/780/440',
      path: "/explore?type=tv"
    },
    {
      title: "New Releases",
      description: "Latest added wallpapers",
      image: tmdbService.getImageUrl(nowPlaying?.[0]?.backdrop_path, 'w780') || 'https://picsum.photos/seed/new/780/440',
      path: "/explore?type=movie"
    },
  ];

  return (
    <div className="pb-20 w-full max-w-full overflow-x-hidden">
      <HeroSection media={featured} />
      
      {marqueeImages.length > 0 && (
        <section className="mt-12 -mb-12 relative z-0">
          <div className="px-4 sm:px-6 md:px-12 mb-6">
            <h2 className="text-2xl font-bold tracking-tight">Featured Wallpapers</h2>
          </div>
          <ThreeDMarquee images={marqueeImages} speed={60} />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black via-transparent to-black opacity-40" />
        </section>
      )}

      <section className="px-4 sm:px-6 md:px-12 mt-12 mb-16">
        <h2 className="text-2xl font-bold mb-8 tracking-tight">Discover</h2>
        <DisplayCards cards={highlightCards} />
      </section>

      {popularTV && (
        <section className="px-4 sm:px-6 md:px-12 mb-20">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tight">Featured Series</h2>
            <p className="text-white/40 text-sm">Most popular shows this week</p>
          </div>
          <FeatureCarousel items={popularTV} />
        </section>
      )}
      
      <div className="relative z-10">
        <Gallery4 title="Trending Movies" items={mapToGalleryItems(trending || [], 'movie')} />
        <Gallery4 title="Popular TV Shows" items={mapToGalleryItems(popularTV || [], 'tv')} />
        <Gallery4 title="Popular Celebrities" items={mapToGalleryItems(popularPeople || [], 'person')} />
      </div>
    </div>
  );
};

export default HomePage;
