"use client";
import {
  HtmlIcon,
  CssIcon,
  JsIcon,
  ReactIcon,
  NextIcon,
  TailwindIcon,
  NodeIcon,
  ExpressIcon,
  MysqlIcon,
  PhpIcon,
  GitIcon,
  PythonIcon,
  JavaIcon,
} from "./TechIcons";

const row1 = [
  { name: "React 19", icon: ReactIcon, tag: "Frontend" },
  { name: "Next.js 15", icon: NextIcon, tag: "Architecture" },
  { name: "JavaScript", icon: JsIcon, tag: "ES6+ Async" },
  { name: "Tailwind CSS", icon: TailwindIcon, tag: "UI Styling" },
  { name: "HTML5", icon: HtmlIcon, tag: "Semantic Web" },
  { name: "CSS3", icon: CssIcon, tag: "Modern Layouts" },
];

const row2 = [
  { name: "Node.js", icon: NodeIcon, tag: "Backend Runtime" },
  { name: "Express.js", icon: ExpressIcon, tag: "REST APIs" },
  { name: "MySQL", icon: MysqlIcon, tag: "Relational Queries" },
  { name: "PHP", icon: PhpIcon, tag: "Server Scripting" },
  { name: "Git & GitHub", icon: GitIcon, tag: "Version Control" },
  { name: "Python", icon: PythonIcon, tag: "Core Logic" },
  { name: "Java", icon: JavaIcon, tag: "OOP Systems" },
];

export default function TechMarquee() {
  return (
    <section className="tech-marquee-section">
      <div className="marquee-header-pill">
        <span>CORE DEVELOPMENT TOOLSET · INFINITE SLIDER</span>
      </div>

      {/* Row 1: Leftward Scrolling Marquee */}
      <div className="marquee-track-wrapper">
        <div className="marquee-scroll-track slide-left">
          {[...row1, ...row1, ...row1, ...row1].map((tool, i) => {
            const Icon = tool.icon;
            return (
              <div key={i} className="marquee-tool-pill">
                <div className="tool-icon-wrap">
                  <Icon size={19} />
                </div>
                <div className="tool-text-wrap">
                  <span className="tool-name">{tool.name}</span>
                  <span className="tool-category">{tool.tag}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 2: Rightward Scrolling Marquee */}
      <div className="marquee-track-wrapper" style={{ marginTop: "10px" }}>
        <div className="marquee-scroll-track slide-right">
          {[...row2, ...row2, ...row2, ...row2].map((tool, i) => {
            const Icon = tool.icon;
            return (
              <div key={i} className="marquee-tool-pill">
                <div className="tool-icon-wrap">
                  <Icon size={19} />
                </div>
                <div className="tool-text-wrap">
                  <span className="tool-name">{tool.name}</span>
                  <span className="tool-category">{tool.tag}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
