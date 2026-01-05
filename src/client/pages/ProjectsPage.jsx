import React from 'react';
import { Heart, BookOpen, Utensils, Stethoscope, Home, ArrowRight, CheckCircle2, Sparkles, Factory, Users, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';

const ProjectsPage = () => {
  const projects = [
    {
      id: 1,
      title: "Sharayu Food Seva",
      icon: <Utensils className="text-white" size={24} />,
      image: "https://sharayugroup.com/wp-content/uploads/2020/12/Health-Camp-1.jpg",
      description: "Distributing nutritious meals to rural labor communities and underprivileged families surrounding our industrial hubs.",
      status: "Active",
      impact: "12,000+ Meals Monthly",
      progress: 92,
      accent: "bg-[#F97316]"
    },
    {
      id: 2,
      title: "Vedic Skill Center",
      icon: <BookOpen className="text-white" size={24} />,
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000",
      description: "A vocational training wing harmonizing modern technical skills with traditional Vedic work ethics for local youth.",
      status: "Expansion",
      impact: "500+ Trainees",
      progress: 75,
      accent: "bg-[#EAB308]"
    },
    {
      id: 3,
      title: "Industrial Health Belt",
      icon: <Stethoscope className="text-white" size={24} />,
      image: "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=1000",
      description: "Mobile medical units providing free checkups and medicines to 50+ villages in the Narmada industrial belt.",
      status: "Ongoing",
      impact: "3000+ Patients Yearly",
      progress: 100,
      accent: "bg-[#F97316]"
    },
    {
      id: 4,
      title: "Sustainable Infra 21",
      icon: <Factory className="text-white" size={24} />,
      image: "https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=1000",
      description: "Renovating local community centers and schools using eco-friendly 21st-century industrial standards.",
      status: "In Progress",
      impact: "12 Sites Restored",
      progress: 85,
      accent: "bg-[#EAB308]"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      
      {/* --- HERO SECTION --- */}
      <HeroSection
        badge="Social Responsibility • Established 2012"
        title="SOCIAL"
        highlightText="IMPACT."
        subtitle="Driving 21st-century progress while upholding ancient values. Every project is a testament to our industrial responsibility and Vedic roots."
        bgImage="https://sharayugroup.com/wp-content/uploads/2020/12/Health-Camp-1.jpg"
      />

      {/* --- STATS OVERVIEW --- */}
      <section className="relative -mt-12 z-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Total Lives Touched", val: "65,000+", icon: <Users className="text-[#F97316]" /> },
            { label: "Village Networks", val: "50+ Sites", icon: <Home className="text-[#F97316]" /> },
            { label: "Sustainability Goal", val: "2030 Vision", icon: <Target className="text-[#F97316]" /> },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl shadow-xl shadow-orange-900/5 border border-orange-100 flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center">
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{stat.label}</p>
                <p className="text-2xl font-black text-[#0F172A]">{stat.val}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- INITIATIVES GRID --- */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="flex flex-col mb-16">
          <h2 className="text-[#0F172A] text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
            Ongoing <span className="text-[#F97316]">Initiatives</span>
          </h2>
          <div className="w-20 h-1.5 bg-[#F97316] rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-orange-900/10 transition-all duration-500 animate-reveal"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/60 to-transparent"></div>
                <div className="absolute top-6 left-6">
                   <span className="bg-white/95 backdrop-blur shadow-lg text-[#0F172A] px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
                     {project.status}
                   </span>
                </div>
              </div>
              
              <div className="p-8 md:p-12 relative">
                <div className={`absolute -top-10 right-10 w-20 h-20 ${project.accent} rounded-2xl shadow-xl flex items-center justify-center border-4 border-white`}>
                  {project.icon}
                </div>

                <h3 className="text-3xl font-black text-[#0F172A] mb-4 tracking-tighter uppercase">
                  {project.title}
                </h3>
                <p className="text-slate-500 font-medium text-lg leading-relaxed mb-8">
                  {project.description}
                </p>

                {/* Progress Metric */}
                <div className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex justify-between text-[11px] font-black uppercase tracking-widest text-[#0F172A] mb-3">
                    <span>Performance Reach</span>
                    <span className="text-[#F97316]">{project.progress}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#F97316] to-[#EAB308] rounded-full transition-all duration-1000" 
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                   <div className="flex items-center gap-3">
                     <CheckCircle2 size={20} className="text-[#F97316]" />
                     <span className="text-sm font-bold text-slate-600">{project.impact}</span>
                   </div>
                   
                   <Link to="/contact" className="p-4 rounded-xl bg-orange-50 text-[#F97316] hover:bg-[#F97316] hover:text-white transition-all">
                      <ArrowRight size={20} />
                   </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- THEMED CTA --- */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="relative bg-[#0F172A] rounded-[3rem] p-12 md:p-24 text-center overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F97316]/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#EAB308]/10 rounded-full blur-[100px]"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
              Build the <span className="text-[#F97316]">Legacy</span> With Us
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-12 text-xl font-light">
              We are scaling our social ecosystem. Whether you are an industrial partner or a spiritual volunteer, let's build the future of Seva together.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="bg-[#F97316] text-white px-10 py-5 rounded-xl font-black uppercase text-[11px] tracking-widest hover:scale-105 transition-all shadow-xl shadow-orange-900/20">
                Partnership Inquiry
              </Link>
              <Link to="/contact" className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-xl font-black uppercase text-[11px] tracking-widest hover:bg-white/20 transition-all">
                Volunteer Seva
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes reveal {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-reveal {
          animation: reveal 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default ProjectsPage;