import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookOpen, CheckCircle } from "lucide-react";

const SYLLABUS_MODULES = [
  {
    week: "Weeks 1–3",
    title: "Core Architecture & Modern Frontend Mechanics",
    topics: [
      "TypeScript Strict Mode & Modern Design Tokens",
      "React 18 Concurrent Rendering & State Management Patterns",
      "Tailwind CSS Layout Engine & Responsive Glassmorphism",
      "Performance Profiling, Bundle Optimization & CLS Prevention",
    ],
  },
  {
    week: "Weeks 4–6",
    title: "Backend Engineering, APIs & Database Security",
    topics: [
      "Node.js Runtime & RESTful / GraphQL API Design",
      "PostgreSQL Relational Design, Indexes & Query Tuning",
      "Supabase Row Level Security (RLS) & Role-Based Access Control",
      "Authentication Protocols: OAuth 2.0, JWT Hygiene & MFA",
    ],
  },
  {
    week: "Weeks 7–9",
    title: "Cloud Deployment, CI/CD & System Resilience",
    topics: [
      "AWS Infrastructure / Multi-Cloud Serverless Pipelines",
      "Docker Containerization & Infrastructure as Code",
      "SOC 2 & ISO 27001 Security Hardening Guidelines",
      "Error Boundaries, Monitoring, Logging & Telemetry",
    ],
  },
  {
    week: "Weeks 10–12",
    title: "Production Capstone & Corporate Deployment",
    topics: [
      "Building & Deploying a Live Client Platform Feature",
      "Code Reviews with Senior Architects & Refactoring Sprints",
      "Enterprise Interview Preparation & Technical Mock Evaluations",
      "Direct Recruitment Pipeline Submission to Partner Firms",
    ],
  },
];

export const SyllabusAccordion = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b border-border/60 pb-3">
        <BookOpen className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-foreground">Detailed Curriculum Syllabus</h3>
      </div>

      <Accordion type="single" collapsible className="w-full space-y-2">
        {SYLLABUS_MODULES.map((mod, index) => (
          <AccordionItem key={mod.week} value={`item-${index}`} className="border border-border/60 bg-surface/30 px-4">
            <AccordionTrigger className="hover:no-underline py-4">
              <div className="flex items-center gap-3 text-left">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
                  {mod.week}
                </span>
                <span className="text-sm font-medium text-foreground">{mod.title}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-4 pt-1 text-xs text-muted-foreground">
              <ul className="grid gap-2 sm:grid-cols-2">
                {mod.topics.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-foreground/85">
                    <CheckCircle className="mt-0.5 h-3.5 w-3.5 text-primary shrink-0" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};