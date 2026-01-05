import React, { useState } from 'react';
import { Mail, Lock, User, Phone, Eye, EyeOff, ArrowRight, Sparkles, ShieldCheck, Building2 } from 'lucide-react';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    password: ''
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Auth Action:", isLogin ? "Signing In" : "Creating Account", formData);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* --- INDUSTRIAL BACKGROUND ELEMENTS --- */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-[#F97316]/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-[#0F172A]/5 rounded-full blur-[120px]" />
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#0F172A 1px, transparent 1px)', size: '40px 40px' }} />
      </div>

      <div className="max-w-[540px] w-full relative z-10">
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 overflow-hidden border border-slate-100">
          
          {/* --- BRANDED HEADER --- */}
          <div className="bg-[#0F172A] p-12 text-center relative overflow-hidden">
            {/* Animated accent circle */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F97316] opacity-10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[#F97316] text-[9px] font-black uppercase tracking-[0.4em] mb-6 relative z-10">
              <Building2 size={12} />
              Partner Ecosystem
            </div>
            
            <h2 className="text-4xl font-black text-white mb-3 relative z-10 tracking-tighter uppercase leading-none">
              {isLogin ? 'Access Portal' : 'Join the Legacy'}
            </h2>
            <p className="text-slate-400 text-sm font-light relative z-10 max-w-[320px] mx-auto leading-relaxed">
              {isLogin 
                ? 'Sign in to manage your partnerships and social impact initiatives.' 
                : 'Register as an industrial partner or foundation volunteer.'}
            </p>
          </div>

          {/* --- FORM SECTION --- */}
          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {!isLogin && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-reveal">
                  {/* NAME FIELD */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#F97316] transition-colors" size={18} />
                      <input 
                        type="text" 
                        name="name"
                        placeholder="e.g. R. Sharma"
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#F97316] focus:bg-white font-bold text-sm transition-all placeholder:text-slate-300"
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  {/* PHONE FIELD */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone</label>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#F97316] transition-colors" size={18} />
                      <input 
                        type="tel" 
                        name="phone"
                        placeholder="+91..."
                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#F97316] focus:bg-white font-bold text-sm transition-all"
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* EMAIL FIELD */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Corporate Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#F97316] transition-colors" size={18} />
                  <input 
                    type="email" 
                    name="email"
                    placeholder="name@sharayugroup.com"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#F97316] focus:bg-white font-bold text-sm transition-all placeholder:text-slate-300"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* PASSWORD FIELD */}
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                  {isLogin && (
                    <button type="button" className="text-[9px] font-black text-[#F97316] uppercase tracking-widest hover:text-[#0F172A] transition-colors">
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#F97316] transition-colors" size={18} />
                  <input 
                    type={showPassword ? "text" : "password"} 
                    name="password"
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-[#F97316] focus:bg-white font-bold text-sm transition-all placeholder:text-slate-300"
                    onChange={handleInputChange}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-[#F97316] transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#F97316] text-white py-5 rounded-xl font-black uppercase tracking-[0.4em] text-[11px] flex items-center justify-center gap-3 hover:bg-[#0F172A] transition-all shadow-xl shadow-orange-900/20 mt-6 group active:scale-[0.98]"
              >
                {isLogin ? 'Authenticate' : 'Initialize Account'}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* --- SWITCHER --- */}
            <div className="mt-10 pt-8 border-t border-slate-100 text-center">
              <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">
                {isLogin ? "New to the foundation?" : "Existing member?"}
                <button 
                  onClick={() => setIsLogin(!isLogin)}
                  className="ml-2 text-[#F97316] font-black hover:underline transition-all"
                >
                  {isLogin ? 'Register Now' : 'Sign In'}
                </button>
              </p>
            </div>
          </div>
          
          {/* --- COMPLIANCE FOOTER --- */}
          <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-3">
            <ShieldCheck size={16} className="text-[#F97316]" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">Corporate Security Standard 2.0</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes reveal {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-reveal {
          animation: reveal 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AuthPage;