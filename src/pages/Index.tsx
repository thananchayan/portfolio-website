import { useState } from "react";
import {
  Menu,
  X,
  Mail,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
  Copy,
  Check,
  FileText,
  Download,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import profileImage from "@/assets/profile-1.jpeg";
import projectAlpha from "@/assets/project-alpha.jpg";
import projectBeta from "@/assets/project-beta.jpg";
import projectGamma from "@/assets/project-gamma.jpg";
import projectSrms from "@/assets/projectSrms.png";
import plantdisease from "@/assets/plantDisease.png";
import databaseimg from "@/assets/db.jpg";
import projectQABot from "@/assets/projectQABot.png";
import cricket from "@/assets/cricket.png";
import crop from "@/assets/Crop_yield_prediction.png";
import travelPlanner from "@/assets/travel_planner.png";
import sms from "@/assets/student_management_system.png";
import chatapp from "@/assets/chat_app.png";
import cicd from "@/assets/Automated_CI-CD.png";
import skincancer from "@/assets/skin_cancer_detection.png";
import sevo from "@/assets/sevosmart.png";
import resume from "@/assets/resume_analyzer.png";
import devcric from "@/assets/cricket_dev.png";
import messagapp from "@/assets/secure_message_app.png";
import smartcart from "@/assets/smartcart_ai.png";
import ride from "@/assets/ride_booking_app.png";

const Index = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const navigationItems = [
    "About",
    "Projects",
    "Experience",
    "Resume",
    "Contact",
  ];
  const resumeUrl = "/Thavamohan-Thananchayan-Resume.pdf";
  const resumeHighlights = [
    "1 year plus contributing Spring Boot and React features for enterprise projects at Invicta Innovations.",
    "Final year blockchain platform with Ethereum, smart contracts, IPFS, and secure approval workflows.",
    "Hands-on machine learning work spanning TensorFlow/Keras CNNs, FastAPI services, and MLOps deployments.",
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("thananchayan26@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "Tailwind CSS",
    "Git",
    "Figma",
    "REST APIs",
    "MongoDB",
  ];

  const projects = [
    {
      title: "Secure Results Management System (Final Year Project)",
      description:
        "Engineered a secure academic results management system leveraging Ethereum smart contracts and IPFS for immutable transcript storage. Implemented multi-level approval workflows, JWT-based RBAC, audit logging, and QR-code verification for trusted result validation.",
      image: projectSrms,
      tags: [
        "Blockchain",
        "Ethereum",
        "Smart Contracts",
        "Solidity",
        "Spring Boot",
        "REST API",
        "React",
        "PostgreSQL",
        "IPFS",
        "JWT",
        "RBAC",
        "QR Code",
      ],
      sourceUrl: "#",
    },
    {
      title: "Crop Yield Prediction (3rd Year ML)",
      description:
        "Built an end-to-end Crop Yield Prediction application using FastAPI, React, and Scikit-learn models (Decision Tree and SVM). Implemented model versioning, automated testing with Pytest, code quality checks with Ruff and Black, Docker containerization, GitHub Actions CI, and deployed versioned models through Hugging Face Model Hub and Hugging Face Spaces.",
      image: crop,
      tags: [
        "Machine Learning",
        "Python",
        "Scikit-Learn",
        "Pandas",
        "SVM",
        "Decision Tree",
      ],
      sourceUrl: "#",
    },
    {
      title:
        "Plant Leaf Disease Detection System (7th Semester Computer Vision)",
      description:
        "TensorFlow/Keras CNN trained on 38.6k-image PlantVillage subset (21 classes), achieving 94.6% test accuracy and 0.947 macro F1-score; deployed via FastAPI/Flask REST API with preprocessing and confidence scores; React web (drag-and-drop) and React Native (Expo) clients for multi-platform access.",
      image: plantdisease,
      tags: [
        "TensorFlow",
        "Keras",
        "CNN",
        "Computer Vision",
        "FastAPI",
        "Flask",
        "React",
        "React Native",
        "Python",
        "GCP",
      ],
      liveUrl: "https://plant-disease-classifier-ui.onrender.com/",
      sourceUrl: "#",
    },
    {
      title: "Cricket Match Ticket Booking Website",
      description:
        "Full‑stack CRUD app for signup/login, ticket booking, and admin match management. React frontend + Spring Boot REST API + MySQL.",
      image: cricket,
      tags: ["React", "Spring Boot", "MySQL", "REST API", "Bootstrap"],
      sourceUrl: "#",
    },
    {
      title: "AI Document Question Answering Bot",
      description:
        "Built a Retrieval-Augmented Generation (RAG) based AI application that enables users to upload PDF documents and ask questions in natural language. Implemented semantic search using Hugging Face embeddings and ChromaDB, and generated context-aware responses with Google Gemini 2.5 Flash. Developed a React frontend and FastAPI backend, and deployed the application using Render and Hugging Face Spaces.",
      image: projectQABot,
      tags: [
        "Generative AI",
        "RAG",
        "LangChain",
        "Python",
        "FastAPI",
        "React",
        "Vite",
        "ChromaDB",
        "Google Gemini",
        "Sentence Transformers",
        "Semantic Search",
        "Hugging Face",
        "Render",
        "REST API",
      ],
      sourceUrl: "https://huggingface.co/spaces/thananchayan/ai-document-qa-backend",
      liveUrl: "https://qa-bot-frontend.onrender.com",
    },
    {
      title: "Travel Planner (DSA)",
      description:
        "C++ application that finds shortest travel paths and optimal trip order using Graph data structures and Dijkstra's algorithm.",
      image: travelPlanner,
      tags: ["C++", "Graphs", "Dijkstra", "Algorithms", "Data Structures"],
      sourceUrl: "#",
    },
    {
      title: "Garment Factory Management System",
      description:
        "End‑to‑end database design: requirements, ER + class diagrams, and 2NF schema in MySQL with optimized CRUD and query performance.",
      image: databaseimg,
      tags: ["MySQL", "Database Design", "ER Diagram", "Normalization", "SQL"],
      sourceUrl: "#",
    },
    {
      title: "Student Management System (WPF)",
      description:
        "WPF desktop CRUD app with MVVM to manage students and results; includes automatic GPA calculation and local persistence.",
      image: sms,
      tags: ["WPF", "C#", "MVVM", "SQLite", "Desktop"],
      sourceUrl: "#",
    },
    {
      title: "Java LAN Group Chat Application",
      description:
        "Client‑server group chat using Java Sockets and Swing GUI. Multithreaded server manages clients, broadcasting, files (Base64), and images.",
      image: chatapp,
      tags: ["Java", "Sockets", "Swing", "Multithreading", "Networking"],
      sourceUrl: "#",
    },
    {
      title: "Automated CI/CD for Full‑Stack App",
      description:
        "Jenkins pipeline automating build, test, and deployment. Dockerized React (Nginx) and Spring Boot; orchestrated with Docker Compose.",
      image: cicd,
      tags: [
        "Jenkins",
        "Docker",
        "Docker Compose",
        "React",
        "Nginx",
        "Spring Boot",
        "CI/CD",
      ],
      sourceUrl: "#",
    },
    {
      title: "Skin Cancer Detection (Semester 6 AI)",
      description:
        "TensorFlow/Keras CNN for melanoma vs. non‑melanoma with tf.data & augmentation; React app for drag‑and‑drop predictions; serverless GCP inference (Flask CF) with FastAPI proxy.",
      image: skincancer,
      tags: [
        "TensorFlow",
        "Keras",
        "CNN",
        "Flask",
        "FastAPI",
        "GCP",
        "React",
        "Material‑UI",
      ],
      sourceUrl: "#",
    },
    {
      title: "SEVO SMART TECH Marketing & E‑commerce",
      description:
        "Frontend developer on a full‑stack platform for solar products and services: responsive React UI, catalog, cart, and multi‑step checkout integrated with Spring Boot APIs.",
      image: sevo,
      tags: ["React", "E‑commerce", "UI/UX", "Spring Boot", "REST API"],
      sourceUrl: "#",
    },
    {
      title: "AI‑Powered Resume Analyzer",
      description:
        "Developed a FastAPI backend to extract and preprocess PDF resumes using pdfplumber and NLTK, then generate summaries and insights with LoRA-fine-tuned Gemma-3 models. Implemented scoring and job-role classification with PostgreSQL and SQLAlchemy, built a React UI, containerized with Docker, and automated builds using GitHub Actions.",
      image: resume,
      tags: [
        "FastAPI",
        "Python",
        "NLTK",
        "pdfplumber",
        "Hugging Face",
        "PEFT",
        "LoRA",
        "PostgreSQL",
        "Docker",
        "CI",
      ],
      sourceUrl: "#",
    },
    {
      title: "CricTicketHub (Cloud‑Native Ticket Platform)",
      description:
        "Microservices with Spring Boot, Spring Cloud Gateway, Eureka; JWT security and async notifications via RabbitMQ; CI/CD with GitHub Actions; observability with Prometheus + Grafana.",
      image: devcric,
      tags: [
        "Spring Boot",
        "Spring Cloud",
        "Gateway",
        "Eureka",
        "JWT",
        "RabbitMQ",
        "Docker",
        "GitHub Actions",
        "Prometheus",
        "Grafana",
      ],
      sourceUrl: "#",
    },
    {
      title: "Secure Encrypted Messaging App",
      description:
        "Java Swing client with custom protocol; AES‑encrypted messaging, per‑peer session keys, and a multithreaded TCP server for concurrent chat and user broadcasts.",
      image: messagapp,
      tags: ["Java", "Swing", "AES", "Sockets", "Security", "Multithreading"],
      sourceUrl: "#",
    },
    {
      title: "SmartCart AI – AI-Powered Shopping Copilot",
      description:
        "Developed an AI-assisted shopping application with a React and TypeScript frontend, Spring Boot backend, PostgreSQL database, and JWT-based authentication.",
      image: smartcart,
      tags: ["AI", "React", "TypeScript", "Spring Boot", "PostgreSQL", "JWT", "REST API"],
      sourceUrl: "#",
    },
    {
      title: "Ride Booking Application",
      description:
        "Built a full-stack ride-booking application as a technical assessment using Spring Boot REST APIs, React, PostgreSQL, Docker, and Swagger for API documentation.",
      image: ride,
      tags: ["React", "Spring Boot", "PostgreSQL", "Docker", "Swagger", "REST API"],
      sourceUrl: "#",
    },
  ];

const experience = [
  {
    title: "G.C.E A/L (Advanced Level)",
    company: "Mu/Mallavi Central College National School",
    location: "Mullaitivu, Sri Lanka",
    period: "Completed 2019",
    responsibilities: [
      "Achieved an 'A' grade in Combined Mathematics.",
      "Achieved an 'A' grade in Chemistry.",
      "Achieved a 'B' grade in Physics.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Dream Trillions",
    location: "Sri Lanka",
    period: "January 2026 - Present",
    responsibilities: [
      "Contributing to the development of a Worker-Finding platform, implementing frontend, backend, API, and database functionalities.",
      "Collaborating on system design, feature development, testing, and debugging to build a reliable and scalable platform connecting customers with service providers.",
    ],
  },
  {
    title: "Software Engineer - Internship",
    company: "Invicta Innovations (Pvt) Ltd",
    location: "Jaffna, Sri Lanka",
    period: "July 2024 - July 2025",
    responsibilities: [
      "Developed 35+ RESTful APIs using Spring Boot for Hotel Management and Defect Tracker modules, implementing business logic and validation rules.",
      "Contributed to full-stack development across two enterprise applications, integrating Spring Boot backend services with ReactJS and React Native frontends.",
      "Implemented WebSocket notifications and JWT-based Role-Based Access Control (RBAC), resolved 40+ QA-reported issues, and optimized PostgreSQL queries.",
    ],
  },
];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="text-xl font-bold text-primary">
              Thavamohan Thananchayan
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navigationItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-foreground hover:text-primary transition-colors duration-300"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-t border-border animate-fade-in">
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 rounded-lg hover:bg-secondary transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center animate-slide-up">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent">
            Thavamohan Thananchayan
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-6">
            Computer Engineering Undergraduate · University of Ruhuna
          </p>
          <p className="text-base sm:text-lg text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            I'm a Computer Engineering undergraduate with a deep passion for
            Machine Learning, Artificial Intelligence, and software development.
            I am driven to innovate by analyzing complex datasets and building
            intelligent systems that solve real-world problems. As a motivated
            intern, I am eager to apply my skills and enthusiasm to a dynamic
            team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8"
            >
              View My Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="w-full sm:w-auto border-primary/50 text-primary hover:bg-primary/10"
            >
              Get In Touch
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20"
              asChild
            >
              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                <FileText className="mr-2" size={18} />
                View CV
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center animate-fade-in">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6 animate-slide-up">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary">
                About Me
              </h2>
              <p className="text-foreground/90 leading-relaxed">
                As a dedicated student pursuing a B.Sc. in Computer Engineering
                at the University of Ruhuna with a current GPA of 3.51, my
                academic journey has fueled my passion for technology. I thrive
                on turning complex problems into elegant solutions, particularly
                in the realm of artificial intelligence.
              </p>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-primary">
                  Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="px-3 py-1 bg-secondary hover:bg-primary/20 transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/10">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">
              Resume
            </h2>
            <p className="text-foreground/80 max-w-3xl mx-auto">
              Download a concise snapshot of my experience, education, and
              highlighted projects. The PDF is always up to date so recruiters
              can quickly review the exact same information showcased on this
              site.
            </p>
          </div>
          <Card className="p-6 sm:p-10 bg-card border-border shadow-xl">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold text-primary mb-4">
                    Highlights
                  </h3>
                  <ul className="space-y-4">
                    {resumeHighlights.map((highlight, index) => (
                      <li
                        key={index}
                        className="flex items-start text-sm text-foreground/80"
                      >
                        <CheckCircle2
                          className="text-primary mr-3 mt-0.5"
                          size={20}
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto"
                    asChild
                  >
                    <a
                      href={resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="mr-2" size={18} />
                      View Resume
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary/50 text-primary hover:bg-primary/10 w-full sm:w-auto"
                    asChild
                  >
                    <a href={resumeUrl} download>
                      <Download className="mr-2" size={18} />
                      Download PDF
                    </a>
                  </Button>
                </div>
              </div>
              <div className="bg-background rounded-2xl border border-border shadow-lg overflow-hidden">
                <iframe
                  src={`${resumeUrl}#view=FitH`}
                  title="Thavamohan Thananchayan Resume Preview"
                  className="w-full h-[420px]"
                  loading="lazy"
                />
                <div className="p-4 border-t border-border text-xs text-muted-foreground text-center">
                  Preview not loading?{" "}
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:underline"
                  >
                    Open the PDF in a new tab
                  </a>
                  .
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-primary">
            My Work
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden border-border bg-card hover:border-primary/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2"
              >
                <div className="aspect-video overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-sm text-foreground/70 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs border-primary/30 text-primary"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-4 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        className="flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                    {project.sourceUrl && (
                      <a
                        href={project.sourceUrl}
                        className="flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        <Github size={16} />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30"
      >
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-primary">
            Career Journey
          </h2>
          <div className="space-y-8">
            {experience.map((job, index) => (
              <div
                key={index}
                className="relative pl-8 border-l-2 border-primary/30 hover:border-primary transition-colors"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-primary animate-glow" />
                <Card className="p-6 bg-card border-border hover:border-primary/30 transition-all">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {job.title}
                  </h3>
                  <p className="text-primary font-medium mb-1">
                    {job.company} | {job.location}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">
                    {job.period}
                  </p>
                  <ul className="space-y-2">
                    {job.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="text-sm text-foreground/80 flex items-start"
                      >
                        <span className="text-primary mr-2">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-primary">
            Let's Connect
          </h2>
          <p className="text-lg text-foreground/80 mb-12 max-w-2xl mx-auto">
            I'm always open to new opportunities and interesting conversations.
            Feel free to reach out through any of these channels!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              onClick={copyEmail}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {emailCopied ? (
                <Check className="mr-2" size={18} />
              ) : (
                <Mail className="mr-2" size={18} />
              )}
              {emailCopied ? "Email Copied!" : "Copy Email"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10"
              onClick={() =>
                window.open(
                  "https://www.linkedin.com/in/thavamohan-thananchayan/",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
            >
              <Linkedin className="mr-2" size={18} />
              LinkedIn
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10"
              onClick={() =>
                window.open("https://github.com/thananchayan", "_blank")
              }
            >
              <Github className="mr-2" size={18} />
              GitHub
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Thananchayan. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default Index;
