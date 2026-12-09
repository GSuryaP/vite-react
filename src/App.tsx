import React, { useState, useEffect, useRef } from "react";
import {
  Code2, Layers, Database, Wrench, Radar, Compass, Radio, Sparkles, Satellite,
  Github, Linkedin, Mail, Download, MapPin, Phone, ArrowUp, MessageCircle,
  ExternalLink, Wallet, Activity, Trophy, Cpu, Cloud, Terminal, Sun, Moon, GraduationCap,
} from "lucide-react";

/* ───────── DATA ───────── */
const DATA = {
  first: "Gonella Siva Sai", last: "Surya Prakash",
  roles: ["Software Developer", "AI Enthusiast", "Distributed Systems Builder", "Full-Stack Engineer"],
  tagline: "CSE Undergrad at PES University, Bengaluru — building intelligent systems for the real world.",
  bio: "I'm a final-year Computer Science Engineering student at PES University with a strong grip on full-stack development, distributed systems, and AI-powered applications. My curiosity about how software works under the hood has driven me to build everything from real-time network tools to cloud-native analytics dashboards.",
  bio2: "I thrive in fast-paced collaborative environments — hackathons, research labs, and open-source projects. I'm always looking to ship meaningful products and grow alongside talented engineers.",
  email: "gonellasurya2005@gmail.com", phone: "+91 9880410689", location: "Bengaluru, Karnataka, India",
  github: "https://github.com/GSuryaP", linkedin: "https://linkedin.com/in/g-s-s-surya-prakash/",
  resume: "/Gonella_Resume.pdf",
  experiences: [
    { role: "B.Tech — Computer Science & Engineering", org: "PES University, Bengaluru", period: "2023 – Present", badge: "Education", status: "In Progress",
      bullets: ["Maintaining a CGPA of 8.53 through my 6th semester, currently in my 7th semester.", "Awarded the Prof. CNR Scholarship for the 1st, 3rd, and 4th semesters — given to the top 20% of students.", "Active member of multiple technical and cultural clubs, contributing to hackathons and collaborative engineering projects."],
      tags: ["React", "Node.js", "Express", "MongoDB", "JavaScript", "Git", "AWS"] },
    { role: "Teaching Assistant — Computer Networks", org: "PES University", period: "Jan 2026 – May 2026", badge: "Teaching", status: "Completed",
      bullets: ["Assisted faculty in delivering the Computer Networks course, conducting viva sessions and grading assignments.", "Served as primary point of contact between students and faculty, coordinating classroom and lab sessions."], tags: [] },
    { role: "Research Intern", org: "Center of Computer Networks & CyberSecurity (CCNCS)", period: "Jun 2025 – Jul 2025", badge: "Internship", status: "Completed",
      bullets: ["Designed and built an intelligent SDN management system integrating the ONOS distributed controller cluster with Mininet and a RASA-powered conversational AI.", "Implemented real-time network monitoring, automated flow control, and fault detection via REST APIs with a live visualization dashboard for operator insights."],
      tags: ["SDN", "RASA", "ONOS", "Mininet", "Atomix", "Python", "REST APIs"] },
    { role: "Logistics Head", org: "Equinox – The Space Club, PESU ECC", period: "May 2025 – Present", badge: "Club Lead", status: "Completed",
      bullets: ["Oversee end-to-end event planning for workshops, hackathons, and club activities — managing schedules, resources, and cross-functional teams.", "Ensure smooth logistical execution for all club-wide events, coordinating with sponsors, venues, and internal teams."], tags: [] },
    { role: "Social Media & Content Creator Head", org: "Equinox – The Space Club, PESU ECC", period: "Sep 2024 – May 2025", badge: "Club Lead", status: "Completed",
      bullets: ["Led digital outreach across Instagram and LinkedIn — designed visual content, managed campaigns, and grew community engagement around space-tech events."], tags: [] },
  ],
  projects: [
    { title: "RASA-Driven SDN Management Tool", icon: <Radar size={18} />, repo: "https://github.com/GSuryaP/Distributed-SDN-RASA-Chatbot",
      desc: "A conversational AI system for real-time monitoring, health checks, and fault detection of distributed SDN controllers. Integrates ONOS REST APIs with RASA NLU and Mininet network simulation for automated flow queries and troubleshooting.",
      tags: ["ONOS", "Atomix", "Mininet", "RASA", "Python", "REST APIs"] },
    { title: "Offline RAG AI Assistant", icon: <Database size={18} />, repo: "https://github.com/GSuryaP/offline-rag-ai-assistant",
      desc: "A fully offline Retrieval-Augmented Generation (RAG) AI assistant that combines FAISS vector search, Sentence Transformers, and FLAN-T5 to answer user queries using Wikipedia-based knowledge without relying on external APIs. Built with FastAPI and a chat-style web interface, it delivers fast, CPU-friendly semantic retrieval and local language generation.",
      tags: ["FastAPI", "FAISS", "FLAN-T5", "Sentence Transformers", "Transformers", "RAG"] },
    { title: "Personal Expense Tracker System", icon: <Wallet size={18} />, repo: "https://github.com/GSuryaP/Multi-User-Smart-Finance-Management-System",
      desc: "A full-stack expense management application built with Spring Boot following the MVC architecture, featuring secure multi-user authentication, role-based access control, expense analytics, and admin management. It supports CRUD operations, interactive charts, user-specific expense isolation, and seamless migration from H2 to MySQL.",
      tags: ["Spring Boot", "Spring Security", "Thymeleaf", "Hibernate", "MySQL", "H2"] },
    { title: "DevPulse", icon: <Activity size={18} />, repo: "https://github.com/GSuryaP/devpulse",
      desc: "A real-time developer intelligence dashboard built with React and Vite that aggregates live data from the GitHub and Hacker News APIs to visualize trending repositories, programming language insights, developer news, and API usage. It features interactive charts, bookmarking, smart filtering, and a responsive dark-themed interface powered by TanStack Query.",
      tags: ["React", "Vite", "TanStack Query", "GitHub API", "Hacker News API", "Recharts"] },
    { title: "Distributed Image Processing Pipeline", icon: <Layers size={18} />, repo: "https://github.com/GSuryaP/Distributed-Image-Processing-Pipeline",
      desc: "Apache Kafka-based distributed system with a FastAPI master node and multiple PIL worker nodes. Handles tile splitting, parallel processing, result aggregation, and final image reconstruction — with a live heartbeat monitoring dashboard.",
      tags: ["Apache Kafka", "FastAPI", "Python", "Pillow", "Docker"] },
    { title: "GitHub Repository Tracker", icon: <Compass size={18} />, repo: "https://github.com/GSuryaP/Github-Repository-Tracker",
      desc: "Interactive analytics dashboard for tracking GitHub repos, commits, and issues in real time. Features live search, an animated overview, and stats, powered by a Node.js backend and Python sync script.",
      tags: ["HTML", "CSS", "JavaScript", "Node.js", "Python", "GitHub API"] },
    { title: "Personal Finance Analytics Dashboard", icon: <Radio size={18} />, repo: "https://github.com/GSuryaP/Personal-Finance-Dashboard",
      desc: "FinTech React dashboard for real-time personal transaction management. Full CRUD operations, dynamic Recharts visualizations (line & pie), dark/light mode, real-time search, and auto-calculated savings rate metrics.",
      tags: ["React", "Vite", "Tailwind CSS", "Recharts", "JavaScript"] },
    { title: "AdaptiveLearn AI", icon: <Sparkles size={18} />, repo: "https://github.com/GSuryaP/AdaptiveLearn-AI",
      desc: "AWS-powered teacher analytics dashboard. Ingests student CSVs from S3 via Python Lambda, uses Amazon Bedrock (Titan LLM) to generate insights, and surfaces weak topics and struggling students through a clean HTML frontend — zero server cost.",
      tags: ["AWS S3", "Lambda", "Amazon Bedrock", "Python", "HTML"] },
  ],
};

const SKILLS = [
  { label: "Languages", icon: <Code2 size={18} />, sub: "Core instruction sets", skills: ["Python", "JavaScript", "C++", "C"] },
  { label: "Frontend", icon: <Layers size={18} />, sub: "Interface layer", skills: ["React", "HTML5", "CSS3", "Tailwind CSS"] },
  { label: "Backend & Data", icon: <Database size={18} />, sub: "Server & storage", skills: ["Node.js", "Express", "MongoDB", "MySQL", "Firebase"] },
  { label: "Tooling", icon: <Wrench size={18} />, sub: "Ground support", skills: ["Git", "GitHub"] },
  { label: "Networking & SDN", icon: <Radar size={18} />, sub: "Controllers & simulation", skills: ["SDN", "RASA", "ONOS", "Mininet", "Atomix"] },
  { label: "Cloud & DevOps", icon: <Satellite size={18} />, sub: "Infra & deployment", skills: ["AWS", "AWS Lambda", "Amazon Bedrock", "Docker"] },
  { label: "APIs & Backend Services", icon: <Compass size={18} />, sub: "Services & messaging", skills: ["Apache Kafka", "FastAPI", "REST APIs", "Pillow"] },
  { label: "Data & Tools", icon: <Sparkles size={18} />, sub: "Visualization & utilities", skills: ["Recharts", "Vite", "GitHub API", "JSON", "Tkinter", "OpenWeatherMap API"] },
];

const HACKATHONS = [
  { name: "Deloitte Capstone Program", org: "Deloitte", period: "2026", role: "Participant",
    desc: "Participated in Deloitte's Capstone Program, collaborating on an industry-oriented solution that addressed real-world business challenges using technology, analytical thinking, and structured problem-solving.",
    tags: ["Problem Solving", "Teamwork", "Business Innovation"] },
  { name: "Flipkart GridLock 2.0", org: "Flipkart", period: "2026", role: "Finalist — Round 2 of 3 (Results Awaited)",
    desc: "Developed an AI-powered traffic intelligence solution to identify congestion hotspots, analyze traffic patterns, and generate actionable insights using computer vision, data analytics, and machine learning as part of Flipkart GridLock 2.0.",
    tags: ["AI", "Machine Learning", "Computer Vision"] },
  { name: "Epsilon TeXpedition", org: "Epsilon", period: "2026", role: "Participant",
    desc: "Participated in Epsilon's TeXpedition hackathon, collaborating with a team to design and develop an innovative technology solution for a real-world challenge within a limited timeframe, emphasizing creativity, rapid prototyping, and impactful problem-solving.",
    tags: ["Innovation", "Rapid Prototyping", "Teamwork"] },
];

const NAV = ["Home", "About", "Skills", "Experience", "Projects", "Hackathons", "Contact"];
const TIMELINE = [["2023", "Joined PES University"], ["2024", "SMCC Head — Equinox Club"], ["2025", "Research Intern at CCNCS"], ["2026", "Teaching Assistant — Computer Networks"], ["Now", "Final year at PES University"]];

/* ───────── TOKENS: cool paper + ink + one ultramarine accent ───────── */
const P = { bg: "var(--bg)", surf: "var(--surf)", ink: "var(--ink)", mute: "var(--mute)", line: "var(--line)", acc: "var(--acc)", acc2: "var(--acc2)", dk: "var(--dk)", dk2: "var(--dk2)", dkLine: "rgba(255,255,255,.12)", dkMute: "#a2abc8" };
const F = { d: "'Fraunces',Georgia,serif", b: "'Plus Jakarta Sans',sans-serif", m: "'DM Mono',monospace" };
const GRAD = `linear-gradient(100deg, ${P.acc}, ${P.acc2})`;

const CSS = `
:root{--bg:#eceef3;--surf:#ffffff;--ink:#0b1020;--mute:#566079;--line:rgba(11,16,32,.12);--acc:#3b4cff;--acc2:#7c5cff;--dk:#0b1020;--dk2:#121a33;--navbg:rgba(236,238,243,.82);--pill:rgba(255,255,255,.6);--chip:rgba(255,255,255,.85);color-scheme:light}
[data-theme="dark"]{--bg:#0a0e1c;--surf:#121930;--ink:#eef1fb;--mute:#a2abc8;--line:rgba(255,255,255,.12);--acc:#6b7bff;--acc2:#9a82ff;--dk:#05070f;--dk2:#0f1630;--navbg:rgba(10,14,28,.82);--pill:rgba(255,255,255,.06);--chip:rgba(18,25,48,.85);color-scheme:dark}
html.tt *,html.tt *::before,html.tt *::after{transition:background-color .5s,color .5s,border-color .5s,fill .5s!important}
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;font-size:17px}
body{font-family:${F.b};background:${P.bg};color:${P.ink};overflow-x:hidden;-webkit-font-smoothing:antialiased;letter-spacing:-.005em}
a{text-decoration:none;color:inherit}a,button{cursor:pointer}
::selection{background:${P.acc};color:#fff}
::-webkit-scrollbar{width:8px}::-webkit-scrollbar-track{background:${P.bg}}::-webkit-scrollbar-thumb{background:${P.acc};border-radius:8px}
:focus-visible{outline:2px solid ${P.acc};outline-offset:3px}
@keyframes rise{from{transform:translateY(108%)}to{transform:none}}
@keyframes fade{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes marq{to{transform:translateX(-50%)}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(59,76,255,.5)}100%{box-shadow:0 0 0 12px rgba(59,76,255,0)}}
@keyframes drift{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-30px) scale(1.12)}}
@keyframes shimmer{to{background-position:200% center}}
@keyframes grow{from{width:0}}
@keyframes blink{50%{opacity:0}}
@keyframes spin{to{transform:rotate(360deg)}}
.shim{font-style:italic;background:linear-gradient(100deg,var(--acc),var(--acc2),var(--acc));background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shimmer 6s linear infinite}
.ln{display:block;overflow:hidden;padding-bottom:.08em}.ln>span{display:block;animation:rise 1.1s cubic-bezier(.2,.8,.2,1) both}
.fd{opacity:0;animation:fade .9s cubic-bezier(.2,.8,.2,1) forwards}
.card{position:relative;background:${P.surf};border:1px solid ${P.line};border-radius:16px;overflow:hidden;transition:border-color .3s,box-shadow .3s,transform .25s ease-out;transform-style:preserve-3d}
.card::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(380px circle at var(--mx,50%) var(--my,50%),rgba(59,76,255,.11),transparent 45%)}
.card:hover::before{opacity:1}.card:hover{border-color:rgba(59,76,255,.45);box-shadow:0 24px 50px -28px rgba(59,76,255,.45)}
.card.dk{background:${P.dk2};border-color:${P.dkLine};color:#fff}.card.dk::before{background:radial-gradient(380px circle at var(--mx,50%) var(--my,50%),rgba(124,92,255,.22),transparent 45%)}
.tag{display:inline-block;font:500 11.5px ${F.m};padding:4px 11px;border:1px solid ${P.line};border-radius:99px;color:${P.mute};background:transparent;transition:all .2s}
.tag:hover{color:${P.acc};border-color:${P.acc}}
.dk .tag{border-color:${P.dkLine};color:${P.dkMute}}.dk .tag:hover{color:#fff;border-color:#fff}
.btn{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:15px 28px;font:600 14px ${F.b};border-radius:99px;transition:transform .2s,box-shadow .3s,background .3s,color .3s;will-change:transform}
.btn.pri{background:${P.ink};color:${P.bg}}.btn.pri:hover{color:#fff;background:${P.acc};box-shadow:0 14px 34px -10px rgba(59,76,255,.7)}
.btn.sec{border:1px solid ${P.line};color:${P.ink};background:var(--pill)}.btn.sec:hover{border-color:${P.acc};color:${P.acc}}
.btn.lt{background:#fff;color:#0b1020}.btn.lt:hover{background:${P.acc};color:#fff}
.btn.ol{border:1px solid ${P.dkLine};color:#fff}.btn.ol:hover{border-color:#fff}
.nav-a{position:relative;font:500 13px ${F.b};padding:6px 12px;color:${P.mute};transition:color .2s}
.nav-a::after{content:"";position:absolute;left:12px;right:12px;bottom:0;height:1.5px;background:${P.acc};transform:scaleX(0);transform-origin:left;transition:transform .3s}
.nav-a:hover,.nav-a.on{color:${P.ink}}.nav-a:hover::after,.nav-a.on::after{transform:scaleX(1)}
.ham{display:none}
.grid-bg{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(${P.line} 1px,transparent 1px),linear-gradient(90deg,${P.line} 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse at 60% 40%,#000 10%,transparent 70%);mask-image:radial-gradient(ellipse at 60% 40%,#000 10%,transparent 70%)}
@media(max-width:820px){.nav-d{display:none!important}.ham{display:block!important}.hero-g,.two{grid-template-columns:1fr!important}.hero-g>div:last-child{order:-1}.cur{display:none!important}.stats{grid-template-columns:repeat(2,auto)!important}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
`;

/* ───────── HELPERS ───────── */
function useReveal(th = 0.12) {
  const ref = useRef(null); const [v, setV] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); io.disconnect(); } }, { threshold: th }); io.observe(el); return () => io.disconnect(); }, [th]);
  return [ref, v];
}
const Reveal = ({ children, delay = 0, style }) => {
  const [ref, v] = useReveal();
  return <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "none" : "translateY(32px)", filter: v ? "none" : "blur(5px)", transition: `all .9s cubic-bezier(.2,.8,.2,1) ${delay}s`, ...style }}>{children}</div>;
};

const Tilt = ({ children, max = 4, className = "card", style }) => {
  const ref = useRef(null);
  const mv = (e) => { const el = ref.current, r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; el.style.setProperty("--mx", x + "px"); el.style.setProperty("--my", y + "px"); el.style.transform = `perspective(1000px) rotateX(${(y / r.height - .5) * -max}deg) rotateY(${(x / r.width - .5) * max}deg) translateY(-3px)`; };
  return <div ref={ref} className={className} onMouseMove={mv} onMouseLeave={() => (ref.current.style.transform = "none")} style={style}>{children}</div>;
};

const Magnetic = ({ href, className, style, children, ...p }) => {
  const ref = useRef(null);
  const mv = (e) => { const r = ref.current.getBoundingClientRect(); ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .28}px)`; };
  return <a ref={ref} href={href} className={className} style={style} onMouseMove={mv} onMouseLeave={() => (ref.current.style.transform = "none")} {...p}>{children}</a>;
};

const Typewriter = ({ words }) => {
  const [i, setI] = useState(0), [t, setT] = useState(""), [d, setD] = useState(false);
  useEffect(() => {
    const w = words[i]; let id;
    if (!d && t === w) id = setTimeout(() => setD(true), 1500);
    else if (d && t === "") { setD(false); setI((i + 1) % words.length); }
    else id = setTimeout(() => setT(d ? w.slice(0, t.length - 1) : w.slice(0, t.length + 1)), d ? 30 : 65);
    return () => clearTimeout(id);
  }, [t, d, i, words]);
  return <span>{t}<span style={{ color: P.acc, animation: "blink 1s step-end infinite" }}>|</span></span>;
};

const Counter = ({ to, suffix = "", label }) => {
  const [val, setVal] = useState("0"); const [ref, v] = useReveal();
  useEffect(() => {
    if (!v) return; const end = parseFloat(to), t0 = performance.now(); let raf;
    const run = (ts) => { const p = Math.min((ts - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 4); setVal(to.includes(".") ? (end * e).toFixed(2) : String(Math.floor(end * e))); if (p < 1) raf = requestAnimationFrame(run); };
    raf = requestAnimationFrame(run); return () => cancelAnimationFrame(raf);
  }, [v, to]);
  return <Tilt style={{ padding: "26px 18px" }}><div ref={ref} style={{ fontFamily: F.d, fontSize: "clamp(44px,5vw,64px)", lineHeight: 1 }}>{val}<span style={{ color: P.acc }}>{suffix}</span></div>
    <div style={{ font: `500 11.5px ${F.m}`, color: P.mute, textTransform: "uppercase", letterSpacing: ".12em", marginTop: 10 }}>{label}</div></Tilt>;
};

const Cursor = () => {
  const ring = useRef(null), dot = useRef(null);
  useEffect(() => {
    if (!matchMedia("(pointer:fine)").matches) return; let x = 0, y = 0, rx = 0, ry = 0, s = 1, raf;
    const mv = (e) => { x = e.clientX; y = e.clientY; s = e.target.closest("a,button") ? 1.8 : 1; if (dot.current) dot.current.style.transform = `translate(${x - 3}px,${y - 3}px)`; };
    const loop = () => { rx += (x - rx) * .16; ry += (y - ry) * .16; if (ring.current) ring.current.style.transform = `translate(${rx - 18}px,${ry - 18}px) scale(${s})`; raf = requestAnimationFrame(loop); };
    addEventListener("mousemove", mv); loop(); return () => { removeEventListener("mousemove", mv); cancelAnimationFrame(raf); };
  }, []);
  return <><div ref={ring} className="cur" style={{ position: "fixed", top: 0, left: 0, width: 36, height: 36, borderRadius: "50%", border: `1px solid ${P.acc}`, zIndex: 250, pointerEvents: "none", transition: "scale .2s" }} />
    <div ref={dot} className="cur" style={{ position: "fixed", top: 0, left: 0, width: 6, height: 6, borderRadius: "50%", background: P.acc, zIndex: 250, pointerEvents: "none" }} /></>;
};

const TERM = [["$", "whoami"], [">", "surya-prakash"], ["$", "role --current"], [">", "software-developer · ai-enthusiast"], ["$", "stack --top"], [">", "react · python · aws · kafka"], ["$", "status"], [">", "● building · always shipping"]];
const Terminal2 = () => {
  const total = TERM.reduce((a, [, t]) => a + t.length, 0); const [n, setN] = useState(0);
  useEffect(() => {
    const id = setTimeout(() => setN(n >= total ? 0 : n + 1), n >= total ? 4200 : n === 0 ? 900 : 34);
    return () => clearTimeout(id);
  }, [n, total]);
  let start = 0;
  return (
    <div style={{ padding: 1.5, borderRadius: 18, background: `linear-gradient(135deg, var(--acc), transparent 40%, var(--acc2))`, boxShadow: "0 30px 60px -24px rgba(5,7,15,.8), 0 0 40px -10px rgba(107,123,255,.45)" }}>
      <div style={{ position: "relative", width: "min(334px,86vw)", borderRadius: 17, overflow: "hidden", background: "linear-gradient(160deg,#0d1329,#05070f)", color: "#c9d1ff", font: `500 13px/1.7 ${F.m}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,.08)", background: "rgba(255,255,255,.03)" }}>
          {["#ff6b8a", "#ffc46b", "#5eead4"].map((c) => <span key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c, opacity: .85 }} />)}
          <span style={{ marginLeft: "auto", fontSize: 11.5, color: "#7d89b8", letterSpacing: ".06em" }}>zsh — surya@dev</span>
        </div>
        <div style={{ padding: "12px 16px 15px", minHeight: 196 }}>
          {TERM.map(([p, t], i) => {
            const rel = n - start; start += t.length;
            if (rel < 0) return null;
            const shown = Math.min(t.length, rel);
            const active = (rel >= 0 && rel < t.length) || (i === TERM.length - 1 && n >= total);
            const isCmd = p === "$";
            return (
              <div key={i} style={{ whiteSpace: "nowrap" }}>
                <span style={{ color: isCmd ? "#8b97ff" : "#5eead4" }}>{p} </span>
                <span style={{ color: isCmd ? "#fff" : "#a9b6ff" }}>{t.slice(0, shown).split(" ").map((w, k) => <span key={k} style={{ color: isCmd && w.startsWith("--") ? "#c4a8ff" : undefined }}>{k ? " " : ""}{w}</span>)}</span>
                {active && <span style={{ color: "#8b97ff", animation: "blink 1s step-end infinite" }}>▌</span>}
              </div>
            );
          })}
        </div>
        <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "repeating-linear-gradient(0deg, rgba(255,255,255,.025) 0 1px, transparent 1px 3px)" }} />
      </div>
    </div>
  );
};

const Portrait = () => {
  const dot = (c) => ({ width: 10, height: 10, borderRadius: "50%", background: c });
  const ln = { display: "block", whiteSpace: "nowrap" };
  return (
    <div style={{ position: "relative", width: "min(400px,78vw)", marginBottom: 150 }}>
      <div aria-hidden style={{ position: "absolute", inset: -40, background: GRAD, opacity: .28, filter: "blur(80px)", borderRadius: "50%", animation: "drift 14s ease-in-out infinite" }} />
      {/* editor-window frame */}
      <Tilt max={5} style={{ borderRadius: 22, padding: 0, boxShadow: "0 50px 90px -40px rgba(11,16,32,.55)" }}>
        <div style={{ height: 44, display: "flex", alignItems: "center", gap: 7, padding: "0 16px", borderBottom: `1px solid ${P.line}`, background: P.surf }}>
          <span style={dot(P.acc)} /><span style={dot(P.acc2)} /><span style={dot(P.line)} />
          <span style={{ margin: "0 auto", transform: "translateX(-18px)", font: `500 12px ${F.m}`, color: P.mute }}>surya.dev — portfolio</span>
        </div>
        <div style={{ position: "relative", aspectRatio: "4 / 4.6", background: P.dk2 }}>
          <img src="/imt1.png" alt="Surya Prakash" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "grid"; }} />
          <div style={{ display: "none", width: "100%", height: "100%", placeItems: "center", fontFamily: F.d, fontSize: 130, color: "#fff" }}>S</div>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 65%, rgba(5,7,15,.5))", pointerEvents: "none" }} />
        </div>
      </Tilt>
      {/* spinning role badge */}
      <div style={{ position: "absolute", top: -38, right: -34, width: 108, height: 108, zIndex: 4 }}>
        <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%", animation: "spin 18s linear infinite" }}>
          <defs><path id="ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
          <circle cx="100" cy="100" r="98" style={{ fill: "var(--chip)", stroke: "var(--line)" }} strokeWidth="2" />
          <text style={{ font: `500 17px ${F.m}`, letterSpacing: 3.2, fill: "var(--ink)" }}><textPath href="#ring">SOFTWARE DEVELOPER • AI ENTHUSIAST •</textPath></text>
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: P.acc }}><Code2 size={26} /></div>
      </div>
      {/* terminal card */}
      <div style={{ position: "absolute", left: "clamp(-64px,-8vw,-16px)", bottom: -205, zIndex: 4, animation: "float 7s ease-in-out infinite" }}><Terminal2 /></div>
    </div>
  );
};

const Marquee = ({ items }) => (
  <div style={{ overflow: "hidden", borderTop: `1px solid ${P.line}`, borderBottom: `1px solid ${P.line}`, padding: "20px 0", position: "relative", zIndex: 2, background: P.surf, WebkitMaskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)", maskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)" }}>
    <div style={{ display: "flex", width: "max-content", animation: "marq 55s linear infinite" }}>
      {[...items, ...items].map((s, i) => <span key={i} style={{ fontFamily: F.d, fontStyle: "italic", fontSize: 30, padding: "0 26px", whiteSpace: "nowrap", color: P.mute }}>{s}<span style={{ color: P.acc, marginLeft: 52, fontStyle: "normal" }}>•</span></span>)}
    </div>
  </div>
);

const Title = ({ tag, title, sub, dark }) => (
  <Reveal style={{ marginBottom: 56 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
      <span style={{ font: `500 12px ${F.m}`, letterSpacing: ".16em", textTransform: "uppercase", color: dark ? "#9aa6ff" : P.acc }}>{tag}</span>
      <span style={{ flex: 1, maxWidth: 160, height: 1, background: dark ? P.dkLine : P.line }} />
    </div>
    <h2 style={{ fontFamily: F.d, fontWeight: 400, fontSize: "clamp(40px,5.4vw,74px)", lineHeight: 1, letterSpacing: "-.01em" }}>{title}</h2>
    <span style={{ display: "block", width: 64, height: 3, borderRadius: 3, background: GRAD, marginTop: 20 }} />
    {sub && <p style={{ fontSize: 17, color: dark ? P.dkMute : P.mute, marginTop: 16, maxWidth: 560, lineHeight: 1.7 }}>{sub}</p>}
  </Reveal>
);

const Sec = ({ id, bg, dark, children, w = 1240 }) => (
  <section id={id} style={{ background: bg, color: dark ? "#fff" : P.ink, padding: "120px 0", position: "relative", zIndex: 2, overflow: "hidden" }}>
    {dark && <div style={{ position: "absolute", width: 600, height: 600, top: "-10%", right: "-10%", borderRadius: "50%", background: `radial-gradient(circle, rgba(59,76,255,.27), transparent 65%)`, filter: "blur(50px)", animation: "drift 20s ease-in-out infinite", pointerEvents: "none" }} />}
    <div style={{ maxWidth: w, margin: "0 auto", padding: "0 32px", position: "relative" }}>{children}</div>
  </section>
);

/* ───────── CARDS ───────── */
const SkillPanel = ({ cat, i }) => (
  <Reveal delay={i * 0.06} style={{ height: "100%" }}>
    <Tilt style={{ height: "100%", padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, display: "grid", placeItems: "center", background: "rgba(59,76,255,.09)", color: P.acc }}>{cat.icon}</div>
        <div><div style={{ fontWeight: 600, fontSize: 16 }}>{cat.label}</div><div style={{ font: `400 11.5px ${F.m}`, color: P.mute }}>{cat.sub}</div></div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{cat.skills.map((s) => <span key={s} className="tag" style={{ fontSize: 12.5, color: P.ink, padding: "6px 13px" }}>{s}</span>)}</div>
    </Tilt>
  </Reveal>
);

const LogCard = ({ exp, i, last }) => {
  const [open, setOpen] = useState(i === 0); const live = exp.status === "In Progress";
  return (
    <Reveal delay={i * 0.05}>
      <div style={{ display: "flex", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 30 }}>
          <span style={{ width: 12, height: 12, borderRadius: "50%", background: live ? P.acc : P.surf, border: `2px solid ${P.acc}`, animation: live ? "pulse 1.6s infinite" : "none", flexShrink: 0 }} />
          {!last && <span style={{ width: 1, flex: 1, background: `linear-gradient(${P.acc}, ${P.line})`, marginTop: 6 }} />}
        </div>
        <Tilt max={1.5} style={{ flex: 1, marginBottom: 22 }}>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} style={{ width: "100%", display: "flex", justifyContent: "space-between", gap: 18, padding: "24px 28px", background: "none", border: "none", textAlign: "left", color: P.ink }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 6 }}>
                <span style={{ fontFamily: F.d, fontSize: 28, lineHeight: 1.1 }}>{exp.role}</span><span className="tag" style={{ color: P.acc, borderColor: "rgba(59,76,255,.35)" }}>{exp.badge}</span>
              </div>
              <div style={{ fontWeight: 600, color: P.mute }}>{exp.org}</div>
              <div style={{ font: `400 12px ${F.m}`, color: P.mute, marginTop: 4 }}>{exp.period} · <span style={{ color: P.acc }}>{exp.status}</span></div>
            </div>
            <div style={{ fontSize: 26, color: P.acc, transition: "transform .4s cubic-bezier(.2,.8,.2,1)", transform: open ? "rotate(45deg)" : "none", fontWeight: 300 }}>+</div>
          </button>
          <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows .5s cubic-bezier(.2,.8,.2,1)" }}>
            <div style={{ overflow: "hidden" }}><div style={{ padding: "4px 28px 26px", borderTop: `1px solid ${P.line}`, paddingTop: 20 }}>
              {exp.bullets.map((b, k) => <p key={k} style={{ display: "flex", gap: 12, marginBottom: 11, lineHeight: 1.7, color: P.mute, fontSize: 15 }}><span style={{ color: P.acc }}>→</span>{b}</p>)}
              {exp.tags.length > 0 && <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 }}>{exp.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>}
            </div></div>
          </div>
        </Tilt>
      </div>
    </Reveal>
  );
};

const ProjectCard = ({ p, i }) => (
  <Reveal delay={(i % 3) * 0.08} style={{ height: "100%" }}>
    <Tilt max={6} className="card dk" style={{ height: "100%", display: "flex", flexDirection: "column", padding: 26 }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 20 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, display: "grid", placeItems: "center", background: "rgba(124,92,255,.18)", color: "#b5a4ff" }}>{p.icon}</span>
        <span style={{ fontFamily: F.d, fontStyle: "italic", fontSize: 22, color: P.dkMute, marginLeft: 14 }}>{String(i + 1).padStart(2, "0")}</span>
        <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} on GitHub`} className="btn ol" style={{ marginLeft: "auto", padding: "8px 16px", fontSize: 13 }}><Github size={14} /> Code</a>
      </div>
      <h3 style={{ fontFamily: F.d, fontWeight: 400, fontSize: 30, lineHeight: 1.1, marginBottom: 12 }}>{p.title}</h3>
      <p style={{ lineHeight: 1.7, fontSize: 14.5, color: P.dkMute, flex: 1, marginBottom: 20 }}>{p.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
    </Tilt>
  </Reveal>
);

const HackCard = ({ h, i }) => (
  <Reveal delay={i * 0.1} style={{ height: "100%" }}>
    <Tilt max={5} style={{ height: "100%", padding: 28 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, display: "grid", placeItems: "center", background: "rgba(59,76,255,.09)", color: P.acc }}><Trophy size={20} /></span>
        <span className="tag">{h.period}</span>
      </div>
      <h3 style={{ fontFamily: F.d, fontWeight: 400, fontSize: 30, lineHeight: 1.1, marginBottom: 6 }}>{h.name}</h3>
      <div style={{ font: `500 12.5px ${F.m}`, color: P.acc, marginBottom: 14 }}>{h.org} · {h.role}</div>
      <p style={{ lineHeight: 1.7, fontSize: 14.5, color: P.mute, marginBottom: 16 }}>{h.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>{h.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
    </Tilt>
  </Reveal>
);

const CRow = ({ icon, label, val, href }) => {
  const Tag = href ? "a" : "div";
  return <Tag {...(href ? { href, target: /^(mailto|tel)/.test(href) ? undefined : "_blank", rel: "noreferrer" } : {})} className="card dk" style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px" }}>
    <span style={{ width: 42, height: 42, borderRadius: 12, display: "grid", placeItems: "center", background: "rgba(124,92,255,.18)", color: "#b5a4ff" }}>{icon}</span>
    <div style={{ minWidth: 0 }}><div style={{ font: `500 11px ${F.m}`, color: P.dkMute, textTransform: "uppercase", letterSpacing: ".12em" }}>{label}</div><div style={{ fontWeight: 600, overflowWrap: "anywhere" }}>{val}</div></div>
  </Tag>;
};

const ThemeBtn = ({ dark, onClick }) => (
  <button onClick={onClick} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} style={{ width: 40, height: 40, borderRadius: "50%", border: `1px solid ${P.line}`, background: "var(--pill)", color: P.ink, display: "grid", placeItems: "center" }}>
    <span key={String(dark)} style={{ display: "flex", animation: "spin .6s cubic-bezier(.2,.8,.2,1)" }}>{dark ? <Sun size={17} /> : <Moon size={17} />}</span>
  </button>
);

/* ───────── APP ───────── */
export default function App() {
  const [theme, setTheme] = useState(() => { try { const t = localStorage.getItem("theme"); if (t) return t; } catch (e) {} return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"; });
  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); try { localStorage.setItem("theme", theme); } catch (e) {} }, [theme]);
  const toggle = () => { document.documentElement.classList.add("tt"); setTheme((t) => (t === "dark" ? "light" : "dark")); setTimeout(() => document.documentElement.classList.remove("tt"), 600); };
  const [active, setActive] = useState("Home"), [scrolled, setScrolled] = useState(false), [menu, setMenu] = useState(false), [btt, setBtt] = useState(false), [prog, setProg] = useState(0);
  useEffect(() => {
    const s = document.createElement("style"); s.id = "pf"; s.textContent = CSS; document.getElementById("pf")?.remove(); document.head.appendChild(s);
    const on = () => {
      const y = scrollY; setScrolled(y > 40); setBtt(y > 500); const h = document.documentElement.scrollHeight - innerHeight; setProg(h > 0 ? y / h : 0);
      for (let i = NAV.length - 1; i >= 0; i--) { const el = document.getElementById(NAV[i].toLowerCase()); if (el && y >= el.offsetTop - 240) { setActive(NAV[i]); break; } }
    };
    addEventListener("scroll", on, { passive: true }); return () => removeEventListener("scroll", on);
  }, []);
  const skillsAll = SKILLS.flatMap((c) => c.skills);
  const C = { maxWidth: 1240, margin: "0 auto", padding: "0 32px" };

  return (
    <div style={{ background: P.bg, minHeight: "100vh" }}>
      <Cursor />
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, height: 3, zIndex: 120 }}><div style={{ width: `${prog * 100}%`, height: "100%", background: GRAD }} /></div>

      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: scrolled ? "12px 0" : "22px 0", transition: "all .4s", background: scrolled ? "var(--navbg)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", borderBottom: `1px solid ${scrolled ? P.line : "transparent"}` }}>
        <div style={{ ...C, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <a href="#home" style={{ fontFamily: F.d, fontSize: 28 }}>Surya<span style={{ color: P.acc }}>.</span></a>
          <div className="nav-d" style={{ display: "flex", gap: 2 }}>{NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className={`nav-a ${active === n ? "on" : ""}`}>{n}</a>)}</div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}><ThemeBtn dark={theme === "dark"} onClick={toggle} /><button className="ham" onClick={() => setMenu((m) => !m)} style={{ background: "none", border: `1px solid ${P.line}`, borderRadius: 99, padding: "8px 16px", font: `500 13px ${F.b}` }}>{menu ? "Close" : "Menu"}</button></div>
        </div>
        {menu && <div style={{ ...C, display: "flex", flexDirection: "column", paddingTop: 10 }}>{NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setMenu(false)} style={{ padding: "13px 0", borderBottom: `1px solid ${P.line}`, fontWeight: 500, color: active === n ? P.acc : P.ink }}>{n}</a>)}</div>}
      </nav>

      {/* HERO */}
      <section id="home" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--hx", e.clientX - r.left + "px"); e.currentTarget.style.setProperty("--hy", e.clientY - r.top + "px"); }} style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "140px 0 90px", position: "relative", overflow: "hidden" }}>
        <div className="grid-bg" /><div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(520px circle at var(--hx,70%) var(--hy,30%), rgba(59,76,255,.16), transparent 60%)" }} />
        <div style={{ ...C, position: "relative", width: "100%" }}>
          <div className="hero-g" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 70, alignItems: "center" }}>
            <div>
              <div className="fd" style={{ animationDelay: ".1s", display: "inline-flex", alignItems: "center", gap: 10, padding: "7px 16px", border: `1px solid ${P.line}`, borderRadius: 99, background: "var(--pill)", font: `500 12px ${F.m}`, marginBottom: 30 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: P.acc, animation: "pulse 1.6s infinite" }} />Based in Bengaluru, India
              </div>
              <h1 style={{ fontFamily: F.d, fontWeight: 400, fontSize: "clamp(44px,5.6vw,82px)", lineHeight: .95, letterSpacing: "-.025em", marginBottom: 28 }}>
                <span className="ln"><span style={{ animationDelay: ".2s" }}>{DATA.first}</span></span>
                <span className="ln"><span style={{ animationDelay: ".35s" }}><span className="shim">{DATA.last}</span></span></span>
              </h1>
              <div className="fd" style={{ animationDelay: ".7s" }}>
                <div style={{ font: `500 17px ${F.m}`, color: P.ink, marginBottom: 14, minHeight: 26 }}><span style={{ color: P.acc }}>›</span> <Typewriter words={DATA.roles} /></div>
                <p style={{ fontSize: 19, color: P.mute, lineHeight: 1.7, maxWidth: 540, marginBottom: 36 }}>{DATA.tagline}</p>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 54 }}>
                  <Magnetic href="#contact" className="btn pri">Get in touch</Magnetic>
                  <Magnetic href="#projects" className="btn sec">View projects</Magnetic>
                </div>
              </div>
              <div className="fd stats" style={{ animationDelay: ".9s", display: "grid", gridTemplateColumns: "repeat(4,auto)", gap: 44, paddingTop: 26, borderTop: `1px solid ${P.line}`, justifyContent: "start" }}>
                {[["8.53", "CGPA"], ["8", "Projects"], ["1", "Internship"], ["2+", "Club roles"]].map(([v, l]) => <div key={l}><div style={{ fontFamily: F.d, fontSize: 40, lineHeight: 1 }}>{v}</div><div style={{ font: `500 11px ${F.m}`, color: P.mute, textTransform: "uppercase", letterSpacing: ".12em", marginTop: 6 }}>{l}</div></div>)}
              </div>
            </div>
            <div className="fd" style={{ animationDelay: ".4s", display: "flex", justifyContent: "center" }}><Portrait /></div>
          </div>
        </div>
      </section>
      <Marquee items={skillsAll} />

      {/* ABOUT */}
      <Sec id="about" bg={P.bg}>
        <Title tag="Profile" title="About me" />
        <div className="two" style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 40, alignItems: "start" }}>
          <Reveal>
            <Tilt max={2} style={{ padding: 38 }}>
              <p style={{ fontSize: 19, lineHeight: 1.8, marginBottom: 18 }}>{DATA.bio}</p>
              <p style={{ fontSize: 16.5, color: P.mute, lineHeight: 1.8 }}>{DATA.bio2}</p>
              <div style={{ marginTop: 28, paddingTop: 24, borderTop: `1px solid ${P.line}`, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
                {[["Location", DATA.location], ["University", "PES University"], ["Email", DATA.email], ["Phone", DATA.phone]].map(([l, v]) => <div key={l} style={{ minWidth: 0 }}><div style={{ font: `500 11px ${F.m}`, textTransform: "uppercase", letterSpacing: ".12em", color: P.mute, marginBottom: 5 }}>{l}</div><div style={{ fontWeight: 600, fontSize: 15, overflowWrap: "anywhere" }}>{v}</div></div>)}
              </div>
            </Tilt>
          </Reveal>
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              <Counter to="8.53" label="CGPA" /><Counter to="8" suffix="+" label="Projects" /><Counter to="1" label="Internship" /><Counter to="2" suffix="+" label="Club roles" />
            </div>
            <Reveal delay={0.1}><Tilt max={2} style={{ padding: 26 }}>
              <div style={{ font: `500 11.5px ${F.m}`, textTransform: "uppercase", letterSpacing: ".14em", color: P.mute, marginBottom: 18 }}>Timeline</div>
              {TIMELINE.map(([y, l]) => <div key={y} style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 13 }}>
                <span style={{ font: `500 12px ${F.m}`, color: y === "Now" ? P.acc : P.mute, width: 38 }}>{y}</span>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: y === "Now" ? P.acc : P.line, animation: y === "Now" ? "pulse 1.6s infinite" : "none" }} /><span style={{ fontSize: 15 }}>{l}</span></div>)}
            </Tilt></Reveal>
          </div>
        </div>
      </Sec>

      {/* SKILLS */}
      <Sec id="skills" bg={P.surf}>
        <Title tag="Capabilities" title="Tech stack" sub="Languages, frameworks, and tools I use to ship end-to-end." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))", gap: 18 }}>{SKILLS.map((c, i) => <SkillPanel key={c.label} cat={c} i={i} />)}</div>
      </Sec>

      {/* EXPERIENCE */}
      <Sec id="experience" bg={P.bg} w={980}>
        <Title tag="Track record" title="Experience & education" />
        {DATA.experiences.map((e, i) => <LogCard key={i} exp={e} i={i} last={i === DATA.experiences.length - 1} />)}
      </Sec>

      {/* PROJECTS */}
      <Sec id="projects" bg={P.dk} dark>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>
          <Title tag="Selected work" title="Featured projects" dark />
          <Reveal style={{ marginBottom: 56 }}><a href={DATA.github} target="_blank" rel="noreferrer" className="btn ol"><Github size={16} /> github.com/GSuryaP <ExternalLink size={14} /></a></Reveal>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(360px,100%),1fr))", gap: 20 }}>{DATA.projects.map((p, i) => <ProjectCard key={i} p={p} i={i} />)}</div>
      </Sec>

      {/* HACKATHONS */}
      <Sec id="hackathons" bg={P.bg}>
        <Title tag="Competitions" title="Hackathons" sub="Company and community hackathons I've taken part in." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(320px,100%),1fr))", gap: 20 }}>{HACKATHONS.map((h, i) => <HackCard key={h.name} h={h} i={i} />)}</div>
      </Sec>

      {/* CONTACT */}
      <Sec id="contact" bg={P.dk} dark w={1100}>
        <Reveal>
          <h2 style={{ fontFamily: F.d, fontWeight: 400, fontSize: "clamp(42px,6.6vw,96px)", lineHeight: .98, letterSpacing: "-.02em", marginBottom: 22 }}>Let's build<br /><span className="shim">something great.</span></h2>
          <p style={{ fontSize: 18, color: P.dkMute, maxWidth: 540, lineHeight: 1.7, marginBottom: 48 }}>Happy to chat about projects, research collaborations, or open-source work. I usually reply within 24 hours.</p>
        </Reveal>
        <div className="two" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          <Reveal><div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <CRow icon={<Mail size={18} />} label="Email" val={DATA.email} href={`mailto:${DATA.email}`} />
            <CRow icon={<Phone size={18} />} label="Phone" val={DATA.phone} href={`tel:${DATA.phone}`} />
            <CRow icon={<MapPin size={18} />} label="Location" val={DATA.location} />
          </div></Reveal>
          <Reveal delay={0.1}><div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Magnetic className="btn lt" href="https://wa.me/919880410689?text=Hi%20Surya!%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect." target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> Message on WhatsApp</Magnetic>
            <Magnetic className="btn ol" href={`mailto:${DATA.email}?subject=Let's Connect&body=Hi Surya,%0D%0A%0D%0AI came across your portfolio and would love to connect.`}><Mail size={17} /> Send a mail</Magnetic>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[["GitHub", DATA.github, <Github size={15} />], ["LinkedIn", DATA.linkedin, <Linkedin size={15} />], ["Resume", DATA.resume, <Download size={15} />]].map(([l, h, ic]) => <a key={l} href={h} target="_blank" rel="noreferrer" download={l === "Resume" || undefined} className="btn ol" style={{ padding: "13px 8px", fontSize: 13 }}>{ic} {l}</a>)}
            </div>
          </div></Reveal>
        </div>
      </Sec>

      <footer style={{ background: P.dk, borderTop: `1px solid ${P.dkLine}`, color: P.dkMute, padding: "28px 0", position: "relative", zIndex: 2 }}>
        <div style={{ ...C, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 13 }}>
          <span>© {new Date().getFullYear()} Gonella Siva Sai Surya Prakash</span><span style={{ fontFamily: F.m }}>Built with React</span>
        </div>
      </footer>

      <button aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })} style={{ position: "fixed", bottom: 28, right: 28, zIndex: 120, width: 48, height: 48, borderRadius: "50%", border: "none", background: P.ink, color: P.bg, display: "grid", placeItems: "center", boxShadow: "0 12px 30px -8px rgba(11,16,32,.5)", opacity: btt ? 1 : 0, pointerEvents: btt ? "all" : "none", transform: btt ? "none" : "translateY(10px)", transition: "all .3s" }}><ArrowUp size={18} /></button>
    </div>
  );
}
