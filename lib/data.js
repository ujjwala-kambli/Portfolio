export const GH = "https://github.com/ujjwala-kambli";
export const LI = "https://www.linkedin.com/in/ujjwala-kambli/";
const R = (n) => `${GH}/${n}`;

export const projects = [
  {
    title: "Aurevia Estates",
    cat: "Real Estate Portal",
    badge: "Luxury Real Estate",
    desc: "Modern architectural real estate web application showcasing luxury estates, property listings, interactive inquiry workflows, and refined responsive aesthetics.",
    features: [
      "Curated luxury property catalog & spec filtering",
      "Interactive consultation scheduling & client intake",
      "Mobile-first responsive architecture with fluid transitions"
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    img: "/projects/real-estate.png",
    repo: R("Real-Estate"),
    live: "https://real-estate-lake.vercel.app",
  },
  {
    title: "E-Cube Electrosolutions",
    cat: "E-Commerce",
    badge: "Digital Storefront",
    desc: "Official digital electronics storefront featuring responsive product catalogs, tech specifications, customer reviews, and cart workflows.",
    features: [
      "Product catalog with category filtering & specs",
      "Shopping cart state & streamlined customer checkout",
      "Responsive mobile-first storefront architecture"
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "Responsive UI"],
    img: "/projects/e-cube-electronics.png",
    repo: R("E-cube-electronics"),
    live: "https://e-cube-electronics.vercel.app",
  },
  {
    title: "Khare Electrans",
    cat: "Industrial Engineering",
    badge: "Corporate Engineering",
    desc: "Official corporate engineering web platform for industrial high-voltage power transformer manufacturing, compliance certifications, and technical inquiries.",
    features: [
      "Industrial transformer catalog & technical specs",
      "Corporate compliance & ISO standards showcase",
      "Inquiry routing & client contact portal"
    ],
    tech: ["React", "HTML5", "CSS3", "Responsive Web"],
    img: "/projects/khare-electrans.png",
    repo: "https://github.com/admin-datagenix/khare-electrans",
    live: "https://khare-electrans.vercel.app",
  },
  {
    title: "Architectural Wooden Website",
    cat: "Architectural Studio",
    badge: "Architecture Showcase",
    desc: "Architectural woodwork and bespoke timber design gallery showcasing sustainable installations, craftsmanship, materials, and spatial designs.",
    features: [
      "Bespoke timber installation portfolio gallery",
      "Sustainable material specs & craftsmanship",
      "Minimalist Scandinavian editorial layout"
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "Modern Grid"],
    img: "/projects/architectural-wooden.png",
    repo: "https://github.com/admin-datagenix/architectural-wooden-demo-web",
    live: "https://architectural-wooden-demo-web.vercel.app",
  },
  {
    title: "Khilare & Associates",
    cat: "Corporate Advisory",
    badge: "Legal Consultancy",
    desc: "Corporate legal and business consultancy web interface highlighting practice areas, case insights, and client consultation intake.",
    features: [
      "Practice area portfolios & corporate advisory",
      "Consultation scheduling intake workflow",
      "Prestigious corporate luxury aesthetic"
    ],
    tech: ["JavaScript", "HTML5", "CSS3", "Tailored UI"],
    img: "/projects/khilare-associates.png",
    repo: "https://github.com/admin-datagenix/Khilare-and-Associates",
    live: "https://khilare-and-associates.vercel.app",
  },
  {
    title: "Students Study Centre",
    cat: "Academic Portal",
    badge: "Student Management",
    desc: "Academic student coaching portal featuring course catalog, batch scheduling, admission records, and MySQL database management.",
    features: [
      "Course catalog & batch admission scheduling",
      "Live student directory & lifecycle records",
      "Relational MySQL database with secure queries"
    ],
    tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
    img: "/projects/students-study-centre.png",
    repo: R("Students-Study-Centre-Management-Website"),
    live: null,
  },
];

export const skills = {
  Frontend: [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "React.js",
    "Next.js 15",
    "Tailwind CSS",
    "Framer Motion",
    "Responsive Architecture"
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "PHP",
    "RESTful APIs",
    "MySQL",
    "Server-Side Logic",
    "API Integration"
  ],
  Databases: [
    "MySQL",
    "Relational Database Design",
    "SQL Queries",
    "Schema Architecture",
    "Data Persistence"
  ],
  "Development Tools": [
    "Git",
    "GitHub",
    "VS Code",
    "Vercel Deployments",
    "npm & pnpm",
    "Postman"
  ],
};

export const services = [
  { t: "Frontend Development", p: ["Responsive interfaces", "React and Next.js", "Interactive web experiences", "Modern UI implementation"], code: ["<Hero />", "const [open,setOpen]", "useEffect(() => {…})", "@media (max-width:768px)"] },
  { t: "Backend Development", p: ["Node.js", "Express.js", "REST APIs", "Database integration"], code: ["app.get('/api/items')", "router.post('/login')", "SELECT * FROM users;", "res.status(200).json()"] },
  { t: "Full-Stack Development", p: ["Frontend and backend integration", "Dynamic websites", "Database-driven applications", "Complete web application workflows"], code: ["fetch('/api/data')", "<Form onSubmit />", "INSERT INTO orders…", "npm run build"] },
];

export const caseStudy = {
  title: "Aurevia Estates",
  img: "/projects/real-estate.png",
  repo: R("Real-Estate"),
  live: "https://real-estate-lake.vercel.app",
  overview: "A premium luxury real estate and architectural property platform built with Next.js and Tailwind CSS.",
  problem: "High-end property clients required an immersive, visually breathtaking experience with ultra-fast page transitions and interactive inquiry scheduling.",
  approach: "Designed an editorial aesthetic featuring curated estate showcases, interactive scheduling workflows, and optimized mobile-first performance.",
  tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  features: ["Curated Luxury Property Showcases", "Interactive Consultation Scheduling", "Fluid Motion & Editorial Aesthetics", "Responsive Across All Viewports"],
  outcome: "Delivered a prestigious architectural real estate platform with high engagement, 99+ Core Web Vitals, and seamless client intake.",
};

export const timeline = [
  { kind: "Education", title: "Bachelor of Computer Applications (BCA)", meta: "BCA Graduate", body: "Focus on web technologies, relational databases, software engineering, and object-oriented programming." },
  { kind: "Internship", title: "Web Developer Intern", meta: "SOFTMUSK INFO PVT. LTD.", body: "Developed modern, responsive web components, optimized frontend interfaces, and collaborated on real-world projects." },
  { kind: "Milestone", title: "Full-Stack Web Development", meta: "Personal & Academic Projects", body: "Built complete full-stack web applications integrating React, Next.js, Node.js, PHP, and MySQL." },
];
