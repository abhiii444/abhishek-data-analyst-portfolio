
import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  BarChart3,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Download,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Moon,
  Sun,
  Send,
  Award,
  MessageCircle
} from "lucide-react";
import "./style.css";

const profile = {
  name: "Abhishek Rawat",
  role: "Data Analyst",
  email: "itzabhishekrawat@gmail.com",
  phone: "8810227079",
  location: "Faridabad, India",
  linkedin: "https://www.linkedin.com/in/abhishek-rawat-33hp/",
  github: "https://github.com/abhiii444",
  resume: "/Abhishek-Rawat-Resume.pdf",
  photo: "/abhishek-rawat.jpg",
};

const skills = [
  {
    title: "Programming & Languages",
    items: ["Python", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "AI & Data Analytics",
    items: [
      "Data Analysis",
      "Machine Learning",
      "EDA",
      "Statistical Analysis",
      "Data Cleaning",
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Scikit-learn",
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Power BI",
      "Tableau",
      "Advanced Excel",
      "MySQL",
      "Git",
      "Jupyter Notebook",
      "VS Code",
    ],
  },
];


const skillLogoMap = {
  Python: "https://cdn.simpleicons.org/python/3776AB",
  SQL: "https://cdn.simpleicons.org/mysql/4479A1",
  JavaScript: "https://cdn.simpleicons.org/javascript/F7DF1E",
  HTML: "https://cdn.simpleicons.org/html5/E34F26",
  CSS: "https://api.iconify.design/logos/css-3.svg",

  "Data Analysis": "https://api.iconify.design/mdi/chart-box-outline.svg?color=%234A96FF",
  "Machine Learning": "https://api.iconify.design/mdi/brain.svg?color=%234A96FF",
  EDA: "https://api.iconify.design/mdi/chart-scatter-plot.svg?color=%234A96FF",
  "Statistical Analysis": "https://api.iconify.design/mdi/chart-bell-curve.svg?color=%234A96FF",
  "Data Cleaning": "https://api.iconify.design/mdi/broom.svg?color=%234A96FF",

  Pandas: "https://cdn.simpleicons.org/pandas/150458",
  NumPy: "https://cdn.simpleicons.org/numpy/013243",
  Matplotlib: "https://api.iconify.design/logos/matplotlib-icon.svg",
  Seaborn: "https://api.iconify.design/logos/python.svg",
  Plotly: "https://cdn.simpleicons.org/plotly/3F4F75",
  "Scikit-learn": "https://cdn.simpleicons.org/scikitlearn/F7931E",

  "Power BI": "https://api.iconify.design/logos/microsoft-power-bi.svg",
   Tableau: "https://api.iconify.design/logos/tableau.svg",

"Advanced Excel": "https://api.iconify.design/simple-icons/microsoftexcel.svg?color=%23217346",

MySQL: "https://cdn.simpleicons.org/mysql/4479A1",
  Git: "https://cdn.simpleicons.org/git/F05032",
  "Jupyter Notebook": "https://cdn.simpleicons.org/jupyter/F37626",
  "VS Code": "https://api.iconify.design/logos/visual-studio-code.svg",
};


const projects = [
  {
    title: "Retail Demand Forecasting Dashboard",
    image: "/retail-demand-forecasting.jpg",
    category: "Machine Learning",
    description:
      "An interactive forecasting dashboard using historical Walmart sales data and XGBoost to explore sales trends and demand patterns.",
    tools: ["Python", "Streamlit", "XGBoost", "Pandas", "Plotly"],
    repo: "https://github.com/abhiii444/Retail-Demand-Forecasting",
    number: "01",
    accent: "blue",
  },
  {
    title: "IPL Cricket Analytics",
    image: "/ipl-cricket-analytics.jpg",
    category: "Data Analytics",
    description:
      "Ball-by-ball IPL analysis covering team performance, player statistics, venue trends, toss impact and match outcomes.",
    tools: ["Python", "Pandas", "NumPy", "Matplotlib"],
    repo: "https://github.com/abhiii444/IPL-Cricket-Analytics",
    number: "02",
    accent: "purple",
  },
  {
    title: "Telecom Customer Churn Prediction",
    image: "/telecom-customer-churn.jpg",
    category: "Machine Learning",
    description:
      "Customer churn analysis exploring retention patterns, customer behavior and important churn indicators using ML models.",
    tools: ["Python", "SQL", "Scikit-learn", "XGBoost"],
    repo: "https://github.com/abhiii444/Telecom-Customer-Churn-Prediction",
    number: "03",
    accent: "pink",
  },
  {
    title: "Blinkit Sales Dashboard",
    image: "/blinkit-sales-dashboard.jpg",
    category: "Business Intelligence",
    description:
      "An Excel dashboard exploring grocery sales, outlet performance, product categories and key business KPIs.",
    tools: ["Excel", "Pivot Tables", "Charts", "Slicers"],
    repo: "https://github.com/abhiii444/blinkit-sales-dashboard-excel",
    number: "04",
    accent: "orange",
  },
  {
    title: "Zomato Data Analysis",
    image: "/zomato-data-analysis.jpg",
    category: "Exploratory Data Analysis",
    description:
      "Restaurant data exploration covering ratings, votes, restaurant categories, online orders and cost patterns.",
    tools: ["Python", "Pandas", "NumPy", "Seaborn"],
    repo: "https://github.com/abhiii444/Zomato-Data-Analysis-Using-Python",
    number: "05",
    accent: "green",
  },
  {
    title: "Sales Data Cleaning",
    image: "/sales-data-cleaning.jpg",
    category: "Data Preparation",
    description:
      "A data preprocessing project covering missing values, duplicates, inconsistent formats and outlier treatment.",
    tools: ["Python", "Pandas", "NumPy"],
    repo: "https://github.com/abhiii444/sales-data-cleaning-project",
    number: "06",
    accent: "blue",
  },
];

const experience = [
  {
    role: "Data Services Contractor",
    company: "Toddle — Your Teaching Partner",
    image: "/experience-visuals/toddle-education-data.jpg",
    imageAlt: "Illustrative education planning and curriculum data workspace",
    period: "June 2026 – Present",
    location: "Data Services",
    description: [
      "Validate structured curriculum and educational datasets, checking for missing or inconsistent information.",
      "Use spreadsheets and internal tools to organize, review and maintain structured data.",
      "Support data quality and accurate, consistent data handling.",
    ],
  },
  {
    role: "Junior Data Analyst",
    company: "DizitalAdda — Digital Marketing Institute",
    image: "/experience-visuals/dizitaladda-marketing-analytics.jpg",
    imageAlt: "Illustrative digital marketing analytics dashboard workspace",
    period: "December 2025 – May 2026",
    location: "New Delhi, India",
    description: [
      "Built Power BI and Tableau dashboards to track marketing campaign performance and business KPIs.",
      "Analyzed business datasets using Python, Pandas, NumPy, Matplotlib and Seaborn.",
      "Used SQL for data extraction and transformation and supported reporting automation.",
    ],
  },
];

const certifications = [
  {
    name: "Advanced Data Science",
    provider: "NIDAS · India's Most Recommended Data Science & Analytics Institute",
    year: "2026",
    image: "/certificates/nidas.jpg",
    url: "/certificates/nidas-advanced-data-science.pdf",
  },
  {
    name: "Introduction to Data for Decision Makers Job Simulation",
    provider: "BCG X · Forage",
    year: "2026",
    image: "/certificates/bcg.jpg",
    url: "https://www.theforage.com/completion-certificates/32A6DqtsbF7LbKdcq/NkaC7knWtjSbi6aYv_32A6DqtsbF7LbKdcq_695e0d2ac7c98e10445ab063_1770732672443_completion_certificate.pdf",
  },
  {
    name: "AI in Action Job Simulation",
    provider: "Forage",
    year: "2026",
    image: "/certificates/ai-in-action.jpg",
    url: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_695e0d2ac7c98e10445ab063_1770651696917_completion_certificate.pdf",
  },
  {
    name: "Data Analytics Job Simulation",
    provider: "Deloitte Australia · Forage",
    year: "2026",
    image: "/certificates/deloitte.jpg",
    url: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_695e0d2ac7c98e10445ab063_1768303692420_completion_certificate.pdf",
  },
  {
    name: "Data Visualisation: Empowering Business with Effective Insights",
    provider: "Tata · Forage",
    year: "2026",
    image: "/certificates/tata.jpg",
    url: "https://www.theforage.com/completion-certificates/BotenCEjm3LFxtq9A/EregFenDKXDDeTGR2_BotenCEjm3LFxtq9A_695e0d2ac7c98e10445ab063_1768065591244_completion_certificate.pdf",
  },
  {
    name: "Data Analytics Job Simulation",
    provider: "Quantium · Forage",
    year: "2026",
    image: "/certificates/quantium.jpg",
    url: "https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/Pchc5rEGyCeozqY5Z_SKZxezskWgmFjRvj9_695e0d2ac7c98e10445ab063_1767891458186_completion_certificate.pdf",
  },
];

const education = [
  {
    institute: "DAV Centenary College, Faridabad",
    degree: "Bachelor of Commerce (B.Com)",
    description: "University · Faridabad, Haryana",
    year: "2022 – 2025",
  },
  {
    institute: "Faridabad Model School",
    degree: "Class 12th – Senior Secondary",
    description: "CBSE · Faridabad, Haryana",
    year: "2022",
  },
  {
    institute: "Modern Vidya Mandir",
    degree: "Class 10th – Secondary",
    description: "HBSE · Haryana",
    year: "2020",
  },
];

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <div className="title-line" />
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function ProjectCard({ project, index = 0 }) {
  return (
    <motion.article
      className={`project-card ${project.accent}`}
      initial={{ opacity: 0, y: 34, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.65,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{ y: -7, transition: { duration: 0.25 } }}
    >
      <div className="project-image">
        <div className="project-image-top">
          <span>PROJECT / {project.number}</span>
          <Code2 size={19} />
        </div>

        <img
          className="project-thumbnail"
          src={project.image}
          alt={`${project.title} project preview`}
          loading="lazy"
        />

        <span className="project-image-label">
          {project.category}
        </span>
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="project-tags">
          {project.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>

        <a href={project.repo} target="_blank" rel="noreferrer">
          View Project Details <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.article>
  );
}

function UserIcon() {
  return <span className="user-icon">AR</span>;
}


function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi there! 👋 I'm Abhishek's virtual assistant. I can tell you about his skills, projects, experience or how to get in touch. What would you like to know?"
    }
  ]);

  function getReply(question) {
    const q = question.toLowerCase();

    if (/(skill|technology|tools|tech stack|language)/.test(q)) {
      return "Abhishek works with Python, SQL, JavaScript, HTML and CSS. His analytics toolkit includes Pandas, NumPy, Matplotlib, Seaborn and Scikit-learn. He also lists Power BI, Tableau, Advanced Excel, MySQL, Git and Jupyter Notebook.";
    }
    if (/(project|github|portfolio work|case study)/.test(q)) {
      return "His featured projects include Retail Demand Forecasting, IPL Cricket Analytics, Telecom Customer Churn Prediction, Blinkit Sales Dashboard, Zomato Data Analysis and Sales Data Cleaning. Use the Projects section to open each GitHub repository.";
    }
    if (/(experience|work|job|company|toddle|dizital)/.test(q)) {
      return "The Work Experience section lists a Data Services Contractor role at Toddle and a Junior Data Analyst role at DizitalAdda. It includes the dates, locations and responsibilities provided in the portfolio.";
    }
    if (/(education|college|degree|graduation|study)/.test(q)) {
      return "Abhishek completed a Bachelor of Commerce (B.Com) at DAV Centenary College, Faridabad (2022–2025). He completed Class 12 at Faridabad Model School in 2022 and Class 10 at Modern Vidya Mandir in 2020.";
    }
    if (/(contact|email|hire|connect|linkedin|phone|whatsapp)/.test(q)) {
      return `You can reach Abhishek at ${profile.email}, connect through LinkedIn, or use the WhatsApp option in the Contact section.`;
    }
    if (/(resume|cv|download)/.test(q)) {
      return "You can download Abhishek's resume using the Download Resume button in the hero section.";
    }
    if (/(certification|certificate|deloitte|quantium|tata)/.test(q)) {
      return "The portfolio lists Advanced Data Science from NIDAS, BCG X, AI in Action, Deloitte Australia, Tata Data Visualisation and Quantium job simulations.";
    }
    return "I can help with Abhishek's skills, projects, work experience, education, certifications, resume and contact details. Try one of the quick questions below.";
  }

  function sendMessage(value = input) {
    const question = value.trim();
    if (!question) return;
    const answer = getReply(question);
    setMessages((current) => [
      ...current,
      { role: "user", text: question },
      { role: "assistant", text: answer }
    ]);
    setInput("");
  }

  return (
    <div className="portfolio-chat">
      {open && (
        <section className="chat-panel" aria-label="Abhishek's portfolio assistant">
          <header className="chat-header">
            <img src={profile.photo} alt="" className="chat-avatar" />
            <div className="chat-header-copy">
              <b>Abhishek's Assistant</b>
              <small><i /> Online · Portfolio help</small>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
              <X size={19} />
            </button>
          </header>

          <div className="chat-messages" aria-live="polite">
            {messages.map((message, index) => (
              <div className={`chat-row ${message.role}`} key={index}>
                {message.role === "assistant" && (
                  <img src={profile.photo} alt="" className="chat-message-avatar" />
                )}
                <p>{message.text}</p>
              </div>
            ))}
          </div>

          <div className="chat-suggestions">
            {["Skills", "Projects", "Contact", "Resume"].map((item) => (
              <button type="button" key={item} onClick={() => sendMessage(item)}>
                {item}
              </button>
            ))}
          </div>

          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask something..."
              aria-label="Ask Abhishek's assistant"
            />
            <button type="submit" aria-label="Send message" disabled={!input.trim()}>
              <Send size={18} />
            </button>
          </form>
          <div className="chat-note">Portfolio assistant · Predefined answers</div>
        </section>
      )}

      <button
        className={`chat-launcher ${open ? "is-open" : ""}`}
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close assistant" : "Open portfolio assistant"}
      >
        {open ? <X size={23} /> : <MessageCircle size={23} />}
        {!open && <span>Ask AI</span>}
      </button>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [projectIndex, setProjectIndex] = useState(0);
  const [photoZoomed, setPhotoZoomed] = useState(false);

  const visibleProjects = projects.slice(projectIndex, projectIndex + 4);

  const navItems = [
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Education",
    "Certifications",
    "Contact",
  ];

  function scrollCertificates(direction) {
    const viewport = document.getElementById("certification-viewport");
    const grid = viewport?.querySelector(".certification-grid");
    const card = grid?.querySelector(".certification-card");
    if (!viewport || !grid || !card) return;

    const gap = parseFloat(window.getComputedStyle(grid).columnGap) || 0;
    viewport.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  }

  function handleContact(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className={dark ? "portfolio dark" : "portfolio light"}>
      <header className="navbar">
        <nav className="nav-inner">
          <a href="#home" className="brand">
            <span className="brand-icon">
              <BrainCircuit size={25} />
            </span>

            <span>
              <b>
                Abhishek Rawat<span>.</span>
              </b>
              <small>DATA ANALYST</small>
            </span>
          </a>

          <button
            className="mobile-theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}

            <button
              className="theme-toggle"
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <i /> Available for Data Analyst Opportunities
            </div>

            <p className="hero-small">HI, I'M</p>

            <h1>
              Abhishek
              <span>Rawat</span>
            </h1>

            <h2>Data Analyst & Business Intelligence</h2>

            <p className="hero-description">
              Transforming complex data into meaningful insights,
              interactive dashboards and better business decisions.
              Working with Python, SQL, Power BI, Tableau and Advanced Excel.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button-gradient">
                View Projects <ArrowRight size={18} />
              </a>

              <a
                href={profile.resume}
                download
                className="button-outline"
              >
                Download Resume <Download size={17} />
              </a>
            </div>

            <div className="hero-socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} /> LinkedIn
              </a>

              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={18} /> GitHub
              </a>

              <a href={`mailto:${profile.email}`}>
                <Mail size={18} /> Email
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one">
  <span className="orbit-dot dot-one" />
</div>

<div className="orbit orbit-two">
  <span className="orbit-dot dot-two" />
</div>
            <button
  type="button"
  className={`hero-photo ${photoZoomed ? "is-zoomed" : ""}`}
  onClick={() => setPhotoZoomed(!photoZoomed)}
  aria-label={photoZoomed ? "Zoom out profile photo" : "Zoom in profile photo"}
  title="Click to zoom"
>
  <img src={profile.photo} alt="Abhishek Rawat" />
</button>

            <div className="floating-card float-top">
              <span className="float-icon"><Code2 /></span>
              <div>
                <small>EXPERTISE</small>
                <b>Python & SQL</b>
              </div>
            </div>

            <div className="floating-card float-left">
              <span className="float-icon purple"><Database /></span>
              <div>
                <small>FOCUS</small>
                <b>Data Analytics</b>
              </div>
            </div>

            <div className="floating-card float-bottom">
              <span className="float-icon pink"><BarChart3 /></span>
              <div>
                <small>SPECIALTY</small>
                <b>Power BI</b>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section-container section-space" id="about">
          <SectionTitle eyebrow="WHO I AM" title="About Me" />

          <div className="about-layout">
            <motion.div
              className="about-photo"
              initial={{ opacity: 0, x: -65 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <img src={profile.photo} alt="Abhishek Rawat portrait" />
            </motion.div>

            <motion.div
              className="about-content"
              initial={{ opacity: 0, x: 65 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <h3>I'm Abhishek Rawat, a Data Analyst</h3>

              <p>
                I am a detail-oriented Data Analyst with an interest in
                transforming raw data into meaningful insights. I work with
                Python, SQL, Excel, Power BI and Tableau to clean data,
                explore trends and develop useful dashboards.
              </p>

              <p>
                I enjoy solving analytical problems, identifying patterns
                and presenting information in a way that supports
                data-driven decisions.
              </p>

              <div className="about-socials">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin />
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github />
                </a>
                <a href={`mailto:${profile.email}`}>
                  <Mail />
                </a>
              </div>

              <div className="info-grid">
                <motion.div
                  className="info-box"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                >
                  <UserIcon />
                  <span>
                    <small>Name</small>
                    <b>{profile.name}</b>
                  </span>
                </motion.div>

                <motion.div
                  className="info-box"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25 }}
                >
                  <Mail />
                  <span>
                    <small>Email</small>
                    <b>{profile.email}</b>
                  </span>
                </motion.div>

                <motion.div
                  className="info-box"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.35 }}
                >
                  <MapPin />
                  <span>
                    <small>Location</small>
                    <b>{profile.location}</b>
                  </span>
                </motion.div>

                <motion.div
                  className="info-box"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.45 }}
                >
                  <GraduationCap />
                  <span>
                    <small>Education</small>
                    <b>B.Com · 2022–2025</b>
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

       
{/* SKILLS */}

        {/* SKILLS */}
<section className="section-container section-space" id="skills">
  <SectionTitle eyebrow="MY EXPERTISE" title="Technical Skills" />

  <div className="skill-grid">
    {skills.map((group) => (
      <motion.div
        className="skill-box"
        key={group.title}
        whileHover={{ y: -5 }}
      >
        <h3><span />{group.title}</h3>

        <div className="skill-items">
          {group.items.map((skill, i) => (
            <motion.div
              className="skill-item"
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{
                y: -9,
                scale: 1.06,
                transition: { duration: 0.2 },
              }}
            >
              <div className="skill-logo">
  {skillLogoMap[skill] ? (
    <img
      src={skillLogoMap[skill]}
      alt={`${skill} logo`}
      loading="lazy"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
    />
  ) : (
    <Code2 size={27} />
  )}
</div>

              <span>{skill}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    ))}
  </div>
</section>




        {/* PROJECTS */}
        <section className="section-container section-space" id="projects">
          <SectionTitle
            eyebrow="MY PORTFOLIO"
            title="Featured Projects"
            subtitle="A selection of data analytics and machine learning projects."
          />

          <div className="project-controls">
            <button
              onClick={() =>
                setProjectIndex(Math.max(0, projectIndex - 1))
              }
              disabled={projectIndex === 0}
              aria-label="Previous projects"
            >
              <ArrowRight className="arrow-back" />
            </button>

            <span>
              {projectIndex + 1} –{" "}
              {Math.min(projectIndex + 4, projects.length)} / {projects.length}
            </span>

            <button
              onClick={() =>
                setProjectIndex(
                  Math.min(projects.length - 4, projectIndex + 1)
                )
              }
              disabled={projectIndex >= projects.length - 4}
              aria-label="Next projects"
            >
              <ArrowRight />
            </button>
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={index}
              />
            ))}
          </div>

          <a
            className="github-more"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            Explore More on GitHub <ArrowUpRight size={18} />
          </a>
        </section>

        {/* EDUCATION */}
        <section className="section-container section-space" id="education">
          <SectionTitle
            eyebrow="ACADEMIC BACKGROUND"
            title="Education"
          />

          <div className="education-list">
            {education.map((item) => (
              <motion.article
                className="education-card"
                key={item.institute}
                initial={{ opacity: 0, x: -38 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: education.indexOf(item) * 0.12,
                  ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
              >
                <span className="education-icon">
                  <GraduationCap />
                </span>

                <div>
                  <h3>{item.institute}</h3>
                  <h4>{item.degree}</h4>
                  <p>{item.description}</p>
                </div>

                <span className="year-pill">{item.year}</span>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section className="section-container section-space" id="certifications">
          <SectionTitle
            eyebrow="PROFESSIONAL GROWTH"
            title="Certifications"
          />

          <div className="certification-carousel">
            <button
              type="button"
              className="certification-arrow certification-arrow-left"
              onClick={() => scrollCertificates(-1)}
              aria-label="Previous certificates"
            >
              <ArrowRight className="arrow-back" />
            </button>

            <div className="certification-viewport" id="certification-viewport">
              <div className="certification-grid">
                {certifications.map((cert, index) => (
                  <motion.article
                    className="certification-card"
                    key={cert.provider + cert.name}
                    initial={{ opacity: 0, y: 32, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  >
                    <a className="cert-image" href={cert.url} target="_blank" rel="noreferrer" aria-label={`Open ${cert.name} certificate`}>
                      <img src={cert.image} alt={`${cert.name} certificate preview`} loading="lazy" />
                      <span>{cert.year}</span>
                    </a>

                    <div className="cert-content">
                      <h3>{cert.name}</h3>
                      <p><Award size={15} /> {cert.provider}</p>
                      <a className="cert-view-link" href={cert.url} target="_blank" rel="noreferrer">
                        View Certificate <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="certification-arrow certification-arrow-right"
              onClick={() => scrollCertificates(1)}
              aria-label="Next certificates"
            >
              <ArrowRight />
            </button>
          </div>
        </section>
        {/* EXPERIENCE */}
        <section className="section-container section-space" id="experience">
          <SectionTitle
            eyebrow="MY JOURNEY"
            title="Work Experience"
          />

          <div className="experience-grid">
            {experience.map((job, index) => (
              <motion.article
                className="experience-card"
                key={job.company}
                initial={{ opacity: 0, y: 36, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
              >
                <div className="experience-banner">
                  <img
                    className="experience-banner-image"
                    src={job.image}
                    alt={job.imageAlt}
                    loading="lazy"
                  />
                  <div className="experience-banner-overlay" />
                  <div className="banner-icon">
                    <BriefcaseBusiness size={32} />
                  </div>
                  <span>{job.company}</span>
                  <small className="experience-visual-label">ILLUSTRATIVE WORKSPACE</small>
                </div>

                <div className="experience-content">
                  <h3>{job.role}</h3>
                  <h4>{job.company}</h4>

                  <div className="experience-meta">
                    <span>
                      <BriefcaseBusiness size={15} /> {job.period}
                    </span>
                    <span>
                      <MapPin size={15} /> {job.location}
                    </span>
                  </div>

                  <ul>
                    {job.description.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section-container section-space" id="contact">
          <SectionTitle
            eyebrow="LET'S CONNECT"
            title="Get In Touch"
          />

          <div className="contact-layout">
            <motion.div
              className="contact-left"
              initial={{ opacity: 0, x: -45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <h3>Let's work together</h3>

              <p>
                I'm open to Data Analyst opportunities, collaborations
                and analytics projects. Send me a message and let's connect.
              </p>

              <a
                className="contact-tile"
                href={`mailto:${profile.email}`}
              >
                <span><Mail /></span>
                <div>
                  <small>Email Me</small>
                  <b>{profile.email}</b>
                </div>
              </a>

              <a
                className="contact-tile whatsapp"
                href={`https://wa.me/91${profile.phone}`}
                target="_blank"
                rel="noreferrer"
              >
                <span><MessageCircle /></span>
                <div>
                  <small>WhatsApp</small>
                  <b>Chat Directly</b>
                </div>
              </a>
            </motion.div>

            <motion.form
              className="contact-form"
              onSubmit={handleContact}
              initial={{ opacity: 0, x: 45 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <label>Name</label>
              <input
                name="name"
                placeholder="Your full name"
                required
              />

              <label>Email</label>
              <input
                name="email"
                type="email"
                placeholder="your.email@example.com"
                required
              />

              <label>Message</label>
              <textarea
                name="message"
                placeholder="Tell me about your opportunity..."
                required
              />

              <button className="send-button" type="submit">
                <Send size={18} /> Send Message
              </button>

              <small className="form-note">
                Your email application will open with the message prepared.
              </small>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <h3>Abhishek<span>.</span></h3>
        <p>Data Analyst & Business Intelligence</p>

        <div className="footer-socials">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin />
          </a>
          <a href={`mailto:${profile.email}`}>
            <Mail />
          </a>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Abhishek Rawat. All rights reserved.
        </div>
      </footer>

      <PortfolioChat />
    </div>
  );
}
