import Reveal from "./Reveal";
export default function Testimonials() {
  return (
    <section className="panel black">
      <Reveal><h2 className="h-pink">TESTIMONIALS</h2></Reveal>
      <Reveal className="empty" delay={0.1}><span className="sign">Coming soon</span><p>Kind words from collaborators and clients will appear here.</p></Reveal>
    </section>
  );
}
