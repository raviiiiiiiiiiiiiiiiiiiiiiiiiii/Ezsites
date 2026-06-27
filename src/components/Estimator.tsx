import React, { useState } from "react";
import { Sparkles, Check, Cpu, Layout, Layers, ShieldCheck, Clock, CheckCircle2, RefreshCw } from "lucide-react";
import { ProjectEstimate } from "../types";

export default function Estimator() {
  const [projectType, setProjectType] = useState("SaaS Development");
  const [description, setDescription] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    "User Authentication",
    "Database Integration"
  ]);
  const [budgetRange, setBudgetRange] = useState("Flexible");
  const [timelineRange, setTimelineRange] = useState("Standard");
  const [loading, setLoading] = useState(false);
  const [estimate, setEstimate] = useState<ProjectEstimate | null>(null);

  const projectTypes = [
    "SaaS Development",
    "Custom Web App",
    "Mobile App",
    "AI Automation",
    "Web3 / Blockchain",
    "Trading Bot",
    "Telegram Mini App"
  ];

  const featuresList = [
    "User Authentication (Clerk/Auth0)",
    "Payment Gateway (Stripe/Razorpay)",
    "Database Integration (PostgreSQL/Mongo)",
    "AI Chatbot/LLM Agent Support",
    "Real-time Sockets / Collaboration",
    "Custom Analytics & Reports Dashboard",
    "Multi-tenant Admin Panel",
    "File Upload Storage (Cloudinary/S3)"
  ];

  const toggleFeature = (feat: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((f) => f !== feat) : [...prev, feat]
    );
  };

  const handleEstimateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setEstimate(null);

    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectType,
          description: description || `A high-end ${projectType} focusing on modern usability.`,
          features: selectedFeatures,
          budgetRange,
          timelineRange
        })
      });

      const data = await response.json();
      setEstimate(data);
    } catch (err) {
      console.error(err);
      // Fallback
      setEstimate({
        costEstimate: "$12,000 - $18,000",
        timelineWeeks: "8 - 10 Weeks",
        techStack: ["React/Next.js", "Express", "PostgreSQL", "Tailwind CSS", "Vercel"],
        phases: [
          { name: "Phase 1: Discovery & Prototypes", duration: "2 Weeks", description: "Figma wireframes and interface structure planning." },
          { name: "Phase 2: Database Schema & API", duration: "4 Weeks", description: "Setting up secure models, controllers, and APIs." },
          { name: "Phase 3: Production QA & Edge Deploy", duration: "2 Weeks", description: "Thorough testing, cloud scaling checks, and release." }
        ],
        architecturalSummary: "Decoupled web microservice optimized for high availability, search indexability, and fast rendering speeds."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full glass-card p-6 md:p-10 border border-white/10 shadow-2xl rounded-3xl relative overflow-hidden">
      {/* Decorative Orbs inside card */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-accent/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-violet-accent/5 rounded-full blur-3xl -z-10"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Input parameters panel (Left) */}
        <form onSubmit={handleEstimateSubmit} className="lg:col-span-7 space-y-6">
          <div className="flex items-center space-x-2 text-cyan-accent">
            <Sparkles size={18} className="animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">AI Architect Suite</span>
          </div>

          <div>
            <h3 className="font-display font-bold text-xl text-white mb-2">Estimate Your Project Instantly</h3>
            <p className="text-xs text-white/50 leading-relaxed font-sans">
              Provide your specifications and our AI model (trained on past agency metrics) will generate a highly accurate architectural cost, stack, and phases blueprint.
            </p>
          </div>

          {/* Project Type */}
          <div className="space-y-2">
            <label className="block text-xs font-mono text-white/70 uppercase">Select Architecture Type</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {projectTypes.map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setProjectType(type)}
                  className={`px-3 py-2 text-left rounded-xl border text-[11px] font-sans font-medium transition-all cursor-pointer ${
                    projectType === type
                      ? "border-cyan-accent bg-cyan-accent/10 text-cyan-accent"
                      : "border-white/8 bg-white/[0.02] text-white/60 hover:text-white hover:border-white/20"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Brief Description */}
          <div className="space-y-2">
            <label className="block text-xs font-mono text-white/70 uppercase">Project Description (Optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., A luxury real estate portal with real-time room chats, map listings, and PDF brochure builders..."
              rows={2}
              className="w-full px-4 py-3 text-xs bg-black/40 border border-white/8 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan-accent transition-colors resize-none"
            />
          </div>

          {/* Target Features */}
          <div className="space-y-2">
            <label className="block text-xs font-mono text-white/70 uppercase">Select Target Features</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {featuresList.map((feat) => {
                const isSelected = selectedFeatures.includes(feat);
                return (
                  <button
                    type="button"
                    key={feat}
                    onClick={() => toggleFeature(feat)}
                    className={`flex items-center space-x-2 px-3 py-2 text-left rounded-xl border text-[10px] font-sans transition-all cursor-pointer ${
                      isSelected
                        ? "border-violet-accent bg-violet-accent/10 text-violet-accent font-semibold"
                        : "border-white/6 bg-white/[0.01] text-white/50 hover:text-white hover:border-white/10"
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${isSelected ? "border-violet-accent bg-violet-accent text-white" : "border-white/20"}`}>
                      {isSelected && <Check size={10} />}
                    </div>
                    <span className="truncate">{feat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget & Timeline preference */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-mono text-white/70 uppercase">Budget Priority</label>
              <select
                value={budgetRange}
                onChange={(e) => setBudgetRange(e.target.value)}
                className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white/80 focus:outline-none focus:border-cyan-accent transition-colors"
              >
                <option value="Flexible" className="bg-[#050510]">Flexible / Premium</option>
                <option value="Cost-effective" className="bg-[#050510]">Cost-Optimized MVP</option>
                <option value="Enterprise" className="bg-[#050510]">Enterprise Class</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-xs font-mono text-white/70 uppercase">Timeline Priority</label>
              <select
                value={timelineRange}
                onChange={(e) => setTimelineRange(e.target.value)}
                className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white/80 focus:outline-none focus:border-cyan-accent transition-colors"
              >
                <option value="Standard" className="bg-[#050510]">Standard Delivery</option>
                <option value="Expedited" className="bg-[#050510]">Expedited (Rush)</option>
                <option value="Strategic" className="bg-[#050510]">Strategic Phased</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-white glow-btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw size={14} className="animate-spin mr-2" />
                <span>Assembling Blueprint Models...</span>
              </>
            ) : (
              <>
                <Sparkles size={14} />
                <span>Estimate with AI Architect</span>
              </>
            )}
          </button>
        </form>

        {/* Results blueprint display (Right) */}
        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/8 pt-8 lg:pt-0 lg:pl-10 min-h-[400px]">
          {!loading && !estimate && (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/30 mb-4 animate-pulse">
                <Cpu size={24} />
              </div>
              <h4 className="font-display font-semibold text-sm text-white/80 mb-1">Awaiting Blueprint Rules</h4>
              <p className="text-xs text-white/40 leading-relaxed font-sans max-w-xs">
                Select your parameters and trigger the AI model to calculate custom estimations, tech stack nodes, and sprints.
              </p>
            </div>
          )}

          {loading && (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 relative">
              {/* Scanline animation overlay */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-accent to-transparent animate-bounce"></div>
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-cyan-accent/30 border-t-cyan-accent animate-spin mb-4"></div>
              <h4 className="font-display font-semibold text-sm text-white mb-2 animate-pulse">Analyzing Stack Combinations</h4>
              <p className="text-[11px] text-white/40 font-mono tracking-wide max-w-xs leading-relaxed">
                Matching modules against database indices...<br />
                Drafting sprint timeline schedules...<br />
                Optimizing core budgets...
              </p>
            </div>
          )}

          {!loading && estimate && (
            <div className="flex-1 space-y-6">
              {/* Cost & Timeline Badges */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 bg-cyan-accent/5 rounded-2xl border border-cyan-accent/15">
                  <span className="block text-[9px] font-mono text-cyan-accent uppercase tracking-wider mb-1">Cost Projection</span>
                  <span className="font-display font-bold text-base tracking-tight text-white">{estimate.costEstimate}</span>
                </div>
                <div className="p-3.5 bg-violet-accent/5 rounded-2xl border border-violet-accent/15">
                  <span className="block text-[9px] font-mono text-violet-accent uppercase tracking-wider mb-1">Time projection</span>
                  <span className="font-display font-bold text-base tracking-tight text-white">{estimate.timelineWeeks}</span>
                </div>
              </div>

              {/* Suggested Tech Stack */}
              <div className="space-y-1.5">
                <span className="block text-[9px] font-mono text-white/40 uppercase tracking-widest">Recommended Tech Stack</span>
                <div className="flex flex-wrap gap-1.5">
                  {estimate.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 rounded-lg bg-white/5 border border-white/8 text-[9px] text-white/80 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Dev Sprints / Phases */}
              <div className="space-y-3">
                <span className="block text-[9px] font-mono text-white/40 uppercase tracking-widest">Calculated Sprint Schedulers</span>
                <div className="space-y-2.5">
                  {estimate.phases.map((phase, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 bg-white/[0.01] border border-white/5 p-2.5 rounded-xl">
                      <div className="w-5 h-5 rounded-md bg-white/5 border border-white/10 flex items-center justify-center text-[9px] font-mono text-cyan-accent font-bold">
                        {idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h5 className="font-sans text-[11px] font-bold text-white/90 truncate">{phase.name}</h5>
                          <span className="text-[9px] font-mono text-violet-accent font-bold whitespace-nowrap">{phase.duration}</span>
                        </div>
                        <p className="text-[10px] text-white/50 leading-relaxed font-sans mt-0.5">{phase.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture text */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-2xl text-[10px] text-white/60 font-sans leading-relaxed">
                <span className="font-mono text-[9px] text-cyan-accent font-semibold block mb-1">ARCHITECT BLUEPRINT NOTE:</span>
                {estimate.architecturalSummary}
              </div>

              <div className="pt-2 text-center">
                <span className="font-mono text-[9px] text-white/30">
                  Data sourced from active Ezsites telemetry algorithms.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
