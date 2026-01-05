import React, { useState, useEffect } from 'react';
import { Play, X, Image as ImageIcon, Video as VideoIcon, Sparkles, Maximize2, Filter } from 'lucide-react';
import HeroSection from '../components/HeroSection';

const GalleryPage = () => {
  const [filter, setFilter] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedMedia) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [selectedMedia]);

  const galleryData = [
    { id: 1, type: 'image', category: 'Operations', url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070', title: 'Precision Engineering' },
    { id: 2, type: 'video', category: 'Impact', url: 'https://www.w3schools.com/html/mov_bbb.mp4', thumb: 'https://sharayugroup.com/wp-content/uploads/2020/12/Health-Camp-1.jpg', title: 'Community Health Legacy' },
    { id: 3, type: 'image', category: 'Infrastructure', url: 'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?q=80&w=2070', title: 'Architectural Excellence' },
    { id: 4, type: 'video', category: 'Corporate', url: 'https://www.w3schools.com/html/movie.mp4', thumb: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069', title: 'Sustainable HQ' },
    { id: 5, type: 'image', category: 'Nature', url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013', title: 'Green Initiatives' },
    { id: 6, type: 'image', category: 'Industrial', url: 'https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?q=80&w=2070', title: 'Manufacturing Hub' },
  ];

  const filteredData = filter === 'all' ? galleryData : galleryData.filter(item => item.type === filter);

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      
      {/* --- HERO SECTION --- */}
      <HeroSection
        badge="Established 2012 • The Legacy"
        title="VISUAL"
        highlightText="ARCHIVE."
        subtitle="A chronicle of Sharayu Group's industrial evolution and socioeconomic impact."
        bgImage="https://sharayugroup.com/wp-content/uploads/2020/12/Health-Camp-1.jpg"
      />

      {/* --- FILTER NAVIGATION --- */}
      <div className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-slate-100 shadow-sm overflow-x-auto no-scrollbar">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-start md:justify-center gap-2 md:gap-4">
          {[
            { id: 'all', label: 'All', icon: <Filter size={14}/> },
            { id: 'image', label: 'Photos', icon: <ImageIcon size={14}/> },
            { id: 'video', label: 'Films', icon: <VideoIcon size={14}/> }
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`flex items-center gap-2 px-5 py-2.5 md:px-8 md:py-3 rounded-xl text-[10px] md:text-[11px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                filter === btn.id 
                ? 'bg-[#0F172A] text-white shadow-lg' 
                : 'text-slate-500 hover:text-[#F97316] bg-slate-50'
              }`}
            >
              {btn.icon} {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* --- MASONRY GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 md:gap-8 md:space-y-8">
          {filteredData.map((item, index) => (
            <div 
              key={item.id} 
              className="relative group cursor-pointer overflow-hidden rounded-[1.5rem] md:rounded-[2rem] bg-[#0F172A] break-inside-avoid shadow-lg animate-reveal"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setSelectedMedia(item)}
            >
              <img 
                src={item.type === 'video' ? item.thumb : item.url} 
                alt={item.title}
                className="w-full h-auto object-cover transition-all duration-700 md:grayscale group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                <span className="text-[#F97316] text-[9px] font-black uppercase tracking-widest mb-1">{item.category}</span>
                <h3 className="text-white font-bold text-lg md:text-xl uppercase tracking-tight">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CORRECTED RESPONSIVE MODAL --- */}
      {selectedMedia && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-6 lg:p-12">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-[#0F172A]/95 backdrop-blur-md" 
            onClick={() => setSelectedMedia(null)}
          ></div>
          
          <div className="relative z-[110] w-full max-w-5xl bg-[#0F172A] rounded-2xl md:rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 flex flex-col max-h-[95vh] animate-modal">
            
            {/* Header with Close Button */}
            <div className="flex justify-between items-center p-4 md:p-6 border-b border-white/5 bg-black/20">
               <span className="text-[#F97316] text-[10px] font-black uppercase tracking-widest">
                 {selectedMedia.type === 'video' ? 'Motion Film' : 'Still Photography'}
               </span>
               <button 
                className="w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-[#F97316] text-white rounded-full flex items-center justify-center transition-all"
                onClick={() => setSelectedMedia(null)}
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Section - Responsive Sizing */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden bg-black flex items-center justify-center min-h-0">
              {selectedMedia.type === 'video' ? (
                <video controls autoPlay className="max-w-full max-h-[60vh] md:max-h-[70vh]">
                  <source src={selectedMedia.url} type="video/mp4" />
                </video>
              ) : (
                <img 
                  src={selectedMedia.url} 
                  className="max-w-full max-h-[60vh] md:max-h-[70vh] object-contain" 
                  alt={selectedMedia.title} 
                />
              )}
            </div>

            {/* Detailed Footer */}
            <div className="p-6 md:p-10 bg-[#0F172A] text-left">
              <div className="max-w-3xl">
                <div className="inline-block px-3 py-1 rounded-md bg-[#F97316]/20 text-[#F97316] text-[9px] font-black uppercase mb-3">
                  {selectedMedia.category}
                </div>
                <h3 className="text-white font-black text-2xl md:text-4xl uppercase tracking-tighter mb-3">
                  {selectedMedia.title}
                </h3>
                <p className="text-slate-400 text-sm md:text-base font-light leading-relaxed">
                  A visual documentation of the Sharayu Group legacy, showcasing our commitment to Vedic values and industrial precision.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        @keyframes reveal { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes modal { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-reveal { animation: reveal 0.6s ease-out forwards; }
        .animate-modal { animation: modal 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
      `}</style>
    </div>
  );
};

export default GalleryPage;