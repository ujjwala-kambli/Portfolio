"use client";
import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Code2, Check } from "lucide-react";
import { skills } from "@/lib/data";

const domainPreviews = {
  Frontend: {
    title: "Aurevia Estates Platform",
    img: "/projects/real-estate.png",
    badge: "HTML5 · React · Next.js 15 · Tailwind CSS",
    url: "real-estate-lake.vercel.app",
  },
  Backend: {
    title: "E-Cube Electrosolutions",
    img: "/projects/e-cube-electronics.png",
    badge: "Node.js · Express.js · REST APIs · PHP",
    url: "e-cube-electronics.vercel.app",
  },
  Databases: {
    title: "Students Study Centre Portal",
    img: "/projects/students-study-centre.png",
    badge: "MySQL · Relational Database Schema",
    url: "students-study-centre.org",
  },
  "Development Tools": {
    title: "Architectural Wooden Website",
    img: "/projects/architectural-wooden.png",
    badge: "Git · GitHub · Vercel Deployments",
    url: "architectural-wooden-demo-web.vercel.app",
  },
};

export default function TechnicalUniverse() {
  const cats = Object.keys(skills);
  const [active, setActive] = useState(cats[0]);
  const preview = domainPreviews[active] || domainPreviews.Frontend;

  return (
    <section id="skills" className="panel black tech">
      {/* Header and Domain Tabs */}
      <div className="tech-head-row">
        <div>
          <span className="section-pill tech-pill">SKILLS INVENTORY</span>
          <h2 className="h-pink tech-heading-title">TECHNICAL UNIVERSE</h2>
        </div>
        <div className="tech-btns-horizontal">
          {cats.map((c) => (
            <button
              key={c}
              className={`pill tech-tab-pill ${active === c ? "on" : ""}`}
              onClick={() => setActive(c)}
            >
              <span className="pill-indicator" />
              <span className="pill-text">{c}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Grid: Preview + Skill List */}
      <div className="tech-body-grid">
        {/* Real Website Showcase Preview Screen */}
        <div className="tech-photo tech-showcase-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="tech-screen-card"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <div className="tech-browser-bar">
                <div className="tech-dots">
                  <span className="t-dot dot-red" />
                  <span className="t-dot dot-yellow" />
                  <span className="t-dot dot-green" />
                </div>
                <span className="tech-url">{preview.url}</span>
                <span className="tech-tag-badge">Live Vercel App</span>
              </div>

              <div className="tech-img-viewport">
                <Image
                  src={preview.img}
                  alt={preview.title}
                  width={480}
                  height={260}
                  className="tech-screen-img"
                />
                <div className="tech-img-gradient-overlay" />
                <div className="tech-floating-info">
                  <span className="tech-preview-title">{preview.title}</span>
                  <div className="tech-badge-pill">
                    <Sparkles size={11} className="text-pink" />
                    <span>{preview.badge}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Skills Text & Badges */}
        <div className="tech-text">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="skill-chips-container"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <div className="skill-active-category">
                <Code2 size={16} className="text-pink" />
                <span>{active} Languages &amp; Stack</span>
              </div>

              <ul className="skill-list">
                {skills[active].map((s) => (
                  <li key={s} className="skill-badge-item">
                    <Check size={12} className="skill-check-icon" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
