"use client"
import React from 'react'

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Application",
      description: "A modern e-commerce platform built with React and Tailwind CSS, featuring product listings, cart functionality, wishlist management, and a complete checkout process.",
      image: "/Screenshot 2025-12-26 at 4.26.32 PM.jpeg",
      technologies: ["React", "Tailwind CSS", "JavaScript", "Context API"],
      features: [
        "Add to cart & wishlist",
        "Product filtering & search",
        "Checkout process",
        "Responsive design",
        "Modern UI/UX"
      ],
      liveDemoLink: "https://miraggiolife.vercel.app/",
      githubLink: "Private",
      category: "React Application"
    },
    {
      id: 2,
      title: "Personal Portfolio",
      description: "A responsive portfolio website showcasing my work and skills, built with modern web technologies and Bootstrap for optimal performance across all devices.",
      image: "/C7F29AA3-3C67-4A26-BB9F-DB10158FCD6C_1_201_a.jpeg",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      features: [
        "Fully responsive design",
        "Project showcase section",
        "Skills display",
        "Contact form",
        "Modern animations"
      ],
      liveDemoLink: "https://junaid-vp.github.io/Portfolio-Project/",
      githubLink: "https://github.com/Junaid-vp/Portfolio-Project",
      category: "Portfolio Website"
    },
    {
      id: 3,
      title: "Advanced Calculator",
      description: "A feature-rich calculator application built with React and Tailwind CSS, supporting basic to advanced mathematical operations with a clean, intuitive interface.",
      image: "/Image 10-12-25 at 7.26 PM.jpeg",
      technologies: ["React", "Tailwind CSS", "JavaScript", "State Management"],
      features: [
        "Basic operations",
        "Memory functions",
        "Responsive design",
        "Keyboard support",
        "Theme options"
      ],
      liveDemoLink: "https://neocalc-calculator.vercel.app/",
      githubLink: "https://github.com/Junaid-vp/Calculator-Project",
      category: "React Application"
    },
    {
      id: 4,
      title: "W3 UI Cloning",
      description: "A collection of UI clone projects focusing on replicating popular web interfaces with pure HTML and CSS, emphasizing pixel-perfect design implementation.",
      image: "/A64D79BD-A17C-443B-8972-BE21D4EC275E_1_201_a.jpeg",
      technologies: ["HTML", "CSS", "JavaScript"],
      features: [
        "Multiple UI components",
        "Responsive layouts",
        "Cross-browser compatibility",
        "Modern CSS techniques",
        "Clean code structure"
      ],
      liveDemoLink: null,
      githubLink: null,
      category: "UI Development"
    },
    {
      id: 5,
      title: "MakeMyTrip UI Clone",
      description: "A detailed UI clone of MakeMyTrip's booking interface, implementing responsive design patterns and interactive components for travel booking.",
      image: "/Screenshot 2025-09-03 at 9.18.03 PM.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      features: [
        "Flight booking interface",
        "Hotel search components",
        "Date picker implementation",
        "Filter & sorting options",
        "Mobile responsive"
      ],
      liveDemoLink: null,
      githubLink: null,
      category: "UI Cloning"
    }
  ];

  const techStack = [
    "React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", 
    "Tailwind CSS", "Bootstrap"
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="w-24 h-1 bg-gray-900 mx-auto mb-4"></div>
            <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
              PROJECT PORTFOLIO
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            My <span className="text-gray-900">Projects</span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Showcasing practical implementations from UI clones to full-featured applications
          </p>
        </div>

        {/* Tech Stack */}
        

        {/* Projects Grid - Improved Layout */}
        <div className="space-y-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100 hover:shadow-2xl hover:border-gray-200 transition-all duration-500"
            >
              <div className="md:flex">
                {/* Project Image - Premium Frame Design */}
                <div className="md:w-2/5 p-6 flex items-center justify-center bg-gray-50">
                  <div className="relative w-full max-w-sm">
                    {/* Frame Effect */}
                    <div className="absolute -inset-4 bg-gradient-to-br from-gray-200 to-gray-100 rounded-3xl blur-xl opacity-30"></div>
                    
                    {/* Image Container with Decorative Borders */}
                    <div className="relative border-8 border-white rounded-xl overflow-hidden shadow-2xl">
                      <img 
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      
                      {/* Decorative Corners */}
                      <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gray-900"></div>
                      <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-gray-900"></div>
                      <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-gray-900"></div>
                      <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gray-900"></div>
                    </div>
                    
                    {/* Category Badge */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="px-4 py-1.5 bg-white border border-gray-200 text-gray-900 text-xs font-medium rounded-full shadow-md">
                        {project.category}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="md:w-3/5 p-8">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies & Features Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Technologies</h4>
                      <div className="space-y-2">
                        {project.technologies.map((tech) => (
                          <div key={tech} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            <span className="text-gray-700 text-sm">{tech}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 mb-3">Key Features</h4>
                      <div className="space-y-2">
                        {project.features.map((feature, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    {project.liveDemoLink ? (
                      <a 
                        href={project.liveDemoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl active:scale-[0.98] flex-1 text-center"
                      >
                        Live Demo
                      </a>
                    ) : (
                      <div className="px-6 py-3 bg-gray-100 text-gray-400 rounded-lg font-medium flex-1 text-center cursor-not-allowed">
                        Live Demo
                      </div>
                    )}
                    
                    {project.githubLink ? (
                      <a 
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-6 py-3 border-2 rounded-lg font-medium transition-all duration-300 active:scale-[0.98] flex-1 text-center ${
                          project.githubLink === "Private" 
                            ? "border-gray-300 text-gray-400 cursor-not-allowed" 
                            : "border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50"
                        }`}
                        onClick={(e) => project.githubLink === "Private" ? e.preventDefault() : null}
                      >
                        {project.githubLink === "Private" ? "Code Private" : "View Code"}
                      </a>
                    ) : (
                      <div className="px-6 py-3 border-2 border-gray-300 text-gray-400 rounded-lg font-medium flex-1 text-center cursor-not-allowed">
                        View Code
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mb-10 mt-10">
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
              Technologies Used Across Projects
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {techStack.map((tech) => (
                <span 
                  key={tech}
                  className="px-5 py-2.5 bg-white border border-gray-300 text-gray-800 rounded-lg font-medium hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Stats */}
        <div className="mt-10">
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">{projects.length}</div>
                <div className="text-gray-600 font-medium">Total Projects</div>
                <div className="text-sm text-gray-500 mt-1">Completed & Showcased</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">3</div>
                <div className="text-gray-600 font-medium">Live Demos</div>
                <div className="text-sm text-gray-500 mt-1">Publicly Accessible</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-2">10+</div>
                <div className="text-gray-600 font-medium">Technologies</div>
                <div className="text-sm text-gray-500 mt-1">Implemented</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}