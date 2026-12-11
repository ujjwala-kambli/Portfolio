"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import About from "@/components/About";
import Experience from "@/components/Experience";
import ProjectGallery from "@/components/ProjectGallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ResumeModal from "@/components/ResumeModal";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="ps-main-flow">
        <Hero />
        <TechMarquee />
        <About />
        <Experience />
        <ProjectGallery />
        <Contact />
      </main>
      <Footer />
      <ResumeModal />
    </>
  );
}
