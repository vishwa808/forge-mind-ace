import { Cpu, Shield, Cloud, Code2, Layers, Compass, Users, GraduationCap, Briefcase, Sparkles } from "lucide-react";

export const services = [
  {
    icon: Cpu,
    title: "Enterprise Tech Architecture",
    summary:
      "Indestructible custom software, web & mobile platforms, cloud deployment and cybersecurity engineered for corporate scale.",
    items: [
      "Custom Software Engineering",
      "Full-Stack Web & Mobile Development",
      "Cloud Deployment (AWS / Multi-cloud)",
      "Cybersecurity & Hardening",
    ],
    tech: ["React", "Next.js", "Node.js", "Python", "Java", "AWS", "Docker"],
  },
  {
    icon: Compass,
    title: "Strategic Innovation",
    summary:
      "From zero-to-one product strategy to elite UI/UX — we align technology to business outcomes with absolute precision.",
    items: [
      "UI / UX Design Systems",
      "Technology Consulting",
      "Startup Architecture & Guidance",
    ],
    tech: ["Figma", "Tailwind", "Design Tokens", "Lean Strategy"],
  },
  {
    icon: Users,
    title: "Ecosystem Development",
    summary:
      "Elite internships, the A Square Ambassador Program and end-to-end placement services that deploy day-one-ready talent.",
    items: [
      "Elite Internships",
      "A Square Ambassador Program",
      "Placement Services",
    ],
    tech: ["Mentorship", "Live Projects", "Industry Pipelines"],
  },
];

export const values = [
  { icon: Sparkles, title: "Calculated Innovation", body: "Every idea is stress-tested against real outcomes before it ships." },
  { icon: Compass, title: "Strategic Alignment", body: "Technology serves the business — never the other way around." },
  { icon: Shield, title: "Absolute Precision", body: "Zero margin for error. Quality is a non-negotiable baseline." },
  { icon: Layers, title: "Unshakeable Integrity", body: "Transparent collaboration, measured promises, kept commitments." },
];

export const projects = [
  {
    title: "AI-Driven Oral Healthcare Dashboard",
    tag: "Healthcare AI",
    body:
      "Advanced pain assessment and diagnostic UI surfacing AI-driven insights for clinicians in real time.",
    icon: Cpu,
  },
  {
    title: "Industrial Bin Inventory System",
    tag: "Manufacturing & Logistics",
    body:
      "Operational logic and tracking for high-volume industrial bin inventory across multiple plant sites.",
    icon: Cloud,
  },
  {
    title: "Dominova Placement Portal",
    tag: "Recruitment Architecture",
    body:
      "Strategic recruitment platform connecting candidates, mentors and partner companies in one pipeline.",
    icon: Briefcase,
  },
];

export const programs = [
  {
    type: "internship",
    name: "Elite Internship Program",
    icon: Code2,
    duration: "3 – 6 months",
    mode: "Hybrid · Chennai",
    summary:
      "Work on production-grade systems alongside our core engineering team. Selected interns ship real features for live clients.",
    highlights: ["Live client projects", "1:1 senior mentorship", "Performance-based stipend track"],
  },
  {
    type: "course",
    name: "Full-Stack Mastery Track",
    icon: GraduationCap,
    duration: "12 weeks",
    mode: "Online + Weekend Lab",
    summary:
      "An intensive curriculum covering React, Node.js, databases, cloud and system design — engineered to make you day-one ready.",
    highlights: ["Project-based curriculum", "Industry mentors", "Placement assistance"],
  },
  {
    type: "ambassador",
    name: "A Square Ambassador Program",
    icon: Sparkles,
    duration: "Rolling cohorts",
    mode: "Campus + Remote",
    summary:
      "An exclusive leadership program for top student talent. Ambassadors represent A Square at their campus, run tech events, and gain a direct path into our internship and placement pipeline.",
    highlights: ["Leadership credentials", "Direct hiring pipeline", "Exclusive workshops & swag"],
  },
];
