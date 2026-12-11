"use client";
import { Linkedin, Github, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer-creative-section">
      <div className="footer-creative-container">
        <div className="footer-top-row">
          <div className="footer-brand-info">
            <span className="footer-brand-badge">UK</span>
            <div>
              <div className="footer-brand-name">UJJWALA KAMBLI</div>
              <div className="footer-brand-sub">Software Developer &amp; BCA Graduate (7.87 CGPA)</div>
            </div>
          </div>

          <div className="footer-nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills &amp; Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social-group">
            <a
              href="https://www.linkedin.com/in/ujjwala-kambli/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="footer-social-btn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="https://github.com/ujjwala-kambli"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="footer-social-btn"
            >
              <Github size={16} />
            </a>
            <a
              href="mailto:ujjwalakambli49@gmail.com"
              aria-label="Email"
              className="footer-social-btn"
            >
              <Mail size={16} />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Back to Top"
              className="footer-social-btn footer-top-arrow"
              title="Back to Top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        <div className="footer-bottom-row">
          <p>© {new Date().getFullYear()} Ujjwala Kambli. All rights reserved.</p>
          <p className="footer-made-with">Crafted with Next.js 15, React 19 &amp; Modern Architecture</p>
        </div>
      </div>
    </footer>
  );
}
