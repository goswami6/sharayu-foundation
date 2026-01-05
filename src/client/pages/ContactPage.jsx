import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Globe, Sparkles, MessageSquare, Navigation, Building2, Headphones } from 'lucide-react';
import HeroSection from '../components/HeroSection';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you. Your message has been received by the Sharayu Group team.");
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      
      {/* --- HERO SECTION --- */}
      <HeroSection
        badge="Connect with Sharayu Group"
        title="REACH"
        highlightText="OUT."
        subtitle="Whether you're looking for project collaboration, industrial partnerships, or seeking to join our social initiatives, our team is ready to assist."
        bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000"
      />

      <div className="max-w-7xl mx-auto px-6 py-24 md:-mt-32 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* --- 1. CORPORATE CONTACT FORM --- */}
          <div className="bg-white p-8 md:p-14 rounded-[3rem] border border-slate-100 shadow-2xl shadow-orange-900/5 animate-reveal">
            <div className="mb-10">
                <h2 className="text-3xl font-black text-[#0F172A] uppercase tracking-tighter mb-2">Send a Message</h2>
                <div className="w-12 h-1 bg-[#F97316] rounded-full"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 focus:border-[#F97316] transition-all placeholder:text-slate-300 font-medium"
                    placeholder="John Doe"
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 focus:border-[#F97316] transition-all placeholder:text-slate-300 font-medium"
                    placeholder="john@company.com"
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Department</label>
                <select
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 focus:border-[#F97316] transition-all appearance-none cursor-pointer font-medium"
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                >
                  <option>General Inquiry</option>
                  <option>CSR & Social Projects</option>
                  <option>Industrial Partnerships</option>
                  <option>Careers / Volunteering</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message Body</label>
                <textarea
                  rows="5"
                  required
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#F97316]/20 focus:border-[#F97316] transition-all placeholder:text-slate-300 font-medium"
                  placeholder="How can we help your mission?"
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0F172A] hover:bg-[#F97316] text-white font-black py-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 group shadow-xl active:scale-95 shadow-orange-900/10"
              >
                <span className="uppercase text-[11px] tracking-[0.3em]">Dispatch Inquiry</span>
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* --- 2. CONTACT INFO & HEADQUARTERS --- */}
          <div className="space-y-10 animate-reveal [animation-delay:200ms]">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 group">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#F97316] transition-colors duration-500">
                  <Phone className="text-[#F97316] group-hover:text-white" size={20} />
                </div>
                <h3 className="font-black text-[#0F172A] mb-1 text-lg uppercase tracking-tight">Direct Line</h3>
                <p className="text-slate-500 font-bold">+91 7238893234</p>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 group">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#F97316] transition-colors duration-500">
                  <Mail className="text-[#F97316] group-hover:text-white" size={20} />
                </div>
                <h3 className="font-black text-[#0F172A] mb-1 text-lg uppercase tracking-tight">Email Support</h3>
                <p className="text-slate-400 text-sm font-medium truncate">manojtomar98@gmail.com</p>
              </div>
            </div>

            {/* Corporate Offices */}
            <div className="space-y-6">
              <div className="flex gap-6 p-8 bg-white rounded-3xl border border-slate-100 shadow-lg shadow-slate-100">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Building2 className="text-[#F97316]" size={24} />
                </div>
                <div>
                  <h3 className="font-black text-[#0F172A] text-xl tracking-tight uppercase mb-2">Corporate HQ</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Sitapur Road Rajghar Lakhimpur kheri
                  </p>
                </div>
              </div>

              {/* <div className="flex gap-6 p-8 bg-white rounded-3xl border border-slate-100 shadow-lg shadow-slate-100">
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Navigation className="text-[#F97316]" size={24} />
                </div>
                <div>
                  <h3 className="font-black text-[#0F172A] text-xl tracking-tight uppercase mb-2">Branch Office</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Vill Chankauli, Post Karmahi, Maharajganj, <br />Uttar Pradesh - 273163
                  </p>
                </div>
              </div> */}
            </div>

            {/* Social Connection */}
            <div className="pt-6 flex items-center gap-6">
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] whitespace-nowrap">Global Connectivity</span>
              <div className="h-[1px] w-full bg-slate-100"></div>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-[#0F172A] hover:text-white transition-all">
                  <Globe size={18} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* --- INDUSTRIAL MAP SECTION --- */}
      <section className="relative w-full h-[600px] bg-slate-100 mt-12 overflow-hidden">
        <div className="absolute top-10 left-10 z-20 hidden md:block">
          <div className="bg-[#0F172A] p-6 rounded-2xl shadow-2xl flex items-center gap-4 border-b-4 border-[#F97316]">
            <div className="w-12 h-12 bg-[#F97316] rounded-xl flex items-center justify-center text-white">
              <Navigation size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-orange-400 uppercase tracking-widest">Global Logistics</p>
              <h4 className="text-white font-black tracking-tight">Locate Our Hubs</h4>
            </div>
          </div>
        </div>

        <iframe
          title="Sharayu Group Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5647!2d77.37!3d28.63!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjgMScwMC4wIk4gNzfCsDIyJzEyLjAiRQ!5e0!3m2!1sen!2sin!4v1"
          className="w-full h-full grayscale-[0.2] contrast-[1.1]"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>

        <div className="absolute inset-0 pointer-events-none border-[15px] border-white/5 ring-1 ring-inset ring-black/5"></div>
      </section>

      <style>{`
        @keyframes reveal {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-reveal {
          animation: reveal 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default ContactPage;