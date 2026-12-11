"use client";
import { motion } from "framer-motion";
import { 
  Code2, 
  Sparkles, 
  Layers, 
  Zap, 
  Database, 
  Server, 
  CheckCircle2, 
  ArrowUpRight 
} from "lucide-react";
import Reveal from "./Reveal";

const specialities = [
  {
    icon: Code2,
    title: "Frontend Architecture & Modern Web Apps",
    desc: "Engineering high-performance single page and server-rendered web applications using Next.js 15 App Router, React 19, and modular component systems.",
    tags: ["React 19", "Next.js 15", "JavaScript ES6+", "HTML5/CSS3"],
  },
  {
    icon: Sparkles,
    title: "Interactive UI/UX & Motion Engineering",
    desc: "Designing and developing pixel-perfect, accessible user interfaces with fluid animations, Framer Motion transitions, and modern Tailwind CSS.",
    tags: ["Tailwind CSS", "Framer Motion", "Responsive Design", "UI/UX"],
  },
  {
    icon: Server,
    title: "Backend Engineering & RESTful APIs",
    desc: "Building scalable backend endpoints, REST API services, client-server data synchronization, and asynchronous application workflows with Node.js and Express.",
    tags: ["Node.js", "Express.js", "PHP", "REST APIs"],
  },
  {
    icon: Database,
    title: "Database Modeling & Relational Systems",
    desc: "Designing relational database schemas, structured MySQL tables, optimized queries, and secure full-stack data persistence.",
    tags: ["MySQL", "SQL Queries", "Database Design"],
  },
];

export default function CaseStudies() {
  const scrollToWork = (e) => {
    e.preventDefault();
    const elem = document.querySelector("#work");
    if (elem) elem.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="specialities" className="panel black specialities-panel">
      <Reveal className="specialities-content">
        {/* Header */}
        <div className="spec-header">
          <div className="section-pill-wrap">
            <Sparkles size={13} className="pill-sparkle text-pink" />
            <span className="section-pill">CORE COMPETENCIES</span>
          </div>
          <h2 className="spec-heading">
            MY <span className="h-pink">SPECIALITIES</span>
          </h2>
          <p className="spec-subtext">
            Specialized engineering domains and architectural capabilities applied across production projects:
          </p>
        </div>

        {/* 4 Core Speciality Cards */}
        <div className="spec-grid">
          {specialities.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="spec-card"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
              >
                <div className="spec-card-head">
                  <div className="spec-icon-wrap">
                    <Icon size={18} className="spec-icon" />
                  </div>
                  <h3 className="spec-card-title">{item.title}</h3>
                </div>
                <p className="spec-card-desc">{item.desc}</p>
                <div className="spec-tags-wrap">
                  {item.tags.map((tag) => (
                    <span key={tag} className="spec-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Feature Badges */}
        <div className="spec-footer">
          <div className="spec-footer-badges">
            <div className="spec-pill-badge">
              <Zap size={13} className="text-pink" />
              <span>100/100 Core Web Vitals</span>
            </div>
            <div className="spec-pill-badge">
              <CheckCircle2 size={13} className="text-emerald" />
              <span>Clean Code &amp; Version Control</span>
            </div>
          </div>
          <a href="#work" onClick={scrollToWork} className="spec-action-btn">
            <span>Explore Projects</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
