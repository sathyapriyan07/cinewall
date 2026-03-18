import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { tmdbService } from '@/src/services/tmdb';
import { Download, Maximize2, Check, X, Layers, Settings2, Image as ImageIcon, Film, Type } from 'lucide-react';
import { MorphingSquare } from '@/src/components/ui/morphing-square';
import { ButtonWithIcon } from '@/src/components/ui/button-with-icon';
import { ExpandableGallery } from '@/src/components/ui/expandable-gallery';
import { PersonCard } from '@/src/components/ui/person-card';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDate, cn } from '@/src/lib/utils';
import { 
  downloadImage, 
  downloadZip, 
  getImageByResolution, 
  generateFileName, 
  Resolution 
} from '@/src/lib/download';
import { generateLogoFileName } from '@/src/lib/download';

const DetailPage = () => {
  const { type, id } = useParams<{ type: string; id: string }>();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isMultiSelect, setIsMultiSelect] = useState(false);
  const [selectedImages, setSelectedImages] = useState<any[]>([]);
  const [resolution, setResolution] = useState<Resolution>("1080p");
  const [isZipping, setIsZipping] = useState(false);
  const [zipProgress, setZipProgress] = useState({ current: 0, total: 0 });
  const [activeTab, setActiveTab] = useState<'backdrop' | 'poster' | 'logo'>(
    (localStorage.getItem('detailMediaType') as any) || 'backdrop'
  );

  const { data: details, isLoading: detailsLoading } = useQuery({
    queryKey: ['details', type, id],
    queryFn: () => tmdbService.getDetails(type as any, Number(id)),
  });

  const { data: images, isLoading: imagesLoading } = useQuery({
    queryKey: ['images', type, id],
    queryFn: () => tmdbService.getImages(type as any, Number(id)),
  });

  const { data: credits, isLoading: creditsLoading } = useQuery({
    queryKey: ['credits', type, id],
    queryFn: () => tmdbService.getCredits(type as any, Number(id)),
    enabled: type !== 'person',
  });

  if (detailsLoading || imagesLoading || creditsLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <MorphingSquare message="Loading Media Details" />
      </div>
    );
  }

  const title = details.title || details.name;
  const backdrop = tmdbService.getImageUrl(details.backdrop_path, 'original');
  const releaseDate = details.release_date || details.first_air_date;

  const toggleImageSelection = (img: any) => {
    setSelectedImages(prev => {
      const isSelected = prev.some(i => i.file_path === img.file_path);
      if (isSelected) {
        return prev.filter(i => i.file_path !== img.file_path);
      } else {
        return [...prev, img];
      }
    });
  };

  const handleBulkDownload = async () => {
    if (selectedImages.length === 0) return;
    
    setIsZipping(true);
    const imagesWithResolution = selectedImages.map(img => ({
      ...img,
      url: getImageByResolution(img.file_path, resolution),
      type: 'wallpaper'
    }));

    await downloadZip(imagesWithResolution, title, (current, total) => {
      setZipProgress({ current, total });
    });
    
    setIsZipping(false);
    setIsMultiSelect(false);
    setSelectedImages([]);
  };

  const handleTabChange = (tab: 'backdrop' | 'poster' | 'logo') => {
    setActiveTab(tab);
    localStorage.setItem('detailMediaType', tab);
    setSelectedImages([]);
  };

  const handleSingleDownload = async (img: any) => {
    const url = getImageByResolution(img.file_path, resolution);
    const filename = generateFileName(title, img, 0);
    await downloadImage(url, filename);
  };

  const handleLogoDownload = async (logo: any) => {
    const url = tmdbService.getImageUrl(logo.file_path, 'original');
    if (!url) return;
    const filename = generateLogoFileName(title, logo);
    await downloadImage(url, filename);
  };

  const galleryImages = images?.backdrops?.map((img: any, idx: number) => ({
    id: idx.toString(),
    url: tmdbService.getImageUrl(img.file_path, 'original') || ''
  })) || [];

  const cast = credits?.cast?.slice(0, 5).map((person: any) => ({
    id: person.id,
    name: person.name,
    role: person.character,
    image: tmdbService.getImageUrl(person.profile_path, 'w500') || 'https://picsum.photos/seed/person/500/750',
    bio: person.known_for_department,
  })) || [];

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Header */}
      <section className="relative h-[60vh] sm:h-[70vh] w-full overflow-hidden flex items-end">
        <img
          src={backdrop ?? undefined}
          alt={title}
          className="absolute inset-0 object-cover w-full h-full"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        
        <div className="relative z-10 px-4 sm:px-6 md:px-12 lg:px-16 pb-12 sm:pb-16 max-w-xl">
          {images?.logos?.find((l: any) => l.iso_639_1 === 'en') || images?.logos?.[0] ? (
            <img
              src={tmdbService.getImageUrl((images?.logos?.find((l: any) => l.iso_639_1 === 'en') || images?.logos?.[0]).file_path, 'original') ?? undefined}
              alt={title}
              className="max-h-20 sm:max-h-24 md:max-h-32 object-contain mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
              referrerPolicy="no-referrer"
            />
          ) : (
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">{title}</h1>
          )}
          <div className="flex items-center mt-4 space-x-4 text-white/60 text-sm sm:text-base font-semibold">
            <span>{formatDate(releaseDate)}</span>
            <span>•</span>
            <span>{details.vote_average?.toFixed(1)} Rating</span>
            {details.genres && (
              <>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline">{details.genres.map((g: any) => g.name).join(', ')}</span>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Cinematic Wallpaper Viewer */}
      {galleryImages.length > 0 && (
        <ExpandableGallery images={galleryImages} title={`Browse ${title} Wallpapers`} />
      )}

      {/* Cast Section */}
      {cast.length > 0 && (
        <section className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-[1400px] mx-auto mt-24">
          <div className="mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Cast Spotlight</h2>
            <p className="text-white/40 text-sm font-medium uppercase tracking-widest mt-1">Featured Performers</p>
          </div>
          <div className="space-y-0">
            {cast.map((person: any, i: number) => (
              <PersonCard
                key={person.id}
                id={person.id}
                name={person.name}
                role={person.role}
                image={person.image}
                bio={person.bio}
                position={i % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
        </section>
      )}

      {/* Controls Bar */}
      <div className="sticky top-16 z-40 px-4 sm:px-6 md:px-12 lg:px-16 py-4 bg-black/70 backdrop-blur-xl border-b border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4 w-full md:w-auto overflow-x-auto hide-scrollbar">
          <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
            {[
              { id: 'backdrop', label: 'Backdrops', icon: ImageIcon },
              { id: 'poster', label: 'Posters', icon: Film },
              { id: 'logo', label: 'Logos', icon: Type },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as any)}
                className={cn(
                  "flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap",
                  activeTab === tab.id 
                    ? "bg-white text-black shadow-lg" 
                    : "text-white/60 hover:text-white hover:bg-white/5"
                )}
              >
                <tab.icon size={16} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="h-8 w-px bg-white/10 mx-2 hidden md:block" />

          <button 
            onClick={() => setIsMultiSelect(!isMultiSelect)}
            className={cn(
              "flex items-center space-x-2 px-4 py-2 rounded-xl transition-all whitespace-nowrap font-bold",
              isMultiSelect ? "bg-emerald-500 text-white" : "bg-white/10 text-white/60 hover:bg-white/20"
            )}
          >
            <Layers size={18} />
            <span>{isMultiSelect ? "Cancel" : "Bulk Select"}</span>
          </button>
        </div>

        <div className="flex items-center space-x-4 w-full md:w-auto justify-between md:justify-end">
          <div className="flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-xl border border-white/10">
            <Settings2 size={16} className="text-white/40" />
            <select 
              value={resolution}
              onChange={(e) => setResolution(e.target.value as Resolution)}
              className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer"
            >
              <option value="720p">720p</option>
              <option value="1080p">1080p</option>
              <option value="4k">4K (Original)</option>
            </select>
          </div>

          {isMultiSelect && (
            <ButtonWithIcon
              label={isZipping ? "Zipping..." : "Download ZIP"}
              icon={isZipping ? <MorphingSquare messagePlacement="right" className="scale-50" /> : <Download size={18} />}
              onClick={handleBulkDownload}
              variant="default"
              className={cn(selectedImages.length === 0 || isZipping ? "opacity-50 pointer-events-none" : "")}
            />
          )}
        </div>
      </div>

      {/* Unified Media Gallery */}
      <div className="px-4 sm:px-6 md:px-12 lg:px-16 max-w-[1400px] mx-auto mt-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold capitalize">
            {activeTab}s
            <span className="ml-3 text-sm font-semibold text-white/40">
              {activeTab === 'backdrop' ? images?.backdrops?.length : 
               activeTab === 'poster' ? images?.posters?.length : 
               images?.logos?.length} items
            </span>
          </h2>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "grid gap-4 sm:gap-6",
              activeTab === 'backdrop' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" :
              "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
            )}
          >
            {(activeTab === 'backdrop' ? images?.backdrops : 
              activeTab === 'poster' ? images?.posters : 
              images?.logos)?.slice(0, 48).map((img: any, idx: number) => {
              const isSelected = selectedImages.some(i => i.file_path === img.file_path);
              
              if (activeTab === 'logo') {
                return (
                  <div
                    key={idx}
                    className="relative group bg-white/5 p-6 rounded-2xl border border-white/10 hover:bg-white/10 transition-all flex flex-col items-center justify-center aspect-square"
                  >
                    <img
                      src={tmdbService.getImageUrl(img.file_path, 'w500') ?? undefined}
                      alt="Logo"
                      className="max-h-24 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                      referrerPolicy="no-referrer"
                    />
                    <button
                      onClick={() => handleLogoDownload(img)}
                      className="absolute bottom-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-2 px-3 py-1.5 bg-white text-black text-xs font-bold rounded-lg hover:bg-white/90"
                    >
                      <Download size={14} />
                      <span>PNG</span>
                    </button>
                  </div>
                );
              }

              return (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.02 }}
                  className={cn(
                    "relative rounded-xl overflow-hidden group cursor-pointer bg-white/5 border-2 transition-all",
                    activeTab === 'backdrop' ? "aspect-video" : "aspect-[2/3]",
                    isSelected ? "border-emerald-500" : "border-transparent"
                  )}
                  onClick={() => {
                    if (isMultiSelect) {
                      toggleImageSelection(img);
                    } else {
                      setSelectedImage(tmdbService.getImageUrl(img.file_path, 'original'));
                    }
                  }}
                >
                  <img
                    src={tmdbService.getImageUrl(img.file_path, 'w500') ?? undefined}
                    alt={activeTab}
                    className="object-cover w-full h-full"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Overlay */}
                  <div className={cn(
                    "absolute inset-0 flex items-center justify-center transition-opacity bg-black/40",
                    isMultiSelect ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  )}>
                    {isMultiSelect ? (
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all",
                        isSelected ? "bg-emerald-500 border-emerald-500" : "bg-black/20 border-white/40"
                      )}>
                        {isSelected && <Check size={18} className="text-white" />}
                      </div>
                    ) : (
                      <Maximize2 className="text-white" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/95"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-full max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 p-2 text-white/60 hover:text-white transition-colors"
              >
                <X size={32} />
              </button>

              <img
                src={selectedImage ?? undefined}
                alt="Wallpaper Preview"
                className="max-w-full max-h-[80vh] rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              
              <div className="flex flex-col items-center mt-8 space-y-4">
                <div className="flex items-center space-x-4 bg-white/5 p-2 rounded-2xl border border-white/10">
                  <div className="flex items-center space-x-2 px-4 py-2">
                    <Settings2 size={16} className="text-white/40" />
                    <select 
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value as Resolution)}
                      className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="720p">720p</option>
                      <option value="1080p">1080p</option>
                      <option value="4k">4K (Original)</option>
                    </select>
                  </div>
                  
                  <ButtonWithIcon
                    label={`Download ${resolution.toUpperCase()}`}
                    icon={<Download size={20} />}
                    onClick={() => {
                      const img = [...(images?.backdrops || []), ...(images?.posters || [])].find(i => tmdbService.getImageUrl(i.file_path, 'original') === selectedImage);
                      if (img) handleSingleDownload(img);
                    }}
                    variant="default"
                  />
                </div>
                <p className="text-sm text-white/40">
                  Resolution: {resolution === '4k' ? 'Original Source' : resolution === '1080p' ? '1920x1080' : '1280x720'}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DetailPage;

