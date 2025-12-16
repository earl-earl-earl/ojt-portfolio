'use client';

import React from 'react';

export default function Home() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="font-body bg-primary-bg min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-divider">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-mono font-bold text-xl text-primary-green">EJ</div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              <a href="#skills-section" className="text-text-secondary hover:text-primary-green transition-colors duration-200">Skills</a>
              <a href="#projects-section" className="text-text-secondary hover:text-primary transition-colors duration-200">Projects</a>
              <a href="#experience-section" className="text-text-secondary hover:text-primary-green transition-colors duration-200">Experience</a>
              <a href="#contact-section" className="text-text-secondary hover:text-primary transition-colors duration-200">Contact</a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex flex-col gap-1.5 w-6 h-6"
              aria-label="Toggle menu"
            >
              <span className={`h-0.5 w-full bg-text-secondary transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`h-0.5 w-full bg-text-secondary transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
              <span className={`h-0.5 w-full bg-text-secondary transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="md:hidden pb-4 space-y-3">
              <a href="#skills-section" onClick={() => setIsOpen(false)} className="block text-text-secondary hover:text-primary-green transition-colors duration-200">Skills</a>
              <a href="#projects-section" onClick={() => setIsOpen(false)} className="block text-text-secondary hover:text-primary transition-colors duration-200">Projects</a>
              <a href="#experience-section" onClick={() => setIsOpen(false)} className="block text-text-secondary hover:text-primary-green transition-colors duration-200">Experience</a>
              <a href="#contact-section" onClick={() => setIsOpen(false)} className="block text-text-secondary hover:text-primary transition-colors duration-200">Contact</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen pt-16 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="py-20 lg:py-32">
            <h1 className="font-mono font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
              Hi, I am&nbsp;
              <span className="text-primary-green">Earl</span>{" "}
              <span className="text-primary">John</span>!
            </h1>
            <p className="text-xl sm:text-2xl font-bold text-text-primary mb-4">
              Information Technology Student | Web, Mobile & AI Practitioner
            </p>
            <p className="text-base sm:text-lg text-text-secondary max-w-2xl mb-8">
              I build practical web and mobile applications and machine learning
              systems. Focused on APIs, deployment, and real-world projects.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors duration-200 shadow-lg hover:shadow-primary/50"
              >
                GitHub
              </a>
              <a 
                href="/resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-surface hover:bg-surface-hover border border-border text-text-primary font-medium rounded-lg transition-colors duration-200"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-20 lg:py-32 bg-surface">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-12 text-center">
            About Me
          </h2>
          <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-2xl">
            {/* Mac Window Header */}
            <div className="bg-surface-hover px-4 py-3 flex items-center gap-2 border-b border-border">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-text-secondary text-xs ml-4 font-mono">about-me.html</span>
            </div>
            
            {/* Code Content */}
            <div className="bg-primary-bg p-6 lg:p-8 font-mono text-sm lg:text-base">
              <div className="space-y-1 text-text-secondary">
                <div>
                  <span className="text-[#e06c75]">&lt;name&gt;</span>
                  <span className="text-text-primary">Earl John Rafael</span>
                  <span className="text-[#e06c75]">&lt;/name&gt;</span>
                </div>
                <div>
                  <span className="text-[#e06c75]">&lt;role&gt;</span>
                  <span className="text-text-primary">IT Student & Developer</span>
                  <span className="text-[#e06c75]">&lt;/role&gt;</span>
                </div>
                <div>
                  <span className="text-[#e06c75]">&lt;location&gt;</span>
                  <span className="text-text-primary">Philippines</span>
                  <span className="text-[#e06c75]">&lt;/location&gt;</span>
                </div>
                <div>
                  <span className="text-[#e06c75]">&lt;passion&gt;</span>
                </div>
                <div className="pl-4">
                  <span className="text-text-primary">Building solutions through code.</span>
                </div>
                <div className="pl-4">
                  <span className="text-text-primary">Exploring AI, web, and mobile development.</span>
                </div>
                <div>
                  <span className="text-[#e06c75]">&lt;/passion&gt;</span>
                </div>
                <div>
                  <span className="text-[#e06c75]">&lt;goals&gt;</span>
                </div>
                <div className="pl-4">
                  <span className="text-text-primary">Create impactful projects that solve real problems.</span>
                </div>
                <div className="pl-4">
                  <span className="text-text-primary">Continue learning and growing as a developer.</span>
                </div>
                <div>
                  <span className="text-[#e06c75]">&lt;/goals&gt;</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills-section" className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-12 text-center">
            Skills & Tech Stack
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Python */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary-green transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">🐍</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Python</span>
            </div>

            {/* JavaScript */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">JS</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">JavaScript</span>
            </div>

            {/* Dart */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary-green transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">🎯</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Dart</span>
            </div>

            {/* Flask */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">🧪</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Flask</span>
            </div>

            {/* Next.js */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary-green transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">▲</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Next.js</span>
            </div>

            {/* Flutter */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">🦋</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Flutter</span>
            </div>

            {/* TensorFlow */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary-green transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">🧠</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">TensorFlow</span>
            </div>

            {/* YOLO */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">👁️</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">YOLO</span>
            </div>

            {/* Mask R-CNN */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary-green transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">🎭</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Mask R-CNN</span>
            </div>

            {/* Git */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">📦</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Git</span>
            </div>

            {/* Docker */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary-green transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">🐳</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Docker</span>
            </div>

            {/* Appwrite */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">☁️</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Appwrite</span>
            </div>

            {/* Firebase */}
            <div className="flex flex-col items-center gap-3 group">
              <div className="w-16 h-16 bg-primary-bg rounded-lg flex items-center justify-center border border-border group-hover:border-primary-green transition-all duration-300 group-hover:scale-110">
                <span className="text-3xl">🔥</span>
              </div>
              <span className="text-text-secondary text-sm font-medium">Firebase</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects-section" className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-12 text-center">
            Featured Projects
          </h2>

          <div className="space-y-8">
            {/* Project 1 */}
            <article className="bg-surface p-6 lg:p-8 rounded-xl border border-border hover:border-primary-green transition-all duration-300 hover:shadow-xl hover:shadow-primary-green/10">
              <h3 className="font-heading text-2xl font-semibold text-primary-green mb-3">
                InsureVis – AI Vehicle Damage Assessment
              </h3>
              <p className="text-text-primary mb-2">Detects car damage, severity, and estimates repair cost</p>
              <p className="text-text-secondary mb-2">Built end-to-end ML + web pipeline</p>
              <p className="text-text-secondary mb-4">Tech: YOLO, Mask R-CNN, ONNX, Flask</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/yourusername/project1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors duration-200 text-sm"
                >
                  GitHub
                </a>
                <a
                  href="https://demo.example.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-surface-hover hover:bg-border border border-border text-text-primary font-medium rounded-lg transition-colors duration-200 text-sm"
                >
                  Demo
                </a>
              </div>
            </article>

            {/* Project 2 */}
            <article className="bg-surface p-6 lg:p-8 rounded-xl border border-border hover:border-primary transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
              <h3 className="font-heading text-2xl font-semibold text-primary mb-3">Project Title 2</h3>
              <p className="text-text-primary mb-2">One-line problem statement</p>
              <p className="text-text-secondary mb-2">What you built / learned</p>
              <p className="text-text-secondary mb-4">Tech: Technology stack here</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/yourusername/project2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors duration-200 text-sm"
                >
                  GitHub
                </a>
                <a
                  href="https://demo.example.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-surface-hover hover:bg-border border border-border text-text-primary font-medium rounded-lg transition-colors duration-200 text-sm"
                >
                  Demo
                </a>
              </div>
            </article>

            {/* Project 3 */}
            <article className="bg-surface p-6 lg:p-8 rounded-xl border border-border hover:border-primary-green transition-all duration-300 hover:shadow-xl hover:shadow-primary-green/10">
              <h3 className="font-heading text-2xl font-semibold text-primary-green mb-3">Project Title 3</h3>
              <p className="text-text-primary mb-2">One-line problem statement</p>
              <p className="text-text-secondary mb-2">What you built / learned</p>
              <p className="text-text-secondary mb-4">Tech: Technology stack here</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/yourusername/project3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-primary hover:bg-primary-dark text-white font-medium rounded-lg transition-colors duration-200 text-sm"
                >
                  GitHub
                </a>
                <a
                  href="https://demo.example.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2 bg-surface-hover hover:bg-border border border-border text-text-primary font-medium rounded-lg transition-colors duration-200 text-sm"
                >
                  Demo
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience-section" className="py-20 lg:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-12 text-center">
            Experience
          </h2>
          <div className="max-w-3xl mx-auto">
            <div className="bg-primary-bg p-6 lg:p-8 rounded-xl border border-border">
              <h3 className="font-heading text-2xl font-semibold text-primary mb-4">Academic & Personal Projects</h3>
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-start">
                  <span className="text-primary-green mr-3 mt-1">▹</span>
                  <span>Built REST APIs and deployed models to cloud platforms</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3 mt-1">▹</span>
                  <span>Integrated databases and authentication services</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-green mr-3 mt-1">▹</span>
                  <span>Worked with ML pipelines without GPU resources</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-12 text-center">
            Education
          </h2>
          <div className="max-w-3xl mx-auto bg-surface p-6 lg:p-8 rounded-xl border border-border">
            <h3 className="font-heading text-2xl font-semibold text-primary-green mb-2">BS Computer Science</h3>
            <p className="text-text-primary text-lg mb-1">Your School Name</p>
            <p className="text-text-secondary">Expected Graduation: 202X</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact-section" className="py-20 lg:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-12 text-center">
            Contact
          </h2>
          <div className="max-w-2xl mx-auto bg-primary-bg p-6 lg:p-8 rounded-xl border border-border">
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-primary-green font-semibold w-24">Email:</span>
                <span className="text-text-secondary">yourname@email.com</span>
              </div>
              <div className="flex items-center">
                <span className="text-primary font-semibold w-24">GitHub:</span>
                <a
                  href="https://github.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-primary transition-colors duration-200"
                >
                  github.com/yourusername
                </a>
              </div>
              <div className="flex items-center">
                <span className="text-primary-green font-semibold w-24">Facebook:</span>
                <a
                  href="https://linkedin.com/in/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-primary-green transition-colors duration-200"
                >
                  linkedin.com/in/yourusername
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-divider">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-center text-text-secondary text-sm">
            © 2025 Earl John Rafael. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
