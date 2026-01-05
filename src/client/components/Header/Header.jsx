import { useState, useEffect } from "react";
import { Menu, X, Heart, ChevronDown, UserCircle } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileDropdown(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "About Us",
      dropdown: [
        { name: "Our Story", href: "/about" },
        { name: "Our Team", href: "/team" },
        { name: "Achievements", href: "/achievements" },
        { name: "Certifications", href: "/certifications" },
        { name: "Blogs", href: "/blogs" },
      ],
    },
    { name: "Gallery", href: "/gallery" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed left-0 right-0 z-[100] transition-all duration-500 ${scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3 top-0"
          : "bg-white py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between">

          {/* LOGO AREA */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-18 h-18 flex items-center justify-center transition-transform group-hover:scale-105">
              <img src="/logo.jpg" alt="Sharayu Foundation" className="w-full h-full object-contain" />
            </div>
            <div className="hidden sm:flex flex-col">
              <h1 className="font-sans text-xl leading-none text-[#0F2D5C] tracking-tight font-extrabold">
                Sharayu <span className="text-[#22C55E]">Foundation</span>
              </h1>
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#F97316]">
                Empower • Transform • Serve
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-2">
            {navLinks.map((item) =>
              item.dropdown ? (
                <div key={item.name} className="relative group px-4 py-2">
                  <button className="text-[11px] font-bold text-[#0F2D5C]/80 group-hover:text-[#22C55E] uppercase tracking-widest flex items-center gap-1 transition-colors">
                    {item.name}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                  </button>
                  <div className="absolute left-0 top-full pt-4 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                    <div className="bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden p-2">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.name}
                          to={sub.href}
                          className="block px-4 py-2.5 text-xs font-bold text-[#0F2D5C]/70 hover:bg-slate-50 hover:text-[#22C55E] rounded-lg transition-colors uppercase tracking-wider"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className="px-4 py-2 text-[11px] font-bold text-[#0F2D5C]/80 hover:text-[#22C55E] uppercase tracking-widest transition-colors"
                >
                  {item.name}
                </Link>
              )
            )}
          </nav>

          {/* DESKTOP ACTION */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/donation"
              className="bg-[#F97316] hover:bg-[#EA580C] text-white px-7 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all shadow-lg shadow-orange-500/20 active:scale-95 flex items-center gap-2"
            >
              <Heart size={14} fill="currentColor" /> Donate Now
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="flex lg:hidden items-center gap-3">
            <Link to="/donation" className="w-10 h-10 bg-[#F97316]/10 rounded-full flex items-center justify-center text-[#F97316]">
              <Heart size={20} fill="currentColor" />
            </Link>
            <button onClick={() => setOpen(true)} className="p-2 text-[#0F2D5C] focus:outline-none">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* ===== MOBILE DRAWER ===== */}
      {/* ===== MOBILE DRAWER ===== */}
      <div className={`fixed inset-0 z-[150] lg:hidden transition-opacity duration-500 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        {/* Overlay/Backdrop */}
        <div className="absolute inset-0 bg-[#0F2D5C]/60 backdrop-blur-sm" onClick={() => setOpen(false)} />

        <div className={`absolute right-0 top-0 h-screen w-[85vw] bg-white shadow-2xl transform transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>

          <div className="h-full flex flex-col bg-white">
            {/* Drawer Header */}
            <div className="p-6 flex items-center justify-between border-b border-slate-50 shrink-0">
              <div className="flex flex-col">
                <span className="font-extrabold text-[#0F2D5C] tracking-tight uppercase">SHARAYU</span>
                <span className="text-[10px] text-[#22C55E] font-bold uppercase">FOUNDATION</span>
              </div>
              <button onClick={() => setOpen(false)} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                <X size={20} />
              </button>
            </div>

            {/* Navigation Links Area */}
            <nav className="flex-grow overflow-y-auto scrollbar-hide">
              <div className="p-6 space-y-1">
                {navLinks.map((item) => (
                  <div key={item.name} className="border-b border-slate-50 last:border-0">
                    {item.dropdown ? (
                      <div className="py-2">
                        <button
                          onClick={() => setMobileDropdown(!mobileDropdown)}
                          className="w-full flex items-center justify-between px-4 py-4 text-sm font-bold uppercase tracking-widest text-[#0F2D5C]"
                        >
                          {item.name}
                          <ChevronDown size={18} className={`transition-transform duration-300 text-[#22C55E] ${mobileDropdown ? "rotate-180" : ""}`} />
                        </button>
                        {/* Dropdown Content */}
                        <div className={`overflow-hidden transition-all duration-300 ${mobileDropdown ? "max-h-[500px] opacity-100 mb-4" : "max-h-0 opacity-0"}`}>
                          <div className="bg-slate-50 rounded-2xl mx-2 overflow-hidden border border-slate-100">
                            {item.dropdown.map((sub) => (
                              <Link
                                key={sub.name}
                                to={sub.href}
                                onClick={() => setOpen(false)} // Close drawer on click
                                className="block px-6 py-4 text-xs font-bold text-slate-500 hover:text-[#22C55E] uppercase tracking-widest border-b border-white last:border-0 active:bg-white"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={() => setOpen(false)} // Close drawer on click
                        className="block px-4 py-5 text-sm font-bold uppercase tracking-widest text-[#0F2D5C] active:bg-slate-50 rounded-xl transition-colors"
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </nav>

            {/* Footer Actions (Sticky at Bottom) */}
            <div className="p-6 space-y-3 bg-white border-t border-slate-50 shrink-0 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
              <Link
                to="/user/auth"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-3 w-full py-4 border-2 border-[#0F2D5C]/10 rounded-2xl font-bold uppercase tracking-widest text-[10px] text-[#0F2D5C] active:bg-slate-50 transition-all"
              >
                <UserCircle size={18} className="text-[#22C55E]" />
                Join as Member
              </Link>
              <Link
                to="/donation"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-3 w-full py-4 bg-[#F97316] text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] shadow-xl shadow-orange-500/20 active:scale-[0.98] transition-all"
              >
                <Heart size={16} fill="white" />
                Make a Contribution
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}