import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Code2, Layers, Database, Wrench, Radar, Compass, Radio, Sparkles,
  Satellite, Github, Linkedin, Mail, Download, MapPin, Phone,
  ArrowUp, MessageCircle, ExternalLink, Wallet, Activity, Trophy,
} from "lucide-react";

/* ============================================================
   TOKENS — near-black navy ground, one electric-blue accent
   family (a deep signal blue paired with a lighter cyan-blue
   for glow/gradient), nothing else competing for attention.
============================================================ */
const T = {
  bg: "#03050c",
  bgAlt: "#070a16",
  bgCard: "#0a0f1f",
  bgPanel: "#0d1326",
  ink: "#eef1fb",
  accent: "#3d6dff",
  accent2: "#5ee1ff",
  accentSoft: "rgba(61,109,255,0.12)",
  line: "rgba(238,241,251,0.08)",
  lineStrong: "rgba(238,241,251,0.18)",
  textMuted: "#8b93b5",
  textFaint: "#454d70",
  navBg: "rgba(3,5,12,0.82)",
};

const FONT_DISPLAY = "'Sora',sans-serif";
const FONT_BODY = "'Manrope',sans-serif";
const FONT_MONO = "'JetBrains Mono',monospace";

/* ============================================================
   DATA
============================================================ */
const DATA = {
  first: "Gonella Siva Sai",
  last: "Surya Prakash",
  role: "Software Developer & AI Enthusiast",
  tagline: "CSE Undergrad at PES University, Bengaluru — building intelligent systems for the real world.",
  bio: "I'm a final-year Computer Science Engineering student at PES University with a strong grip on full-stack development, distributed systems, and AI-powered applications. My curiosity about how software works under the hood has driven me to build everything from real-time network tools to cloud-native analytics dashboards.",
  bio2: "I thrive in fast-paced collaborative environments — hackathons, research labs, and open-source projects. I'm currently preparing for campus placements and actively applying to software engineering internships, looking to ship meaningful products and grow alongside talented engineers.",
  email: "gonellasurya2005@gmail.com",
  phone: "+91 9880410689",
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/GSuryaP",
  linkedin: "https://linkedin.com/in/g-s-s-surya-prakash/",
  resume: "/Gonella_Resume.pdf",

  experiences: [
    {
      role: "B.Tech — Computer Science & Engineering", org: "PES University, Bengaluru",
      period: "2023 – Present", badge: "Education", status: "In Progress",
      bullets: [
        "Maintaining a CGPA of 8.53 through my 6th semester, currently in my 7th semester.",
        "Awarded the Prof. CNR Scholarship for the 1st, 3rd, and 4th semesters — given to the top 20% of students.",
        "Active member of multiple technical and cultural clubs, contributing to hackathons and collaborative engineering projects.",
      ],
      tags: ["React", "Node.js", "Express", "MongoDB", "JavaScript", "Git", "AWS"],
    },
    {
    role: "Teaching Assistant — Computer Networks", org: "PES University",
    period: "Jan 2026 – May 2026", badge: "Teaching", status: "Completed",
    bullets: [
      "Assisted faculty in delivering the Computer Networks course, conducting viva sessions and grading assignments.",
      "Served as primary point of contact between students and faculty, coordinating classroom and lab sessions.",
    ],
    tags: [],
    },
    {
      role: "Research Intern", org: "Center of Computer Networks & CyberSecurity (CCNCS)",
      period: "Jun 2025 – Jul 2025", badge: "Internship", status: "Completed",
      bullets: [
        "Designed and built an intelligent SDN management system integrating the ONOS distributed controller cluster with Mininet and a RASA-powered conversational AI.",
        "Implemented real-time network monitoring, automated flow control, and fault detection via REST APIs with a live visualization dashboard for operator insights.",
      ],
      tags: ["SDN", "RASA", "ONOS", "Mininet", "Atomix", "Python", "REST APIs"],
    },
    {
      role: "Logistics Head", org: "Equinox – The Space Club, PESU ECC",
      period: "May 2025 – Present", badge: "Club Lead", status: "Completed",
      bullets: [
        "Oversee end-to-end event planning for workshops, hackathons, and club activities — managing schedules, resources, and cross-functional teams.",
        "Ensure smooth logistical execution for all club-wide events, coordinating with sponsors, venues, and internal teams.",
      ],
      tags: [],
    },
    {
      role: "Social Media & Content Creator Head", org: "Equinox – The Space Club, PESU ECC",
      period: "Sep 2024 – May 2025", badge: "Club Lead", status: "Completed",
      bullets: [
        "Led digital outreach across Instagram and LinkedIn — designed visual content, managed campaigns, and grew community engagement around space-tech events.",
      ],
      tags: [],
    },
  ],

  projects: [
    {
      title: "RASA-Driven SDN Management Tool",
      desc: "A conversational AI system for real-time monitoring, health checks, and fault detection of distributed SDN controllers. Integrates ONOS REST APIs with RASA NLU and Mininet network simulation for automated flow queries and troubleshooting.",
      icon: <Radar size={18} />, tags: ["ONOS", "Atomix", "Mininet", "RASA", "Python", "REST APIs"],
      repo: "https://github.com/GSuryaP/Distributed-SDN-RASA-Chatbot", status: "Completed",
    },
    {
      title: "Offline RAG AI Assistant",
      desc: "A fully offline Retrieval-Augmented Generation (RAG) AI assistant that combines FAISS vector search, Sentence Transformers, and FLAN-T5 to answer user queries using Wikipedia-based knowledge without relying on external APIs. Built with FastAPI and a chat-style web interface, it delivers fast, CPU-friendly semantic retrieval and local language generation.",
      icon: <Database size={18} />, tags: ["FastAPI", "FAISS", "FLAN-T5", "Sentence Transformers", "Transformers", "RAG"],
      repo: "https://github.com/GSuryaP/offline-rag-ai-assistant",
      status: "Completed",
    },
    {
      title: "Personal Expense Tracker System",
      desc: "A full-stack expense management application built with Spring Boot following the MVC architecture, featuring secure multi-user authentication, role-based access control, expense analytics, and admin management. It supports CRUD operations, interactive charts, user-specific expense isolation, and seamless migration from H2 to MySQL.",
      icon: <Wallet size={18} />, tags: ["Spring Boot", "Spring Security", "Thymeleaf", "Hibernate", "MySQL", "H2"],
      repo: "https://github.com/GSuryaP/Multi-User-Smart-Finance-Management-System",
      status: "Completed",
    },
    {
      title: "DevPulse",
      desc: "A real-time developer intelligence dashboard built with React and Vite that aggregates live data from the GitHub and Hacker News APIs to visualize trending repositories, programming language insights, developer news, and API usage. It features interactive charts, bookmarking, smart filtering, and a responsive dark-themed interface powered by TanStack Query.",
      icon: <Activity size={18} />, tags: ["React", "Vite", "TanStack Query", "GitHub API", "Hacker News API", "Recharts"],
      repo: "https://github.com/GSuryaP/devpulse",
      status: "Completed",
    },
    {
      title: "Distributed Image Processing Pipeline",
      desc: "Apache Kafka-based distributed system with a FastAPI master node and multiple PIL worker nodes. Handles tile splitting, parallel processing, result aggregation, and final image reconstruction — with a live heartbeat monitoring dashboard.",
      icon: <Layers size={18} />, tags: ["Apache Kafka", "FastAPI", "Python", "Pillow", "Docker"],
      repo: "https://github.com/GSuryaP/Distributed-Image-Processing-Pipeline", status: "Completed",
    },
    {
      title: "GitHub Repository Tracker",
      desc: "Interactive analytics dashboard for tracking GitHub repos, commits, and issues in real time. Features live search, an animated overview, and stats, powered by a Node.js backend and Python sync script.",
      icon: <Compass size={18} />, tags: ["HTML", "CSS", "JavaScript", "Node.js", "Python", "GitHub API"],
      repo: "https://github.com/GSuryaP/Github-Repository-Tracker", status: "Completed",
    },
    {
      title: "Personal Finance Analytics Dashboard",
      desc: "FinTech React dashboard for real-time personal transaction management. Full CRUD operations, dynamic Recharts visualizations (line & pie), dark/light mode, real-time search, and auto-calculated savings rate metrics.",
      icon: <Radio size={18} />, tags: ["React", "Vite", "Tailwind CSS", "Recharts", "JavaScript"],
      repo: "https://github.com/GSuryaP/Personal-Finance-Dashboard", status: "Completed",
    },
    {
      title: "AdaptiveLearn AI",
      desc: "AWS-powered teacher analytics dashboard. Ingests student CSVs from S3 via Python Lambda, uses Amazon Bedrock (Titan LLM) to generate insights, and surfaces weak topics and struggling students through a clean HTML frontend — zero server cost.",
      icon: <Sparkles size={18} />, tags: ["AWS S3", "Lambda", "Amazon Bedrock", "Python", "HTML"],
      repo: "https://github.com/GSuryaP/AdaptiveLearn-AI", status: "Completed",
    },
  ],
};

/* Skills — plain names only, no proficiency percentages */
const SKILL_CATEGORIES = [
  {
    label: "Languages", icon: <Code2 size={18} />, sub: "Core instruction sets",
    skills: ["Python", "JavaScript", "C++", "C"],
  },
  {
    label: "Frontend", icon: <Layers size={18} />, sub: "Interface layer",
    skills: ["React", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    label: "Backend & Data", icon: <Database size={18} />, sub: "Server & storage",
    skills: ["Node.js", "Express", "MongoDB", "MySQL", "Firebase"],
  },
  {
    label: "Tooling", icon: <Wrench size={18} />, sub: "Ground support",
    skills: ["Git", "GitHub"],
  },
  {
    label: "Networking & SDN", icon: <Radar size={18} />, sub: "Controllers & simulation",
    skills: ["SDN", "RASA", "ONOS", "Mininet", "Atomix"],
  },
  {
    label: "Cloud & DevOps", icon: <Satellite size={18} />, sub: "Infra & deployment",
    skills: ["AWS", "AWS Lambda", "Amazon Bedrock", "Docker"],
  },
  {
    label: "APIs & Backend Services", icon: <Compass size={18} />, sub: "Services & messaging",
    skills: ["Apache Kafka", "FastAPI", "REST APIs", "Pillow"],
  },
  {
    label: "Data & Tools", icon: <Sparkles size={18} />, sub: "Visualization & utilities",
    skills: ["Recharts", "Vite", "GitHub API", "JSON", "Tkinter", "OpenWeatherMap API"],
  },
];

/* Hackathons — company / community hackathons participated in */
const HACKATHONS = [
  {
    name: "Deloitte Capstone Program",
    org: "Deloitte",
    period: "2026 - Ongoing",
    role: "Participant",
    desc: "Participated in Deloitte's Capstone Program, collaborating on an industry-oriented solution that addressed real-world business challenges using technology, analytical thinking, and structured problem-solving.",
    tags: ["Problem Solving", "Teamwork", "Business Innovation"],
  },
  {
    name: "Flipkart GridLock 2.0",
    org: "Flipkart",
    period: "2026 - Ongoing",
    role: "Finalist — Round 2 off 3 (Results Awaited)",
    desc: "Developed an AI-powered traffic intelligence solution to identify congestion hotspots, analyze traffic patterns, and generate actionable insights using computer vision, data analytics, and machine learning as part of Flipkart GridLock 2.0.",
    tags: ["AI", "Machine Learning", "Computer Vision"],
  },
  {
    name: "Epsilon TeXpedition",
    org: "Epsilon",
    period: "2026",
    role: "Participant",
    desc: "Participated in Epsilon's TeXpedition hackathon, collaborating with a team to design and develop an innovative technology solution for a real-world challenge within a limited timeframe, emphasizing creativity, rapid prototyping, and impactful problem-solving.",
    tags: ["Innovation", "Rapid Prototyping", "Teamwork"],
  },
];

const NAV_ITEMS = ["Home", "About", "Skills", "Experience", "Projects", "Hackathons", "Contact"];

/* ============================================================
   REVEAL — simple fade + slide-up on scroll into view.
============================================================ */
function useReveal(threshold = 0.16) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const Reveal = ({ children, delay = 0, className, style }) => {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(24px)",
        transition: `opacity .5s ease ${delay}s, transform .5s ease ${delay}s`,
        willChange: "transform, opacity",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ============================================================
   TELEMETRY COUNTER
============================================================ */
const Counter = ({ to, suffix = "", label }) => {
  const [val, setVal] = useState("0");
  const { ref, visible } = useReveal();
  useEffect(() => {
    if (!visible) return;
    const end = parseFloat(to);
    const dur = 1200;
    const run = (ts, t0) => {
      const p = Math.min((ts - t0) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setVal(to.includes(".") ? (end * e).toFixed(2) : String(Math.floor(end * e)));
      if (p < 1) requestAnimationFrame((t) => run(t, t0));
    };
    requestAnimationFrame((t) => run(t, t));
  }, [visible, to]);
  return (
    <div ref={ref} style={{ textAlign: "center", padding: "32px 16px", background: T.bgCard, border: `1px solid ${T.line}` }}>
      <div style={{ fontSize: "clamp(30px,4vw,44px)", fontWeight: 700, lineHeight: 1, marginBottom: 10, fontFamily: FONT_DISPLAY, color: T.ink }}>
        {val}<span style={{ fontSize: "0.6em", color: T.accent2 }}>{suffix}</span>
      </div>
      <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.16em", color: T.textFaint, fontFamily: FONT_MONO }}>{label}</div>
    </div>
  );
};

/* ============================================================
   SKILL CHIP — plain name badge, no bar, no percentage.
============================================================ */
const SkillChip = ({ name, delay }) => {
  const { ref, visible } = useReveal();
  return (
    <span
      ref={ref}
      style={{
        display: "inline-flex", alignItems: "center",
        padding: "10px 16px",
        fontSize: 14, fontWeight: 600, color: T.ink,
        fontFamily: FONT_BODY,
        border: `1px solid ${T.line}`, background: T.bgAlt,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(10px)",
        transition: `opacity .4s ease ${delay}s, transform .4s ease ${delay}s`,
      }}
    >
      {name}
    </span>
  );
};

const SkillPanel = ({ cat, index }) => (
  <Reveal delay={index * 0.08} style={{ height: "100%" }}>
    <div style={{ height: "100%", border: `1px solid ${T.line}`, background: T.bgPanel, display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 22px", borderBottom: `1px solid ${T.line}`, background: T.bgAlt }}>
        <div style={{ width: 44, height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", color: T.accent2, background: T.accentSoft, border: `1px solid ${T.accent}44` }}>{cat.icon}</div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: T.ink, fontFamily: FONT_DISPLAY }}>{cat.label}</div>
          <div style={{ fontSize: 11, color: T.textFaint, fontFamily: FONT_MONO, letterSpacing: "0.08em" }}>{cat.sub}</div>
        </div>
      </div>
      <div style={{ padding: 22, display: "flex", flexWrap: "wrap", gap: 10, flex: 1, alignContent: "flex-start" }}>
        {cat.skills.map((s, i) => <SkillChip key={s} name={s} delay={i * 0.04} />)}
      </div>
    </div>
  </Reveal>
);

/* ============================================================
   LOG CARD — experience / education entry
============================================================ */
const LogCard = ({ exp, index, isLast }) => {
  const [open, setOpen] = useState(index === 0);
  const statusColor = exp.status === "Active" || exp.status === "In Progress" ? T.accent2 : T.accent;
  return (
    <Reveal delay={index * 0.06}>
      <div style={{ display: "flex", gap: 22 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 26 }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: statusColor, boxShadow: `0 0 12px ${statusColor}aa`, flexShrink: 0 }} />
          {!isLast && <span style={{ width: 1, flex: 1, background: T.lineStrong, marginTop: 6 }} />}
        </div>
        <div style={{ flex: 1, border: `1px solid ${T.line}`, background: T.bgCard, marginBottom: 22 }}>
          <button onClick={() => setOpen((o) => !o)} style={{ width: "100%", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 18, padding: "22px 26px", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 6 }}>
                <span style={{ fontSize: 18, fontWeight: 700, color: T.ink, fontFamily: FONT_DISPLAY }}>{exp.role}</span>
                <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 10px", background: T.accentSoft, color: T.accent2, border: `1px solid ${T.accent}55`, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: FONT_MONO }}>{exp.badge}</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 600, color: T.textMuted, marginBottom: 3, fontFamily: FONT_BODY }}>{exp.org}</div>
              <div style={{ fontSize: 12.5, color: T.textFaint, fontFamily: FONT_MONO, letterSpacing: "0.03em" }}>{exp.period} · <span style={{ color: statusColor }}>{exp.status}</span></div>
            </div>
            <div style={{ fontSize: 22, color: T.textFaint, flexShrink: 0, transition: "transform .3s", transform: open ? "rotate(45deg)" : "none", fontFamily: "monospace" }}>+</div>
          </button>
          {open && (
            <div style={{ padding: "0 26px 26px", borderTop: `1px solid ${T.line}` }}>
              <div style={{ paddingTop: 18 }}>
                {exp.bullets.map((b, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                    <span style={{ color: T.accent2, flexShrink: 0, fontFamily: "monospace", fontSize: 15, marginTop: 2 }}>›</span>
                    <p style={{ fontSize: 14.5, color: T.textMuted, lineHeight: 1.75, fontFamily: FONT_BODY }}>{b}</p>
                  </div>
                ))}
                {exp.tags.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16, paddingTop: 16, borderTop: `1px solid ${T.line}` }}>
                    {exp.tags.map((t) => <span key={t} style={{ fontSize: 11.5, fontWeight: 600, padding: "4px 11px", background: T.bgAlt, border: `1px solid ${T.line}`, color: T.textMuted, fontFamily: FONT_MONO, letterSpacing: "0.03em" }}>{t}</span>)}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
};

/* ============================================================
   PROJECT CARD
============================================================ */
const ProjectCard = ({ proj, index }) => {
  const [hov, setHov] = useState(false);
  return (
    <Reveal delay={index * 0.06} style={{ height: "100%" }}>
      <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
        height: "100%", display: "flex", flexDirection: "column",
        border: `1px solid ${hov ? T.accent : T.line}`, background: T.bgCard,
        transition: "border-color .2s, transform .2s, box-shadow .2s",
        transform: hov ? "translateY(-4px)" : "none",
        boxShadow: hov ? `0 16px 32px -16px ${T.accent}55` : "none",
      }}>
        <div style={{ padding: "13px 20px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${T.line}`, background: T.bgAlt }}>
          <span style={{ color: T.accent2, display: "flex" }}>{proj.icon}</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: T.accent2, fontFamily: FONT_MONO, letterSpacing: "0.1em", textTransform: "uppercase" }}>{proj.status}</span>
          {proj.repo && (
            <a href={proj.repo} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} style={{ marginLeft: "auto", color: hov ? T.accent2 : T.textFaint, display: "flex", alignItems: "center", transition: "color .2s" }}>
              <Github size={16} />
            </a>
          )}
        </div>
        <div style={{ padding: "22px 24px 26px", flex: 1, display: "flex", flexDirection: "column" }}>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: T.ink, fontFamily: FONT_DISPLAY, lineHeight: 1.3, marginBottom: 12 }}>{proj.title}</h3>
          <p style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.75, flex: 1, marginBottom: 18, fontFamily: FONT_BODY }}>{proj.desc}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {proj.tags.map((t) => <span key={t} style={{ fontSize: 11.5, fontWeight: 600, padding: "4px 11px", background: T.bgAlt, border: `1px solid ${T.line}`, color: T.textMuted, fontFamily: FONT_MONO, letterSpacing: "0.03em" }}>{t}</span>)}
          </div>
        </div>
      </div>
    </Reveal>
  );
};

/* ============================================================
   HACKATHON CARD
============================================================ */
const HackathonCard = ({ hack, index }) => (
  <Reveal delay={index * 0.06} style={{ height: "100%" }}>
    <div style={{
      height: "100%", border: `1px solid ${T.line}`, background: T.bgCard,
      padding: "24px 26px", display: "flex", flexDirection: "column", gap: 10,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ color: T.accent2, display: "flex" }}><Trophy size={19} /></span>
          <h3 style={{ fontSize: 18, fontWeight: 700, color: T.ink, fontFamily: FONT_DISPLAY }}>{hack.name}</h3>
        </div>
        <span style={{ fontSize: 11, fontWeight: 700, color: T.accent2, fontFamily: FONT_MONO, letterSpacing: "0.08em", textTransform: "uppercase", flexShrink: 0 }}>{hack.period}</span>
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: T.textMuted, fontFamily: FONT_BODY }}>{hack.org} · {hack.role}</div>
      {hack.desc && <p style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.7, fontFamily: FONT_BODY, marginTop: 4 }}>{hack.desc}</p>}
      {hack.tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 }}>
          {hack.tags.map((t) => <span key={t} style={{ fontSize: 11.5, fontWeight: 600, padding: "4px 11px", background: T.bgAlt, border: `1px solid ${T.line}`, color: T.textMuted, fontFamily: FONT_MONO }}>{t}</span>)}
        </div>
      )}
    </div>
  </Reveal>
);

/* ============================================================
   MISC UI
============================================================ */
const STitle = ({ eyebrow, title, sub, style }) => (
  <Reveal style={{ marginBottom: 56, ...style }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
      <span style={{ fontSize: 12, fontWeight: 700, color: T.accent2, letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: FONT_MONO }}>{eyebrow}</span>
      <div style={{ flex: 1, height: 1, background: T.line }} />
    </div>
    <h2 style={{ fontSize: "clamp(32px,4.6vw,52px)", fontWeight: 700, color: T.ink, lineHeight: 1.1, letterSpacing: "-0.01em", fontFamily: FONT_DISPLAY }}>{title}</h2>
    {sub && <p style={{ fontSize: 15.5, color: T.textMuted, marginTop: 14, maxWidth: 600, lineHeight: 1.75, fontFamily: FONT_BODY }}>{sub}</p>}
  </Reveal>
);

const NavLink = ({ href, label, active }) => (
  <a href={href} style={{
    fontSize: 12.5, fontWeight: 600, padding: "7px 15px",
    color: active ? T.accent2 : T.textMuted,
    borderBottom: active ? `2px solid ${T.accent2}` : "2px solid transparent",
    letterSpacing: "0.08em", textTransform: "uppercase",
    fontFamily: FONT_MONO, textDecoration: "none",
    transition: "color .2s, border-color .2s",
  }}>{label}</a>
);

const ContactRow = ({ icon, label, val, href, isAccent }) => {
  const hasLink = !!href;
  const Tag = hasLink ? "a" : "div";
  const linkProps = hasLink ? { href, target: href.startsWith("mailto") || href.startsWith("tel") ? undefined : "_blank", rel: "noreferrer" } : {};
  return (
    <Tag {...linkProps} style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 18px", border: `1px solid ${T.line}`, background: T.bgCard, textDecoration: "none" }}>
      <div style={{ width: 40, height: 40, flexShrink: 0, background: T.accentSoft, border: `1px solid ${T.accent}33`, display: "flex", alignItems: "center", justifyContent: "center", color: T.accent2 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 10.5, color: T.textFaint, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 3, fontFamily: FONT_MONO }}>{label}</div>
        <div style={{ fontSize: 14.5, fontWeight: 600, color: isAccent ? T.accent2 : T.ink, fontFamily: FONT_BODY }}>{val}</div>
      </div>
    </Tag>
  );
};

const SocialBtn = ({ label, href, icon, download }) => {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noreferrer" download={download || undefined}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        padding: "13px", fontWeight: 700, fontSize: 12.5,
        border: `1px solid ${hov ? T.accent : T.line}`, background: T.bgCard, color: hov ? T.accent2 : T.ink,
        fontFamily: FONT_MONO, letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none",
        transition: "border-color .2s, color .2s",
      }}>{icon} {label}</a>
  );
};

const HeroBtn = ({ href, primary, children }) => {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      display: "inline-flex", alignItems: "center", gap: 10, padding: "17px 34px", textDecoration: "none",
      ...(primary
        ? { background: `linear-gradient(90deg, ${T.accent}, ${T.accent2})`, color: "#03050c", boxShadow: hov ? `0 0 40px ${T.accent}88` : "0 0 0px transparent" }
        : { border: `1px solid ${hov ? T.accent2 : T.lineStrong}`, background: "transparent", color: hov ? T.accent2 : T.ink }),
      fontWeight: 700, fontSize: 13.5, letterSpacing: "0.08em", fontFamily: FONT_MONO, textTransform: "uppercase",
      transition: "box-shadow .2s, border-color .2s, color .2s",
    }}>{children}</a>
  );
};

const WABtn = () => (
  <a href="https://wa.me/919880410689?text=Hi%20Surya!%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect." target="_blank" rel="noopener noreferrer"
    style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 9, background: `linear-gradient(90deg,${T.accent},${T.accent2})`, color: "#03050c", fontWeight: 700, fontSize: 13.5, padding: "15px 22px", letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none", fontFamily: FONT_MONO }}>
    <MessageCircle size={16} /> Message on WhatsApp
  </a>
);

const MailBtn = () => (
  <a href={`mailto:${DATA.email}?subject=Let's Connect&body=Hi Surya,%0D%0A%0D%0AI came across your portfolio and would love to connect.`}
    style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 9, background: "transparent", color: T.ink, fontWeight: 700, fontSize: 13.5, padding: "15px 22px", letterSpacing: "0.08em", textTransform: "uppercase", textDecoration: "none", fontFamily: FONT_MONO, border: `1px solid ${T.lineStrong}` }}>
    <Mail size={16} /> Send a Mail
  </a>
);

const GithubLink = () => (
  <a href={DATA.github} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "11px 22px", border: `1px solid ${T.line}`, background: T.bgCard, color: T.textMuted, fontSize: 12.5, fontWeight: 600, fontFamily: FONT_MONO, letterSpacing: "0.06em", textDecoration: "none" }}>
    <Github size={16} /> github.com/GSuryaP <ExternalLink size={13} />
  </a>
);

const BackToTop = ({ show }) => (
  <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{
    position: "fixed", bottom: 32, right: 32, zIndex: 50, width: 46, height: 46, background: T.bgPanel,
    color: T.accent2, border: `1px solid ${T.lineStrong}`, display: "flex", alignItems: "center", justifyContent: "center",
    opacity: show ? 1 : 0, pointerEvents: show ? "all" : "none",
    transform: show ? "translateY(0)" : "translateY(10px)",
    boxShadow: show ? `0 6px 22px ${T.accent}44` : "none",
    transition: "opacity .3s, transform .3s, box-shadow .3s", cursor: "pointer",
  }}><ArrowUp size={18} /></button>
);

/* ============================================================
   APP
============================================================ */
export default function App() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobile] = useState(false);
  const [showBtt, setShowBtt] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const s = document.createElement("style");
    s.id = "portfolio-base";
    s.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Manrope:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
      *{box-sizing:border-box;margin:0;padding:0}
      html{scroll-behavior:smooth; font-size:18px;}
      body{font-family:'Manrope',sans-serif;overflow-x:hidden;background:${T.bg};color:${T.ink}}
      a{text-decoration:none;color:inherit}
      a,button{cursor:pointer}
      ::-webkit-scrollbar{width:5px}
      ::-webkit-scrollbar-track{background:${T.bg}}
      ::-webkit-scrollbar-thumb{background:${T.accent}}
      @keyframes fade-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
      @keyframes pulse-glow{0%,100%{opacity:.5}50%{opacity:1}}
      @keyframes drift{0%{transform:translate(0,0)}50%{transform:translate(-30px,22px)}100%{transform:translate(0,0)}}
      @media(max-width:768px){.nav-desktop{display:none!important}.nav-ham{display:flex!important}.hero-grid{grid-template-columns:1fr!important}.hero-grid > div:last-child{order:-1;justify-content:center;display:flex}.about-grid{grid-template-columns:1fr!important}.contact-grid{grid-template-columns:1fr!important}}
    `;
    const old = document.getElementById("portfolio-base");
    if (old) document.head.removeChild(old);
    document.head.appendChild(s);

    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setShowBtt(window.scrollY > 500);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(window.scrollY / h, 1) : 0);
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].toLowerCase());
        if (el && window.scrollY >= el.offsetTop - 220) { setActive(NAV_ITEMS[i]); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const C = { maxWidth: 1320, margin: "0 auto", padding: "0 32px" };
  const SP = { position: "relative", zIndex: 2, padding: "120px 0" };

  return (
    <div style={{ background: T.bg, color: T.ink, minHeight: "100vh", position: "relative" }}>

      {/* faint drifting glow, dark-blue on black — no other decoration */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.5,
        backgroundImage: `
          radial-gradient(circle at 14% 12%, ${T.accentSoft} 0%, transparent 32%),
          radial-gradient(circle at 86% 82%, rgba(94,225,255,0.08) 0%, transparent 32%)`,
        animation: "drift 18s ease-in-out infinite",
      }} />

      {/* scroll progress */}
      <div style={{ position: "fixed", left: 0, top: 0, bottom: 0, width: 4, zIndex: 90, background: T.line }}>
        <div style={{ width: "100%", height: `${progress * 100}%`, background: `linear-gradient(180deg, ${T.accent}, ${T.accent2})`, boxShadow: `0 0 12px ${T.accent2}88`, transition: "height .1s linear" }} />
      </div>

      {/* ── NAV ── */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: scrolled ? "14px 0" : "22px 0", transition: "all .3s", background: scrolled ? T.navBg : "transparent", backdropFilter: scrolled ? "blur(14px)" : "none", borderBottom: scrolled ? `1px solid ${T.line}` : "1px solid transparent" }}>
        <div style={{ ...C, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#home" style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 22, letterSpacing: "-0.01em", color: T.ink }}>
            GSS<span style={{ color: T.accent2 }}>.</span>dev
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {NAV_ITEMS.map((n) => <NavLink key={n} href={`#${n.toLowerCase()}`} label={n} active={active === n} />)}
            </div>
            <button className="nav-ham" onClick={() => setMobile((o) => !o)} style={{ display: "none", flexDirection: "column", gap: 5, background: "none", border: `1px solid ${T.line}`, padding: "9px 11px" }}>
              {[0, 1, 2].map((i) => <span key={i} style={{ width: 20, height: 1.5, background: T.ink, display: "block" }} />)}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div style={{ background: T.navBg, backdropFilter: "blur(14px)", borderTop: `1px solid ${T.line}`, padding: "12px 18px" }}>
            {NAV_ITEMS.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMobile(false)} style={{ display: "block", padding: "14px 16px", fontSize: 13.5, fontWeight: 600, color: active === n ? T.accent2 : T.textMuted, borderBottom: `1px solid ${T.line}`, fontFamily: FONT_MONO, letterSpacing: "0.08em" }}>{n}</a>
            ))}
          </div>
        )}
      </nav>

      <div>

        {/* ── HERO — deliberately oversized: the largest, boldest section on the page ── */}
        <section id="home" style={{ minHeight: "112vh", display: "flex", alignItems: "center", padding: "160px 0 90px", position: "relative", zIndex: 2 }}>
          <div style={{ ...C, position: "relative", zIndex: 1 }}>
            <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 80, alignItems: "center" }}>
              <div>
                <div style={{ animation: "fade-up .5s ease forwards", opacity: 0, animationDelay: "0.05s" }}>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 10, border: `1px solid ${T.accent}55`, background: T.accentSoft, padding: "7px 18px", marginBottom: 28, fontFamily: FONT_MONO }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: T.accent2, animation: "pulse-glow 1.4s ease-in-out infinite" }} />
                    <span style={{ fontSize: 12, fontWeight: 700, color: T.accent2, letterSpacing: "0.16em", textTransform: "uppercase" }}>Status: Open to Opportunities</span>
                  </div>
                </div>
                <div style={{ animation: "fade-up .5s ease forwards", opacity: 0, animationDelay: "0.12s" }}>
                  <h1 style={{ fontSize: "clamp(46px,7.2vw,84px)", fontWeight: 800, lineHeight: 1.03, letterSpacing: "-0.02em", marginBottom: 24, fontFamily: FONT_DISPLAY }}>
                    {DATA.first}<br />
                    <span style={{ background: `linear-gradient(90deg, ${T.accent}, ${T.accent2})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{DATA.last}</span>
                  </h1>
                </div>
                <div style={{ animation: "fade-up .5s ease forwards", opacity: 0, animationDelay: "0.19s" }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: T.textMuted, marginBottom: 12, fontFamily: FONT_MONO }}>{DATA.role}</div>
                  <p style={{ fontSize: 17, color: T.textMuted, lineHeight: 1.8, maxWidth: 560, marginBottom: 38, fontFamily: FONT_BODY }}>{DATA.tagline}</p>
                </div>
                <div style={{ animation: "fade-up .5s ease forwards", opacity: 0, animationDelay: "0.26s", display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 50 }}>
                  <HeroBtn href="#contact" primary>Get in touch</HeroBtn>
                  <HeroBtn href="#projects">View projects</HeroBtn>
                </div>
                <div style={{ animation: "fade-up .5s ease forwards", opacity: 0, animationDelay: "0.33s", display: "grid", gridTemplateColumns: "repeat(4,auto)", gap: 40, paddingTop: 28, borderTop: `1px solid ${T.line}`, flexWrap: "wrap" }}>
                  {[["8.53", "CGPA"], ["6+", "PROJECTS"], ["1", "INTERNSHIP"], ["2+", "CLUB ROLES"]].map(([v, l]) => (
                    <div key={l}>
                      <div style={{ fontSize: 30, fontWeight: 700, color: T.ink, fontFamily: FONT_DISPLAY }}>{v}</div>
                      <div style={{ fontSize: 11, color: T.textFaint, letterSpacing: "0.14em", textTransform: "uppercase", marginTop: 4, fontFamily: FONT_MONO }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ animation: "fade-up .5s ease forwards", opacity: 0, animationDelay: "0.15s", display: "flex", justifyContent: "center" }}>
                <Portrait />
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" style={{ ...SP, background: T.bgAlt }}>
          <div style={C}>
            <STitle eyebrow="Profile" title="About Me" />
            <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52, alignItems: "start" }}>
              <Reveal>
                <div style={{ padding: 36, border: `1px solid ${T.line}`, background: T.bgCard }}>
                  <p style={{ fontSize: 16, color: T.ink, lineHeight: 1.9, marginBottom: 18, fontFamily: FONT_BODY }}>{DATA.bio}</p>
                  <p style={{ fontSize: 16, color: T.textMuted, lineHeight: 1.9, fontFamily: FONT_BODY }}>{DATA.bio2}</p>
                  <div style={{ marginTop: 28, paddingTop: 24, borderTop: `1px solid ${T.line}`, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
                    {[["Location", DATA.location], ["University", "PES University"], ["Email", DATA.email], ["Phone", DATA.phone]].map(([l, v]) => (
                      <div key={l}>
                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.textFaint, marginBottom: 5, fontFamily: FONT_MONO }}>{l}</div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, fontFamily: FONT_MONO }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: T.line }}>
                  <Counter to="8.53" label="CGPA" />
                  <Counter to="6" suffix="+" label="Projects" />
                  <Counter to="1" label="Internship" />
                  <Counter to="2" suffix="+" label="Club Roles" />
                </div>
                <div style={{ marginTop: 22, padding: "24px 28px", border: `1px solid ${T.line}`, background: T.bgCard }}>
                  <div style={{ fontSize: 12, color: T.textFaint, letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 18, fontFamily: FONT_MONO }}>Timeline</div>
                 {[
                    { year: "2023", label: "Joined PES University" },
                    { year: "2024", label: "SMCC Head — Equinox Club" },
                    { year: "2025", label: "Research Intern at CCNCS" },
                    { year: "2026", label: "Teaching Assistant — Computer Networks" },
                    { year: "Now", label: "Open to Internships & Full-Time Roles" },
                  ].map((item, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
                      <span style={{ fontSize: 12, color: item.year === "Now" ? T.accent2 : T.textFaint, flexShrink: 0, fontFamily: FONT_MONO, width: 38 }}>{item.year}</span>
                      <span style={{ fontSize: 14.5, color: T.ink, fontFamily: FONT_BODY }}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" style={{ ...SP }}>
          <div style={C}>
            <STitle eyebrow="Systems" title="Tech Stack" sub="Languages, frameworks, and tools I use to ship end-to-end." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 18 }}>
              {SKILL_CATEGORIES.map((cat, i) => <SkillPanel key={cat.label} cat={cat} index={i} />)}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" style={{ ...SP, background: T.bgAlt }}>
          <div style={{ ...C, maxWidth: 960 }}>
            <STitle eyebrow="Track Record" title="Experience & Education" />
            <div>
              {DATA.experiences.map((exp, i) => <LogCard key={i} exp={exp} index={i} isLast={i === DATA.experiences.length - 1} />)}
            </div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" style={{ ...SP }}>
          <div style={C}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 18, marginBottom: 50 }}>
              <STitle eyebrow="Selected Work" title="Featured Projects" style={{ marginBottom: 0 }} />
              <Reveal delay={0.1}><GithubLink /></Reveal>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(360px,1fr))", gap: 18 }}>
              {DATA.projects.map((p, i) => <ProjectCard key={i} proj={p} index={i} />)}
            </div>
          </div>
        </section>

        {/* ── HACKATHONS ── */}
        <section id="hackathons" style={{ ...SP, background: T.bgAlt }}>
          <div style={C}>
            <STitle eyebrow="Competitions" title="Hackathons" sub="Company and community hackathons I've taken part in." />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(310px,1fr))", gap: 18 }}>
              {HACKATHONS.map((h, i) => <HackathonCard key={h.name} hack={h} index={i} />)}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" style={{ ...SP, paddingBottom: 150 }}>
          <div style={{ ...C, maxWidth: 1040 }}>
            <STitle eyebrow="Reach Out" title="Get In Touch" sub="Open to internships, research collabs, and freelance. DM anytime." />
            <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 46 }}>
              <div>
                <Reveal>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 26 }}>
                    <ContactRow icon={<Mail size={17} />} label="Email" val={DATA.email} href={`mailto:${DATA.email}`} />
                    <ContactRow icon={<Phone size={17} />} label="Phone" val={DATA.phone} href={`tel:${DATA.phone}`} />
                    <ContactRow icon={<MapPin size={17} />} label="Location" val={DATA.location} />
                    <ContactRow icon={<Radio size={17} />} label="Status" val="Open to Opportunities" isAccent />
                  </div>
                </Reveal>
                <Reveal delay={0.12}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <SocialBtn label="GitHub" href={DATA.github} icon={<Github size={15} />} />
                    <SocialBtn label="LinkedIn" href={DATA.linkedin} icon={<Linkedin size={15} />} />
                    <SocialBtn label="Email" href={`mailto:${DATA.email}`} icon={<Mail size={15} />} />
                    <SocialBtn label="Resume" href={DATA.resume} icon={<Download size={15} />} download />
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.08}>
                <div style={{ border: `1px solid ${T.lineStrong}` }}>
                  <div style={{ padding: "13px 18px", background: T.bgAlt, borderBottom: `1px solid ${T.line}` }}>
                    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: T.textFaint, fontFamily: FONT_MONO }}>AVAILABILITY</span>
                  </div>
                  <div style={{ padding: 34, background: T.bgPanel }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 26 }}>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.textFaint, marginBottom: 5, fontFamily: FONT_MONO }}>Available</div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: T.accent2, fontFamily: FONT_MONO }}>Open to work</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.textFaint, marginBottom: 5, fontFamily: FONT_MONO }}>Response time</div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, fontFamily: FONT_MONO }}>&lt; 24 hours</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.textFaint, marginBottom: 5, fontFamily: FONT_MONO }}>Modes</div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: T.ink, fontFamily: FONT_MONO, marginBottom: 18 }}>Internship · Full-time · Research · OSS</div>
                    <p style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.8, margin: "0 0 28px", fontFamily: FONT_BODY }}>
                      Open to internships, research collaborations, freelance projects, and open-source work. Let's build something impactful together.
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      <WABtn />
                      <MailBtn />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ borderTop: `1px solid ${T.line}`, background: T.bg, padding: "30px 0", position: "relative", zIndex: 2 }}>
          <div style={{ ...C, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14 }}>
            <p style={{ fontSize: 13, color: T.textFaint, fontFamily: FONT_BODY }}>© {new Date().getFullYear()} <span style={{ color: T.textMuted }}>Gonella Siva Sai Surya Prakash</span>.</p>
            <p style={{ fontSize: 13, color: T.textFaint, fontFamily: FONT_MONO }}>Built with React • TypeScript • Tailwind CSS</p>
          </div>
        </footer>
      </div>

      <BackToTop show={showBtt} />
    </div>
  );
}

/* ============================================================
   PORTRAIT — large, catchy hero image. Just a shadow-anchored
   frame. No ring, no badge, no caption.
============================================================ */
const Portrait = () => (
  <div
    style={{
      width: "min(420px, 38vw)", aspectRatio: "1 / 1", minWidth: 320, borderRadius: 32, overflow: "hidden", flexShrink: 0,
      boxShadow: `0 60px 120px -28px ${T.accent}88, 0 20px 54px -12px rgba(0,0,0,.65)`,
      background: T.bgAlt,
    }}
  >
    <img
      src="/imt1.png"
      /* src="/profile.png" */
      alt="Surya Prakash"
      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      onError={(e) => { const t = e.target; t.style.display = "none"; t.nextSibling.style.display = "flex"; }}
    />
    <div style={{
      display: "none", width: "100%", height: "100%", alignItems: "center", justifyContent: "center",
      fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 96, color: T.accent2, background: T.bgAlt,
    }}>S</div>
  </div>
);
