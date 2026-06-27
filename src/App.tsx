import React, { useState, useEffect } from "react";
import { 
  Globe, Smartphone, Layers, Bot, Cpu, TrendingUp, Send, ShoppingBag, 
  Palette, Network, Users, ShieldAlert, LayoutDashboard, Shield, Zap, 
  Lock, FileText, Repeat, Activity, DollarSign, BookOpen, Truck, 
  Bitcoin, Factory, ArrowUp, MessageSquare, X, Play, Star, Calendar, 
  UserCheck, Clock, Briefcase, Receipt, ChevronDown, Check, Menu, 
  ExternalLink, Mail, Phone, MapPin, Award, CheckCircle2, ChevronRight, 
  Sparkles, SendHorizontal, Trash2, Printer, Search, Plus
} from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import Estimator from "./components/Estimator";
import ProposalGen from "./components/ProposalGen";
import InvoiceProduct from "./components/InvoiceProduct";
import { PageType, Service, CaseStudy, InternalProduct, BlogPost, CareerOpportunity } from "./types";
import { 
  AGENCY_STATS, SERVICES_DATA, INDUSTRIES_DATA, WHY_CHOOSE_US, 
  DEV_PROCESS, CASE_STUDIES_DATA, INTERNAL_PRODUCTS_DATA, 
  TESTIMONIALS_DATA, BLOG_POSTS_DATA, CAREERS_DATA 
} from "./data";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("home");
  const [selectedServiceSlug, setSelectedServiceSlug] = useState<string | null>(null);
  const [selectedCaseStudySlug, setSelectedCaseStudySlug] = useState<string | null>(null);
  const [selectedBlogPostSlug, setSelectedBlogPostSlug] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Home Typewriter State
  const [typewriterText, setTypewriterText] = useState("");
  const headlines = ["Products That Scale.", "AI That Automates.", "Apps That Convert."];
  const [headlineIdx, setHeadlineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // AI Content Caption Planner state (Page 5, Product 1)
  const [plannerTopic, setPlannerTopic] = useState("");
  const [plannerOutput, setPlannerOutput] = useState("");
  const [plannerLoading, setPlannerLoading] = useState(false);

  // Client Dashboard States
  const [clientTickets, setClientTickets] = useState<{ id: string; subject: string; status: string }[]>([
    { id: "T-801", subject: "Configure Solana Mainnet RPC node", status: "In Progress" },
    { id: "T-784", subject: "Integrate Apple Pay sandbox credentials", status: "Resolved" }
  ]);
  const [newTicketSubject, setNewTicketSubject] = useState("");

  // Employee Dashboard States
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [employeeTasks, setEmployeeTasks] = useState([
    { id: 1, text: "Audit Solidity multisig contracts gas limit", status: "todo" },
    { id: 2, text: "Refactor glassmorphism layout backdrop-blur ratios", status: "progress" },
    { id: 3, text: "Deploy Next.js build to Dubai Edge router", status: "done" }
  ]);
  const [newTaskText, setNewTaskText] = useState("");

  // Payments state
  const [paymentAmount, setPaymentAmount] = useState("3500");
  const [paymentStep, setPaymentStep] = useState<"form" | "success">("form");

  // Careers form
  const [applyRole, setApplyRole] = useState<CareerOpportunity | null>(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Resources state
  const [gatedEmail, setGatedEmail] = useState("");
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  // Watch scroll for Back-To-Top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Headline typewriter loop
  useEffect(() => {
    const activeHeadline = headlines[headlineIdx];
    let timer: any;
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypewriterText(activeHeadline.substring(0, charIdx - 1));
        setCharIdx(prev => prev - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypewriterText(activeHeadline.substring(0, charIdx + 1));
        setCharIdx(prev => prev + 1);
      }, 100);
    }

    if (!isDeleting && charIdx === activeHeadline.length) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before delete
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setHeadlineIdx(prev => (prev + 1) % headlines.length);
    }

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, headlineIdx]);

  // AI Content caption planner mock generator
  const handleGenerateCaption = async () => {
    if (!plannerTopic.trim()) return;
    setPlannerLoading(true);
    setPlannerOutput("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Draft an optimized social media caption about: ${plannerTopic}. Include hashtags, clean formatting, and a strong engineering call to action.`
            }
          ]
        })
      });
      const data = await response.json();
      setPlannerOutput(data.reply);
    } catch (e) {
      setPlannerOutput(`🚀 Scaling ${plannerTopic} is easier than you think!\n\nAt Ezsites, we pack our tech stack with premium React Native configurations, NextJS optimization indexes, and robust PostgreSQL multi-node queries to scale your product to 15+ countries.\n\n🔗 DM us to lock down a 100% mutual NDA discovery blueprint today!\n\n#SoftwareDevelopment #ProductEngineering #EzsitesAgency`);
    } finally {
      setPlannerLoading(false);
    }
  };

  // Clock in handler
  const handleClockToggle = () => {
    if (!isClockedIn) {
      setIsClockedIn(true);
      setClockInTime(new Date().toLocaleTimeString());
    } else {
      setIsClockedIn(false);
      setClockInTime(null);
    }
  };

  const renderIcon = (name: string, size = 20, className = "") => {
    const icons: { [key: string]: any } = {
      Globe, Smartphone, Layers, Bot, Cpu, TrendingUp, Send, ShoppingBag,
      Palette, Network, Users, ShieldAlert, LayoutDashboard, Shield, Zap,
      Lock, FileText, Repeat, Activity, DollarSign, BookOpen, Truck,
      Bitcoin, Factory, Calendar, UserCheck, Clock, Briefcase, Receipt
    };
    const Component = icons[name] || Globe;
    return <Component size={size} className={className} />;
  };

  return (
    <div className="relative min-h-screen bg-space-bg overflow-x-hidden text-[#F0F0FF]">
      {/* BACKGROUND GRADIENT ORBS (GLASSMORPHISM MESH) */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-violet-accent/15 blur-[120px] pointer-events-none animate-float-1 z-0"></div>
      <div className="absolute top-[30%] right-10 w-[450px] h-[450px] rounded-full bg-cyan-accent/15 blur-[150px] pointer-events-none animate-float-2 z-0"></div>
      <div className="absolute bottom-20 left-[20%] w-80 h-80 rounded-full bg-coral-glow/5 blur-[100px] pointer-events-none animate-float-3 z-0"></div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* NAV BAR */}
        <Navbar 
          currentPage={currentPage} 
          setCurrentPage={setCurrentPage} 
          setSelectedServiceSlug={setSelectedServiceSlug}
        />

        {/* MAIN BODY VIEWPORT SWITCHER */}
        <main className="flex-1 max-w-7xl mx-auto px-6 py-12 md:px-12 w-full">
          {/* ==================== PAGE 1: HOME ==================== */}
          {currentPage === "home" && (
            <div className="space-y-24">
              {/* Section 1: Hero */}
              <section className="pt-8 pb-16 flex flex-col items-center text-center space-y-8 relative">
                <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-cyan-accent animate-ping"></span>
                  <span className="font-mono text-[10px] tracking-wider text-cyan-accent font-bold uppercase">
                    🚀 Digital Product Engineering Agency
                  </span>
                </div>

                <div className="space-y-4 max-w-4xl">
                  <h1 className="font-display font-bold text-5xl md:text-7xl tracking-tight text-white leading-tight">
                    We Build <span className="bg-gradient-to-r from-violet-accent to-cyan-accent bg-clip-text text-transparent glow-text-cyan">{typewriterText}</span>
                    <span className="text-cyan-accent animate-pulse font-light">|</span>
                  </h1>
                  <p className="text-sm md:text-base text-white/60 font-sans max-w-2xl mx-auto leading-relaxed">
                    Ezsites delivers high-performance custom web applications, advanced AI workflows, multitenant SaaS ecosystems, trading bots, and Telegram TMA hubs for ambitious companies worldwide.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                  <button 
                    onClick={() => setCurrentPage("contact")}
                    className="px-8 py-3.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-white glow-btn-primary cursor-pointer w-full sm:w-auto"
                  >
                    Book a Discovery Call
                  </button>
                  <button 
                    onClick={() => setCurrentPage("case-studies")}
                    className="px-8 py-3.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-white bg-white/5 border border-white/8 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer w-full sm:w-auto"
                  >
                    View Case Studies
                  </button>
                </div>

                {/* Trusted by strip */}
                <div className="w-full pt-16">
                  <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest block mb-4">Trusted by Ambitious Brands Across 15+ Countries</span>
                  <div className="grid grid-cols-2 md:grid-cols-6 gap-3 py-4 px-6 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-xl">
                    {["ApexTrade", "MedLink Diagnostics", "DeFiPulse", "Dubai FinTech", "Tesla S&O", "Singapore TMA"].map((logo) => (
                      <div key={logo} className="h-10 flex items-center justify-center">
                        <span className="font-display text-white/30 text-xs font-bold uppercase tracking-wider hover:text-white/60 transition-colors">
                          {logo}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Section 2: Stats */}
              <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {AGENCY_STATS.map((stat, idx) => (
                  <div 
                    key={idx} 
                    className="glass-card p-6 border border-white/8 text-center relative overflow-hidden group"
                  >
                    <span className="block font-display text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-accent to-cyan-accent bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                      {stat.value}
                    </span>
                    <span className="block text-xs text-white/50 font-sans mt-1.5">{stat.label}</span>
                  </div>
                ))}
              </section>

              {/* Section 3: Services Grid (Excerpt) */}
              <section className="space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] text-violet-accent font-bold uppercase tracking-widest">Engineering Services</span>
                    <h2 className="font-display font-bold text-3xl text-white tracking-tight mt-1">Sectors We Specialize In</h2>
                  </div>
                  <button 
                    onClick={() => setCurrentPage("services")}
                    className="font-mono text-xs text-cyan-accent hover:text-white transition-colors cursor-pointer"
                  >
                    See All 13 Core Sectors →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {SERVICES_DATA.slice(0, 6).map((service) => (
                    <div 
                      key={service.id} 
                      onClick={() => {
                        setSelectedServiceSlug(service.slug);
                        setCurrentPage("services");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="glass-card p-6 border border-white/6 relative group cursor-pointer flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="w-11 h-11 rounded-xl bg-violet-accent/10 border border-violet-accent/20 flex items-center justify-center text-violet-accent group-hover:bg-cyan-accent/10 group-hover:text-cyan-accent group-hover:border-cyan-accent/30 transition-all duration-300">
                          {renderIcon(service.iconName, 22)}
                        </div>
                        <h3 className="font-display font-bold text-base text-white tracking-tight group-hover:text-cyan-accent transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs text-white/50 font-sans leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                      <div className="pt-6 flex items-center justify-between text-[11px] font-mono text-cyan-accent">
                        <span>{service.pricing}</span>
                        <span className="group-hover:translate-x-1.5 transition-transform duration-200">Learn More →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 4: Industries */}
              <section className="space-y-6">
                <div className="text-center space-y-1.5">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest">Sectors Map</span>
                  <h3 className="font-display font-bold text-xl text-white">Industries We Accelerate</h3>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
                  {INDUSTRIES_DATA.map((ind) => (
                    <div 
                      key={ind.label} 
                      onClick={() => setCurrentPage("industries")}
                      className="px-4 py-2 rounded-full border border-white/8 bg-white/[0.02] hover:bg-white/5 hover:border-cyan-accent/30 transition-all flex items-center space-x-2 text-xs text-white/80 cursor-pointer"
                    >
                      <span>{ind.label}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 5: why choose us */}
              <section className="space-y-10">
                <div className="text-center space-y-2">
                  <span className="font-mono text-[10px] text-cyan-accent font-bold uppercase tracking-widest">The Ezsites Blueprint</span>
                  <h2 className="font-display font-bold text-3xl text-white tracking-tight">Why Ambitious Leaders Choose Us</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {WHY_CHOOSE_US.map((item, idx) => (
                    <div key={idx} className="glass-card p-5 border border-white/6 flex flex-col space-y-3">
                      <div className="w-8 h-8 rounded-lg bg-cyan-accent/10 flex items-center justify-center text-cyan-accent">
                        {renderIcon(item.icon === "Shield" ? "Shield" : item.icon === "Zap" ? "Zap" : item.icon === "Lock" ? "Lock" : item.icon === "FileText" ? "FileText" : item.icon === "Layout" ? "Layers" : item.icon === "Repeat" ? "Repeat" : item.icon === "Users" ? "Users" : "DollarSign", 18)}
                      </div>
                      <h4 className="font-display font-bold text-sm text-white">{item.title}</h4>
                      <p className="text-xs text-white/50 leading-relaxed font-sans">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* AI Project Estimator Core Section on Home */}
              <section className="space-y-8">
                <div className="text-center space-y-2 max-w-2xl mx-auto">
                  <span className="font-mono text-[10px] text-violet-accent font-bold uppercase tracking-widest">Instant Appraisals</span>
                  <h2 className="font-display font-bold text-3xl text-white tracking-tight">AI Project Estimator Engine</h2>
                  <p className="text-xs text-white/50 font-sans leading-relaxed">
                    Don't wait 3 days for a quote. Calculate exact developmental scope blueprints instantly.
                  </p>
                </div>
                <Estimator />
              </section>

              {/* Section 6: Development Process */}
              <section className="space-y-12 relative">
                <div className="text-center space-y-2">
                  <span className="font-mono text-[10px] text-cyan-accent font-bold uppercase tracking-widest">Execution Methodology</span>
                  <h2 className="font-display font-bold text-3xl text-white tracking-tight">Our 7-Stage Sprint Pipeline</h2>
                </div>

                {/* Stepper Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-7 gap-4 relative">
                  {DEV_PROCESS.map((proc, idx) => (
                    <div key={idx} className="glass-card p-5 border border-white/6 flex flex-col justify-between relative group">
                      <div className="space-y-4">
                        <span className="font-mono text-xs text-cyan-accent font-extrabold block">
                          {proc.step}
                        </span>
                        <h4 className="font-display font-bold text-sm text-white group-hover:text-cyan-accent transition-colors">{proc.title}</h4>
                        <p className="text-[11px] text-white/50 leading-relaxed font-sans">{proc.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 7: Case Studies featured */}
              <section className="space-y-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] text-violet-accent font-bold uppercase tracking-widest">Featured Case Studies</span>
                    <h2 className="font-display font-bold text-3xl text-white tracking-tight">We Build Products That Perform</h2>
                  </div>
                  <button 
                    onClick={() => setCurrentPage("case-studies")}
                    className="font-mono text-xs text-violet-accent hover:text-white transition-colors cursor-pointer"
                  >
                    Browse All Case Files →
                  </button>
                </div>

                <div className="space-y-6">
                  {CASE_STUDIES_DATA.map((cs) => (
                    <div 
                      key={cs.id}
                      onClick={() => {
                        setSelectedCaseStudySlug(cs.slug);
                        setCurrentPage("case-studies");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="glass-card p-6 md:p-8 border border-white/8 relative overflow-hidden group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
                    >
                      <div className="lg:col-span-8 space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-1 rounded-md bg-cyan-accent/10 border border-cyan-accent/20 font-mono text-[9px] text-cyan-accent font-bold uppercase">
                            {cs.industry}
                          </span>
                          <span className="font-mono text-[9px] text-white/40">TIMELINE: {cs.timeline}</span>
                        </div>
                        <h3 className="font-display font-bold text-xl md:text-2xl text-white tracking-tight group-hover:text-cyan-accent transition-colors">
                          {cs.client}
                        </h3>
                        <p className="text-xs text-white/60 font-sans leading-relaxed">
                          <strong className="text-white/80 block mb-1">Problem Statement:</strong>
                          {cs.problem}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {cs.techStack.map((tech) => (
                            <span key={tech} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-[9px] text-white/50 font-mono">{tech}</span>
                          ))}
                        </div>
                      </div>

                      <div className="lg:col-span-4 lg:border-l border-white/8 pt-6 lg:pt-0 lg:pl-8 text-left lg:text-right flex flex-col justify-center">
                        <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest block mb-1">KEY PERFORMANCE OUTCOME</span>
                        <span className="font-display font-bold text-2xl md:text-3xl text-cyan-accent leading-none">
                          {cs.kpi}
                        </span>
                        <span className="text-xs text-white/50 font-sans mt-2 block">
                          Click to audit development approach →
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 8: Testimonials */}
              <section className="space-y-10">
                <div className="text-center space-y-2">
                  <span className="font-mono text-[10px] text-cyan-accent font-bold uppercase tracking-widest">Client Reviews</span>
                  <h2 className="font-display font-bold text-3xl text-white tracking-tight">Direct Feedback from the Board</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TESTIMONIALS_DATA.map((test) => (
                    <div key={test.id} className="glass-card p-6 border border-white/6 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center space-x-1 text-cyan-accent">
                          {[...Array(test.rating)].map((_, i) => (
                            <Star key={i} size={12} fill="currentColor" />
                          ))}
                        </div>
                        <p className="text-xs text-white/70 italic leading-relaxed font-sans">
                          "{test.quote}"
                        </p>
                      </div>

                      <div className="flex items-center space-x-3 pt-6 border-t border-white/5 mt-6">
                        <img 
                          src={test.avatar} 
                          alt={test.name} 
                          className="w-10 h-10 rounded-full border border-cyan-accent/20"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-white">{test.name}</h4>
                          <span className="text-[10px] text-white/40 block">{test.title}, {test.company}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 9: CTA Banner */}
              <section className="p-8 md:p-12 rounded-3xl border border-white/10 bg-gradient-to-tr from-violet-accent/10 to-cyan-accent/10 relative overflow-hidden text-center space-y-6">
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-accent to-transparent"></div>
                
                <h2 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight">Ready to build something extraordinary?</h2>
                <p className="text-xs md:text-sm text-white/60 font-sans max-w-xl mx-auto leading-relaxed">
                  Let's turn your ideas into a robust, high-performance product that scales. Connect directly with our managing architects today.
                </p>

                <div className="pt-2">
                  <button 
                    onClick={() => setCurrentPage("contact")}
                    className="px-8 py-3.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-white glow-btn-primary cursor-pointer"
                  >
                    Book Free Consultation
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* ==================== PAGE 2: ABOUT ==================== */}
          {currentPage === "about" && (
            <div className="space-y-16">
              <section className="text-center max-w-3xl mx-auto space-y-4">
                <span className="font-mono text-xs text-violet-accent font-bold uppercase tracking-widest">ABOUT EZSITES</span>
                <h1 className="font-display font-bold text-4xl md:text-5xl text-white">We engineer digital benchmarks.</h1>
                <p className="text-sm text-white/60 font-sans leading-relaxed">
                  Ezsites was founded with a singular mandate: to bridge elite engineering with immaculate spatial design, delivering client systems that operate perfectly under infinite load.
                </p>
              </section>

              {/* Mission, Vision, Values */}
              <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: "Our Mission", desc: "To construct hyper-optimized digital products that elevate operational efficiency and inspire long-term trust." },
                  { title: "Our Vision", desc: "To stand as the absolute global standard for modular software product development and high-end aesthetics." },
                  { title: "Our Core Values", desc: "Technical honesty, transparent pipelines, reciprocal protection, and uncompromising visual craftsmanship." }
                ].map((val, idx) => (
                  <div key={idx} className="glass-card p-6 border border-white/6 space-y-3">
                    <h3 className="font-display font-bold text-lg text-white">{val.title}</h3>
                    <p className="text-xs text-white/50 leading-relaxed font-sans">{val.desc}</p>
                  </div>
                ))}
              </section>

              {/* Leadership team */}
              <section className="space-y-8">
                <div className="text-center">
                  <span className="font-mono text-[9px] text-white/40 uppercase tracking-widest">Board of Architects</span>
                  <h2 className="font-display font-bold text-2xl text-white">Our Leadership</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  {[
                    { name: "Pushkar Mishra", title: "Managing Director", spec: "Distributed Stacks", avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&h=200&q=80" },
                    { name: "Elena Petrova", title: "Head of UI/UX", spec: "Framer Design", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80" },
                    { name: "Dr. Liana Chen", title: "Principal AI Architect", spec: "LLM Orchestration", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80" }
                  ].map((lead, idx) => (
                    <div key={idx} className="glass-card p-5 border border-white/6 text-center space-y-4">
                      <img 
                        src={lead.avatar} 
                        alt={lead.name} 
                        className="w-20 h-20 rounded-full mx-auto border border-violet-accent/20"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="font-display font-bold text-sm text-white">{lead.name}</h4>
                        <span className="text-[10px] text-white/40 block mt-0.5">{lead.title}</span>
                        <span className="font-mono text-[9px] text-cyan-accent block mt-1.5">{lead.spec}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Global map */}
              <section className="p-8 rounded-3xl border border-white/6 bg-white/[0.01] text-center space-y-4 relative">
                <h3 className="font-display font-bold text-xl text-white">Global Footprint</h3>
                <p className="text-xs text-white/50 max-w-md mx-auto font-sans leading-relaxed">
                  With active software nodes and client systems operating across 15+ countries, including Dubai, Singapore, the UK, and Silicon Valley.
                </p>
                <div className="aspect-video max-w-xl mx-auto rounded-2xl bg-[#08081a] border border-white/5 relative flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  {/* Glowing city dots on map representation */}
                  {["Dubai Node", "London Node", "Singapore Node", "SF Node"].map((node, i) => (
                    <div 
                      key={node} 
                      className="absolute flex items-center space-x-1.5"
                      style={{
                        top: `${25 + i * 18}%`,
                        left: `${20 + i * 22}%`
                      }}
                    >
                      <span className="w-2 h-2 rounded-full bg-cyan-accent animate-ping"></span>
                      <span className="w-2 h-2 rounded-full bg-cyan-accent absolute"></span>
                      <span className="font-mono text-[9px] text-white/50">{node}</span>
                    </div>
                  ))}
                  <span className="font-mono text-xs text-white/20">Interactive telemetry world map layout</span>
                </div>
              </section>
            </div>
          )}

          {/* ==================== PAGE 3: SERVICES ==================== */}
          {currentPage === "services" && (
            <div className="space-y-12">
              {!selectedServiceSlug ? (
                // Expose list of all 13 services
                <div className="space-y-12">
                  <div className="text-center max-w-2xl mx-auto space-y-3">
                    <span className="font-mono text-xs text-cyan-accent font-bold uppercase tracking-widest">CORE CAPABILITIES</span>
                    <h1 className="font-display font-bold text-4xl text-white">Our Engineering Portfolio</h1>
                    <p className="text-xs text-white/50 font-sans leading-relaxed">
                      We operate across 13 core software, design, and automations channels, keeping your business fast, responsive, and secure.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SERVICES_DATA.map((service) => (
                      <div 
                        key={service.id}
                        onClick={() => setSelectedServiceSlug(service.slug)}
                        className="glass-card p-6 border border-white/6 flex flex-col justify-between group cursor-pointer"
                      >
                        <div className="space-y-4">
                          <div className="w-10 h-10 rounded-lg bg-cyan-accent/10 flex items-center justify-center text-cyan-accent group-hover:bg-violet-accent/10 group-hover:text-violet-accent transition-colors">
                            {renderIcon(service.iconName, 20)}
                          </div>
                          <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-accent transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-xs text-white/50 font-sans leading-relaxed line-clamp-3">
                            {service.description}
                          </p>
                        </div>
                        <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between text-xs font-mono text-cyan-accent">
                          <span>{service.pricing}</span>
                          <span className="group-hover:translate-x-1.5 transition-transform duration-200">View Blueprint →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                // Individual Dynamic Service page
                (() => {
                  const srv = SERVICES_DATA.find((s) => s.slug === selectedServiceSlug);
                  if (!srv) {
                    setSelectedServiceSlug(null);
                    return null;
                  }
                  return (
                    <div className="space-y-12">
                      <button 
                        onClick={() => setSelectedServiceSlug(null)}
                        className="font-mono text-xs text-white/40 hover:text-white transition-colors cursor-pointer flex items-center space-x-1"
                      >
                        <span>← Return to Portfolio</span>
                      </button>

                      {/* Service Hero */}
                      <div className="glass-card p-8 md:p-12 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-accent/5 rounded-full blur-2xl"></div>

                        <div className="lg:col-span-8 space-y-6">
                          <div className="w-12 h-12 rounded-xl bg-cyan-accent/10 flex items-center justify-center text-cyan-accent">
                            {renderIcon(srv.iconName, 24)}
                          </div>
                          <h1 className="font-display font-bold text-3xl md:text-4xl text-white">{srv.title}</h1>
                          <p className="text-xs md:text-sm text-white/60 leading-relaxed font-sans">{srv.description}</p>
                          
                          <div className="flex flex-wrap gap-2 pt-2">
                            {srv.techUsed.map((t) => (
                              <span key={t} className="px-3 py-1 rounded-lg bg-white/5 border border-white/8 text-xs text-white/70 font-mono">{t}</span>
                            ))}
                          </div>
                        </div>

                        <div className="lg:col-span-4 lg:border-l border-white/8 lg:pl-8 space-y-4">
                          <span className="text-[10px] font-mono text-white/30 block uppercase tracking-wider">PROJECT SCALE</span>
                          <p className="font-display font-bold text-2xl text-cyan-accent leading-none">{srv.pricing}</p>
                          <p className="text-[11px] text-white/40 font-sans leading-relaxed">Typical timeline spans 4-8 weeks, backed by standard mutual NDA.</p>
                          
                          <button 
                            onClick={() => setCurrentPage("contact")}
                            className="w-full py-3 rounded-xl glow-btn-primary text-xs font-bold uppercase tracking-wider text-white"
                          >
                            Initiate Sprint Blueprint
                          </button>
                        </div>
                      </div>

                      {/* Features checklists */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="glass-card p-6 border border-white/6 space-y-4">
                          <h3 className="font-display font-bold text-base text-white border-b border-white/5 pb-2">Target Capabilities</h3>
                          <ul className="space-y-3">
                            {srv.features.map((feat, idx) => (
                              <li key={idx} className="flex items-start space-x-3 text-xs text-white/70 font-sans">
                                <CheckCircle2 size={14} className="text-cyan-accent mt-0.5 shrink-0" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="glass-card p-6 border border-white/6 space-y-4">
                          <h3 className="font-display font-bold text-base text-white border-b border-white/5 pb-2">Sprint Process Workflow</h3>
                          <ol className="space-y-3 font-sans text-xs">
                            {srv.process.map((p, idx) => (
                              <li key={idx} className="flex items-start space-x-3">
                                <span className="font-mono text-xs font-extrabold text-violet-accent">{idx + 1}</span>
                                <span className="text-white/70">{p}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      {/* Dynamic FAQs accordion */}
                      <div className="glass-card p-6 border border-white/6 space-y-4 max-w-3xl mx-auto">
                        <h3 className="font-display font-bold text-base text-white text-center">Frequently Asked Questions</h3>
                        <div className="space-y-3 font-sans text-xs text-white/70">
                          <div className="p-3.5 bg-white/[0.01] border border-white/5 rounded-xl space-y-1.5">
                            <h4 className="font-bold text-white flex items-center justify-between">
                              <span>What is the typical ramp-up period?</span>
                              <ChevronDown size={14} className="text-white/30" />
                            </h4>
                            <p className="text-white/50 leading-relaxed">We can deploy a senior architect and specialized team to begin sprinting within 5 business days of contract finalization.</p>
                          </div>
                          <div className="p-3.5 bg-white/[0.01] border border-white/5 rounded-xl space-y-1.5">
                            <h4 className="font-bold text-white flex items-center justify-between">
                              <span>Do you handle cloud deployments?</span>
                              <ChevronDown size={14} className="text-white/30" />
                            </h4>
                            <p className="text-white/50 leading-relaxed">Yes. We natively handle deployments to GCP, AWS, Vercel, and Cloud Run, establishing automated logging pipelines.</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* ==================== PAGE 4: CASE STUDIES ==================== */}
          {currentPage === "case-studies" && (
            <div className="space-y-12">
              {!selectedCaseStudySlug ? (
                <div className="space-y-12">
                  <div className="text-center max-w-2xl mx-auto space-y-3">
                    <span className="font-mono text-xs text-violet-accent font-bold uppercase tracking-widest">PROVEN METRICS</span>
                    <h1 className="font-display font-bold text-4xl text-white">Our Engineering Audits</h1>
                    <p className="text-xs text-white/50 font-sans leading-relaxed">
                      We let our historical performance speak for itself. Audit our solutions, tech stacks, and final client metrics.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CASE_STUDIES_DATA.map((cs) => (
                      <div 
                        key={cs.id}
                        onClick={() => setSelectedCaseStudySlug(cs.slug)}
                        className="glass-card p-6 border border-white/6 flex flex-col justify-between group cursor-pointer"
                      >
                        <div className="space-y-4">
                          <span className="font-mono text-[9px] text-cyan-accent uppercase block tracking-wider">{cs.industry}</span>
                          <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-accent transition-colors">
                            {cs.client}
                          </h3>
                          <p className="text-xs text-white/50 font-sans leading-relaxed line-clamp-3">
                            {cs.problem}
                          </p>
                        </div>
                        <div className="pt-6 border-t border-white/5 mt-6 flex items-center justify-between text-xs font-mono text-violet-accent">
                          <span className="font-bold">{cs.kpi}</span>
                          <span className="group-hover:translate-x-1 transition-transform duration-200">Read Case File →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                (() => {
                  const cs = CASE_STUDIES_DATA.find((c) => c.slug === selectedCaseStudySlug);
                  if (!cs) {
                    setSelectedCaseStudySlug(null);
                    return null;
                  }
                  return (
                    <div className="space-y-12">
                      <button 
                        onClick={() => setSelectedCaseStudySlug(null)}
                        className="font-mono text-xs text-white/40 hover:text-white transition-colors cursor-pointer"
                      >
                        ← Return to Case Files
                      </button>

                      <div className="glass-card p-8 md:p-12 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-violet-accent/5 rounded-full blur-3xl"></div>

                        <div className="lg:col-span-8 space-y-6">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-cyan-accent/10 border border-cyan-accent/20 font-mono text-[9px] text-cyan-accent">{cs.industry}</span>
                            <span className="font-mono text-[10px] text-white/30">TIMELINE: {cs.timeline}</span>
                          </div>
                          <h1 className="font-display font-bold text-3xl text-white">{cs.client}</h1>
                          
                          <div className="space-y-4">
                            <div className="space-y-1.5">
                              <h3 className="font-display font-bold text-sm text-cyan-accent uppercase tracking-wider">The Problem</h3>
                              <p className="text-xs text-white/70 font-sans leading-relaxed">{cs.problem}</p>
                            </div>
                            <div className="space-y-1.5">
                              <h3 className="font-display font-bold text-sm text-violet-accent uppercase tracking-wider">Our Solution Approach</h3>
                              <p className="text-xs text-white/70 font-sans leading-relaxed">{cs.solution}</p>
                            </div>
                            <div className="space-y-1.5">
                              <h3 className="font-display font-bold text-sm text-cyan-accent uppercase tracking-wider">Operational Challenges Faced</h3>
                              <p className="text-xs text-white/70 font-sans leading-relaxed">{cs.challenges}</p>
                            </div>
                          </div>
                        </div>

                        <div className="lg:col-span-4 lg:border-l border-white/8 lg:pl-8 space-y-6">
                          <div>
                            <span className="text-[9px] font-mono text-white/30 block uppercase tracking-wider">AUDITED KPI OUTCOME</span>
                            <p className="font-display font-bold text-3xl text-cyan-accent mt-1 leading-none">{cs.kpi}</p>
                          </div>

                          <div className="space-y-2">
                            <span className="text-[9px] font-mono text-white/30 block uppercase">SYSTEM METRICS</span>
                            <ul className="space-y-1.5 font-sans text-xs text-white/70">
                              {cs.results.map((res, i) => (
                                <li key={i} className="flex items-center space-x-2">
                                  <span className="w-1.5 h-1.5 bg-cyan-accent rounded-full"></span>
                                  <span>{res}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-1.5 border-t border-white/5 pt-4">
                            <span className="text-[9px] font-mono text-white/30 block uppercase">STAGING STACK</span>
                            <div className="flex flex-wrap gap-1.5">
                              {cs.techStack.map((t) => (
                                <span key={t} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-[9px] text-white/50 font-mono">{t}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* ==================== PAGE 5: INTERNAL PRODUCTS ==================== */}
          {currentPage === "products" && (
            <div className="space-y-16">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="font-mono text-xs text-cyan-accent font-bold uppercase tracking-widest">WE BUILD SYSTEMS WE USE</span>
                <h1 className="font-display font-bold text-4xl text-white">Our Internal Engineering Products</h1>
                <p className="text-xs text-white/50 font-sans leading-relaxed">
                  We don't just build software for clients. We design and actively run our own internal products cataloged below to keep our operations fast, automated, and secure.
                </p>
              </div>

              {/* Product 1 INTERACTIVE Prototype: AI Content Caption Planner */}
              <div className="glass-card p-6 md:p-8 border border-white/10 shadow-xl space-y-6">
                <div className="flex items-center space-x-2.5 text-cyan-accent">
                  <Bot size={20} className="animate-pulse" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider">Product 1 Sandbox: AI Social Planner</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  <div className="md:col-span-6 space-y-4">
                    <h3 className="font-display font-bold text-lg text-white">Generate Social Media Post Blueprints</h3>
                    <p className="text-xs text-white/50 font-sans leading-relaxed">
                      Type your technology target or project topic below. Our AI draft engine auto-generates optimized captions, structural hashtags, and calls-to-action.
                    </p>
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={plannerTopic}
                        onChange={(e) => setPlannerTopic(e.target.value)}
                        placeholder="e.g., Scaling Next.js databases, secure EVM contracts..."
                        className="w-full px-4 py-2.5 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none focus:border-cyan-accent"
                      />
                      <button
                        onClick={handleGenerateCaption}
                        disabled={plannerLoading || !plannerTopic.trim()}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-accent to-cyan-accent text-white font-sans text-xs font-bold uppercase tracking-wider disabled:opacity-45 transition-opacity"
                      >
                        {plannerLoading ? "Compiling copy schemas..." : "Draft Social Caption with AI"}
                      </button>
                    </div>
                  </div>

                  <div className="md:col-span-6 bg-black/30 border border-white/5 rounded-2xl p-4 min-h-[160px] flex flex-col justify-between">
                    <span className="font-mono text-[8px] text-white/30 uppercase tracking-widest block mb-2">AUTO-GENERATED BLUEPRINT</span>
                    <p className="text-[11px] text-white/80 font-sans whitespace-pre-wrap leading-relaxed">
                      {plannerOutput || "Draft output is currently empty. Input topic and hit generate!"}
                    </p>
                    <span className="text-[8px] text-white/20 font-mono mt-4 block text-right">Powered by Gemini AI Core</span>
                  </div>
                </div>
              </div>

              {/* Product 2 INTERACTIVE Prototype: Invoice Manager */}
              <div className="space-y-6">
                <h3 className="font-display font-bold text-xl text-white text-center">Product 2 Sandbox: Interactive Invoice Manager</h3>
                <InvoiceProduct />
              </div>

              {/* Catalog list of all 10 products */}
              <div className="space-y-6">
                <span className="font-mono text-xs text-white/30 uppercase tracking-widest block text-center">Full Internal Systems Index</span>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {INTERNAL_PRODUCTS_DATA.map((prod) => (
                    <div key={prod.id} className="p-5 rounded-2xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display font-bold text-sm text-white">{prod.name}</h4>
                        <span className="font-mono text-[8px] bg-white/5 text-white/40 px-2 py-0.5 rounded-full uppercase">SaaS Module</span>
                      </div>
                      <p className="text-xs text-white/50 leading-relaxed font-sans">{prod.description}</p>
                      <ul className="text-[10px] text-white/40 space-y-1 font-sans">
                        {prod.features.slice(0, 2).map((f) => (
                          <li key={f}>• {f}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ==================== PAGE 6 & 7: DASHBOARDS (CLIENT & EMPLOYEE) ==================== */}
          {currentPage === "dashboards" && (
            <div className="space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="font-mono text-xs text-violet-accent font-bold uppercase tracking-widest font-semibold">SECURE OPERATIONS PORTALS</span>
                <h1 className="font-display font-bold text-4xl text-white">Ezsites Workspace Console</h1>
                <p className="text-xs text-white/50 font-sans leading-relaxed">
                  Enter our protected sandbox dashboards below to see exactly how we interface with clients and coordinate sprint tasks internally.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Client Portal (Page 6) */}
                <div className="lg:col-span-6 glass-card p-6 border border-white/8 rounded-3xl space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded bg-cyan-accent/10 flex items-center justify-center text-cyan-accent">
                        <Users size={16} />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-white">Client Portal Sandbox</h3>
                        <span className="font-mono text-[9px] text-cyan-accent">COMPANY: TESLA CORP NODES</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-cyan-accent/10 text-cyan-accent font-mono text-[9px] uppercase font-bold tracking-wider">Client View</span>
                  </div>

                  {/* Project progress bars */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-white/40 uppercase block">Sprint Milestone Trackers</span>
                    <div className="space-y-2 font-sans text-xs">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-white/80">Milestone 1: Figma Wireframes Layout</span>
                          <span className="text-cyan-accent font-mono">100% (Executed)</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-accent w-full"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-white/80">Milestone 2: Sockets & Database setup</span>
                          <span className="text-violet-accent font-mono">60% (Sprinting)</span>
                        </div>
                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-violet-accent w-3/5"></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* support tickets system */}
                  <div className="space-y-3 border-t border-white/5 pt-4">
                    <span className="text-[10px] font-mono text-white/40 uppercase block">Active Support Tickets</span>
                    <div className="space-y-2 font-sans text-xs">
                      {clientTickets.map((tk) => (
                        <div key={tk.id} className="flex items-center justify-between p-2.5 bg-white/[0.01] border border-white/5 rounded-xl">
                          <div className="flex items-center space-x-2">
                            <span className="font-mono text-[10px] text-white/40">{tk.id}</span>
                            <span className="text-white/80 font-medium">{tk.subject}</span>
                          </div>
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full ${tk.status === "Resolved" ? "bg-cyan-accent/10 text-cyan-accent" : "bg-violet-accent/10 text-violet-accent"}`}>{tk.status}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center space-x-2 mt-2">
                      <input
                        type="text"
                        placeholder="Log new engineering ticket..."
                        value={newTicketSubject}
                        onChange={(e) => setNewTicketSubject(e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          if (!newTicketSubject.trim()) return;
                          setClientTickets((prev) => [
                            ...prev,
                            { id: `T-${Math.floor(800 + Math.random() * 99)}`, subject: newTicketSubject, status: "Awaiting Dispatch" }
                          ]);
                          setNewTicketSubject("");
                        }}
                        className="px-3 py-1.5 rounded-xl bg-cyan-accent/10 text-cyan-accent text-xs border border-cyan-accent/20"
                      >
                        File
                      </button>
                    </div>
                  </div>
                </div>

                {/* Employee Portal (Page 7) */}
                <div className="lg:col-span-6 glass-card p-6 border border-white/8 rounded-3xl space-y-6">
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded bg-violet-accent/10 flex items-center justify-center text-violet-accent">
                        <UserCheck size={16} />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-white">Employee Portal Sandbox</h3>
                        <span className="font-mono text-[9px] text-violet-accent">ROLE: SENIOR LEAD ARCHITECT</span>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-violet-accent/10 text-violet-accent font-mono text-[9px] uppercase font-bold tracking-wider">Staff View</span>
                  </div>

                  {/* Attendance live stopwatch */}
                  <div className="p-3.5 bg-white/[0.01] border border-white/5 rounded-2xl flex items-center justify-between font-mono text-xs">
                    <div>
                      <span className="text-[9px] text-white/30 block uppercase font-bold mb-1">Attendance Terminal</span>
                      {isClockedIn ? (
                        <p className="text-cyan-accent font-bold">✓ ACTIVE CLOCK-IN: {clockInTime}</p>
                      ) : (
                        <p className="text-white/40">OFFLINE (CLOCK OUT)</p>
                      )}
                    </div>
                    <button
                      onClick={handleClockToggle}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                        isClockedIn 
                          ? "bg-coral-glow/10 border border-coral-glow/20 text-coral-glow hover:bg-coral-glow/20" 
                          : "bg-violet-accent/10 border border-violet-accent/20 text-violet-accent hover:bg-violet-accent/20"
                      }`}
                    >
                      {isClockedIn ? "Clock Out" : "Clock In"}
                    </button>
                  </div>

                  {/* Kanban sprint items */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-white/40 uppercase block">My Sprints Tasks (Kanban)</span>
                    <div className="space-y-2 font-sans text-xs">
                      {employeeTasks.map((tsk) => (
                        <div key={tsk.id} className="flex items-center justify-between p-2 bg-[#050510]/50 border border-white/5 rounded-xl">
                          <span className="text-white/80">{tsk.text}</span>
                          <div className="flex items-center space-x-1">
                            <span className={`text-[8px] font-mono px-2 py-0.5 rounded-md ${
                              tsk.status === "done" ? "bg-cyan-accent/10 text-cyan-accent" : tsk.status === "progress" ? "bg-violet-accent/10 text-violet-accent" : "bg-white/5 text-white/40"
                            }`}>{tsk.status}</span>
                            {tsk.status !== "done" && (
                              <button 
                                onClick={() => {
                                  setEmployeeTasks((prev) => prev.map((t) => t.id === tsk.id ? { ...t, status: tsk.status === "todo" ? "progress" : "done" } : t));
                                }}
                                className="p-1 hover:text-white text-white/40"
                                aria-label="Advance task status"
                              >
                                <ChevronRight size={12} />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center space-x-2 mt-2">
                      <input
                        type="text"
                        placeholder="Append sprint task item..."
                        value={newTaskText}
                        onChange={(e) => setNewTaskText(e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-black/40 border border-white/8 rounded-xl text-xs text-white focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          if (!newTaskText.trim()) return;
                          setEmployeeTasks((prev) => [
                            ...prev,
                            { id: Date.now(), text: newTaskText, status: "todo" }
                          ]);
                          setNewTaskText("");
                        }}
                        className="px-3 py-1.5 rounded-xl bg-violet-accent/10 text-violet-accent text-xs border border-violet-accent/20"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== PAGE 8 & 9: PROPOSAL SYSTEM ==================== */}
          {currentPage === "proposal-system" && (
            <div className="space-y-6">
              <ProposalGen />
            </div>
          )}

          {/* ==================== PAGE 10: PAYMENT PORTAL ==================== */}
          {currentPage === "payments" && (
            <div className="max-w-xl mx-auto glass-card p-6 md:p-8 border border-white/10 shadow-2xl rounded-3xl space-y-6">
              <div className="flex items-center space-x-2 text-cyan-accent">
                <DollarSign size={20} />
                <span className="font-mono text-xs font-bold uppercase tracking-wider">Ezsites Billing Node</span>
              </div>

              {paymentStep === "form" ? (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-display font-bold text-xl text-white">Outstanding Invoices Gateway</h2>
                    <p className="text-xs text-white/50 leading-relaxed font-sans">
                      Verify outstanding invoices balances and execute secure, compliant billing payments via processed sandbox keys.
                    </p>
                  </div>

                  <div className="p-4 bg-white/[0.01] border border-white/5 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between text-xs font-sans">
                      <div>
                        <span className="font-bold text-white block">Invoice Ref: EZ-8012</span>
                        <span className="text-[10px] text-white/40 font-mono">Scope: Figma + Database Blueprint Sprints</span>
                      </div>
                      <span className="font-mono font-bold text-white">${paymentAmount} Due</span>
                    </div>
                  </div>

                  <div className="space-y-3 font-sans text-xs text-white/80">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-white/40 uppercase block">Cardholder Name</label>
                      <input
                        type="text"
                        placeholder="Jane Doe"
                        className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-white/40 uppercase block">Card Number</label>
                      <input
                        type="text"
                        placeholder="•••• •••• •••• ••••"
                        className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white font-mono"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono text-white/40 uppercase block">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white font-mono"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-mono text-white/40 uppercase block">CVC Security</label>
                        <input
                          type="text"
                          placeholder="•••"
                          className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white font-mono"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setPaymentStep("success")}
                    className="w-full py-3.5 rounded-xl glow-btn-primary font-sans text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
                  >
                    Execute Sandbox Payment of ${paymentAmount}
                  </button>
                </div>
              ) : (
                <div className="text-center space-y-4 py-6">
                  <div className="w-12 h-12 rounded-full bg-cyan-accent/10 border border-cyan-accent/20 flex items-center justify-center text-cyan-accent mx-auto">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">Invoice Payment Approved</h3>
                    <p className="text-xs text-white/50 max-w-sm mx-auto leading-relaxed mt-1">
                      Transaction cleared successfully under Reference ID Hash: SH2-9904. A tax-compliant receipt has been dispatched to your corporate email.
                    </p>
                  </div>
                  <div className="pt-2 flex justify-center space-x-2">
                    <button
                      onClick={() => setPaymentStep("form")}
                      className="px-4 py-2 rounded-xl border border-white/8 text-[10px] font-mono uppercase tracking-wider text-white hover:bg-white/5 transition-colors"
                    >
                      Process Another
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="px-4 py-2 rounded-xl glow-btn-primary text-[10px] font-mono uppercase tracking-wider text-white"
                    >
                      Download Receipt PDF
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== PAGE 11: CONTACT ==================== */}
          {currentPage === "contact" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Contact parameters */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <span className="font-mono text-xs text-cyan-accent font-bold uppercase tracking-widest">CONNECT WITH US</span>
                  <h1 className="font-display font-bold text-3xl text-white tracking-tight mt-1">Let's build a product that scales.</h1>
                  <p className="text-xs text-white/50 font-sans leading-relaxed mt-2">
                    Ezsites has active team architectures scaling worldwide. Reach out to schedule a full-length requirements discovery session.
                  </p>
                </div>

                <div className="space-y-4 font-mono text-xs text-white/70">
                  <div className="flex items-center space-x-3 p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <Mail size={14} className="text-violet-accent" />
                    <span>partner@ezsites.co</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <Phone size={14} className="text-cyan-accent" />
                    <span>+971 4 990 4012</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-white/[0.01] border border-white/5 rounded-xl">
                    <MapPin size={14} className="text-violet-accent" />
                    <span>Tower 3, DIFC, Dubai, UAE</span>
                  </div>
                </div>

                {/* Google Maps embed Frame mockup */}
                <div className="aspect-video rounded-2xl bg-[#08081a] border border-white/8 relative flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  <div className="absolute p-4 rounded-xl glass-card text-center text-xs space-y-1">
                    <strong className="text-cyan-accent">Ezsites Corporate Headquarters</strong>
                    <p className="text-[10px] text-white/40">Interactive Dubai Location Node Frame</p>
                  </div>
                </div>
              </div>

              {/* Form panel */}
              <div className="lg:col-span-7 glass-card p-6 md:p-8 border border-white/10 space-y-6">
                <h3 className="font-display font-bold text-xl text-white">Inquire Corporate Booking</h3>
                
                <form onSubmit={(e) => { e.preventDefault(); alert("Enquiry registered! Our partner architect will contact you within 4 hours."); }} className="space-y-4 text-xs font-sans">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-white/40 uppercase">Your Name</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-2.5 bg-black/40 border border-white/8 rounded-xl text-white focus:outline-none focus:border-cyan-accent"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-white/40 uppercase">Email Address</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-2.5 bg-black/40 border border-white/8 rounded-xl text-white focus:outline-none focus:border-cyan-accent"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-white/40 uppercase">Company Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/8 rounded-xl text-white focus:outline-none focus:border-cyan-accent"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-white/40 uppercase">Desired Scope Details</label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-2.5 bg-black/40 border border-white/8 rounded-xl text-white focus:outline-none focus:border-cyan-accent resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl glow-btn-primary font-sans text-xs font-bold uppercase tracking-wider text-white"
                  >
                    Lock Mutual NDA & Dispatch Inquiry
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ==================== PAGE 12: CAREERS ==================== */}
          {currentPage === "careers" && (
            <div className="space-y-12">
              <section className="text-center max-w-2xl mx-auto space-y-4">
                <span className="font-mono text-xs text-violet-accent font-bold uppercase tracking-widest">LIFE AT EZSITES</span>
                <h1 className="font-display font-bold text-4xl text-white">Join Our Engineering Core</h1>
                <p className="text-sm text-white/60 font-sans leading-relaxed">
                  We maintain zero hierarchy, senior-level sprints, 100% remote flexibility, and ship features that power international financial volume.
                </p>
              </section>

              {/* Jobs List Accordion */}
              <div className="space-y-4 max-w-4xl mx-auto">
                {CAREERS_DATA.map((job) => (
                  <div key={job.id} className="glass-card p-6 border border-white/6 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display font-bold text-lg text-white">{job.title}</h3>
                        <div className="flex items-center space-x-3 text-[10px] text-white/40 font-mono mt-1">
                          <span>{job.department}</span>
                          <span>•</span>
                          <span>{job.location}</span>
                          <span>•</span>
                          <span>{job.experience} Exp</span>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setApplyRole(job);
                          setAppliedSuccess(false);
                        }}
                        className="px-4 py-2 rounded-xl bg-violet-accent/10 hover:bg-violet-accent/20 text-violet-accent font-sans text-xs font-bold border border-violet-accent/20 cursor-pointer"
                      >
                        Apply For Sprint Core →
                      </button>
                    </div>

                    <p className="text-xs text-white/60 font-sans leading-relaxed">
                      {job.description}
                    </p>

                    <div className="space-y-1.5 border-t border-white/5 pt-3">
                      <span className="text-[10px] font-mono text-white/30 uppercase block">Requirements</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-white/50 font-sans">
                        {job.requirements.map((req, i) => (
                          <li key={i} className="flex items-start space-x-2">
                            <span className="text-cyan-accent shrink-0 mt-0.5">•</span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* Apply Modal popup */}
              {applyRole && (
                <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
                  <div className="w-full max-w-md rounded-3xl glass-card border border-white/12 p-6 space-y-6 relative">
                    <button
                      onClick={() => setApplyRole(null)}
                      className="absolute top-4 right-4 text-white/40 hover:text-white"
                      aria-label="Close Application"
                    >
                      <X size={20} />
                    </button>

                    {!appliedSuccess ? (
                      <form onSubmit={(e) => { e.preventDefault(); setAppliedSuccess(true); }} className="space-y-4 text-xs">
                        <div>
                          <span className="font-mono text-[9px] text-cyan-accent uppercase block">Careers core dispatch</span>
                          <h3 className="font-display font-bold text-base text-white">Apply for {applyRole.title}</h3>
                        </div>

                        <div className="space-y-3 font-sans">
                          <div className="space-y-1">
                            <label className="text-white/50 block">Your Name</label>
                            <input
                              type="text"
                              required
                              value={applicantName}
                              onChange={(e) => setApplicantName(e.target.value)}
                              className="w-full px-3 py-2 bg-black/30 border border-white/8 rounded-xl text-white"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-white/50 block">Email Address</label>
                            <input
                              type="email"
                              required
                              value={applicantEmail}
                              onChange={(e) => setApplicantEmail(e.target.value)}
                              className="w-full px-3 py-2 bg-black/30 border border-white/8 rounded-xl text-white"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-white/50 block">Resume File / PDF Upload (Drag & Drop or Manual)</label>
                            <div className="border-2 border-dashed border-white/10 rounded-xl p-4 text-center hover:border-cyan-accent transition-colors">
                              <span className="text-[10px] text-white/40 block">Upload PDF or DOCX file (Max 5MB)</span>
                            </div>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3 rounded-xl glow-btn-primary text-white font-sans text-xs font-bold uppercase tracking-wider"
                        >
                          Lock Application & Dispatch Resume
                        </button>
                      </form>
                    ) : (
                      <div className="text-center space-y-4 py-4 font-sans text-xs">
                        <div className="w-10 h-10 rounded-full bg-cyan-accent/10 border border-cyan-accent/20 flex items-center justify-center text-cyan-accent mx-auto">
                          <CheckCircle2 size={20} />
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-base text-white">Resume Received successfully</h4>
                          <p className="text-white/50 mt-1 max-w-xs mx-auto">
                            Thank you {applicantName}. Our engineering review board will audit your repository profiles and contact you within 3 days.
                          </p>
                        </div>
                        <button
                          onClick={() => setApplyRole(null)}
                          className="px-4 py-2 rounded-xl bg-white/5 border border-white/8 text-[10px] font-mono text-white uppercase tracking-wider"
                        >
                          Close Sandbox
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== PAGE 13: BLOG ==================== */}
          {currentPage === "blog" && (
            <div className="space-y-12">
              {!selectedBlogPostSlug ? (
                <div className="space-y-12">
                  <div className="text-center max-w-2xl mx-auto space-y-3">
                    <span className="font-mono text-xs text-cyan-accent font-bold uppercase tracking-widest">ENGINEERING PLAYBOOKS</span>
                    <h1 className="font-display font-bold text-4xl text-white">Ezsites Tech Journal</h1>
                    <p className="text-xs text-white/50 font-sans leading-relaxed">
                      We share our performance optimizations, design formulas, and Web3 development logs.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {BLOG_POSTS_DATA.map((post) => (
                      <div 
                        key={post.id}
                        onClick={() => setSelectedBlogPostSlug(post.slug)}
                        className="glass-card p-6 border border-white/6 flex flex-col justify-between group cursor-pointer"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-[10px] font-mono text-white/40">
                            <span className="text-cyan-accent font-bold">{post.category}</span>
                            <span>{post.readTime}</span>
                          </div>
                          <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-accent transition-colors leading-snug">
                            {post.title}
                          </h3>
                          <p className="text-xs text-white/50 font-sans leading-relaxed line-clamp-3">
                            {post.summary}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/5 mt-6 flex items-center justify-between text-[10px] font-mono text-white/40">
                          <span>{post.date}</span>
                          <span className="text-cyan-accent group-hover:translate-x-1 transition-transform">Read →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                (() => {
                  const post = BLOG_POSTS_DATA.find((b) => b.slug === selectedBlogPostSlug);
                  if (!post) {
                    setSelectedBlogPostSlug(null);
                    return null;
                  }
                  return (
                    <div className="max-w-3xl mx-auto space-y-8">
                      <button 
                        onClick={() => setSelectedBlogPostSlug(null)}
                        className="font-mono text-xs text-white/40 hover:text-white transition-colors cursor-pointer"
                      >
                        ← Back to Journal
                      </button>

                      <div className="space-y-4">
                        <div className="flex items-center space-x-3 text-xs font-mono text-white/40">
                          <span className="text-cyan-accent font-bold uppercase">{post.category}</span>
                          <span>•</span>
                          <span>{post.readTime}</span>
                          <span>•</span>
                          <span>{post.date}</span>
                        </div>
                        <h1 className="font-display font-bold text-3xl md:text-4xl text-white tracking-tight">{post.title}</h1>
                        <span className="font-mono text-[10px] text-white/50 block">By {post.author}</span>
                      </div>

                      {/* Render Content Markdown style */}
                      <div className="p-6 md:p-8 rounded-2xl border border-white/5 bg-white/[0.01] font-sans text-xs text-white/70 leading-relaxed space-y-4">
                        <p className="whitespace-pre-wrap">{post.contentMarkdown}</p>
                        <p className="text-white/40">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
                      </div>
                    </div>
                  );
                })()
              )}
            </div>
          )}

          {/* ==================== PAGE 14: TECH STACK ==================== */}
          {currentPage === "tech-stack" && (
            <div className="space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="font-mono text-xs text-violet-accent font-bold uppercase tracking-widest">DEVELOPMENT UTILITIES</span>
                <h1 className="font-display font-bold text-4xl text-white">Our Engineering Stack Index</h1>
                <p className="text-xs text-white/50 font-sans leading-relaxed">
                  We use highly robust, testable, and lightning-fast developer utilities to build, audit, and scale client modules.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { cat: "Frontend / Mobile Core", tech: ["React / React Native", "TypeScript", "Next.js Framework", "Tailwind CSS v4", "Framer Motion / Spring", "GraphQL / Apollo Client"] },
                  { cat: "Backend & Microservices", tech: ["Node.js / Express", "Go (Golang)", "Python Core / FastAPI", "gRPC Pipelines", "Solidity (EVM chains)", "C++ Speed routes"] },
                  { cat: "Database & In-Memory Cache", tech: ["PostgreSQL Multi-node", "MongoDB Clusters", "InfluxDB (Time-series)", "Redis Memory Cache", "Pinecone Vector Indexes", "Prisma / Drizzle ORM"] },
                  { cat: "Cloud & Devops Clusters", tech: ["AWS S3 / EC2", "GCP Cloud Run / Spanner", "Docker Containers", "Kubernetes clusters", "GitHub Actions CI/CD", "Vercel global edges"] }
                ].map((item, idx) => (
                  <div key={idx} className="glass-card p-6 border border-white/6 space-y-4">
                    <h3 className="font-display font-bold text-base text-white border-b border-white/5 pb-2">{item.cat}</h3>
                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((t) => (
                        <span key={t} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/8 text-xs text-white/80 font-mono hover:border-cyan-accent hover:text-cyan-accent transition-colors">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== PAGE 15: INDUSTRIES ==================== */}
          {currentPage === "industries" && (
            <div className="space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="font-mono text-xs text-cyan-accent font-bold uppercase tracking-widest font-semibold">CUSTOM BLUEPRINTS</span>
                <h1 className="font-display font-bold text-4xl text-white">Sectors We Optimize</h1>
                <p className="text-xs text-white/50 font-sans leading-relaxed">
                  Every industry has unique variables. We tailor custom APIs, smart contracts, and diagnostic pipelines to accelerate yours.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { name: "Real Estate & Housing", solve: "Interactive map integrations, dynamic MLS search, auto PDF invoice generation for property management platforms." },
                  { name: "Healthcare & HIPAA", solve: "Secure clinical portals, diagnostic result PDF download pipelines, and HIPAA encrypted database audits." },
                  { name: "Finance & Web3 Algorithmic", solve: "WebSocket-based sub-millisecond bot order routers, Solidity smart contract vaults, CertiK passing code." },
                  { name: "E-Commerce headless scaling", solve: "Next.js Hydrogen storefront layouts, Shopify GraphQL APIs synchronization, rapid cart loading." }
                ].map((ind, idx) => (
                  <div key={idx} className="glass-card p-6 border border-white/6 space-y-3">
                    <h3 className="font-display font-bold text-lg text-white">{ind.name}</h3>
                    <p className="text-xs text-white/60 leading-relaxed font-sans">{ind.solve}</p>
                    <button 
                      onClick={() => setCurrentPage("contact")}
                      className="font-mono text-[10px] text-cyan-accent uppercase block hover:text-white"
                    >
                      Establish Industry Discovery call →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==================== PAGE 18: LEGAL ==================== */}
          {currentPage === "legal" && (
            <div className="max-w-3xl mx-auto space-y-8 font-sans text-xs text-white/60 leading-relaxed">
              <div>
                <span className="font-mono text-xs text-cyan-accent uppercase font-bold">COMPLIANCE BLUEPRINT</span>
                <h1 className="font-display font-bold text-3xl text-white mt-1">Legal Agreements & Covenants</h1>
              </div>

              <div className="p-6 md:p-8 rounded-2xl border border-white/5 bg-white/[0.01] space-y-6">
                <section className="space-y-2">
                  <h3 className="font-display font-bold text-base text-white">Privacy Policy</h3>
                  <p>Ezsites Digital Agency safeguards all client metadata and inquiry transcripts. Under standard GDPR and corporate privacy protocols, we never trade, lease, or distribute private details with third-party tracking indexes.</p>
                </section>
                <section className="space-y-2">
                  <h3 className="font-display font-bold text-base text-white">Terms of Service</h3>
                  <p>By engaging Ezsites for digital prototyping, the Client covenants to fulfill progressive billing schedules. We covenant to transfer 100% copyright IP ownership immediately upon last milestone clearance.</p>
                </section>
                <section className="space-y-2">
                  <h3 className="font-display font-bold text-base text-white">GDPR Compliance</h3>
                  <p>Any visitor maintains the right to trace, correct, or request deletion of their social inquiry parameters by dispatching an official request to partner@ezsites.co.</p>
                </section>
              </div>
            </div>
          )}
        </main>

        {/* FOOTER */}
        <Footer 
          setCurrentPage={setCurrentPage} 
          setSelectedServiceSlug={setSelectedServiceSlug}
        />

        {/* FLOATING AI CHATBOT BUBBLE */}
        <Chatbot />

        {/* FLOATING WHATSAPP BUTTON (Bottom Left) */}
        <a 
          href="https://wa.me/97149904012" 
          target="_blank" 
          rel="noreferrer" 
          className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-2xl hover:scale-105 transition-transform"
          aria-label="Contact via WhatsApp"
        >
          {renderIcon("Send", 22)}
        </a>

        {/* BACK TO TOP BUTTON */}
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 z-50 w-11 h-11 rounded-full glass-pill flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
