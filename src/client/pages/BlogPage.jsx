import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Search, X, Share2, Facebook, Twitter, Globe, ShieldCheck, ChevronRight, ArrowRight } from 'lucide-react';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Sustainability", "Impact", "Innovation", "Compliance"];

  const posts = [
    {
      id: 1,
      title: "Sustainable Industrial Ecosystems",
      excerpt: "How we are integrating Vedic environmental science with modern manufacturing along the Narmada...",
      content: "Sustainability is no longer an option but a core corporate mandate. At the Sharayu Group, we are implementing closed-loop waste management systems in our industrial zones. By combining ancient soil preservation techniques with modern engineering, we are ensuring that industrial growth does not come at the cost of our ecological heritage.",
      author: "Executive Board",
      date: "JAN 05, 2026",
      category: "Sustainability",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069",
      featured: true,
      readTime: "6 min read"
    },
    {
      id: 2,
      title: "The 10k Green Cover Milestone",
      excerpt: "Celebrating the successful planting of our 10,000th tree as part of the Narmada Restoration Project...",
      author: "Sustainability Team",
      date: "DEC 12, 2025",
      category: "Impact",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2013",
      featured: false,
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Digital Audit Trails",
      excerpt: "Leveraging blockchain for radical transparency in CSR fund tracking and reporting...",
      author: "Tech Division",
      date: "NOV 20, 2025",
      category: "Innovation",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070",
      featured: false,
      readTime: "5 min read"
    }
  ];

  const filteredPosts = posts.filter(post =>
    (activeCategory === "All" || post.category === activeCategory) &&
    (post.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className={`min-h-screen bg-[#FDFDFD] selection:bg-[#F97316] selection:text-white ${selectedPost ? 'overflow-hidden' : ''}`}>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-24 pb-16 md:pt-40 md:pb-32 bg-[#0F172A] overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 md:w-[800px] md:h-[800px] bg-[#22C55E]/10 rounded-full blur-[80px] md:blur-[160px]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 mb-6 md:mb-10">
            <div className="h-[1px] w-8 md:w-12 bg-[#F97316]"></div>
            <span className="text-[#F97316] text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em]">Corporate Intelligence</span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 md:gap-16">
            <div className="max-w-4xl">
              <motion.h1
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-5xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6 md:mb-8"
              >
                Journal <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22C55E] to-[#F97316]">2026</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                className="text-slate-400 text-lg md:text-2xl font-light max-w-2xl leading-relaxed border-l-2 border-white/10 pl-5 md:pl-8"
              >
                Archiving sustainability research and industrial innovation.
              </motion.p>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative w-full lg:w-[400px]">
              <input
                type="text"
                placeholder="Search archives..."
                className="w-full pl-14 pr-6 py-4 md:py-6 bg-white/5 backdrop-blur-md border border-white/10 text-white rounded-2xl outline-none focus:ring-2 ring-[#F97316]/50 transition-all"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-[#F97316]" size={20} />
            </motion.div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6">
        {/* --- CATEGORIES (Scrollable on Mobile) --- */}
        <div className="flex overflow-x-auto no-scrollbar items-center gap-3 -mt-6 md:-mt-10 relative z-20 mb-12 md:mb-32 pb-4 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-6 md:px-10 py-3 md:py-5 rounded-xl md:rounded-2xl font-black text-[9px] md:text-[10px] uppercase tracking-widest transition-all shadow-xl flex-shrink-0 ${activeCategory === cat ? "bg-[#0F172A] text-white scale-105" : "bg-white text-slate-400 border border-slate-100"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* --- FEATURED (Stacks on Mobile) --- */}
        {filteredPosts.length > 0 && activeCategory === "All" && (
          <motion.div
            className="group relative mb-16 md:mb-32 cursor-pointer bg-[#0F172A] rounded-[2.5rem] md:rounded-[4rem] overflow-hidden flex flex-col lg:flex-row items-stretch shadow-2xl"
            onClick={() => setSelectedPost(filteredPosts[0])}
          >
            <div className="h-64 md:h-auto lg:w-1/2 relative overflow-hidden">
              <img src={filteredPosts[0].image} className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 transition-all duration-700" alt="featured" />
            </div>
            <div className="p-8 md:p-16 lg:p-24 lg:w-1/2 flex flex-col justify-center">
              <span className="text-[#22C55E] text-[10px] font-black uppercase tracking-[0.3em] mb-4">Pinned Report</span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight uppercase group-hover:text-[#F97316] transition-colors">
                {filteredPosts[0].title}
              </h2>
              <p className="text-slate-400 text-base md:text-xl mb-8 font-light line-clamp-3">
                {filteredPosts[0].excerpt}
              </p>
              <div className="flex items-center justify-between border-t border-white/10 pt-8">
                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{filteredPosts[0].date}</span>
                <ArrowRight className="text-white group-hover:translate-x-2 transition-transform" />
              </div>
            </div>
          </motion.div>
        )}

        {/* --- GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {filteredPosts.filter(p => !p.featured || activeCategory !== "All").map((post) => (
            <motion.article
              key={post.id}
              onClick={() => setSelectedPost(post)}
              className="group cursor-pointer"
            >
              <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden rounded-[2rem] md:rounded-[3rem] mb-6 md:mb-10 shadow-sm">
                <img src={post.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" alt="" />
                <div className="absolute bottom-6 left-6">
                  <span className="px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md text-white text-[8px] font-black uppercase tracking-widest border border-white/20">
                    {post.category}
                  </span>
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-[#0F172A] mb-4 leading-tight uppercase group-hover:text-[#F97316] transition-colors line-clamp-2">
                {post.title}
              </h3>
              <div className="flex items-center gap-4 text-slate-400 text-[9px] font-black uppercase tracking-widest">
                <span className="text-[#22C55E]">{post.date}</span>
                <ChevronRight size={14} className="text-[#F97316]" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* --- ELITE NEWSLETTER MODAL (Embedded) --- */}
      <div className="mt-20 sm:mt-28 lg:mt-40 w-full px-4 sm:px-6 py-10">
        <div className="relative max-w-7xl mx-auto rounded-[2rem] sm:rounded-[3rem] lg:rounded-[4rem] bg-[#0F172A] 
                  p-6 sm:p-10 lg:p-24 overflow-hidden shadow-3xl">

          {/* Glow */}
          <div className="absolute -top-32 -right-32 w-72 sm:w-96 h-72 sm:h-96 
                    bg-[#2EC4B6]/20 rounded-full blur-[120px]"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* LEFT CONTENT */}
            <div className="text-center lg:text-left">
              <ShieldCheck className="text-[#22C55E] mb-6 mx-auto lg:mx-0" size={48} />

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl 
                       font-black text-white leading-tight tracking-tight uppercase mb-6">
                The Strategic <br className="hidden sm:block" />
                Intelligence <br className="hidden sm:block" />
                List.
              </h2>

              <p className="text-slate-400 text-base sm:text-lg lg:text-xl font-light max-w-xl mx-auto lg:mx-0">
                Quarterly insights on global compliance, green industrial shifts,
                and Sharayu's proprietary impact data.
              </p>
            </div>

            {/* RIGHT FORM */}
            <div className="bg-white/5 p-6 sm:p-10 lg:p-16 rounded-[2rem] sm:rounded-[3rem] 
                      border border-white/10 backdrop-blur-sm w-full">

              <h4 className="text-white font-black uppercase tracking-widest text-[10px] sm:text-xs mb-6 text-center lg:text-left">
                Join 5,000+ Industry Leaders
              </h4>

              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="professional@company.com"
                  className="w-full px-6 sm:px-8 py-4 sm:py-6 rounded-xl sm:rounded-2xl
                       bg-white/10 border border-white/10 text-white font-medium
                       outline-none focus:border-[#2EC4B6] transition-all"
                />

                <button
                  className="w-full bg-[#0B5ED7] text-white py-4 sm:py-6 rounded-xl sm:rounded-2xl
                       font-black uppercase tracking-[0.15em] text-[10px]
                       hover:bg-[#2EC4B6] hover:text-[#0F172A]
                       transition-all shadow-xl shadow-[#0B5ED7]/20"
                >
                  Secure Access
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>


      {/* --- MODAL (Native Mobile Feeling) --- */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end md:items-center justify-end"
          >
            <div className="absolute inset-0 bg-[#0F172A]/90 backdrop-blur-md" onClick={() => setSelectedPost(null)} />

            <motion.div
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative w-full max-w-5xl h-[92vh] md:h-screen bg-white shadow-2xl overflow-y-auto rounded-t-[2.5rem] md:rounded-none"
            >
              <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-6 md:px-12 py-4 md:py-8 flex justify-between items-center border-b">
                <span className="text-[#0F172A] font-black text-[9px] uppercase tracking-widest">{selectedPost.category}</span>
                <button onClick={() => setSelectedPost(null)} className="p-2 md:p-4 bg-slate-100 rounded-full"><X size={20} /></button>
              </div>

              <div className="p-6 md:p-24">
                <img src={selectedPost.image} className="w-full h-64 md:h-[500px] object-cover rounded-[1.5rem] md:rounded-[3rem] mb-8 md:mb-16" alt="" />
                <div className="max-w-3xl mx-auto">
                  <h2 className="text-3xl md:text-7xl font-black text-[#0F172A] mb-8 leading-tight uppercase">{selectedPost.title}</h2>
                  <div className="text-slate-600 text-lg md:text-2xl font-serif leading-relaxed space-y-6 md:space-y-12 pb-20">
                    <p className="first-letter:text-7xl first-letter:font-black first-letter:text-[#F97316] first-letter:mr-3 first-letter:float-left">{selectedPost.content}</p>
                  </div>
                  {/* Share bar at bottom of content */}
                  <div className="flex flex-wrap gap-4 py-8 border-t">
                    <button className="flex-1 bg-slate-50 py-4 rounded-xl flex justify-center hover:bg-[#F97316] hover:text-white transition-colors"><Facebook size={20} /></button>
                    <button className="flex-1 bg-slate-50 py-4 rounded-xl flex justify-center hover:bg-[#F97316] hover:text-white transition-colors"><Twitter size={20} /></button>
                    <button className="flex-1 bg-slate-50 py-4 rounded-xl flex justify-center hover:bg-[#F97316] hover:text-white transition-colors"><Share2 size={20} /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BlogPage;