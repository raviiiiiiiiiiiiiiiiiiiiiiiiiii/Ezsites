import React, { useState } from "react";
import { PageType } from "../types";
import { Menu, X, Globe, Bot, ChevronDown, ExternalLink } from "lucide-react";

interface NavbarProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  setSelectedServiceSlug: (slug: string | null) => void;
}

export default function Navbar({ currentPage, setCurrentPage, setSelectedServiceSlug }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  const navItems = [
    { label: "Home", page: "home" as PageType },
    { label: "About", page: "about" as PageType },
    { label: "Services", page: "services" as PageType, hasDropdown: true },
    { label: "Case Studies", page: "case-studies" as PageType },
    { label: "Internal Products", page: "products" as PageType },
    { label: "Tech Stack", page: "tech-stack" as PageType },
    { label: "Contact", page: "contact" as PageType }
  ];

  const handleNavClick = (page: PageType) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleServiceSelect = (slug: string) => {
    setSelectedServiceSlug(slug);
    setCurrentPage("services");
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dropdownServices = [
    { name: "Web Development", slug: "web-development" },
    { name: "Mobile Apps", slug: "mobile-apps" },
    { name: "SaaS Platforms", slug: "saas-development" },
    { name: "AI Automation", slug: "ai-automation" },
    { name: "Trading Bots", slug: "trading-bots" },
    { name: "Telegram Mini Apps", slug: "telegram-mini-apps" }
  ];

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-b border-white/8 py-4 px-6 md:px-12 flex items-center justify-between backdrop-blur-md">
      {/* Brand Logo */}
      <div 
        onClick={() => handleNavClick("home")} 
        className="flex items-center space-x-2 cursor-pointer group"
      >
        <div className="relative w-9 h-9 rounded-xl flex items-center justify-center glow-btn-primary overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-accent to-cyan-accent opacity-90"></div>
          <span className="font-display font-bold text-lg text-white relative z-10">Ez</span>
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-cyan-accent transition-colors">
            Ezsites
          </span>
          <span className="font-mono text-[9px] tracking-widest text-violet-accent font-bold uppercase">
            Product Agency
          </span>
        </div>
      </div>

      {/* Desktop Navigation Items */}
      <div className="hidden lg:flex items-center space-x-8">
        {navItems.map((item) => (
          <div key={item.label} className="relative">
            {item.hasDropdown ? (
              <div className="relative">
                <button
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                  onClick={() => handleNavClick(item.page)}
                  className={`flex items-center space-x-1 font-sans text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
                    currentPage === item.page ? "text-cyan-accent" : "text-white/80 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={14} className={`transform transition-transform ${servicesDropdownOpen ? "rotate-180 text-cyan-accent" : ""}`} />
                </button>

                {/* Services Dropdown */}
                {servicesDropdownOpen && (
                  <div 
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 rounded-2xl glass-card p-2 shadow-2xl border border-white/10 z-50"
                  >
                    {dropdownServices.map((service) => (
                      <button
                        key={service.slug}
                        onClick={() => handleServiceSelect(service.slug)}
                        className="w-full text-left px-4 py-2.5 rounded-xl text-xs text-white/80 hover:text-white hover:bg-white/5 transition-all flex items-center justify-between group"
                      >
                        <span>{service.name}</span>
                        <ChevronDown size={12} className="transform -rotate-90 text-white/40 group-hover:text-cyan-accent transition-colors" />
                      </button>
                    ))}
                    <div className="border-t border-white/5 my-1"></div>
                    <button
                      onClick={() => handleNavClick("services")}
                      className="w-full text-center py-2 text-[10px] font-mono uppercase tracking-wider text-violet-accent hover:text-cyan-accent transition-colors"
                    >
                      View All 13 Services →
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => handleNavClick(item.page)}
                className={`relative font-sans text-sm font-medium tracking-wide transition-colors duration-200 ${
                  currentPage === item.page ? "text-cyan-accent" : "text-white/80 hover:text-white"
                }`}
              >
                {item.label}
                {currentPage === item.page && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-violet-accent rounded-full shadow-[0_0_8px_#6C63FF]"></span>
                )}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Right Actions CTA / Dashboard link */}
      <div className="hidden lg:flex items-center space-x-4">
        <button 
          onClick={() => handleNavClick("dashboards")}
          className="font-mono text-[11px] font-medium tracking-wide text-white/70 hover:text-white transition-all bg-white/5 px-4 py-2 rounded-xl border border-white/8 hover:bg-white/10"
        >
          Portal Login
        </button>
        <button 
          onClick={() => handleNavClick("proposal-system")}
          className="font-sans text-xs font-semibold px-5 py-2.5 rounded-xl glow-btn-primary text-white cursor-pointer"
        >
          AI Proposal Gen
        </button>
      </div>

      {/* Mobile Hamburger menu */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden text-white/80 hover:text-white transition-colors"
        aria-label="Toggle Navigation Menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full h-screen bg-space-bg/95 backdrop-blur-2xl border-b border-white/10 p-8 flex flex-col space-y-6 z-50 lg:hidden">
          {navItems.map((item) => (
            <div key={item.label} className="border-b border-white/5 pb-3">
              <button
                onClick={() => handleNavClick(item.page)}
                className={`text-lg font-display font-medium tracking-wide text-left w-full ${
                  currentPage === item.page ? "text-cyan-accent" : "text-white/80"
                }`}
              >
                {item.label}
              </button>
              {item.hasDropdown && (
                <div className="pl-4 mt-2 grid grid-cols-2 gap-2">
                  {dropdownServices.map((service) => (
                    <button
                      key={service.slug}
                      onClick={() => handleServiceSelect(service.slug)}
                      className="text-left py-1 text-xs text-white/60 hover:text-white"
                    >
                      • {service.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-6 flex flex-col space-y-4">
            <button 
              onClick={() => handleNavClick("dashboards")}
              className="w-full text-center py-3 text-sm font-mono tracking-wide text-white bg-white/5 rounded-xl border border-white/10 hover:bg-white/10"
            >
              Portal Login
            </button>
            <button 
              onClick={() => handleNavClick("proposal-system")}
              className="w-full text-center py-3 text-sm font-semibold rounded-xl glow-btn-primary text-white"
            >
              Launch Proposal Gen
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
