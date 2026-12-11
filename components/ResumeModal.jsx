"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, ExternalLink, FileText, X } from "lucide-react";

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function openResumeViewer() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-resume-modal"));
  }
}

export default function ResumeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-resume-modal", handleOpen);
    return () => window.removeEventListener("open-resume-modal", handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Ujjwala Kambli Resume Preview"
        >
          <motion.div
            className="resume-modal-shell"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Toolbar with Open in New Tab & Download Option */}
            <div className="resume-modal-header">
              <div className="resume-modal-title-wrap">
                <span className="resume-modal-icon" aria-hidden="true">
                  <FileText size={17} />
                </span>
                <div>
                  <h3 className="resume-modal-title">Ujjwala Kambli &mdash; Resume</h3>
                  <span className="resume-modal-sub">Preview &amp; Download PDF</span>
                </div>
              </div>

              <div className="resume-modal-actions">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="resume-modal-open-btn"
                >
                  <ExternalLink size={15} />
                  <span>Full View</span>
                </a>

                <a
                  href="/resume.pdf"
                  download="Ujjwala_Kambli_Resume.pdf"
                  className="resume-modal-download-btn"
                >
                  <Download size={15} />
                  <span>Download Resume</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="resume-modal-close-btn"
                  aria-label="Close resume preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="resume-modal-body">
              <iframe
                src="/resume.pdf#view=FitH"
                title="Ujjwala Kambli Resume PDF"
                className="resume-modal-iframe"
              />
              <div className="resume-modal-mobile-fallback">
                <p>
                  Having trouble scrolling the inline PDF on mobile? Use{" "}
                  <strong>Full View</strong> or <strong>Download Resume</strong>{" "}
                  above.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
