import React, { useState, useEffect, useCallback } from "react";
import {
  User,
  GraduationCap,
  Briefcase,
  Code,
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

// --- MOCK DATA ---
const userData = {
  name: "Elyes Bali",
  tagline:
    "Software Engineering Graduate | MERN, Angular, Spring Boot, and DevOps Enthusiast",
  email: "balielyes7@gmail.com",
  phone: "+21652825132",
  linkedin: "https://linkedin.com/in/elyesbali", // Placeholder link, please update
  githubProfile: "https://github.com/Elyes-Bali",
  profilePicUrl: "https://placehold.co/150x150/06b6d4/0f172a?text=EB",
};

const aboutText =
  "I am a Software Engineering Graduate from the École Supérieure Privée d'Ingénierie et de Technologies (ESPRIT). I am distinguished by my expertise in developing innovative solutions and my adaptability to technological challenges. Passionate about modern technologies and DevOps practices, I master several languages and frameworks such as MERN, Angular, and Spring Boot. My goal is to deliver high-performance and creative solutions while fostering a collaborative and future-oriented environment.";

const educationData = [
  {
    institution: "ESPRIT, Tunis",
    degree: "Engineering Diploma in Software Engineering",
    year: "2023 - 2025",
    details:
      "Modern Web Application Development (Angular, Spring Boot), DevOps practices (CI/CD, Docker, Jenkins), Final Project: HealLink.",
  },
  {
    institution: "Institut Supérieur de Gestion de Gabès",
    degree: "1st Master's Degree in Mobile Development",
    year: "2022 - 2023",
    details:
      "Mobile application development (Flutter, Java/Android Studio) and Web development (Angular).",
  },
  {
    institution: "Institut Supérieur de Gestion de Gabès",
    degree: "Bachelor's Degree (License) in Management Informatics",
    year: "2019 - 2022",
    details: "Fundamental IT and management studies.",
  },
];

const experienceData = [
  {
    title: "End-of-Studies Internship (HealLink Project)",
    company: "GHM Consulting, Gabes, Tunisia",
    years: "Feb 2025 - June 2025",
    description:
      "Developed 'HealLink,' a smart medical platform for managing appointments, scheduling doctor availability, and integrating an AI-based virtual assistant. Key achievements: Built a complete web app with Angular and Spring Boot, integrated real-time notifications, and set up a CI/CD pipeline via Jenkins for Docker deployment.",
  },
  {
    title: "Professional Internship (Team Management Tool)",
    company: "GHM Consulting, Gabes, Tunisia",
    years: "June 2024 – Aug 2024",
    description:
      "Contributed to the development of an internal tool for team management and planning. Main missions included visualizing and updating team assignments (present and future), automatic dissemination of assignments, and detecting planning conflicts.",
  },
  {
    title: "Freelance Developer",
    company: "Self-employed (Various Clients)",
    years: "Dec 2022 - Apr 2024",
    description:
      "Worked on several innovative projects for various clients using modern technologies (MERN, Angular, Spring Boot) to meet specific business needs. Projects included a medical application for child treatment monitoring, a banking assistant application, and e-commerce platforms.",
  },
];

const skillsData = [
  {
    category: "Languages & Frameworks",
    list: [
      "MERN STACK (Mongo, Express, React, Node)",
      "Angular",
      "Spring Boot",
      "Flutter",
      "Java",
      ".NET",
      "Symfony",
      "HTML/CSS",
    ],
  },
  {
    category: "DevOps & Tools",
    list: [
      "Jenkins",
      "Docker",
      "Nexus",
      "CI/CD",
      "Git/GitHub",
      "VS Code",
      "IntelliJ",
      "Postman",
      "Docker Compose",
    ],
  },
  { category: "Databases & Cloud", list: ["MySQL", "MongoDB", "Firebase"] },
  {
    category: "Soft Skills",
    list: [
      "Determination",
      "Creativity",
      "Teamwork",
      "Communication",
      "Organization",
    ],
  },
];

const projectData = [
  {
    name: "UniProf AI - Personalized EdTech Platform",
    description:
      "A comprehensive MERN Stack and OpenAI-powered platform offering PDF summarization, an adaptive AI Tutor, and a professional CV enhancement service. Hosted on Render with Stripe payment integration.",
    projectLink: "https://uniprofs-ui.onrender.com", // Application Link
  },
    {
    name: "HealLink - Smart Medical Platform (Final Year Project)",
    description: "Web application (Angular + Spring Boot) for medical appointment management, doctor scheduling, and AI virtual assistant integration.",
    links: { // Updated to use a links object
      frontend: "https://github.com/Elyes-Bali/i-way-frontend.git", // Placeholder link
      backend: "https://github.com/Elyes-Bali/backend.git", // Placeholder link
      ai_python: "https://github.com/Elyes-Bali/AI-ChatBot-Assisstant.git", // Placeholder link
    },
  },
  {
    name: "Medical Treatment Follow-up Application",
    description:
      "Application developed using the MERN stack for monitoring treatments for children.",
    projectLink: "https://github.com/Elyes-Bali/Injectors.git", // Placeholder link
  },
  {
    name: "Banking Assistant & E-commerce Applications",
    description:
      "Various client projects including a banking assistant (MERN) and e-commerce solutions (MERN / Angular + Spring Boot).",
    projectLink: "https://github.com/Elyes-Bali/Banking.git", // Placeholder link
  },
    {
    name: "OPPORTUNITY - MERN Freelance Platform",
    description: "A full-stack MERN application that serves as a freelance marketplace, connecting clients seeking services with professional developers. Key features include client service posting and developer job searching.",
    projectLink: "https://github.com/Elyes-Bali/PFE.git", // Placeholder link for the new project
  },
    {
    name: "InvoTrack - MERN Invoicing & Tracking Solution",
    description: "A full-stack MERN application designed for companies to manage and track core financial metrics: automated invoice generation, sales recording, revenue vs. expense tracking, and historical data analysis.",
    projectLink: "https://github.com/Elyes-Bali/Facturation-App.git", // Placeholder link for the new project
  },
];

// --- REUSABLE COMPONENTS ---

/**
 * Component for generating a persistent, animated starfield background.
 * Uses three layers of CSS background images and animations for a deep space effect.
 */
const Starfield = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-20">
        {/* Layer 1: Closest stars, fastest motion */}
        <div className="stars-1"></div>
        {/* Layer 2: Mid-ground stars, medium motion */}
        <div className="stars-2"></div>
        {/* Layer 3: Farthest stars, slowest motion, flicker effect */}
        <div className="stars-3"></div>
    </div>
);


// Custom Card for all main sections
const SectionCard = ({ icon: Icon, title, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = React.useRef(null);

  // Intersection Observer for fade-in effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => {
      if (ref.current) observer.unobserve(entry.target);
    };
  }, []);

  // Updated card classes for a more defined, data-panel look
  const cardClasses = `
    p-6 lg:p-10 rounded-xl shadow-2xl backdrop-blur-sm
    bg-gray-800/80 border border-cyan-800/50
    transition-all duration-700 ease-out transform
    hover:border-cyan-500/80 hover:shadow-cyan-500/40
    ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
  `;

  return (
    <div ref={ref} className={cardClasses}>
      <div className="flex items-center space-x-4 mb-6">
        <Icon className="w-8 h-8 text-cyan-400 animate-pulse-slow" />
        <h2 className="text-3xl font-extrabold text-white">{title}</h2>
      </div>
      {children}
    </div>
  );
};

// Component for displaying professional experience (Added hover effect)
const ExperienceEntry = ({ title, company, years, description }) => (
  <div className="relative border-l border-cyan-700 pl-6 py-4 group hover:bg-gray-700/30 transition duration-300 rounded-lg -ml-1 pr-4 cursor-default">
    <div className="absolute w-3 h-3 bg-cyan-500 rounded-full mt-1.5 -left-1.5 border border-gray-950 transition-transform group-hover:scale-125 group-hover:bg-fuchsia-400 shadow-md shadow-cyan-500/50"></div>
    <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">{title}</h3>
    <p className="text-cyan-400 font-medium">{company}</p>
    <p className="text-sm text-gray-400 mb-2">{years}</p>
    <p className="text-gray-300">{description}</p>
  </div>
);

// Component for skill list
const SkillsList = ({ category, list }) => (
  <div className="mb-8">
    <h3 className="text-2xl font-bold text-cyan-400 mb-4 border-b border-cyan-700/50 pb-2">
      {category}
    </h3>
    <div className="flex flex-wrap gap-3">
      {list.map((skill, index) => (
        <span
          key={index}
          className="bg-gray-700 text-gray-100 px-4 py-2 rounded-full text-sm font-medium
                     hover:bg-cyan-500 hover:text-gray-900 transition duration-300 transform hover:scale-105 shadow-md hover:shadow-cyan-500/50 cursor-pointer"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);

// Component for project card
const ProjectCard = ({ name, description, projectLink, links }) => {
  const isMultiLink = links && (links.frontend || links.backend || links.ai_python);
  
  const renderLink = (url, label) => (
    <a
      key={label}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors mr-4 group hover:underline"
    >
      {label}
      <ExternalLink className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
    </a>
  );
    return (
    <div
      className="block p-6 bg-gray-700/50 rounded-xl shadow-lg transition duration-500
                 hover:bg-gray-600/70 hover:shadow-cyan-500/50 border border-gray-700 hover:border-cyan-500/70 transform hover:-translate-y-1"
    >
      <h3 className="text-2xl font-bold text-cyan-400 mb-2">{name}</h3>
      <p className="text-gray-300 mb-4">{description}</p>
      
      <div className="flex flex-wrap items-center mt-2">
        {isMultiLink ? (
          <>
            {links.frontend && renderLink(links.frontend, 'Frontend (Angular)')}
            {links.backend && renderLink(links.backend, 'Backend (Spring Boot)')}
            {links.ai_python && renderLink(links.ai_python, 'AI Assistant (Python)')}
          </>
        ) : projectLink ? (
          // Handle single link case (e.g., Application Link or a single GitHub repo)
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm text-cyan-300 font-medium group hover:underline"
          >
            View Project Link
            <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
        ) : (
          <span className="text-sm text-gray-500">Links not provided.</span>
        )}
      </div>
    </div>
  );
}

// --- MAIN APPLICATION ---
const App = () => {
  // Utility for smooth scrolling
  const scrollToSection = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 font-sans text-gray-100 overflow-x-hidden">
      
      {/* 1. ADVENTURE BACKGROUND - Deep Space Feel */}
      <Starfield />

      {/* Floating Navigation (Updated styling) */}
      <nav className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md shadow-2xl shadow-cyan-900/50 border-b border-cyan-700/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          <h1
            className="text-xl font-bold text-cyan-400 tracking-wider hover:text-cyan-300 transition-colors cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            {userData.name}
          </h1>
          <div className="hidden md:flex space-x-6">
            {["About", "Experience", "Skills", "Projects"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-gray-300 hover:text-cyan-400 font-medium transition duration-300 relative group"
              >
                {item}
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </button>
            ))}
          </div>
          <a
            href={userData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-cyan-600 hover:bg-cyan-500 text-white font-semibold py-2 px-4 rounded-full transition duration-300 shadow-lg shadow-cyan-500/30"
          >
            Connect on LinkedIn
          </a>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20 relative z-10">
        
        {/* 1. HERO & CONTACT SECTION */}
        <section id="hero" className="pt-16 pb-12 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-3/5 space-y-4">
              <p className="text-xl text-cyan-400 font-semibold uppercase tracking-widest animate-pulse">
                Hello, I'm
              </p>
              <h2 className="text-6xl lg:text-8xl font-black text-white leading-tight">
                {userData.name}
              </h2>
              <p className="text-2xl text-gray-300 font-light italic">
                {userData.tagline}
              </p>
              <a
                onClick={() => scrollToSection("projects")}
                className="inline-flex items-center mt-6 text-lg font-semibold text-gray-900 bg-cyan-400 px-6 py-3 rounded-full hover:bg-cyan-500 transition duration-300 shadow-xl cursor-pointer transform hover:scale-105"
              >
                View My Projects <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>
            <div className="md:w-2/5 flex flex-col items-center">
              <div className="relative p-1 bg-gradient-to-br from-cyan-400 to-fuchsia-500 rounded-full shadow-2xl shadow-cyan-500/50 animate-float">
                <img
                  src="/elyes1.jpeg"
                  alt={`${userData.name}'s Profile`}
                  className="rounded-full w-40 h-40 md:w-56 md:h-56 object-cover border-4 border-gray-950"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://placehold.co/150x150/0f172a/67e8f9?text=EB";
                  }}
                />
              </div>
              <div className="flex space-x-6 mt-6">
                <a
                  href={userData.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub"
                  className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110"
                >
                  <Github className="w-8 h-8" />
                </a>
                <a
                  href={userData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn"
                  className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110"
                >
                  <Linkedin className="w-8 h-8" />
                </a>
                <a
                  href={`mailto:${userData.email}`}
                  title="Email"
                  className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110"
                >
                  <Mail className="w-8 h-8" />
                </a>
                <a
                  href={`tel:${userData.phone}`}
                  title="Phone"
                  className="text-gray-400 hover:text-cyan-400 transition-colors transform hover:scale-110"
                >
                  <Phone className="w-8 h-8" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME & EDUCATION */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <SectionCard icon={User} title="About Me">
              <p className="text-lg text-gray-300 leading-relaxed">
                {aboutText}
              </p>
            </SectionCard>
          </div>
          <div className="lg:col-span-1">
            <SectionCard icon={GraduationCap} title="Education">
              <div className="space-y-6">
                {educationData.map((edu, index) => (
                  <div
                    key={index}
                    className="border-l-4 border-cyan-500/50 pl-4"
                  >
                    <h3 className="text-xl font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-gray-300">{edu.institution}</p>
                    <p className="text-sm text-gray-400 mb-1">{edu.year}</p>
                    <p className="text-xs text-gray-500 italic">
                      {edu.details}
                    </p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </section>

        {/* 3. PROFESSIONAL EXPERIENCE */}
        <section id="experience">
          <SectionCard icon={Briefcase} title="Professional Experience">
            <div className="space-y-8">
              {experienceData.map((exp, index) => (
                <ExperienceEntry key={index} {...exp} />
              ))}
            </div>
          </SectionCard>
        </section>

        {/* 4. SKILLS AND FRAMEWORKS */}
        <section id="skills">
          <SectionCard icon={Code} title="Skills & Frameworks">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skillsData.map((skillGroup, index) => (
                <SkillsList key={index} {...skillGroup} />
              ))}
            </div>
          </SectionCard>
        </section>

        {/* 5. PROJECTS */}
        <section id="projects">
          <SectionCard icon={Github} title="Featured GitHub Projects">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projectData.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </SectionCard>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-gray-950/90 border-t border-cyan-800/50 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} {userData.name}. All systems operational.
          </p>
        </div>
      </footer>

      {/* Tailwind and Custom Animation Styles */}
      <style>{`
        /* --- ADVENTURE AESTHETIC STYLES --- */

        /* Profile picture float */
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 4s infinite ease-in-out;
        }
        
        /* 1. Starfield Animation - Simulating Deep Space Travel */
        @keyframes star-fall {
            from { transform: translateY(0); }
            to { transform: translateY(-2000px); } /* Off-screen movement */
        }
        @keyframes star-flicker {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
        }

        .stars-1, .stars-2, .stars-3 {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: transparent;
            animation: star-fall 200s linear infinite;
        }

        .stars-1 {
            background-image: radial-gradient(#fff 1px, transparent 0);
            background-size: 50px 50px;
            opacity: 0.4;
            z-index: -1;
        }

        .stars-2 {
            background-image: radial-gradient(rgba(203, 213, 225, 0.7) 1px, transparent 0);
            background-size: 100px 100px;
            opacity: 0.3;
            animation-duration: 150s;
            animation-delay: 5s;
            z-index: -1;
        }

        .stars-3 {
            background-image: radial-gradient(rgba(6, 182, 212, 0.8) 1.5px, transparent 0); /* Cyan stars for a tech feel */
            background-size: 150px 150px;
            opacity: 0.5;
            animation-duration: 100s;
            animation-delay: 10s;
            /* Combine fall and flicker for the closest layer */
            animation-name: star-fall, star-flicker;
            animation-timing-function: linear, ease-in-out;
            animation-iteration-count: infinite, infinite;
            animation-duration: 100s, 3s;
            z-index: -1;
        }
        
        /* Utility for intersection observer simulation (used in SectionCard) */
        .opacity-0 { opacity: 0; }
        .translate-y-8 { transform: translateY(2rem); }
        .opacity-100 { opacity: 1; }
        .translate-y-0 { transform: translateY(0); }

        /* Icon pulse (subtle) */
        @keyframes pulse-slow {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
        }
        .animate-pulse-slow {
            animation: pulse-slow 3s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default App;