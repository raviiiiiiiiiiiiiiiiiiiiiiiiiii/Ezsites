export type PageType = 
  | "home" 
  | "about" 
  | "services" 
  | "case-studies" 
  | "products" 
  | "dashboards" 
  | "contact" 
  | "careers" 
  | "blog" 
  | "tech-stack" 
  | "industries" 
  | "proposal-system"
  | "legal";

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  slug: string;
  features: string[];
  pricing: string;
  process: string[];
  techUsed: string[];
}

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  problem: string;
  solution: string;
  techStack: string[];
  timeline: string;
  kpi: string;
  slug: string;
  results: string[];
  challenges: string;
}

export interface InternalProduct {
  id: string;
  name: string;
  description: string;
  iconName: string;
  features: string[];
  link: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ProjectEstimate {
  costEstimate: string;
  timelineWeeks: string;
  techStack: string[];
  phases: {
    name: string;
    duration: string;
    description: string;
  }[];
  architecturalSummary: string;
}

export interface Proposal {
  executiveSummary: string;
  scopeOfWork: string[];
  pricingTerms: string;
  timelineGantt: {
    task: string;
    start: string;
    end: string;
  }[];
  legalNDA: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  summary: string;
  contentMarkdown: string;
  slug: string;
}

export interface CareerOpportunity {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  experience: string;
  description: string;
  requirements: string[];
}
