import React, { useState } from "react";
import { PageType } from "../types";
import { Mail, Phone, MapPin, Send, Globe, Github } from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: PageType) => void;
  setSelectedServiceSlug: (slug: string | null) => void;
}

export default function Footer({ setCurrentPage, setSelectedServiceSlug }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handlePageClick = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleServiceClick = (slug: string) => {
    setSelectedServiceSlug(slug);
    setCurrentPage("services");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative mt-24 border-t border-white/8 bg-[#050510]/80 backdrop-blur-md">
      {/* Absolute top glowing line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-violet-accent/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand & Tagline */}
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handlePageClick("home")}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center glow-btn-primary">
              <span className="font-display font-bold text-sm text-white">Ez</span>
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white hover:text-cyan-accent transition-colors">
              Ezsites
            </span>
          </div>
          <p className="text-sm text-white/50 font-sans leading-relaxed">
            Ezsites delivers premier, hyper-scalable custom software, AI automation pipelines, Web3 setups, and robust enterprise applications globally.
          </p>
          <div className="flex items-center space-x-4 pt-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all">
              <Github size={16} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-xl glass-pill flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all">
              <Globe size={16} />
            </a>
          </div>
        </div>

        {/* Column 2: Key Services */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-accent">Key Services</h4>
          <ul className="space-y-2.5">
            {[
              { label: "Custom Web Dev", slug: "web-development" },
              { label: "Mobile Applications", slug: "mobile-apps" },
              { label: "SaaS Systems", slug: "saas-development" },
              { label: "AI & LLM Automations", slug: "ai-automation" },
              { label: "Trading Algorithms", slug: "trading-bots" },
              { label: "Telegram Mini Apps", slug: "telegram-mini-apps" }
            ].map((srv) => (
              <li key={srv.label}>
                <button 
                  onClick={() => handleServiceClick(srv.slug)}
                  className="text-sm text-white/60 hover:text-white transition-colors text-left"
                >
                  {srv.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Corporate Links */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-display text-xs font-bold uppercase tracking-wider text-violet-accent">Company</h4>
          <ul className="space-y-2.5">
            {[
              { label: "About Ezsites", page: "about" as PageType },
              { label: "Featured Work", page: "case-studies" as PageType },
              { label: "Internal Tools Portal", page: "products" as PageType },
              { label: "Engineering Careers", page: "careers" as PageType },
              { label: "Tech Stack Index", page: "tech-stack" as PageType },
              { label: "Engineering Blog", page: "blog" as PageType }
            ].map((lnk) => (
              <li key={lnk.label}>
                <button 
                  onClick={() => handlePageClick(lnk.page)}
                  className="text-sm text-white/60 hover:text-white transition-colors text-left"
                >
                  {lnk.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Newsletter & Contact */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-display text-xs font-bold uppercase tracking-wider text-cyan-accent font-semibold">Join Newsletter</h4>
          <p className="text-xs text-white/50 leading-relaxed font-sans">
            Get our latest engineering playbooks, tech reports, and design templates. No spam, ever.
          </p>

          <form onSubmit={handleSubscribe} className="relative flex items-center mt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              required
              className="w-full px-4 py-2.5 rounded-xl text-xs bg-white/5 border border-white/8 text-white placeholder-white/30 focus:outline-none focus:border-cyan-accent transition-colors"
            />
            <button
              type="submit"
              className="absolute right-2 p-1.5 rounded-lg bg-gradient-to-r from-violet-accent to-cyan-accent text-white hover:opacity-90 transition-opacity"
              aria-label="Subscribe Newsletter"
            >
              <Send size={12} />
            </button>
          </form>
          {subscribed && (
            <p className="text-[10px] text-cyan-accent font-mono">✓ Successfully subscribed!</p>
          )}

          <div className="flex flex-col space-y-2 pt-2 text-xs text-white/60 font-mono">
            <div className="flex items-center space-x-2">
              <Mail size={12} className="text-violet-accent" />
              <span>partner@ezsites.co</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin size={12} className="text-cyan-accent" />
              <span>Tower 3, DIFC, Dubai, UAE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal bar */}
      <div className="border-t border-white/5 py-6 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-white/40 space-y-3 md:space-y-0">
          <div>
            <span>© 2026 Ezsites Digital Agency. Built with premium engineering. All Rights Reserved.</span>
          </div>
          <div className="flex items-center space-x-6 font-mono text-[10px]">
            {["Privacy Policy", "Cookie Policy", "Terms of Service", "Refund Policy", "GDPR Compliance"].map((term) => (
              <button 
                key={term} 
                onClick={() => handlePageClick("legal")}
                className="hover:text-white transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
