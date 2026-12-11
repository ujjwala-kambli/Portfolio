"use client";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useSpring,
  useTransform,
  useMotionValue,
} from "framer-motion";
import {
  Globe,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projects } from "@/lib/data";
import ProjectImage from "./ProjectImage";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

// Only real verified Vercel deployed projects
const vercelProjects = projects.filter(
  (p) => p.live && p.live.includes("vercel.app")
);

export default function ProjectGallery() {
  const total = vercelProjects.length;
  const [activeIdx, setActiveIdx] = useState(0);
  const activeProject = vercelProjects[activeIdx];

  const mediaRef = useRef(null);
  const tiltX = useSpring(2.5, { stiffness: 200, damping: 22 });
  const tiltY = useSpring(6, { stiffness: 200, damping: 22 });
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(30);
  const smoothGlareX = useSpring(glareX, { stiffness: 160, damping: 26 });
  const smoothGlareY = useSpring(glareY, { stiffness: 160, damping: 26 });

  const glareBg = useTransform(
    [smoothGlareX, smoothGlareY],
    ([x, y]) =>
      `radial-gradient(380px circle at ${x}% ${y}%, rgba(255, 255, 255, 0.28), transparent 60%)`
  );

  const handleMouseMove = (e) => {
    const el = mediaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const nx = (px / 100 - 0.5) * 2;
    const ny = (py / 100 - 0.5) * 2;

    glareX.set(px);
    glareY.set(py);
    tiltY.set(Math.max(-1, Math.min(1, nx)) * 10);
    tiltX.set(-Math.max(-1, Math.min(1, ny)) * 7);
  };

  const handleMouseLeave = () => {
    tiltX.set(2.5);
    tiltY.set(6);
    glareX.set(50);
    glareY.set(30);
  };

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total);

  return (
    <section
      id="projects"
      className="projects-normal-section clean3d-section"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        }
      }}
    >
      <div className="projects-normal-container clean3d-container">
        {/* Compact Header Row: Heading + Minimal Switcher */}
        <motion.div
          className="clean3d-top-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
        >
          <div className="clean3d-heading-left">
            <h2 className="section-main-heading clean3d-main-title">
              My <span className="heading-accent">Projects</span>
            </h2>
            <p className="section-sub-heading clean3d-main-sub">
              Live web platforms crafted for real businesses &amp; impact
            </p>
          </div>

          <div className="clean3d-nav-controls">
            <div className="clean3d-tabs-strip" role="tablist" aria-label="Projects">
              {vercelProjects.map((p, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={p.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIdx(idx)}
                    className={`clean3d-tab-btn ${isActive ? "is-active" : ""}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="clean3d-active-pill"
                        className="clean3d-tab-bg"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="clean3d-tab-label">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="clean3d-arrows">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="clean3d-arrow-btn"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="clean3d-arrow-btn"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Single-Place 3D Stage (Pure Floating 3D Image Left + Purpose & Importance Right) */}
        <div className="clean3d-single-stage">
          {/* LEFT: Pure 3D Website Image (No Square Box) */}
          <div
            ref={mediaRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="clean3d-media-col"
          >
            <AnimatePresence mode="wait">
              <motion.a
                key={activeProject.title}
                href={activeProject.live}
                target="_blank"
                rel="noreferrer"
                className="clean3d-image-link"
                style={{
                  rotateX: tiltX,
                  rotateY: tiltY,
                  transformPerspective: 1250,
                }}
                initial={{
                  opacity: 0,
                  y: 28,
                  rotateX: 12,
                  rotateY: -12,
                  scale: 0.92,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 2.5,
                  rotateY: 6,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: -22,
                  rotateX: -8,
                  rotateY: 10,
                  scale: 0.94,
                }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                aria-label={`Open ${activeProject.title} live website`}
              >
                <ProjectImage
                  src={activeProject.img}
                  title={activeProject.title}
                />
                <motion.div
                  className="clean3d-optical-glare"
                  style={{ background: glareBg }}
                  aria-hidden="true"
                />
                <span className="clean3d-hover-cue" aria-hidden="true">
                  <span>Visit Live</span>
                  <ArrowUpRight size={14} />
                </span>
              </motion.a>
            </AnimatePresence>
          </div>

          {/* RIGHT: Clean Purpose & Key Importance (No Tools, No Source Code) */}
          <div className="clean3d-info-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.title}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.42, delay: 0.08, ease: LUXURY_EASE }}
                className="clean3d-info-inner"
              >
                <div className="clean3d-meta-line">
                  <span className="clean3d-eyebrow">
                    0{activeIdx + 1} &mdash; {activeProject.cat}
                  </span>
                  <span className="clean3d-live-status">
                    <span className="live-status-dot-pulse" />
                    <span>Live</span>
                  </span>
                </div>

                <h3 className="clean3d-title">{activeProject.title}</h3>

                <p className="clean3d-desc">{activeProject.desc}</p>

                {activeProject.features && activeProject.features.length > 0 && (
                  <div className="clean3d-importance-block">
                    <span className="clean3d-importance-label">
                      Key Impact &amp; Value
                    </span>
                    <ul className="clean3d-highlights">
                      {activeProject.features.map((feat, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.32,
                            delay: 0.14 + i * 0.05,
                            ease: LUXURY_EASE,
                          }}
                          className="clean3d-highlight-item"
                        >
                          <span className="clean3d-check-icon" aria-hidden="true">
                            <Check size={12} strokeWidth={2.8} />
                          </span>
                          <span>{feat}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="clean3d-actions">
                  <motion.a
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="npc-btn-primary"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <Globe size={16} />
                    <span>Open Live Demo</span>
                    <ArrowUpRight size={15} className="arch-btn-arrow" />
                  </motion.a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
