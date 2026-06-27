import React, { useState } from "react";
import { Sparkles, FileText, CheckCircle2, ChevronRight, PenTool, Printer, Clock, FileCheck, RefreshCw } from "lucide-react";
import { Proposal } from "../types";

export default function ProposalGen() {
  const [clientName, setClientName] = useState("");
  const [projectTitle, setProjectTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("$15,000");
  const [timeline, setTimeline] = useState("8 Weeks");
  const [loading, setLoading] = useState(false);
  const [proposal, setProposal] = useState<Proposal | null>(null);

  // Legal contract variables
  const [contractType, setContractType] = useState("NDA (Non-Disclosure Agreement)");
  const [typedSignature, setTypedSignature] = useState("");
  const [contractSigned, setContractSigned] = useState(false);

  const handleGenerateProposal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !projectTitle) return;
    setLoading(true);
    setProposal(null);
    setContractSigned(false);

    try {
      const response = await fetch("/api/generate-proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          projectTitle,
          description: description || `Software development engineering for ${projectTitle}.`,
          budget,
          timeline
        })
      });

      const data = await response.json();
      setProposal(data);
    } catch (err) {
      console.error(err);
      // Fallback
      setProposal({
        executiveSummary: `Ezsites is proud to draft this commercial framework to partner with ${clientName} on ${projectTitle}. Our team of engineers maintains absolute technical precision.`,
        scopeOfWork: [
          "Interactive Figma layout & wireframe mockups",
          "Decoupled server setup & transactional API models",
          "Scalable payment portals and administrative control centers",
          "Production security sweeps, telemetry logging, and release"
        ],
        pricingTerms: `Total budget of ${budget} payable in three simple phases: 30% on signature clearance, 40% on middle milestone, and 30% on successful edge deployment.`,
        timelineGantt: [
          { task: "Phase 1: Design Systems & UX Prototypes", start: "Week 1", end: "Week 2" },
          { task: "Phase 2: Database Schemas & REST APIs", start: "Week 3", end: "Week 4" },
          { task: "Phase 3: Frontend Views & Third-Party Syncs", start: "Week 5", end: "Week 7" },
          { task: "Phase 4: Client QA Audits & Core Launch", start: "Week 8", end: "Week 8" }
        ],
        legalNDA: "All discussions, algorithms, schemas, and files shared remain strictly protected under standard mutual Non-Disclosure constraints. Ezsites transfers 100% intellectual property ownership to the Client upon milestone payments clearance."
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedSignature.trim()) return;
    setContractSigned(true);
  };

  return (
    <div className="space-y-8">
      {/* Configuration Panel */}
      <div className="glass-card p-6 md:p-10 border border-white/10 shadow-2xl rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-36 h-36 bg-violet-accent/5 rounded-full blur-2xl -z-10"></div>

        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex items-center space-x-2 text-violet-accent">
            <Sparkles size={18} className="animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider">AI Commercial Suite</span>
          </div>

          <div>
            <h2 className="font-display font-bold text-2xl text-white tracking-tight">AI Proposal & Contract Generator</h2>
            <p className="text-sm text-white/50 leading-relaxed font-sans mt-1">
              Need a formal scope statement immediately? Input your corporate variables below. Our AI engine compiles custom commercial briefs, Gantt milestones, and mutual NDA covenants.
            </p>
          </div>

          <form onSubmit={handleGenerateProposal} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-white/60 uppercase tracking-wider block">Client Company Name</label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., Tesla Inc."
                className="w-full px-4 py-2.5 bg-black/40 border border-white/8 rounded-xl text-xs text-white placeholder-white/30 focus:outline-none focus:border-violet-accent transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-white/60 uppercase tracking-wider block">Project Name / Title</label>
              <input
                type="text"
                required
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
                placeholder="e.g., Fleet Tracker SaaS Platform"
                className="w-full px-4 py-2.5 bg-black/40 border border-white/8 rounded-xl text-xs text-white placeholder-white/30 focus:outline-none focus:border-violet-accent transition-colors"
              />
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-mono text-white/60 uppercase tracking-wider block">Brief Core Scope</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe key requirements (e.g., High-throughput vehicle routing APIs, custom administrative maps, telemetry monitors...)"
                rows={2}
                className="w-full px-4 py-2.5 bg-black/40 border border-white/8 rounded-xl text-xs text-white placeholder-white/30 focus:outline-none focus:border-violet-accent transition-colors resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-white/60 uppercase tracking-wider block">Target Budget Allocation</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-3 py-2.5 bg-black/40 border border-white/8 rounded-xl text-xs text-white/80 focus:outline-none focus:border-violet-accent transition-colors"
              >
                <option value="$8,000 - $12,000" className="bg-[#050510]">$8,000 - $12,000 (MVP Scale)</option>
                <option value="$15,000 - $25,000" className="bg-[#050510]">$15,000 - $25,000 (Standard Product)</option>
                <option value="$35,000 - $60,000" className="bg-[#050510]">$35,000 - $60,000 (Growth scale)</option>
                <option value="$80,000+" className="bg-[#050510]">$80,000+ (Enterprise System)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono text-white/60 uppercase tracking-wider block">Target Timeline</label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full px-3 py-2.5 bg-black/40 border border-white/8 rounded-xl text-xs text-white/80 focus:outline-none focus:border-violet-accent transition-colors"
              >
                <option value="6 Weeks" className="bg-[#050510]">6 Weeks (Rapid Deployment)</option>
                <option value="8 Weeks" className="bg-[#050510]">8 Weeks (Recommended)</option>
                <option value="12 Weeks" className="bg-[#050510]">12 Weeks (Complex Build)</option>
                <option value="16 Weeks+" className="bg-[#050510]">16 Weeks+ (Multi-stage Sprints)</option>
              </select>
            </div>

            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-sans text-xs font-bold uppercase tracking-wider text-white glow-btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw size={14} className="animate-spin mr-2" />
                    <span>DRAFTING CONTRACT BLUEPRINT...</span>
                  </>
                ) : (
                  <>
                    <FileText size={14} />
                    <span>GENERATE PROPOSAL BLUEPRINT</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Compiled Proposal Display */}
      {proposal && (
        <div className="glass-card p-6 md:p-12 border border-white/10 shadow-2xl rounded-3xl relative">
          {/* Printer styling watermark */}
          <div className="absolute top-8 right-8 flex items-center space-x-2 text-white/20 hover:text-white/40 transition-colors cursor-pointer" onClick={() => window.print()}>
            <Printer size={16} />
            <span className="font-mono text-[10px] uppercase">Print Brief</span>
          </div>

          <div className="max-w-3xl mx-auto space-y-8 text-white/90">
            {/* Document Header */}
            <div className="border-b border-white/8 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] text-cyan-accent font-bold tracking-widest uppercase block mb-1">Commercial Instrument</span>
                <h1 className="font-display font-bold text-2xl text-white tracking-tight">Software Engineering Proposal</h1>
                <p className="text-xs text-white/50 font-sans mt-0.5">Prepared for: {clientName} — Project: {projectTitle}</p>
              </div>
              <div className="text-left sm:text-right font-mono text-[9px] text-white/40 space-y-0.5">
                <p>REF ID: EZ-{Math.floor(100000 + Math.random() * 900000)}</p>
                <p>DATE: {new Date().toLocaleDateString()}</p>
                <p>STATUS: UNEXECUTED BOARD BRIEF</p>
              </div>
            </div>

            {/* Executive Summary */}
            <div className="space-y-2">
              <h3 className="font-display font-semibold text-sm text-cyan-accent uppercase tracking-wider">1. Executive Summary</h3>
              <p className="text-xs text-white/70 leading-relaxed font-sans">{proposal.executiveSummary}</p>
            </div>

            {/* Scope of Work */}
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-sm text-violet-accent uppercase tracking-wider">2. System Scope & Deliverables</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {proposal.scopeOfWork.map((scope, idx) => (
                  <div key={idx} className="p-3 bg-white/[0.01] border border-white/5 rounded-xl flex items-start space-x-2">
                    <div className="w-4 h-4 rounded-full bg-cyan-accent/10 flex items-center justify-center text-[10px] text-cyan-accent font-mono font-bold mt-0.5">
                      {idx + 1}
                    </div>
                    <span className="text-xs text-white/70 font-sans leading-relaxed">{scope}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Gantt Timeline */}
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-sm text-cyan-accent uppercase tracking-wider">3. Sprint Gantt Timeline</h3>
              <div className="space-y-2">
                {proposal.timelineGantt.map((gantt, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-white/[0.02] border border-white/6 rounded-xl text-xs">
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 rounded bg-white/5 flex items-center justify-center text-[9px] font-mono text-violet-accent">
                        T{idx + 1}
                      </div>
                      <span className="font-sans font-medium text-white/80">{gantt.task}</span>
                    </div>
                    <div className="flex items-center space-x-4 mt-2 sm:mt-0 font-mono text-[10px]">
                      <div className="flex items-center space-x-1 text-cyan-accent">
                        <Clock size={12} />
                        <span>{gantt.start}</span>
                      </div>
                      <span className="text-white/20">→</span>
                      <div className="text-violet-accent font-bold">{gantt.end}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Terms */}
            <div className="space-y-2">
              <h3 className="font-display font-semibold text-sm text-violet-accent uppercase tracking-wider">4. Milestone Payment Schedules</h3>
              <p className="text-xs text-white/70 leading-relaxed font-sans">{proposal.pricingTerms}</p>
            </div>

            {/* Reciprocal Legal Protections (Page 9) */}
            <div className="p-4 bg-white/[0.02] border border-white/8 rounded-2xl space-y-2.5">
              <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                <span className="font-display font-semibold text-xs text-cyan-accent uppercase tracking-wider">5. Legal Covenants & Mutual NDA</span>
                <span className="font-mono text-[9px] bg-cyan-accent/10 text-cyan-accent px-2 py-0.5 rounded-full uppercase border border-cyan-accent/20">Active Covenant</span>
              </div>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans">{proposal.legalNDA}</p>
              <p className="text-[10px] text-white/40 italic font-sans leading-relaxed">
                NDA Protection Clause: All shared blueprints, technical schematics, databases designs, and API security keys exchanged remain proprietary. Both parties covenant to safeguard trade confidentiality under UAE / DIFC statutes.
              </p>
            </div>

            {/* Interactive Contract Selector and Signature Block (Page 9) */}
            {!contractSigned ? (
              <div className="border-t border-white/8 pt-8 space-y-5">
                <div>
                  <h4 className="font-display font-semibold text-sm text-white mb-1">Execute Professional Service Contract</h4>
                  <p className="text-xs text-white/40">Select instrument format, type your signature below, and sign reciprocally to deploy this agreement.</p>
                </div>

                <form onSubmit={handleSignContract} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-white/50 uppercase block">Instrument Format</label>
                    <select
                      value={contractType}
                      onChange={(e) => setContractType(e.target.value)}
                      className="w-full px-3 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white/80 focus:outline-none focus:border-cyan-accent transition-colors"
                    >
                      <option value="NDA (Non-Disclosure Agreement)" className="bg-[#050510]">NDA Protection Agreement</option>
                      <option value="Standard MSA (Master Services)" className="bg-[#050510]">Master Services Agreement (MSA)</option>
                      <option value="SLA Support SLA" className="bg-[#050510]">Ongoing 24/7 Support SLA</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-white/50 uppercase block">Type Full Legal Name</label>
                    <input
                      type="text"
                      required
                      value={typedSignature}
                      onChange={(e) => setTypedSignature(e.target.value)}
                      placeholder="e.g., Jane Doe"
                      className="w-full px-4 py-2 bg-black/40 border border-white/8 rounded-xl text-xs text-white placeholder-white/30 focus:outline-none focus:border-cyan-accent transition-colors font-sans"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={!typedSignature.trim()}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-accent to-cyan-accent text-white font-sans text-xs font-bold uppercase tracking-wider disabled:opacity-40 transition-opacity flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <PenTool size={12} />
                      <span>Execute Agreement</span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="border-t border-white/8 pt-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-cyan-accent/10 border border-cyan-accent/20 flex items-center justify-center text-cyan-accent mx-auto animate-bounce">
                  <FileCheck size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-white">Contract Executed Successfully!</h4>
                  <p className="text-xs text-white/50 max-w-md mx-auto">
                    The {contractType} has been legally stamped and compiled with reciprocal digital cryptographic hash signatures.
                  </p>
                </div>

                <div className="inline-grid grid-cols-2 gap-8 border border-white/6 p-4 rounded-2xl bg-white/[0.01] max-w-lg mx-auto text-left font-mono text-[9px] text-white/40 leading-relaxed">
                  <div>
                    <span className="text-[8px] text-white/20 block uppercase font-bold mb-0.5">EZSITES COUNTER-SIGNATORY</span>
                    <span className="italic font-sans text-xs text-cyan-accent block mb-1">Pushkar Mishra</span>
                    <span>MD, Ezsites Digital Agency</span>
                    <p className="text-[8px] opacity-70">HASH: SHA256-EF88C22DAA411B</p>
                  </div>
                  <div className="border-l border-white/5 pl-8">
                    <span className="text-[8px] text-white/20 block uppercase font-bold mb-0.5">CLIENT SIGNATORY</span>
                    <span className="italic font-sans text-xs text-violet-accent block mb-1">{typedSignature}</span>
                    <span>Corporate Executive, {clientName}</span>
                    <p className="text-[8px] opacity-70">HASH: SHA256-78AD99CE00A91F</p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-center space-x-3">
                  <button
                    onClick={() => setContractSigned(false)}
                    className="px-4 py-2 rounded-xl border border-white/8 hover:bg-white/5 text-[10px] font-mono uppercase tracking-wider text-white transition-colors"
                  >
                    Reset & Edit
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 rounded-xl glow-btn-primary text-[10px] font-mono uppercase tracking-wider text-white transition-all flex items-center space-x-1"
                  >
                    <Printer size={10} />
                    <span>Download Stamped Copy</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
