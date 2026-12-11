"use client";
import { motion } from "framer-motion";
import Portrait from "./Portrait";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const techTags = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Express.js",
  "PHP",
  "MySQL",
  "Git",
];

export default function About() {
  return (
    <section id="about" className="about-creative-section">
      <div className="about-creative-container">
        {/* Main WHO AM I Signature Feature */}
        <motion.div
          className="whoami-main-card"
          initial={{ opacity: 0, y: 36, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <div className="whoami-text-side">
            <motion.h2
              className="whoami-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
            >
              WHO AM I?
            </motion.h2>

            <motion.p
              className="whoami-lead-p"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.16, ease: LUXURY_EASE }}
            >
              I&apos;m a BCA graduate and web developer — frontend, software and a
              creative problem solver — building modern, responsive and
              user-friendly websites.
            </motion.p>

            <motion.p
              className="whoami-sub-p"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.24, ease: LUXURY_EASE }}
            >
              I&apos;m currently improving my skills in React, Next.js, Node.js and
              SQL while working on real-world web development projects.
            </motion.p>

            <motion.div
              className="whoami-tags-row"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.32, ease: LUXURY_EASE }}
            >
              {techTags.map((tag, idx) => (
                <span key={tag} className="whoami-tag-group">
                  <span className="whoami-pill">{tag}</span>
                  {idx < techTags.length - 1 && (
                    <span className="whoami-dot">·</span>
                  )}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="whoami-photo-side"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.72, delay: 0.18, ease: LUXURY_EASE }}
          >
            <div className="photo-backdrop-glow" />
            <Portrait className="whoami-cutout-img" />
            <motion.span
              className="whoami-cursive-signature"
              initial={{ opacity: 0, rotate: -8 }}
              whileInView={{ opacity: 1, rotate: -4 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.36, ease: LUXURY_EASE }}
            >
              get to know me
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
