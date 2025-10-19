import { useState } from "react";
import { Menu, X, Mail, Github, Linkedin, Twitter, ExternalLink, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import profileImage from "@/assets/profile.jpg";
import projectAlpha from "@/assets/project-alpha.jpg";
import projectBeta from "@/assets/project-beta.jpg";
import projectGamma from "@/assets/project-gamma.jpg";

const Index = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("your.email@example.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const skills = [
    "HTML", "CSS", "JavaScript", "TypeScript", "React", "Node.js",
    "Python", "Tailwind CSS", "Git", "Figma", "REST APIs", "MongoDB"
  ];

  const projects = [
    {
      title: "Project Alpha",
      description: "A full-stack web application built with React and Node.js, featuring real-time data synchronization and user authentication.",
      image: projectAlpha,
      tags: ["React", "Node.js", "MongoDB", "Socket.io"],
      liveUrl: "#",
      sourceUrl: "#"
    },
    {
      title: "Project Beta",
      description: "An elegant e-commerce platform with advanced filtering, cart management, and payment integration using modern technologies.",
      image: projectBeta,
      tags: ["TypeScript", "Next.js", "Stripe", "PostgreSQL"],
      liveUrl: "#",
      sourceUrl: "#"
    },
    {
      title: "Project Gamma",
      description: "A responsive mobile-first design system and component library built to streamline development workflows and ensure consistency.",
      image: projectGamma,
      tags: ["React", "Tailwind CSS", "Storybook", "Design System"],
      liveUrl: "#",
      sourceUrl: "#"
    }
  ];

  const experience = [
    {
      title: "Front-End Developer",
      company: "Tech Solutions Inc.",
      location: "Remote",
      period: "Jan 2022 - Present",
      responsibilities: [
        "Developed and maintained responsive web applications using React and TypeScript",
        "Collaborated with design teams to implement pixel-perfect UI/UX designs",
        "Improved application performance by 40% through code optimization and lazy loading"
      ]
    },
    {
      title: "Junior Web Developer",
      company: "Digital Innovations Ltd.",
      location: "San Francisco, CA",
      period: "Jun 2020 - Dec 2021",
      responsibilities: [
        "Built interactive user interfaces using modern JavaScript frameworks",
        "Worked closely with backend developers to integrate RESTful APIs",
        "Participated in code reviews and contributed to team best practices"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="text-xl font-bold text-primary">Your Name</a>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {["About", "Projects", "Experience", "Contact"].map((item) => (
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
              {["About", "Projects", "Experience", "Contact"].map((item) => (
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
            Your Name
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-6">
            Software Developer & Lifelong Learner
          </p>
          <p className="text-base sm:text-lg text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Passionate about creating elegant solutions to complex problems. I build modern web applications 
            that are fast, accessible, and delightful to use.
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
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center animate-fade-in">
              <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-6 animate-slide-up">
              <h2 className="text-3xl sm:text-4xl font-bold text-primary">About Me</h2>
              <p className="text-foreground/90 leading-relaxed">
                I'm a passionate software developer with a love for clean code and innovative solutions. 
                My journey in tech started with curiosity and has evolved into a career dedicated to 
                building impactful digital experiences.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
                projects, or sharing knowledge with the developer community. I believe in continuous learning 
                and staying at the forefront of web development trends.
              </p>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-primary">Skills</h3>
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
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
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
                    <a
                      href={project.liveUrl}
                      className="flex items-center gap-1 text-sm text-primary hover:underline"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                    <a
                      href={project.sourceUrl}
                      className="flex items-center gap-1 text-sm text-primary hover:underline"
                    >
                      <Github size={16} />
                      Source Code
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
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
                  <h3 className="text-xl font-bold text-foreground mb-1">{job.title}</h3>
                  <p className="text-primary font-medium mb-1">
                    {job.company} | {job.location}
                  </p>
                  <p className="text-sm text-muted-foreground mb-4">{job.period}</p>
                  <ul className="space-y-2">
                    {job.responsibilities.map((item, i) => (
                      <li key={i} className="text-sm text-foreground/80 flex items-start">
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
              {emailCopied ? <Check className="mr-2" size={18} /> : <Mail className="mr-2" size={18} />}
              {emailCopied ? "Email Copied!" : "Copy Email"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10"
              onClick={() => window.open("https://linkedin.com", "_blank")}
            >
              <Linkedin className="mr-2" size={18} />
              LinkedIn
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10"
              onClick={() => window.open("https://github.com", "_blank")}
            >
              <Github className="mr-2" size={18} />
              GitHub
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10"
              onClick={() => window.open("https://twitter.com", "_blank")}
            >
              <Twitter className="mr-2" size={18} />
              Twitter
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Your Name. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default Index;
