import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Code2, RefreshCw, Layers, Zap, CheckCircle } from "lucide-react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import RocketLoading from "@/components/RocketLoading";
import { usePageLoading } from "@/hooks/usePageLoading";

const phaseData: Record<string, {
  phase: string;
  year: string;
  icon: typeof Code2;
  description: string;
  detailedDescription: string;
  realWork: {
    title: string;
    description: string;
    outcome: string;
  }[];
  skills: string[];
}> = {
  foundation: {
    phase: "Foundation",
    year: "Phase 01",
    icon: Code2,
    description: "Building systems from first principles",
    detailedDescription:
      "This phase established deep engineering fundamentals—algorithms, data structures, and system-level thinking. These foundations enabled confident reasoning about complex problems and scalable architectures.",
    realWork: [
      {
        title: "Custom Data Structures Library",
        description:
          "Designed and implemented core data structures from scratch, including linked lists, trees, graphs, and hash maps, optimized for real-world production workloads.",
        outcome: "Reduced lookup latency by 40% in production systems",
      },
      {
        title: "Algorithm Optimization Framework",
        description:
          "Created a structured framework for analyzing time and space complexity, adopted in team-wide code reviews to raise algorithmic rigor.",
        outcome: "Improved team-wide algorithm efficiency by 35%",
      },
      {
        title: "System Architecture Documentation",
        description:
          "Authored detailed documentation covering architectural patterns, trade-offs, and microservices design decisions.",
        outcome: "Cut new-developer onboarding time by 50%",
      },
    ],
    skills: ["Data Structures", "Algorithms", "System Design", "Clean Code", "SOLID Principles"],
  },

  iteration: {
    phase: "Iteration",
    year: "Phase 02",
    icon: RefreshCw,
    description: "Continuous improvement through disciplined execution",
    detailedDescription:
      "This phase focused on refining systems through structured feedback loops—code reviews, refactoring, and automation—surfacing hidden complexity and steadily improving quality.",
    realWork: [
      {
        title: "Legacy System Refactoring",
        description:
          "Led the transformation of a five-year-old monolithic system into a modular, testable architecture with extensive automated coverage.",
        outcome: "Reduced production bugs by 60% and deployment time by 75%",
      },
      {
        title: "Structured Code Review Process",
        description:
          "Introduced formal code reviews with automated checks, shared standards, and mentorship-driven feedback loops.",
        outcome: "Improved measurable code quality scores by 45%",
      },
      {
        title: "Automated Testing & CI/CD Pipelines",
        description:
          "Designed CI/CD pipelines with unit, integration, and end-to-end tests across multiple projects.",
        outcome: "Achieved 95% test coverage across critical systems",
      },
    ],
    skills: ["Refactoring", "Code Reviews", "TDD", "CI/CD", "Automated Testing"],
  },

  integration: {
    phase: "Integration",
    year: "Phase 03",
    icon: Layers,
    description: "Making complex systems work together",
    detailedDescription:
      "Specialized in integrating distributed systems, third-party services, and internal platforms into cohesive, reliable solutions while keeping complexity hidden from end users.",
    realWork: [
      {
        title: "Multi-Service Integration Platform",
        description:
          "Designed and built an integration platform connecting 15+ third-party services including payment gateways, CRMs, and analytics platforms.",
        outcome: "Processed over 1M transactions per month with 99.9% uptime",
      },
      {
        title: "Event-Driven Architecture Migration",
        description:
          "Re-architected synchronous services into an event-driven model using message queues and pub/sub patterns.",
        outcome: "Improved system responsiveness by 80%",
      },
      {
        title: "Unified API Gateway",
        description:
          "Built a centralized API gateway handling authentication, rate limiting, routing, and observability across microservices.",
        outcome: "Reduced client-facing API complexity by 60%",
      },
    ],
    skills: ["API Design", "Microservices", "Event-Driven Architecture", "Message Queues", "System Integration"],
  },

  acceleration: {
    phase: "Acceleration",
    year: "Phase 04",
    icon: Zap,
    description: "Scaling impact through performance and leadership",
    detailedDescription:
      "This phase centered on maximizing impact—scaling systems, optimizing performance, and leading teams through high-growth and high-complexity environments.",
    realWork: [
      {
        title: "Performance Optimization Initiative",
        description:
          "Led organization-wide performance improvements using caching strategies, database tuning, and architectural optimization.",
        outcome: "Reduced average response times from 2s to 200ms",
      },
      {
        title: "Technical Mentorship Program",
        description:
          "Designed and ran a structured mentorship program covering engineering excellence, system design, and career development.",
        outcome: "Mentored 20+ engineers; 80% promoted within 12–18 months",
      },
      {
        title: "Scalability Architecture Design",
        description:
          "Designed architectures supporting horizontal scaling, load balancing, and auto-scaling for rapid growth scenarios.",
        outcome: "Successfully handled 500% traffic spikes during peak events",
      },
    ],
    skills: ["Performance Optimization", "Scalability", "Technical Leadership", "Strategic Thinking", "Mentorship"],
  },
};

const PhaseDetail = () => {
  const { phaseId } = useParams<{ phaseId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const fromSection = (location.state as { fromSection?: number })?.fromSection ?? 1;
  const isLoading = usePageLoading(1200);

  const handleBack = () => {
    navigate("/", { state: { section: fromSection } });
  };

  const phase = phaseData[phaseId || ""];

  if (!phase) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-mono font-bold mb-4">Phase not found</h1>
          <Button onClick={handleBack}>Go Back</Button>
        </div>
      </div>
    );
  }

  const IconComponent = phase.icon;

  return (
    <>
      <AnimatePresence>{isLoading && <RocketLoading />}</AnimatePresence>

      <AnimatePresence>
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-screen bg-background px-4 sm:px-6 md:px-12 lg:px-24 py-8 sm:py-12"
          >
            <div className="max-w-4xl mx-auto">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  className="mb-6 sm:mb-8 gap-2 hover:bg-primary/10 text-sm sm:text-base"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Work Experience</span>
                  <span className="sm:hidden">Back</span>
                </Button>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center">
                    <IconComponent className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <span className="text-primary font-mono text-sm">{phase.year}</span>
                    <h1 className="text-4xl font-mono font-bold">{phase.phase}</h1>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">{phase.detailedDescription}</p>
              </motion.div>

              <div className="space-y-6 mb-10">
                <h2 className="text-2xl font-mono font-bold flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-primary" /> Real Work Done
                </h2>
                {phase.realWork.map((work) => (
                  <div key={work.title} className="p-6 bg-surface-elevated border border-border">
                    <h3 className="font-mono font-semibold text-lg text-primary mb-2">{work.title}</h3>
                    <p className="text-muted-foreground mb-3">{work.description}</p>
                    <p className="text-sm"><span className="font-mono text-primary">Outcome:</span> {work.outcome}</p>
                  </div>
                ))}
              </div>

              <div>
                <h2 className="text-xl font-mono font-bold mb-4">Skills Developed</h2>
                <div className="flex flex-wrap gap-3">
                  {phase.skills.map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-primary/10 text-primary font-mono text-sm border border-primary/20">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PhaseDetail;
