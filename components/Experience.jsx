"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const milestones = [
  {
    id: "softmusk",
    role: "Software Developer Intern",
    company: "SOFTMUSK INFO PVT. LTD.",
    period: "June 2024 – July 2024",
    type: "Industry Internship",
    responsibilities: [
      "Worked on Company's v2 website and optimized code by improving code reusability.",
      "Worked with Senior Developer to write code from scratch for clients.",
      "Worked with Back-End Developer to edit existing projects.",
      "Worked on web debugging tools like Chrome Developer Console.",
      "Learned how to minify the code – CSS and JS.",
      "Fixed bugs of platform of the website and worked on various areas of software product development.",
      "Assist team with testing code in multiple browsers.",
    ],
  },
  {
    id: "datagenix",
    role: "Web Development Contributor",
    company: "DataGenixAI",
    period: "2024",
    type: "Client Projects",
    responsibilities: [
      "Engineered mobile-first responsive web layouts with React.js & modern CSS architectures.",
      "Collaborated on live client platforms including Khare Electrans and Architectural Wooden demo.",
      "Conducted cross-browser performance testing to ensure 100/100 Core Web Vitals.",
      "Assisted with version control, feature branch merges, and Vercel cloud deployment pipelines.",
    ],
  },
  {
    id: "bca",
    role: "Bachelor of Computer Applications (BCA)",
    company: "SNDT Women's College of Sawantwadi",
    period: "2023 – 2026",
    type: "Degree with Distinction (7.87 CGPA)",
    responsibilities: [
      "Graduated with 7.87 CGPA (First Class with Distinction) in Computer Applications.",
      "Secured 3rd Rank in College-Level Poster-Making & UI/UX Design Competition.",
      "Deep practical coursework in C, C++, Java, PHP, MySQL, and Data Structures.",
      "Built Students Study Centre management portal with relational database integration.",
    ],
  },
];

export default function Experience() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 78%", "end 72%"],
  });
  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="skills" className="experience-clean-section">
      <div className="experience-clean-container">
        {/* Section Heading */}
        <motion.div
          className="section-title-wrap"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: LUXURY_EASE }}
        >
          <div className="cute-section-badge">
            <span>CAREER JOURNEY &amp; CREDENTIALS</span>
          </div>
          <h2 className="section-main-heading">
            Experience &amp; <span className="heading-accent">Milestones</span>
          </h2>
          <p className="section-sub-heading">
            Verified industry roles, client platforms &amp; academic
            distinctions
          </p>
        </motion.div>

        {/* Luxury Architectural Timeline Experience List */}
        <div ref={listRef} className="editorial-experience-list">
          {/* Scroll-driven vertical architectural spine */}
          <div className="editorial-timeline-track" aria-hidden="true">
            <motion.div
              className="editorial-timeline-progress"
              style={{ scaleY: smoothScaleY }}
            />
          </div>

          {milestones.map((m, idx) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: LUXURY_EASE,
              }}
              className="editorial-exp-row"
            >
              {/* Timeline Node */}
              <motion.span
                className="editorial-exp-node"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.12 + idx * 0.08, ease: LUXURY_EASE }}
                aria-hidden="true"
              />

              {/* Left Column: Period & Type */}
              <div className="editorial-exp-meta">
                <span className="editorial-exp-period">{m.period}</span>
                <span className="editorial-exp-type">{m.type}</span>
              </div>

              {/* Right Column: Role, Company & Clean Bullet Points */}
              <div className="editorial-exp-body">
                <div className="editorial-exp-header">
                  <h3 className="editorial-exp-role">{m.role}</h3>
                  <span className="editorial-exp-company">{m.company}</span>
                </div>

                <ul className="editorial-resp-list">
                  {m.responsibilities.map((point, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.08 + i * 0.045,
                        ease: LUXURY_EASE,
                      }}
                      className="editorial-resp-item"
                    >
                      <span className="editorial-bullet-dot">&bull;</span>
                      <span className="editorial-resp-text">{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
