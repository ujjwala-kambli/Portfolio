"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FileText, ArrowRight, Send } from "lucide-react";
import { openResumeViewer } from "./ResumeModal";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const rotatingRoles = [
  "Frontend Web Developer",
  "React 19 & Next.js 15 Architect",
  "MERN Stack Specialist",
  "Modern UI/UX Engineering",
];

const ownerLetters = ["U", "J", "J", "W", "A", "L", "A", "'", "S"];
const portfolioLetters = ["P", "O", "R", "T", "F", "O", "L", "I", "O"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  const heroRef = useRef(null);

  // Subtle interactive ambient spotlight preserving warm cream #F5EBE1 canvas
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(42);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24 });
  const spotlightBg = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(640px circle at ${x}% ${y}%, rgba(206, 90, 122, 0.08), transparent 65%)`
  );

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    pointerX.set(((e.clientX - rect.left) / rect.width) * 100);
    pointerY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  useEffect(() => {
    const currentRole = rotatingRoles[roleIndex];
    let timer;

    if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
      setTypingSpeed(120);
    } else {
      timer = setTimeout(() => {
        const nextText = isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1);
        setDisplayText(nextText);
        setTypingSpeed(isDeleting ? 45 : 90);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      className="wow-hero-section magazine-hero-section"
    >
      {/* Ambient Spotlight Preserving #F5EBE1 Cream Background */}
      <motion.div
        className="hero-cursor-spotlight"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />

      <div className="magazine-cover-container">
        {/* STEP 1 -> 2: "WELCOME TO MY PORTFOLIO" appears in center, then glides up to top-center */}
        <div className="magazine-top-bar hero-center-bar">
          <motion.span
            className="mag-bar-line"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 1.05, ease: LUXURY_EASE }}
            style={{ originX: 1 }}
            aria-hidden="true"
          />

          <motion.span
            className="mag-bar-center-title"
            initial={{ opacity: 0, y: 135, scale: 1.24 }}
            animate={{
              opacity: [0, 1, 1],
              y: [135, 135, 0],
              scale: [1.24, 1.24, 1],
            }}
            transition={{
              duration: 1.28,
              times: [0, 0.45, 1],
              ease: LUXURY_EASE,
            }}
          >
            WELCOME TO MY PORTFOLIO
          </motion.span>

          <motion.span
            className="mag-bar-line"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 1.05, ease: LUXURY_EASE }}
            style={{ originX: 0 }}
            aria-hidden="true"
          />
        </div>

        {/* STEP 3: Main Middle Centerpiece "UJJWALA'S PORTFOLIO" (Settles Completely Stable) */}
        <div
          className="magazine-portfolio-stage hero-wordmark-stage"
          aria-label="Ujjwala's Portfolio"
        >
          <div className="magazine-portfolio-word hero-owner-row">
            {ownerLetters.map((char, idx) => (
              <motion.span
                key={`owner-${idx}`}
                className="mag-letter mag-letter-pink hero-owner-letter"
                initial={{ opacity: 0, y: 34, rotateX: -45, scale: 0.92 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 0.55,
                  delay: 1.32 + 0.035 * idx,
                  ease: LUXURY_EASE,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.06,
                  color: "#2D2522",
                  transition: { type: "spring", stiffness: 360, damping: 16 },
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>

          <div className="magazine-portfolio-word">
            {portfolioLetters.map((char, idx) => (
              <motion.span
                key={`port-${idx}`}
                className="mag-letter mag-letter-dark"
                initial={{ opacity: 0, y: 46, rotateX: -50, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotateX: 0,
                  scale: 1,
                }}
                transition={{
                  duration: 0.6,
                  delay: 1.52 + 0.04 * idx,
                  ease: LUXURY_EASE,
                }}
                whileHover={{
                  y: -10,
                  scale: 1.06,
                  color: "#CE5A7A",
                  transition: { type: "spring", stiffness: 360, damping: 16 },
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        {/* STEP 4: Both Sides Slide In Smoothly, Then Stay Stable */}
        <div className="magazine-hero-columns hero-two-col">
          {/* LEFT COLUMN: Slides in from Left */}
          <motion.div
            className="mag-col-left"
            initial={{ opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 2.02, ease: LUXURY_EASE }}
          >
            <div className="mag-manifesto">
              <span>DESIGNING</span>
              <span>FLUID</span>
              <span>DIGITAL</span>
              <span>EXPERIENCES.</span>
            </div>

            <span className="mag-short-rule" aria-hidden="true" />

            <div className="mag-typewriter-box">
              <span className="mag-spec-label">Specialized in</span>
              <span className="mag-spec-dynamic">
                {displayText}
                <span className="typewriter-blinking-cursor">|</span>
              </span>
            </div>
          </motion.div>

          <motion.span
            className="mag-columns-divider"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 2.08, ease: LUXURY_EASE }}
            aria-hidden="true"
          />

          {/* RIGHT COLUMN: Slides in from Right */}
          <motion.div
            className="mag-col-right"
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 2.02, ease: LUXURY_EASE }}
          >
            <div className="mag-signature-lockup">
              <span className="mag-cursive-first">Ujjwala</span>
              <h1 className="mag-condensed-last">KAMBLI</h1>
            </div>

            <div className="mag-role-kicker">
              FULL-STACK WEB DEVELOPER &bull; BCA GRADUATE
            </div>

            <span className="mag-short-rule" aria-hidden="true" />

            <p className="mag-bio-copy">
              Designing and engineering fluid, accessible digital experiences,
              production web applications, and modern user interfaces.
            </p>
          </motion.div>
        </div>

        {/* STEP 5: Executive Action Bar Fades Up and Page Settles */}
        <motion.div
          className="mag-cta-strip"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 2.35, ease: LUXURY_EASE }}
        >
          <div className="editorial-cta-row mag-cta-row">
            <motion.a
              href="#projects"
              className="editorial-circle-cta"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="editorial-circle-icon">
                <ArrowRight size={18} />
              </span>
              <span className="editorial-circle-label">
                Explore Selected Work
              </span>
            </motion.a>

            <motion.button
              type="button"
              onClick={openResumeViewer}
              className="wow-btn-primary editorial-btn-resume"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <FileText size={16} />
              <span>VIEW RESUME</span>
            </motion.button>

            <motion.a
              href="#contact"
              className="wow-btn-outline editorial-btn-contact"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <Send size={15} />
              <span>Get In Touch</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
