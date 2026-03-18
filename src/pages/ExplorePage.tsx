import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { useLocalStorage } from 'usehooks-ts';
import { tmdbService } from '@/src/services/tmdb';
import { Search, Film, Tv, User, LayoutGrid } from 'lucide-react';
import { MorphingSquare } from '@/src/components/ui/morphing-square';
import { MediaCard } from '@/src/components/MediaCard';
import { ExpandableTabs } from '@/src/components/ui/expandable-tabs';
import { ThreeDMarquee } from '@/src/components/ui/3d-marquee';
import { ExpandableGallery } from '@/src/components/ui/expandable-gallery';

const ExplorePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('query') || '');
  const [type, setType] = useLocalStorage<'all' | 'movie' | 'tv' | 'person'>('explore-filter', (searchParams.get('type') as any) || 'movie');

  const tabs = [
    { title: "All", icon: LayoutGrid },
    { title: "Movies", icon: Film },
    { title: "Series", icon: Tv },
    { title: "People", icon: User },
  ];

  const typeMap: ('all' | 'movie' | 'tv' | 'person')[] = ['all', 'movie', 'tv', 'person'];
  const activeTabIndex = typeMap.indexOf(type);

  useEffect(() => {
    const q = searchParams.get('query');
    const t = searchParams.get('type');
    if (q) setQuery(q);
    if (t) setType(t as any);
  }, [searchParams]);

  const { data: results, isLoading } = useQuery({
    queryKey: ['search', type, query],
    queryFn: () => {
      if (query) {
        return type === 'all' 
          ? tmdbService.multiSearch(query) 
          : tmdbService.search(type as any, query);
      } else {
        return type === 'all'
          ? tmdbService.getTrending('movie', 'week') // Use trending for "All" when no query
          : tmdbService.getPopular(type as any);
      }
    },
    enabled: true,
  });

  const { data: trendingMovies } = useQuery({
    queryKey: ['trendingMarquee'],
    queryFn: () => tmdbService.getTrending('movie', 'week'),
    enabled: !query, // Only show marquee when not searching
  });

  const marqueeImages = trendingMovies
    ?.filter((item: any) => item.backdrop_path)
    .slice(0, 10)
    .map((item: any) => tmdbService.getImageUrl(item.backdrop_path, 'w500')) || [];

  const handleQueryChange = (newQuery: string) => {
    setQuery(newQuery);
    setSearchParams({ query: newQuery, type });
  };

  const handleTypeChange = (index: number) => {
    const newType = typeMap[index];
    setType(newType);
    setSearchParams({ query, type: newType });
  };

  return (
    <div className="min-h-screen pb-20 pt-24">
      <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-[1400px] mx-auto">
        <div className="flex flex-col gap-8 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Explore</h1>
            
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
              <input
                type="text"
                placeholder="Search movies, shows, people..."
                className="w-full py-3 pl-12 pr-4 bg-white/10 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-semibold"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-center md:justify-start">
            <ExpandableTabs 
              tabs={tabs} 
              activeTab={activeTabIndex} 
              onChange={handleTypeChange}
              className="bg-white/10 backdrop-blur-xl border-white/10"
            />
          </div>
        </div>

        {!query && marqueeImages.length > 0 && (
          <div className="-mx-4 sm:-mx-6 md:-mx-12 lg:-mx-16">
            <section className="mb-16">
              <div className="px-4 sm:px-6 md:px-12 lg:px-16 mb-6">
                <h2 className="text-xl font-semibold tracking-tight text-white/60 uppercase text-xs">Featured Wallpapers</h2>
              </div>
              <ThreeDMarquee images={marqueeImages} speed={80} className="h-[250px] sm:h-[350px] md:h-[450px]" />
            </section>

            <section className="mb-16">
              <ExpandableGallery 
                images={marqueeImages.map((url, idx) => ({ id: idx.toString(), url }))} 
                title="Quick Collection" 
              />
            </section>
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <MorphingSquare message="Searching Library" />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
            {results?.map((item: any) => (
              <MediaCard 
                key={item.id} 
                media={item} 
                type={item.media_type || (type === 'all' ? 'movie' : type)} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExplorePage;
