const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const GITHUB = "https://github.com/ahmar-github";
const LINKEDIN = "https://www.linkedin.com/in/ahmar-mehmood-559948379/";

const projects = [
  {
    title: "Digital Skeptic — AI Cybersecurity Analyzer",
    slug: "digital-skeptic",
    description: "AI threat analyzer that detects phishing and scam patterns in emails and SMS with structured risk scores and severity alerts.",
    longDescription: "Built with Python, Django, Gemini API, and Tailwind CSS. Detects phishing and scam patterns in emails and SMS, generates structured risk scores, threat assessments, and severity alerts, and presents severity-based UI alerts connected to Django backend services.",
    techStack: "Python,Django,Gemini API,Tailwind CSS,JavaScript",
    githubUrl: GITHUB + "/digital-skeptic-ai",
    linkedinUrl: LINKEDIN,
    period: "July 2026",
    featured: true,
    category: "AI/ML",
  },
  {
    title: "Supervisor Outreach Agent — AI Multi-Agent System",
    slug: "supervisor-outreach-agent",
    description: "Led a 5-member team and built multi-agent logic for automated research supervisor discovery and ranking.",
    longDescription: "Designed Research and Ranker agents to evaluate, filter, and rank candidate supervisors. Led a 5-member team, built backend agent logic and API integration, and connected Next.js interfaces with AI workflows to display supervisor discovery and ranking results.",
    techStack: "Python,OpenAI API,AI Agents,Prompt Engineering,Next.js,JavaScript",
    githubUrl: GITHUB + "/supervisor-outreach-agent",
    linkedinUrl: LINKEDIN,
    period: "July 2026",
    featured: true,
    category: "AI/ML",
  },
  {
    title: "Employee Shift Scheduling System — Constraint Optimization",
    slug: "shift-scheduling",
    description: "Applied OR-Tools CP-SAT constraint programming to generate conflict-free employee shift schedules.",
    longDescription: "Built REST APIs with Python, Django, FastAPI, and SQL to assign shifts based on employee availability, rules, and constraints. Implemented Google OR-Tools CP-SAT optimization to generate conflict-free schedules while handling working-hour, availability, and shift constraints, and connected user-facing schedule views with backend APIs.",
    techStack: "Python,Django,FastAPI,Google OR-Tools CP-SAT,SQL,REST APIs",
    githubUrl: GITHUB + "/Smart-Planner",
    linkedinUrl: LINKEDIN,
    period: "Dec 2025",
    featured: true,
    category: "Backend",
  },
  {
    title: "API Performance Analyzer",
    slug: "api-performance-analyzer",
    description: "Asynchronous API testing and metrics tool to analyze latency and performance bottlenecks.",
    longDescription: "Built an asynchronous HTTP benchmarking and visualization tool in Python to send concurrent API requests, measure response times, and identify slow endpoints. Visualized response metrics including latency and throughput to guide backend performance improvements.",
    techStack: "Python,Asynchronous HTTP,Data Visualization,Performance Testing",
    githubUrl: GITHUB + "/API-analyser",
    linkedinUrl: LINKEDIN,
    period: "Feb 2026",
    category: "Backend",
  },
  {
    title: "LocalHands — On-Demand Service Marketplace",
    slug: "localhands",
    description: "Full-stack marketplace connecting customers with local service professionals through bookings, live chat, and reviews.",
    longDescription: "Developed a full-stack service marketplace with Django, SQLite, HTML, CSS, Bootstrap, and JavaScript. Built backend logic and SQLite database models for service matching, bookings, live chat, and reviews, connected backend workflows with customer and service-provider features, and built responsive customer-facing interfaces.",
    techStack: "Django,Python,SQLite,HTML,CSS,Bootstrap,JavaScript",
    githubUrl: GITHUB + "/Django-Localhands",
    linkedinUrl: LINKEDIN,
    period: "May 2026",
    featured: true,
    category: "Full Stack",
  },
  {
    title: "Smart Vision Aid — AI-Based Assistive System",
    slug: "smart-vision-aid",
    description: "Real-time computer vision and AI modules for object detection, OCR text/currency recognition, and GPS guidance.",
    longDescription: "Final Year Project. Built real-time computer vision and AI modules using Python, YOLOv8, OpenCV, OCR, GPS, Arduino, and Bluetooth for object detection, OCR text and currency recognition, and GPS navigation. Integrated ultrasonic sensors and alert pipelines to deliver voice, audio, and vibration navigation feedback.",
    techStack: "Python,YOLOv8,OpenCV,OCR,GPS,Arduino,Bluetooth",
    githubUrl: "https://github.com/ahmar-github/Smart-Vision-Aid",
    linkedinUrl: LINKEDIN,
    period: "Jan 2026 – Aug 2026",
    featured: true,
    category: "Computer Vision",
  },
  {
    title: "ArchGuard AI — Native.builder Hackathon",
    slug: "archguard-ai",
    description: "6-agent AI system analyzing codebases for architecture, security, performance, and quality.",
    longDescription: "Built a 6-agent AI system with Python, multi-agent architecture, and Featherless AI API analyzing codebases for architecture, security, performance, and quality. Aggregated agent findings into prioritized reports to speed up code reviews.",
    techStack: "Python,Multi-Agent Architecture (6 Agents),Featherless AI API",
    githubUrl: GITHUB,
    linkedinUrl: LINKEDIN,
    certificateUrl: "/certificates/archguard-ai.html",
    period: "Aug 2026",
    category: "Hackathon",
  },
  {
    title: "AI Support Triage Agent — HackerRank Orchestrate Hackathon",
    slug: "ai-support-triage",
    description: "AI triage pipeline for ticket classification, TF-IDF documentation retrieval, and escalation routing.",
    longDescription: "Built an AI triage pipeline with Python 3.11, Groq API, Llama 3.1, TF-IDF retrieval, and prompt-injection detection. Implemented ticket intake, documentation retrieval, classification, escalation routing, prompt-injection checks, and context-aware responses.",
    techStack: "Python 3.11,Groq API,Llama 3.1,TF-IDF Retrieval,Prompt-Injection Detection",
    githubUrl: GITHUB,
    linkedinUrl: LINKEDIN,
    certificateUrl: "/certificates/ai-support-triage.html",
    period: "May 2026",
    category: "Hackathon",
  },
];

async function main() {
  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }
  console.log("Seeded " + projects.length + " projects with exact GitHub repo and LinkedIn links.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
