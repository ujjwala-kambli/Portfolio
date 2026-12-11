"use client";
import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Linkedin, Github, Mail, FileText } from "lucide-react";
import { openResumeViewer } from "./ResumeModal";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills & Experience", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateActiveNav = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 30);

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection("#contact");
        return;
      }

      const marker = scrollY + Math.max(160, Math.round(window.innerHeight * 0.28));
      let current = "#home";

      for (const [, href] of links) {
        const id = href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + scrollY;
          if (top <= marker) {
            current = href;
          }
        }
      }

      setActiveSection(current);
    };

    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    window.addEventListener("resize", updateActiveNav, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveNav);
      window.removeEventListener("resize", updateActiveNav);
    };
  }, []);

  return (
    <header className={`nav-header ${scrolled ? "nav-scrolled" : ""}`}>
      <div className="nav-container">
        {/* Brand Logo */}
        <a
          href="#home"
          className="nav-brand-logo"
          aria-label="Ujjwala Kambli"
          onClick={() => setActiveSection("#home")}
        >
          <div className="logo-symbol-wrap">
            <svg
              width="38"
              height="38"
              viewBox="0 0 44 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="logo-svg"
            >
              {/* Outer decorative ring */}
              <circle
                cx="22"
                cy="22"
                r="20"
                stroke="#D7BDB0"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              {/* Solid Inner Badge */}
              <rect x="7" y="7" width="30" height="30" rx="9" fill="#2D2522" />
              {/* Stylized UK Monogram */}
              <path
                d="M14 15V23C14 25.2 15.8 27 18 27C20.2 27 22 25.2 22 23V15"
                stroke="#F5EBE1"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M25 15V29M31 16L25 22L31 29"
                stroke="#D7BDB0"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="brand-text-block">
            <span className="brand-title">UJJWALA KAMBLI</span>
            <span className="brand-tag">WEB DEVELOPER</span>
          </div>
        </a>

        {/* Dynamic Floating Pill Navigation with Live Scroll-Spy */}
        <nav className="nav-menu-links" aria-label="Primary Navigation">
          {links.map(([label, href]) => {
            const isActive = activeSection === href;
            return (
              <a
                key={href}
                href={href}
                onClick={() => setActiveSection(href)}
                aria-current={isActive ? "page" : undefined}
                className={`nav-link-item ${isActive ? "is-active" : ""}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="nav-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-link-label">
                  {isActive && <span className="nav-active-dot" aria-hidden="true" />}
                  {label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Action Group */}
        <div className="nav-action-group">
          <div className="nav-social-row">
            <a
              href="https://www.linkedin.com/in/ujjwala-kambli/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="nav-social-pill"
            >
              <Linkedin size={15} />
            </a>
            <a
              href="https://github.com/ujjwala-kambli"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="nav-social-pill"
            >
              <Github size={15} />
            </a>
            <a
              href="mailto:ujjwalakambli49@gmail.com"
              aria-label="Email"
              className="nav-social-pill"
            >
              <Mail size={15} />
            </a>
          </div>

          <button
            type="button"
            onClick={openResumeViewer}
            className="nav-resume-btn"
          >
            <FileText size={14} />
            <span>Resume</span>
          </button>

          <a href="#contact" className="nav-connect-btn">
            <span>Let&apos;s Connect</span>
          </a>

          <button
            className="nav-burger-btn"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Navigation"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mobile-links-container">
              {links.map(([label, href]) => {
                const isActive = activeSection === href;
                return (
                  <a
                    key={href}
                    href={href}
                    className={`mobile-link ${isActive ? "is-active" : ""}`}
                    onClick={() => {
                      setActiveSection(href);
                      setOpen(false);
                    }}
                  >
                    {isActive && <span className="nav-active-dot" aria-hidden="true" />}
                    <span>{label}</span>
                  </a>
                );
              })}
              <div className="mobile-socials-row">
                <a
                  href="https://www.linkedin.com/in/ujjwala-kambli/"
                  target="_blank"
                  rel="noreferrer"
                  className="nav-social-pill"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="https://github.com/ujjwala-kambli"
                  target="_blank"
                  rel="noreferrer"
                  className="nav-social-pill"
                >
                  <Github size={16} />
                </a>
                <a
                  href="mailto:ujjwalakambli49@gmail.com"
                  className="nav-social-pill"
                >
                  <Mail size={16} />
                </a>
              </div>
              <button
                type="button"
                className="nav-resume-btn"
                style={{ textAlign: "center", justifyContent: "center", width: "100%", marginTop: 10 }}
                onClick={() => {
                  setOpen(false);
                  openResumeViewer();
                }}
              >
                <FileText size={15} />
                <span>View Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Scroll Progress Indicator */}
      <motion.div
        className="nav-scroll-progress"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />
    </header>
  );
}
