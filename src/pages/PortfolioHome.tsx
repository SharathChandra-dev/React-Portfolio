import { FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { IconType } from "react-icons";
import {
  FaArrowUp,
  FaCode,
  FaDownload,
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaReact,
  FaServer
} from "react-icons/fa";
import { FiArrowDown, FiCheck, FiExternalLink, FiMenu, FiSend, FiX } from "react-icons/fi";
import {
  SiBootstrap,
  SiCss,
  SiDocker,
  SiExpress,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiJenkins,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiRedux,
  SiTailwindcss
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260616_212935_bbf608da-62d1-4f25-9be4-c346e4d09cc8.mp4";
const RESUME_URL = "/resume/sharath-chandra-dev-resume.pdf";

const navItems = [
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/SharathChandra-dev", icon: FaGithub },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sharath-c1", icon: FaLinkedin },
  { label: "Email", href: "mailto:sharath.workdev@gmail.com", icon: FaEnvelope }
];

const fixedCards = [
  {
    title: "Engineer MERN Products",
    body:
      "MongoDB, Express, React, and Node.js delivery with responsive interfaces, structured APIs, and production-minded polish."
  },
  {
    title: "Connect API to Interface",
    body:
      "Hands-on experience across authentication, dashboards, REST integration, Laravel, Java, MySQL, MongoDB, and deployment-ready flows."
  },
  {
    title: "Own Delivery",
    body:
      "Team-lead experience in startup environments, including feature planning, code reviews, sprint delivery, and quality improvements."
  }
];

const signaturePills = ["MongoDB", "Express", "React", "Node.js", "REST APIs", "Dashboards"];

const highlights = [
  "M.Sc. Applied Computer Science student at SRH University Munich",
  "2+ years of professional software development experience",
  "MERN full-stack developer with team-lead frontend delivery experience",
  "Full-stack background across React, Node.js, Express, MongoDB, Java, Laravel, and MySQL",
  "Comfortable with Agile, Scrum, manual testing, and release-quality workflows",
  "Focused on clean UI/UX, maintainable code, and measurable performance gains"
];

const experience = [
  {
    role: "Software Developer / MERN Full Stack Developer",
    company: "AngoDigital Technology Pvt Ltd",
    location: "India",
    duration: "Sep 2024 - Mar 2026",
    points: [
      "Built responsive React interfaces within full-stack, API-driven product workflows.",
      "Integrated REST APIs and resolved production bugs for stability and performance.",
      "Led delivery as Team Lead across planning, code reviews, and sprint execution.",
      "Translated business requirements into maintainable full-stack features with quality gains."
    ]
  },
  {
    role: "Java Full Stack Developer",
    company: "Global Quest Technology",
    location: "India",
    duration: "Feb 2024 - Aug 2024",
    points: [
      "Developed and maintained full-stack applications using Java, MySQL, and MERN stack.",
      "Improved application performance through targeted backend and frontend optimizations.",
      "Authored test plans, test cases, and end-to-end test scenarios.",
      "Worked across Waterfall, Agile, and Scrum release cycles."
    ]
  },
  {
    role: "MERN Full Stack Developer Intern",
    company: "Imarticus Learning Pvt Ltd",
    location: "Bengaluru, India",
    duration: "Oct 2023 - Apr 2024",
    points: [
      "Designed and built MERN stack applications from architecture through deployment.",
      "Developed dynamic UI components and integrated RESTful APIs.",
      "Delivered projects including an Adventure Booking Platform and Restaurant Management System."
    ]
  }
];

const education = [
  {
    title: "M.Sc. Applied Computer Science",
    place: "SRH University, Munich, Germany",
    duration: "Apr 2026 - Present",
    detail: "Software Architecture, Advanced Databases, IT Security, UX Engineering, Mobile Computing, International Project Management."
  },
  {
    title: "Bachelor of Engineering, Computer Science",
    place: "Sri Krishna Institute of Technology, Bangalore, India",
    duration: "Jul 2021 - Jun 2024",
    detail: "Data Structures, OOP, Operating Systems, DBMS, Software Engineering, and Web Technologies."
  }
];

const skillGroups: Array<{
  title: string;
  icon: IconType;
  skills: Array<{ name: string; icon: IconType }>;
}> = [
  {
    title: "MERN Frontend",
    icon: FaReact,
    skills: [
      { name: "React.js", icon: FaReact },
      { name: "JavaScript ES6+", icon: SiJavascript },
      { name: "Redux", icon: SiRedux },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Bootstrap", icon: SiBootstrap }
    ]
  },
  {
    title: "API & Data Layer",
    icon: FaServer,
    skills: [
      { name: "Node.js", icon: FaServer },
      { name: "Express.js", icon: SiExpress },
      { name: "Laravel", icon: SiLaravel },
      { name: "Java", icon: FaCode },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb }
    ]
  },
  {
    title: "Tools & Delivery",
    icon: SiGit,
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: VscCode },
      { name: "Postman", icon: SiPostman },
      { name: "Docker", icon: SiDocker },
      { name: "Jenkins", icon: SiJenkins }
    ]
  }
];

const projects = [
  {
    title: "Smart Food Waste Reduction System",
    year: "2026",
    type: "SRH University - SDP Module",
    description:
      "Full-stack platform for food inventory, user requests, dashboards, authentication, and real-time food tracking workflows.",
    images: [
      "/project-screenshots/sfwr-login.jpg",
      "/project-screenshots/sfwr-dashboard.jpg",
      "/project-screenshots/sfwr-food-items.jpg",
      "/project-screenshots/sfwr-user-foods.jpg"
    ],
    tech: ["Laravel", "MySQL", "JavaScript", "Dashboard UI"],
    impact: "Reduced operational friction by separating admin management, item status, and user request flows.",
    features: ["Admin dashboard", "Food management", "User authentication", "Request states"]
  },
  {
    title: "TravelWorld Tourism Platform",
    year: "2024",
    type: "Travel product UI",
    description:
      "Responsive tourism interface with a conversion-focused hero, destination listings, tour cards, and customer gallery views.",
    images: [
      "/project-screenshots/travelworld-home.jpg",
      "/project-screenshots/travelworld-tours.jpg",
      "/project-screenshots/travelworld-gallery.jpg"
    ],
    tech: ["React.js", "HTML", "CSS", "JavaScript"],
    impact: "Created an image-rich browsing experience that remains clear across desktop and mobile breakpoints.",
    features: ["Tour cards", "Search UI", "Gallery", "Responsive navigation"]
  },
  {
    title: "Restaurant Management System",
    year: "2024",
    type: "Restaurant operations UI",
    description:
      "Restaurant workflow for menu presentation, item selection, billing, and customer-facing ordering interactions.",
    images: [
      "/project-screenshots/restaurant-home.jpg",
      "/project-screenshots/restaurant-menu-bill.jpg"
    ],
    tech: ["React", "Node.js", "MongoDB", "JavaScript"],
    impact: "Connected food discovery and bill calculation through a simple, readable interface.",
    features: ["Menu cards", "Billing flow", "Order state", "Contact section"]
  },
  {
    title: "Adventure Booking Platform",
    year: "2023",
    type: "MERN project",
    description:
      "Adventure and tourism card system for destination browsing, category highlights, and polished responsive layouts.",
    images: ["/project-screenshots/adventure-cards.jpg"],
    tech: ["React.js", "HTML", "CSS", "JavaScript"],
    impact: "Delivered a scalable card layout for editorial travel content and destination discovery.",
    features: ["Adventure cards", "Category labels", "Responsive grid", "Landing navigation"]
  }
];

const stats = [
  { label: "Years Experience", value: 2, suffix: "+" },
  { label: "Projects Built", value: 10, suffix: "+" },
  { label: "Development Hours", value: 1000, suffix: "+" },
  { label: "MERN Systems", value: 7, suffix: "+" }
];

const certifications = [
  "Cyber Security Ethical Hacking - EthicalByte",
  "Advanced Data Analytics - Edunet Foundation / IBM",
  "Full Stack Developer Pro - Imarticus Learning",
  "React - The Complete Guide incl. Next.js and Redux - Udemy"
];

function ScrollVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    let frame = 0;

    const update = () => {
      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / scrollable, 0), 1);

      if (Number.isFinite(video.duration) && video.duration > 0 && video.readyState >= 1) {
        const target = progress * video.duration;
        if (Math.abs(video.currentTime - target) > 0.12) {
          video.currentTime = target;
        }
      }
    };

    const queueUpdate = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(update);
    };

    video.addEventListener("loadedmetadata", queueUpdate);
    video.play().catch(() => {
      queueUpdate();
    });
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    queueUpdate();

    return () => {
      window.cancelAnimationFrame(frame);
      video.removeEventListener("loadedmetadata", queueUpdate);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#010101] sm:-top-[20%] sm:bottom-0 sm:h-auto" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(124,183,234,0.22),transparent_36%),linear-gradient(145deg,rgba(33,73,106,0.35),rgba(1,1,1,0.92)_62%)]" />
      <video
        ref={videoRef}
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        className="relative h-full w-full object-cover object-center opacity-75 sm:opacity-60"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(44,92,136,0.14),transparent_35%),linear-gradient(to_top,rgba(1,1,1,0.9)_0%,rgba(1,1,1,0.26)_45%,rgba(1,1,1,0.72)_100%)] sm:bg-[radial-gradient(circle_at_50%_15%,rgba(44,92,136,0.25),transparent_35%),linear-gradient(to_top,rgba(1,1,1,0.96)_0%,rgba(1,1,1,0.35)_45%,rgba(1,1,1,0.78)_100%)]" />
    </div>
  );
}

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
};

function ParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    let particles: Particle[] = [];
    let frame = 0;

    const createParticles = () => {
      particles = [];
      const count = Math.max(24, Math.floor((canvas.width * canvas.height) / 18000));

      for (let index = 0; index < count; index += 1) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          size: Math.random() * 1.4 + 0.45,
          opacity: Math.random() * 0.45 + 0.18
        });
      }
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      createParticles();
    };

    const animate = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);

      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0) particle.x = canvas.width;
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.y < 0) particle.y = canvas.height;
        if (particle.y > canvas.height) particle.y = 0;

        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(255,255,255,${particle.opacity})`;
        context.fill();
      }

      frame = window.requestAnimationFrame(animate);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[3] h-full w-full" aria-hidden="true" />;
}

function FixedRevealCards() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const tick = () => {
      const trigger = document.getElementById("cards-trigger");
      const wrapper = wrapperRef.current;
      const grid = gridRef.current;

      if (!trigger || !wrapper || !grid) {
        frame = window.requestAnimationFrame(tick);
        return;
      }

      const rect = trigger.getBoundingClientRect();
      const triggerTop = rect.top + window.scrollY;
      const triggerHeight = rect.height;
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const start = triggerTop - vh * 0.5;
      const end = triggerTop + triggerHeight - vh * 0.3;
      const range = Math.max(end - start, 1);
      const progress = Math.max(0, Math.min(1, (scrollY - start) / range));
      const isActive = scrollY >= start - vh * 0.2 && scrollY <= end + vh * 0.3;
      const fadeIn = Math.min(1, Math.max(0, (scrollY - (start - vh * 0.2)) / (vh * 0.2)));
      const fadeOut = Math.min(1, Math.max(0, (end + vh * 0.3 - scrollY) / (vh * 0.3)));
      const opacity = isActive ? Math.min(fadeIn, fadeOut) : 0;
      const reveal = progress * 130;
      const isMobile = window.innerWidth < 768;
      const mask = isMobile
        ? `linear-gradient(to bottom, black ${reveal}%, transparent ${reveal + 20}%)`
        : `linear-gradient(to right, black ${reveal}%, transparent ${reveal + 15}%)`;

      wrapper.style.opacity = `${opacity}`;
      wrapper.style.pointerEvents = opacity > 0.1 ? "auto" : "none";
      grid.style.maskImage = mask;
      grid.style.webkitMaskImage = mask;
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={wrapperRef} className="fixed inset-x-0 bottom-0 z-[4] px-4 pb-6 opacity-0 sm:px-10 sm:pb-8">
      <div ref={gridRef} className="mx-auto grid max-w-6xl gap-5 md:grid-cols-3 md:gap-10">
        {fixedCards.map((card) => (
          <article key={card.title}>
            <h3 className="mb-3 font-display text-2xl font-bold text-white">{card.title}</h3>
            <p className="text-sm leading-6 text-slate-300">{card.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

function SectionReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const start = Date.now();
    const duration = 1200;
    let frame = 0;

    const tick = () => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 sm:px-10 sm:py-5">
      <div className="flex items-center gap-8">
        <a href="#top" className="font-display text-lg font-bold tracking-[-0.025em] text-white">
          sharath.dev
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="hidden items-center gap-4 sm:flex">
        {socialLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className="text-slate-300 transition hover:text-white"
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            >
              <Icon className="h-5 w-5" />
            </a>
          );
        })}
        <a href={RESUME_URL} download className="rounded-lg bg-[#2C5C88] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#3A7AAD]">
          CV
        </a>
      </div>

      <button
        type="button"
        className="inline-grid h-10 w-10 place-items-center rounded-lg border border-white/15 bg-black/30 text-white backdrop-blur md:hidden"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <FiX /> : <FiMenu />}
      </button>

      {open ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-4 right-4 top-16 rounded-lg border border-white/10 bg-black/90 p-3 backdrop-blur-xl md:hidden"
        >
          <div className="grid gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-3 text-sm text-slate-200 hover:bg-white/10"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={RESUME_URL}
              download
              className="rounded-md bg-[#2C5C88] px-3 py-3 text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              Download CV
            </a>
          </div>
        </motion.div>
      ) : null}
    </nav>
  );
}

function StackSignature() {
  const core = ["MERN", "Laravel", "Mysql", "Github"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.7 }}
      className="mt-5 w-full max-w-2xl rounded-lg border border-white/10 bg-black/35 p-2.5 backdrop-blur-xl sm:mt-7 sm:p-4"
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {core.map((item) => (
          <div key={item} className="rounded-md border border-white/10 bg-white/[0.04] p-2.5 text-left sm:p-3">
            <p className="font-display text-sm font-bold text-white sm:text-base">{item}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 hidden flex-wrap justify-center gap-2 sm:flex">
        {signaturePills.map((item) => (
          <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.68rem] font-semibold text-slate-200 sm:text-xs">
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] w-full flex-col overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-8 pt-24 text-center sm:px-6 sm:pb-20 sm:pt-28 lg:justify-end lg:pb-24">
        <motion.img
          src="/profile/sharath-chandra.jpg"
          alt="Sharath Chandra"
          className="mb-6 h-20 w-20 shrink-0 rounded-full border border-white/20 object-cover object-top shadow-2xl shadow-black/60 sm:mb-8 sm:h-24 sm:w-24 lg:h-28 lg:w-28"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        />
        <p className="mb-3 max-w-[16rem] text-center text-[0.68rem] uppercase leading-5 tracking-[0.14em] text-slate-400 sm:mb-4 sm:max-w-none sm:text-sm sm:tracking-[0.24em]">Munich based developer</p>
        <h1 className="max-w-[18rem] font-display text-[1.95rem] font-semibold leading-[1.08] text-white sm:hidden">
          <span className="block">Building</span>
          <span className="relative inline-block">
            <span className="absolute bottom-1 left-0 h-3 w-full rounded-sm bg-[#2C5C88]" />
            <span className="relative">MERN</span>
          </span>
          <span className="block">full-stack.</span>
        </h1>
        <h1 className="hidden max-w-4xl font-display font-semibold leading-[1.08] text-white sm:block sm:text-[clamp(2rem,7vw,4.75rem)]">
          Building scalable{" "}
          <span className="relative inline-block whitespace-nowrap">
            <span className="absolute bottom-1 left-0 h-3 w-full rounded-sm bg-[#2C5C88] sm:bottom-2 sm:h-4" />
            <span className="relative">MERN systems</span>
          </span>{" "}
          with product-focused execution.
        </h1>
        <p className="mt-4 max-w-2xl text-[0.84rem] leading-6 text-slate-300 sm:mt-5 sm:text-lg sm:leading-7">
          Sharath Chandra Chandrashekhar - MERN Full Stack Developer focused on MongoDB,
          Express, React, Node.js, REST APIs, clean UI/UX, and measurable delivery.
        </p>
        <StackSignature />
        <div className="mt-5 grid w-full max-w-xl gap-3 sm:mt-8 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:justify-center sm:gap-4">
          <div className="hidden items-center justify-center gap-2 rounded-lg border border-slate-700/50 bg-[#1A1A1A] px-5 py-3 sm:flex">
            <span className="font-mono text-sm text-[#2C5C88]">&gt;</span>
            <code className="font-mono text-sm text-slate-200">npm run hire sharath</code>
          </div>
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2C5C88] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3A7AAD]"
          >
            View Work <FiExternalLink />
          </a>
          <a
            href={RESUME_URL}
            download
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-black/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
          >
            <FaDownload /> CV
          </a>
        </div>
      </div>
      <div className="relative z-10 flex justify-center pb-4 sm:pb-8">
        <FiArrowDown className="h-6 w-6 animate-bounce text-slate-500" />
      </div>
    </section>
  );
}

function PresentingSection() {
  return (
    <section id="about" className="relative flex min-h-screen items-end justify-center px-4 pb-20 sm:px-10 sm:pb-32">
      <SectionReveal className="mx-auto max-w-4xl text-center">
        <p className="mb-4 text-base text-slate-300">Presenting</p>
        <h2 className="font-display text-[clamp(2.2rem,8vw,5.8rem)] font-bold leading-none text-white">
          Sharath Chandra
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          M.Sc. Applied Computer Science student at SRH University Munich with 2+ years of
          professional experience building responsive, scalable MERN and full-stack web applications.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {highlights.map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-black/35 p-4 text-left text-sm leading-6 text-slate-200 backdrop-blur-xl">
              <FiCheck className="mb-3 text-[#7CB7EA]" />
              {item}
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

function StatsStrip() {
  return (
    <section className="relative z-10 px-4 py-12 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <SectionReveal key={stat.label} className="rounded-lg border border-white/10 bg-black/45 p-5 text-center backdrop-blur-xl">
            <p className="font-display text-4xl font-bold text-white">
              <CountUp value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 px-4 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionReveal className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#7CB7EA]">Experience</p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">Professional path</h2>
        </SectionReveal>
        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:-mx-10 sm:px-10 md:mx-0 md:grid md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {experience.map((item, index) => (
            <SectionReveal
              key={item.role}
              className="min-w-[86vw] snap-start rounded-lg border border-white/10 bg-black/45 p-5 backdrop-blur-xl sm:min-w-[68vw] sm:p-7 md:min-w-0"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#7CB7EA]">0{index + 1}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{item.role}</h3>
                  <p className="mt-1 text-slate-300">
                    {item.company} - {item.location}
                  </p>
                </div>
                <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
                  {item.duration}
                </span>
              </div>
              <ul className="mt-6 grid gap-3 lg:grid-cols-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <FiCheck className="mt-1 shrink-0 text-[#7CB7EA]" />
                    {point}
                  </li>
                ))}
              </ul>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 px-4 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionReveal className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#7CB7EA]">Stack</p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">What I build with</h2>
        </SectionReveal>
        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <SectionReveal
                key={group.title}
                className="min-w-[82vw] snap-start rounded-lg border border-white/10 bg-black/45 p-5 backdrop-blur-xl sm:min-w-[48vw] lg:min-w-0"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-grid h-11 w-11 place-items-center rounded-lg bg-[#2C5C88]/30 text-[#7CB7EA]">
                    <Icon />
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">{group.title}</h3>
                </div>
                <div className="grid gap-3">
                  {group.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div key={skill.name} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200">
                        <SkillIcon className="text-[#7CB7EA]" />
                        {skill.name}
                      </div>
                    );
                  })}
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectDetail({ project }: { project: (typeof projects)[number] }) {
  return (
    <SectionReveal className="rounded-lg border border-white/10 bg-black/55 backdrop-blur-xl" key={project.title}>
      <article className="overflow-hidden rounded-lg">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
          <div className="relative min-h-[250px] bg-black/70">
            <img src={project.images[0]} alt={`${project.title} screenshot`} loading="lazy" className="h-full min-h-[250px] w-full object-contain" />
            <div className="absolute left-4 top-4 rounded-lg bg-black/70 px-3 py-2 text-sm font-semibold text-white backdrop-blur">
              {project.year}
            </div>
          </div>
          <div className="p-5 sm:p-7">
            <p className="text-sm uppercase tracking-[0.18em] text-[#7CB7EA]">{project.type}</p>
            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 font-semibold text-white">Features</p>
                <ul className="grid gap-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm text-slate-300">
                      <FiCheck className="mt-0.5 shrink-0 text-[#7CB7EA]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 font-semibold text-white">Impact</p>
                <p className="text-sm leading-6 text-slate-300">{project.impact}</p>
              </div>
            </div>
          </div>
        </div>
        {project.images.length > 1 ? (
          <div className="grid gap-3 border-t border-white/10 p-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.images.slice(1).map((image) => (
              <img key={image} src={image} alt={`${project.title} additional screenshot`} loading="lazy" className="h-44 w-full rounded-lg bg-black/50 object-contain" />
            ))}
          </div>
        ) : null}
      </article>
    </SectionReveal>
  );
}

function ProjectsSection() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState<number | null>(null);
  const selectedProject = selectedProjectIndex === null ? null : projects[selectedProjectIndex];

  return (
    <section id="projects" className="relative z-10 px-4 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionReveal className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#7CB7EA]">Selected Work</p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">Project command center</h2>
        </SectionReveal>
        <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:-mx-10 sm:px-10 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setSelectedProjectIndex(index)}
              className={`min-w-[78vw] snap-start rounded-lg border p-5 text-left transition sm:min-w-[44vw] lg:min-w-0 ${
                selectedProjectIndex === index
                  ? "border-[#7CB7EA]/70 bg-[#2C5C88]/25 shadow-2xl shadow-[#2C5C88]/20"
                  : "border-white/10 bg-black/45 hover:border-white/25 hover:bg-white/10"
              }`}
              aria-pressed={selectedProjectIndex === index}
            >
              <span className="font-mono text-xs text-[#7CB7EA]">{project.year}</span>
              <h3 className="mt-4 font-display text-xl font-bold leading-tight text-white">{project.title}</h3>
            </button>
          ))}
        </div>
        {selectedProject ? (
          <div className="mt-7">
            <ProjectDetail key={selectedProject.title} project={selectedProject} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

function EducationAndCertifications() {
  return (
    <section className="relative z-10 px-4 py-20 sm:px-10">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-2">
        <SectionReveal className="rounded-lg border border-white/10 bg-black/45 p-5 backdrop-blur-xl sm:p-7">
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#7CB7EA]">Education</p>
          <div className="grid gap-5">
            {education.map((item) => (
              <div key={item.title}>
                <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-300">{item.place}</p>
                <p className="mt-1 text-sm text-[#7CB7EA]">{item.duration}</p>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
        <SectionReveal className="rounded-lg border border-white/10 bg-black/45 p-5 backdrop-blur-xl sm:p-7">
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#7CB7EA]">Certifications</p>
          <div className="grid gap-3">
            {certifications.map((item) => (
              <div key={item} className="flex gap-3 rounded-lg border border-white/10 bg-white/5 p-3 text-sm leading-6 text-slate-200">
                <FiCheck className="mt-1 shrink-0 text-[#7CB7EA]" />
                {item}
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Use a valid email address.";
    if (form.message.trim().length < 12) nextErrors.message = "Message should be at least 12 characters.";

    setErrors(nextErrors);
    setSuccess(Object.keys(nextErrors).length === 0);
  };

  return (
    <section id="contact" className="relative z-10 px-4 py-20 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionReveal className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.24em] text-[#7CB7EA]">Contact</p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">Currently open to roles in Germany</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Seeking MERN Full Stack Developer, Full-Stack Developer, and React Developer opportunities.
          </p>
        </SectionReveal>
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionReveal className="rounded-lg border border-white/10 bg-black/45 p-5 backdrop-blur-xl sm:p-7">
            <h3 className="font-display text-2xl font-bold text-white">Reach me directly</h3>
            <div className="mt-6 grid gap-3">
              {[
                { label: "Munich, Germany", icon: FaMapMarkerAlt, href: "#top" },
                { label: "+49 155 10323692", icon: FaPhoneAlt, href: "tel:+4915510323692" },
                { label: "sharath.workdev@gmail.com", icon: FaEnvelope, href: "mailto:sharath.workdev@gmail.com" },
                { label: "SharathChandra-dev", icon: FaGithub, href: "https://github.com/SharathChandra-dev" },
                { label: "sharath-c1", icon: FaLinkedin, href: "https://www.linkedin.com/in/sharath-c1" }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.label} href={item.href} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-slate-200 transition hover:bg-white/10">
                    <Icon className="shrink-0 text-[#7CB7EA]" />
                    <span className="min-w-0 break-words">{item.label}</span>
                  </a>
                );
              })}
            </div>
          </SectionReveal>
          <SectionReveal className="rounded-lg border border-white/10 bg-black/45 p-5 backdrop-blur-xl sm:p-7">
            <form className="grid gap-4" onSubmit={submit} noValidate>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-slate-200">Name</span>
                <input
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="rounded-lg border border-white/10 bg-[#111]/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#7CB7EA]"
                  placeholder="Your name"
                />
                {errors.name ? <span className="text-sm text-red-300">{errors.name}</span> : null}
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-slate-200">Email</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="rounded-lg border border-white/10 bg-[#111]/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#7CB7EA]"
                  placeholder="you@example.com"
                />
                {errors.email ? <span className="text-sm text-red-300">{errors.email}</span> : null}
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-slate-200">Message</span>
                <textarea
                  value={form.message}
                  onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                  className="min-h-36 rounded-lg border border-white/10 bg-[#111]/80 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#7CB7EA]"
                  placeholder="Tell me about the role, project, or collaboration."
                />
                {errors.message ? <span className="text-sm text-red-300">{errors.message}</span> : null}
              </label>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2C5C88] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3A7AAD]">
                Send Message <FiSend />
              </button>
              {success ? (
                <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg border border-emerald-300/30 bg-emerald-400/10 p-3 text-sm text-emerald-200">
                  Message validated successfully. Thank you for reaching out.
                </motion.p>
              ) : null}
            </form>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-4 py-10 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-bold text-white">Sharath Chandra</p>
          <p className="mt-1 text-sm text-slate-400">MERN Full Stack Developer | React.js | Software Developer</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={RESUME_URL} download className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black">
            Download CV
          </a>
          <a href="#top" aria-label="Back to top" className="inline-grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white transition hover:bg-white/10">
            <FaArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function PortfolioHome() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#010101] text-white">
      <ScrollVideoBackground />
      <ParticlesCanvas />
      <FixedRevealCards />
      <Header />
      <div className="relative z-[2]">
        <Hero />
        <div className="h-[120vh]" aria-hidden="true" />
        <div id="cards-trigger" className="h-[190vh]" aria-hidden="true" />
        <div className="h-[70vh]" aria-hidden="true" />
        <PresentingSection />
        <StatsStrip />
        <ExperienceSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationAndCertifications />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
