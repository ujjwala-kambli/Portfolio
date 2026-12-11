"use client";
import { motion } from "framer-motion";
import ProjectImage from "./ProjectImage";
import Reveal from "./Reveal";
import { projects } from "@/lib/data";
export default function DevelopmentShowcase() {
  return (
    <section className="panel black">
      <Reveal className="head-row"><p>Selected builds shown on device frames — each preview links to its repository.</p><h2 className="h-pink">DEVELOPMENT SHOWCASE</h2></Reveal>
      <div className="grid4">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 4) * 0.08} className="phone-wrap">
            <motion.a href={p.repo} target="_blank" rel="noreferrer" className="phone" whileHover={{ scale: 1.05, borderColor: "#EF91C7" }}>
              <span className="notch" /><ProjectImage src={p.img} title={p.title} />
            </motion.a>
            <div className="pname">{p.title}</div>
            <small className="cat pink">{p.cat}</small>
            <p className="mini">{p.desc} <i>{p.tech.join(" · ")}</i></p>
            <a className="view" href={p.repo} target="_blank" rel="noreferrer">View project →</a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
