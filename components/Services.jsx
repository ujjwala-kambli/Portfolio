"use client";
import Image from "next/image";
import Reveal from "./Reveal";
import { Sparkles, Activity, Zap, CheckCircle2 } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="panel black">
      <Reveal>
        <div className="section-head-center">
          <span className="section-pill">LIVE PRODUCTION WORK</span>
          <h2 className="h-pink center">WHAT I BUILD</h2>
          <p className="section-sub-center">
            Real production web interfaces, robust backend APIs, and full-stack
            systems deployed and live on Vercel.
          </p>
        </div>
      </Reveal>

      <div className="services">
        {/* Card 1: Luxury Real Estate - Live Vercel App */}
        <Reveal delay={0.06} className="svc svc-frontend">
          <div className="svc-visual svc-site-demo">
            <div className="mini-browser-bar">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
              <span className="bar-url">real-estate-lake.vercel.app</span>
            </div>
            <div className="site-preview-frame">
              <Image
                src="/projects/real-estate.png"
                alt="Aurevia Estates Live Vercel Website"
                width={480}
                height={260}
                className="site-preview-img"
              />
              <div className="site-overlay-badge">
                <Sparkles size={11} className="text-pink" />
                <span>Aurevia Estates · Live Vercel</span>
              </div>
            </div>
          </div>
          <div className="strip">
            Frontend &amp; Architecture — Aurevia Estates
          </div>
          <ul className="svc-list">
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>
                Pixel-perfect luxury real estate interfaces &amp; mobile UX
              </span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>
                Next.js, React &amp; Tailwind CSS with fluid motion transitions
              </span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>
                Interactive consultation scheduling &amp; lead capture workflows
              </span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>Mobile-first architecture with high Core Web Vitals</span>
            </li>
          </ul>
        </Reveal>

        {/* Card 2: E-Commerce Storefront - Live Vercel App */}
        <Reveal delay={0.14} className="svc svc-backend">
          <div className="svc-visual svc-site-demo">
            <div className="mini-browser-bar">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
              <span className="bar-url">e-cube-electronics.vercel.app</span>
            </div>
            <div className="site-preview-frame">
              <Image
                src="/projects/e-cube-electronics.png"
                alt="E-Cube Electrosolutions Live Vercel Website"
                width={480}
                height={260}
                className="site-preview-img"
              />
              <div className="site-overlay-badge">
                <Activity size={11} className="text-pink" />
                <span>E-Cube · Live Storefront</span>
              </div>
            </div>
          </div>
          <div className="strip">E-Commerce Store — E-Cube Electronics</div>
          <ul className="svc-list">
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>
                Responsive consumer electronics catalog &amp; technical specs
              </span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>
                Dynamic cart state management &amp; streamlined checkout flow
              </span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>Modern interactive product cards and customer reviews</span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>
                High-performance mobile storefront with zero layout shift
              </span>
            </li>
          </ul>
        </Reveal>

        {/* Card 3: Industrial Engineering - Live Vercel App */}
        <Reveal delay={0.22} className="svc svc-fullstack">
          <div className="svc-visual svc-site-demo">
            <div className="mini-browser-bar">
              <span className="dot dot-red" />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
              <span className="bar-url">khare-electrans.vercel.app</span>
            </div>
            <div className="site-preview-frame">
              <Image
                src="/projects/khare-electrans.png"
                alt="Khare Electrans Live Vercel Website"
                width={480}
                height={260}
                className="site-preview-img"
              />
              <div className="site-overlay-badge">
                <Zap size={11} className="text-pink" />
                <span>Khare Electrans · Industrial</span>
              </div>
            </div>
          </div>
          <div className="strip">Corporate Engineering — Khare Electrans</div>
          <ul className="svc-list">
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>Industrial high-voltage power transformer catalog</span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>
                Corporate engineering standards &amp; ISO compliance showcase
              </span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>Commercial client inquiry &amp; RFQ routing portal</span>
            </li>
            <li>
              <CheckCircle2 size={13} className="svc-check" />
              <span>
                Production deployment, enterprise security &amp; SEO tuning
              </span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
