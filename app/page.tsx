"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
];

const skills = [
  { title: "Programming", icon: "</>", tags: ["Embedded C", "C++", "Python", "MATLAB"] },
  {
    title: "Microcontrollers",
    icon: "MCU",
    tags: ["STM32 · Nucleo STM32H5", "ESP32", "Arduino", "Raspberry Pi"],
  },
  {
    title: "Firmware & design",
    icon: "PCB",
    tags: ["STM32CubeIDE", "FreeRTOS", "Sensor integration", "PCB · KiCad"],
  },
  {
    title: "Interfaces & communication",
    icon: "↔",
    tags: ["I²C", "SPI", "UART", "CAN", "LoRa", "nRF", "ADC", "PWM", "GPIO"],
  },
  {
    title: "IoT & embedded AI",
    icon: "AI",
    tags: ["TinyML", "Anomaly detection", "MQTT", "Dashboards", "Cloud"],
  },
  {
    title: "Tools & testing",
    icon: "✓",
    tags: ["Git", "Linux", "Bash", "JTAG", "Validation", "Defect management", "Unit testing", "Integration testing"],
  },
  {
    title: "Industrial automation",
    icon: "PLC",
    tags: ["Schneider Electric PLCs", "IEC 61131-3"],
  },
  {
    title: "Project management",
    icon: "↗",
    tags: ["Team coordination", "Schedules", "Resources", "Agile/Scrum", "QA"],
  },
  {
    title: "Web development",
    icon: "WEB",
    tags: ["React", "Next.js", "TypeScript", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
];

const experience = [
  {
    role: "Embedded Systems & IoT Developer",
    company: "University of Luxembourg · AE3S",
    image: "/images/experience-luxembourg.jpg",
    imageAlt: "Water-quality monitoring prototype with STM32 and sensor modules",
    link: null,
    date: "Mar 2026 — Present",
    location: "Luxembourg",
    focus: "Connected water-quality monitoring and edge intelligence",
    paragraphs: [
  "In my role with AE3S, I am developing a connected water-quality monitoring system. I wrote STM32 C firmware to acquire and calibrate seven water-quality parameters, and designed the system schematic and PCB to integrate the sensor-acquisition modules with the microcontrollers.",
  "I connected STM32 and ESP32 over Wi-Fi to a local dashboard, then built a Python script to make measurements available on the ThingsBoard cloud dashboard. I tested the system daily in sessions lasting more than two hours over several weeks, achieving a 99.4% capture rate. I also deployed two TinyML models on STM32 for classification and anomaly detection, adding on-device analysis to the monitoring workflow.",
],
    technologies: ["Embedded C", "STM32", "ESP32", "KiCad", "Wi-Fi", "Python", "ThingsBoard", "TinyML"],
  },
  {
    role: "Project Manager",
    company: "Easy Ways Studio",
    image: "/images/experience-easyways.jpg",
    imageAlt: "Easy Ways Studio team or project",
    link: "https://studio.easyways.tn/",
    date: "Oct 2024 — Jan 2026",
    location: "Remote · Part-time",
    focus: "Web and mobile project delivery",
    paragraphs: [
  "I Coordinated a 10-person team working on client-focused web and mobile development projects, contributing to the delivery of 5+ solutions incorporating AI capabilities.",
  "I Translated client requirements into technical specifications and contributed to system architecture and project planning, helping turn business needs into actionable development plans. Strengthened expertise in client communication, technical scoping, team coordination, and aligning engineering decisions with project objectives.",
],
    technologies: ["Web", "Mobile", "AI integration", "Technical specifications", "Agile/Scrum"],
  },
  {
    role: "Automation & Control Systems Intern",
    company: "Tabreed Thermal Control Canada",
    image: "/images/experience-tabreed.jpg",
    imageAlt: "Thermal-control or PLC project setup",
    link: null,
    date: "Jul 2025 — Sep 2025",
    location: "Remote",
    focus: "Thermal control logic and predictive defrosting prototype",
    paragraphs: [
      "Programmed Schneider Electric PLC control logic in accordance with IEC 61131-3 and tested six operating sequences for thermal systems, applying structured automation logic to verify system behavior.",
      "Built a Python and machine-learning prototype using MQTT and simulated sensor data to predict defrosting needs up to 60 minutes ahead, combining PLC engineering, data handling, and predictive-maintenance concepts.",
    ],
    technologies: ["Python", "MQTT", "Machine learning", "Schneider Electric", "IEC 61131-3"],
  },
  {
    role: "IoT Intern",
    company: "Reschool",
    image: "/images/experience-reschool.jpg",
    imageAlt: "ESP32-CAM smart-bin prototype",
    link: null,
    date: "Jul 2024 — Aug 2024",
    location: "Tunis",
    focus: "Real-time waste classification for a smart bin",
    paragraphs: [
      "Developed an ESP32-CAM smart-bin prototype that uses computer vision to classify waste in real time, combining camera input with embedded processing.",
      "Integrated AI-based classification into the device’s embedded operation, bringing together ESP32-CAM development, AI integration, and IoT prototyping for a practical waste-sorting use case.",
    ],
    technologies: ["ESP32-CAM", "Computer vision", "AI classification"],
  },
];

const projectFilters = ["All", "Embedded", "IoT", "AI & ML"] as const;
type ProjectFilter = (typeof projectFilters)[number];

const projects = [
  {
    number: "01",
    title: "Vehicle-to-Vehicle Road Hazard Detection",
    organization: "Embedded systems project",
    date: "2025",
    description: "A two-node prototype for detecting road hazards and communicating alerts between vehicles.",
    paragraphs: [
      "Integrated Raspberry Pi classification with STM32 nodes, CAN bus, and LoRa.",
      "Reached 98% accuracy, 20 ms alert latency, and a tested LoRa range of 90 m.",
    ],
    technologies: ["Raspberry Pi", "STM32", "CAN", "LoRa"],
    categories: ["Embedded", "IoT"],
    image: "/images/v2v-network.svg",
    imageAlt: "Diagram of two connected vehicle nodes exchanging a road hazard alert",
    link: null,
  },
  {
    number: "02",
    title: "Autonomous Wireless Off-Road Robot",
    organization: "IEEE Competition",
    date: "2024",
    description: "A wireless off-road robot with custom electrical, mechanical, and remote-control systems.",
    paragraphs: [
      "Designed the electrical and mechanical systems and implemented motor speed control using PWM.",
      "Developed an nRF connection to a custom-built remote control.",
    ],
    technologies: ["Arduino", "PWM", "nRF", "KiCad", "Onshape"],
    categories: ["Embedded"],
    image: "/images/robot-project.svg",
    imageAlt: "Illustration of the autonomous wireless off-road robot project",
    link: null,
  },
  {
    number: "03",
    title: "FPL Predictor Pro",
    organization: "Machine learning project",
    date: "2025",
    description: "A Streamlit application predicting Fantasy Premier League points for the next gameweek.",
    paragraphs: [
      "Trained an XGBoost model using current-season and live FPL data, with features for form, fixture difficulty, and player position.",
      "Added prediction rankings, team and position filters, team analysis, and transfer suggestions.",
    ],
    technologies: ["Python", "XGBoost", "scikit-learn", "Streamlit", "FPL API"],
    categories: ["AI & ML"],
    image: "/images/fpl-predictor.svg",
    imageAlt: "Illustration of the Fantasy Premier League points predictor dashboard",
    link: "https://github.com/Achrefsegni/fpl-predictor",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 16 16 4M6 4h10v10" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 2v10m0 0 4-4m-4 4L6 8M3 14v3h14v-3" />
    </svg>
  );
}

function MicrochipIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4M10 10h4v4h-4z" />
    </svg>
  );
}

function McuIllustration() {
  return (
    <svg
      className="mcu-svg"
      viewBox="0 0 520 440"
      role="img"
      aria-label="Illustration of a microcontroller mounted on a circuit board"
    >
      <defs>
        <linearGradient
          id="board-gradient"
          x1="92"
          y1="70"
          x2="430"
          y2="390"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F4F7F2" />
          <stop offset="1" stopColor="#E3EDE4" />
        </linearGradient>
        <linearGradient
          id="chip-gradient"
          x1="178"
          y1="130"
          x2="351"
          y2="304"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#205239" />
          <stop offset="1" stopColor="#102D20" />
        </linearGradient>
        <linearGradient
          id="die-gradient"
          x1="213"
          y1="164"
          x2="316"
          y2="267"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#438650" />
          <stop offset="1" stopColor="#24663A" />
        </linearGradient>
        <filter
          id="board-shadow"
          x="34"
          y="30"
          width="452"
          height="414"
          filterUnits="userSpaceOnUse"
        >
          <feDropShadow dx="0" dy="20" stdDeviation="20" floodColor="#42634B" floodOpacity=".15" />
        </filter>
      </defs>
      <g filter="url(#board-shadow)">
        <rect x="56" y="45" width="408" height="350" rx="34" fill="url(#board-gradient)" />
        <rect x="57" y="46" width="406" height="348" rx="33" stroke="#CCD9CF" strokeWidth="2" />
      </g>
      <g fill="none" stroke="#5C8B67" strokeLinecap="round" strokeWidth="3" opacity=".75">
        <path d="M94 126h76v48h33m-109 76h77v-42h33M426 112h-63v41h-23m86 116h-68v-34h-18M111 318h80v-43h26m192 55h-70v-40h-20" />
        <path d="M112 91v22m298 204v-25m-291-16v28m295-180v-24" />
      </g>
      <g fill="#B94149" stroke="#FFF" strokeWidth="3">
        <circle cx="94" cy="126" r="7" />
        <circle cx="94" cy="250" r="7" />
        <circle cx="426" cy="112" r="7" />
        <circle cx="426" cy="269" r="7" />
        <circle cx="111" cy="318" r="7" />
        <circle cx="410" cy="318" r="7" />
        <circle cx="112" cy="91" r="7" />
        <circle cx="410" cy="91" r="7" />
      </g>
      <rect x="166" y="112" width="188" height="188" rx="21" fill="#D3A953" opacity=".38" />
      <rect
        x="173"
        y="105"
        width="174"
        height="188"
        rx="19"
        fill="url(#chip-gradient)"
        stroke="#173B2A"
        strokeWidth="4"
      />
      <g stroke="#D9B969" strokeWidth="5" strokeLinecap="round">
        <path d="M194 94v13m27-13v13m27-13v13m27-13v13m27-13v13m27-13v13" />
        <path d="M194 293v13m27-13v13m27-13v13m27-13v13m27-13v13m27-13v13" />
        <path d="M162 129h12m-12 27h12m-12 27h12m-12 27h12m-12 27h12m-12 27h12" />
        <path d="M347 129h12m-12 27h12m-12 27h12m-12 27h12m-12 27h12m-12 27h12" />
      </g>
      <rect
        x="207"
        y="139"
        width="106"
        height="106"
        rx="14"
        fill="url(#die-gradient)"
        stroke="#A7C6AA"
        strokeOpacity=".8"
      />
      <path
        d="M223 222v-18l17-17 16 12 14-21 19 13 10-8"
        fill="none"
        stroke="#DCEFE0"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="299" cy="183" r="5" fill="#B94149" />
      <path
        d="M230 161h62M230 171h35"
        stroke="#DCEFE0"
        strokeOpacity=".55"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="83" y="345" width="98" height="20" rx="10" fill="#DBE7DD" />
      <rect x="194" y="345" width="61" height="20" rx="10" fill="#E7EEE8" />
      <rect x="367" y="73" width="58" height="24" rx="12" fill="#DFEBE0" />
      <circle cx="382" cy="85" r="4" fill="#3F7A4F" />
      <path d="M394 85h20" stroke="#3F7A4F" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");

  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.categories.includes(activeFilter),
  );

  function returnToTop() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  useEffect(() => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      root.classList.remove("motion-ready");
      return;
    }

    root.classList.add("motion-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    const revealGroups: Array<[string, string]> = [
      ["#home .eyebrow", "fade"],
      ["#home .hero-title-line", "up"],
      ["#home .hero-intro, #home .hero-actions, #home .resume-actions", "up"],
      ["#home .art-label, #home .art-coordinate", "fade"],
      ["#home .mcu-card", "zoom"],
      [".section-heading .section-kicker, .languages-heading .section-kicker", "fade"],
      [".section-heading h2", "up"],
      ["#about .about-photo", "left"],
      ["#about .about-detail", "right"],
      ["#skills .skill-card", "up"],
      ["#skills .skill-icon, #experience .experience-icon, #education .languages-icon", "pop"],
      ["#skills .skill-tag, #experience .experience-tags span, #projects .project-tags span", "pop"],
      ["#experience .experience-card, #education .education-card", "up"],
      ["#projects .project-filters", "fade"],
      ["#projects .project-card", "zoom"],
      ["#projects .project-number", "pop"],
      ["#education .languages-card", "right"],
      ["#education .language-item", "up"],
      ["#contact > .section-kicker, #contact .footer-bottom", "fade"],
      ["#contact .contact-content h2", "up"],
      ["#contact .contact-details > p, #contact .email-link, #contact .social-links", "up"],
    ];

    revealGroups.forEach(([selector, motion]) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        element.dataset.reveal = motion;
        element.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 70}ms`);
        observer.observe(element);
      });
    });

    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <main>
      <header className="site-header">
        <div className="nav-shell">
          <button
            className="brand"
            type="button"
            onClick={returnToTop}
            aria-label="Scroll to the top of Achref Segni’s portfolio"
          >
            <Image
              src="/images/futuristic-as-circuit-emblem.png"
              alt="Achref Segni logo"
              width={72}
              height={72}
              priority
              className="brand-logo"
            />
          </button>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>

          <nav
            className={menuOpen ? "navigation navigation-open" : "navigation"}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
              Let’s talk <ArrowIcon />
            </a>
          </nav>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            EMBEDDED SYSTEMS · IoT · TINYML
          </div>

          <h1>
            <span className="hero-title-line">Turning ideas</span>
            <span className="hero-title-line">
              into <span className="hero-title-accent">connected</span>
            </span>
            <span className="hero-title-line">systems.</span>
          </h1>

          <p className="hero-intro">
            I’m Achref, an embedded systems and IoT engineer building reliable firmware, connected
            devices, and intelligent edge solutions.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowIcon />
            </a>
            <a className="button button-secondary" href="mailto:segniachref4@gmail.com">
              Get in touch
            </a>
          </div>

          <div className="resume-actions" aria-label="Download my résumé">
            <span className="resume-label">DOWNLOAD RÉSUMÉ</span>
            <a
              className="resume-button"
              href="/cvenglish.pdf"
              download="Achref-Segni-CV-English.pdf"
            >
              <span className="resume-language">EN</span>
              English CV
              <DownloadIcon />
            </a>
            <a
              className="resume-button"
              href="/cvfrancais.pdf"
              download="Achref-Segni-CV-Francais.pdf"
            >
              <span className="resume-language">FR</span>
              CV français
              <DownloadIcon />
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-glow" />
          <div className="art-label art-label-top">MICROCONTROLLER SYSTEM</div>
          <div className="mcu-card">
            <div className="mcu-grid" />
            <McuIllustration />
            <div className="mcu-caption">
              <span className="status-dot" /> EMBEDDED · CONNECTED · INTELLIGENT
            </div>
          </div>
          <div className="art-coordinate">49°36&apos; N&nbsp; 6°08&apos; E</div>
        </div>
      </section>

      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <p className="section-kicker">About me</p>
          <h2>Engineering with purpose</h2>
        </div>
        <div className="about-content">
          <Image
            src="/images/PDP officiel.png"
            alt="Portrait of Achref Segni"
            width={360}
            height={450}
            priority
            unoptimized
            sizes="(max-width: 680px) 330px, 360px"
            className="about-photo"
          />
          <div className="about-detail">
            <p>
              I’m Achref Segni, an embedded systems engineer focused on turning ideas into
              dependable connected devices. My work spans firmware, hardware integration, IoT, and
              TinyML, from STM32 and ESP32 development to testing real-world systems. I also bring
              experience coordinating teams and translating requirements into practical technical
              solutions. I’m eager to bring that mix of hands-on engineering and teamwork to
              projects that make technology genuinely useful.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section section-wrap" id="skills">
        <div className="section-heading">
          <p className="section-kicker">What I work with</p>
          <h2>Skills & technologies</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <article className={`skill-card skill-card-${(index % 4) + 1}`} key={skill.title}>
              <div className="skill-card-header">
                <span className="skill-icon" aria-hidden="true">
                  {skill.icon}
                </span>
                <h3>{skill.title}</h3>
              </div>
              <div className="skill-tags">
                {skill.tags.map((tag) => (
                  <span className="skill-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section section-wrap" id="experience">
        <div className="section-heading">
          <p className="section-kicker">Professional experience</p>
          <h2>Where I’ve contributed</h2>
        </div>

        <div className="experience-list">
          {experience.map((job) => (
            <article className="experience-card" key={`${job.company}-${job.role}`}>
              <div className="experience-topline">
                <div className="experience-heading">
                  <Image
                    src={job.image}
                    alt={job.imageAlt}
                    width={64}
                    height={64}
                    unoptimized
                    className="experience-photo"
                  />
                  <div className="experience-identity">
                    <div className="experience-role-row">
                      <h3>{job.role}</h3>
                      <span className="experience-date">{job.date}</span>
                    </div>
                    <span className="experience-company">{job.company}</span>
                  </div>
                </div>

                <span className="experience-icon" aria-hidden="true">
                  <MicrochipIcon />
                </span>
              </div>

              <div className="experience-detail">
                <div className="experience-focus-row">
                  <h4>{job.focus}</h4>
                  <span className="experience-location">{job.location}</span>
                </div>

                <div className="experience-paragraphs">
                  {job.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="experience-tags">
                  {job.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {job.link && (
                  <a
                    className="experience-cta"
                    href={job.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Easy Ways Studio <ArrowIcon />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section section-wrap" id="projects">
        <div className="section-heading">
          <p className="section-kicker">Selected projects</p>
          <h2>Projects built to solve</h2>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {projectFilters.map((filter) => (
            <button
              className={activeFilter === filter ? "filter-button filter-active" : "filter-button"}
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  unoptimized
                  sizes="(max-width: 700px) 100vw, 50vw"
                  className="project-visual"
                />
                <span className="project-number">{project.number}</span>
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span>{project.organization}</span>
                  <time>{project.date}</time>
                </div>
                <h3>{project.title}</h3>
                <p className="project-description">
                  {project.description} {project.paragraphs.join(" ")}
                </p>
                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
                {project.link && (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View project on GitHub <ArrowIcon />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section section-wrap" id="education">
        <div className="section-heading">
          <p className="section-kicker">Education & languages</p>
          <h2>Learning foundations</h2>
        </div>

        <div className="education-layout">
          <div className="education-list">
            <article className="education-card">
              <Image
                src="/images/education-fst.jpg"
                alt="Faculty of Sciences of Tunis campus"
                width={56}
                height={56}
                unoptimized
                className="education-photo"
              />
              <span className="education-year">2021 — 2026</span>
              <div>
                <h3>Engineering Degree in Embedded Electronic Systems</h3>
                <p>Faculty of Sciences of Tunis</p>
              </div>
              <span className="education-badge">Engineering</span>
            </article>

            <article className="education-card">
              <Image
                src="/images/education-lycee.jpg"
                alt="Lycée Pilote Bourguiba campus"
                width={56}
                height={56}
                unoptimized
                className="education-photo"
              />
              <span className="education-year">2021</span>
              <div>
                <h3>Technical Baccalaureate</h3>
                <p>Lycée Pilote Bourguiba, Tunisia</p>
              </div>
              <span className="education-badge">High Honors</span>
            </article>
          </div>

          <aside className="languages-card" aria-labelledby="languages-title">
            <div className="languages-heading">
              <div>
                <p className="section-kicker">Languages</p>
              </div>
              <span className="languages-icon" aria-hidden="true">
                Aa
              </span>
            </div>

            <ul className="language-list">
              <li className="language-item">
                <span className="language-name">English</span>
                <span className="language-level language-level-fluent">Fluent</span>
              </li>
              <li className="language-item">
                <span className="language-name">French</span>
                <span className="language-level language-level-fluent">Fluent</span>
              </li>
              <li className="language-item">
                <span className="language-name">German</span>
                <span className="language-level language-level-learning">Basic · Learning</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <footer className="contact-section section-wrap" id="contact">
        <p className="section-kicker">Contact</p>
        <div className="contact-content">
          <h2>
            Have a project
            <br />
            in mind<span>?</span>
          </h2>
          <div className="contact-details">
            <p>I’m open to opportunities in embedded systems, IoT, and intelligent devices.</p>
            <a className="email-link" href="mailto:segniachref4@gmail.com">
              segniachref4@gmail.com <ArrowIcon />
            </a>
            <div className="social-links">
              <a href="https://linkedin.com/in/achref-segni/" target="_blank" rel="noreferrer">
                LinkedIn <ArrowIcon />
              </a>
              <a href="https://github.com/Achrefsegni" target="_blank" rel="noreferrer">
                GitHub <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Achref Segni</span>
          <span>Designed & built with curiosity.</span>
          <button type="button" onClick={returnToTop}>
            Back to top ↑
          </button>
        </div>
      </footer>
    </main>
  );
}