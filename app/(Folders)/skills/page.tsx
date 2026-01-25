import React from 'react'
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Technical Skills & Technologies | Junaid ▫️ Portfolio",
  description: "Comprehensive showcase of my technical expertise: React, Redux, Next.js, TypeScript, UI/UX design tools, and modern web development technologies.",
};

export default function SkillsPage() {
  const skills = [
    {
      name: "HTML",
      logo: "https://icon2.cleanpng.com/20180623/kwp/kisspng-web-development-html-software-development-software-modern-pattern-5b2e9b177ec089.4478529015297810155192.jpg",
      level: "Advanced",
      color: "#E34F26",
      description: "Semantic markup, accessibility, modern HTML5 features"
    },
    {
      name: "CSS",
      logo: "https://1000logos.net/wp-content/uploads/2020/09/CSS-Logo-2011.png",
      level: "Advanced",
      color: "#1572B6",
      description: "Responsive design, flexbox, grid, animations, CSS custom properties"
    },
    {
      name: "JavaScript",
      logo: "https://icon2.cleanpng.com/20180810/ekz/11448a7a96ee808a3cdbaf0df9570976.webp",
      level: "Expert",
      color: "#F7DF1E",
      description: "ES6+, async/await, DOM manipulation, modern JavaScript patterns"
    },
    {
      name: "React",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png",
      level: "Expert",
      color: "#61DAFB",
      description: "Hooks, Context API, state management, component architecture"
    },
    {
      name: "Redux",
      logo: "https://cdn.worldvectorlogo.com/logos/redux.svg",
      level: "Advanced",
      color: "#764ABC",
      description: "State management, reducers, actions, Redux Toolkit"
    },
    {
      name: "Next.js",
      logo: "https://cdn.worldvectorlogo.com/logos/next-js.svg",
      level: "Advanced",
      color: "#000000",
      description: "App Router, server components, API routes, SSG/SSR"
    },
    {
      name: "TypeScript",
      logo: "https://images.icon-icons.com/2415/PNG/512/typescript_plain_logo_icon_146316.png",
      level: "Advanced",
      color: "#3178C6",
      description: "Type safety, interfaces, generics, modern TypeScript features"
    },
    {
      name: "Tailwind CSS",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tailwind_CSS_Logo.svg/2560px-Tailwind_CSS_Logo.svg.png",
      level: "Expert",
      color: "#06B6D4",
      description: "Utility-first CSS, responsive design, custom configurations"
    },
    {
      name: "Bootstrap",
      logo: "https://e7.pngegg.com/pngimages/439/345/png-clipart-bootstrap-logo-thumbnail-tech-companies-thumbnail.png",
      level: "Advanced",
      color: "#7952B3",
      description: "Grid system, components, responsive utilities, customization"
    },
    {
      name: "Git",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Git_icon.svg/2048px-Git_icon.svg.png",
      level: "Advanced",
      color: "#F05032",
      description: "Version control, branching strategies, GitHub workflows"
    },
    {
      name: "Node.js",
      logo: "https://cdn.iconscout.com/icon/free/png-256/free-node-js-3521617-2945120.png",
      level: "Advanced",
      color: "#339933",
      description: "Server-side JavaScript, Express framework, REST APIs, NPM"
    },
    {
      name: "Express.js",
      logo: "https://logowik.com/content/uploads/images/express-js1720895493.logowik.com.webp",
      level: "Advanced",
      color: "#000000",
      description: "Web application framework, middleware, routing, API development"
    },
    {
      name: "MongoDB",
      logo: "https://cdn.iconscout.com/icon/free/png-256/free-mongodb-3521676-2945120.png",
      level: "Advanced",
      color: "#47A248",
      description: "NoSQL database, document storage, aggregation, indexing, Mongoose ODM"
    },
    {
      name: "Postman",
      logo: "https://cdn.worldvectorlogo.com/logos/postman.svg",
      level: "Advanced",
      color: "#FF6C37",
      description: "API testing, documentation, automation, and collaboration"
    },
    {
      name: "Axios",
      logo: "https://axios-http.com/assets/logo.svg",
      level: "Advanced",
      color: "#5A29E4",
      description: "HTTP client, promise-based requests, interceptors, error handling"
    },
    {
      name: "Formik",
      logo: "https://user-images.githubusercontent.com/4060187/61057426-4e5a4600-a3c3-11e9-9114-630743e05814.png",
      level: "Advanced",
      color: "#0051CD",
      description: "Form state management, validation, submission handling"
    }
  ]

  return (
    <>
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
          
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <div className="w-16 h-1 bg-gray-900 mx-auto mb-4"></div>
              <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
                TECHNICAL SKILLSET
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
              My <span className="text-gray-900">Technical</span> Expertise
            </h1>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A comprehensive showcase of technologies and tools I've mastered through dedicated practice and real-world projects
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={skill.name}
                className="group relative bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl hover:border-gray-300 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Logo and Name Container */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 flex items-center justify-center bg-gray-50 rounded-lg border border-gray-100 group-hover:scale-105 transition-transform duration-300">
                    <img 
                      src={skill.logo} 
                      alt={`${skill.name} logo`}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {skill.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: skill.color }}
                      ></div>
                      <span className="text-sm font-medium text-gray-600">
                        {skill.level}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {skill.description}
                </p>
                
                {/* Progress Indicator */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Proficiency</span>
                    <span className="font-medium text-gray-900">
                      {skill.level === "Expert" ? "95%" : "90%"}
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 group-hover:scale-y-110"
                      style={{ 
                        width: skill.level === "Expert" ? "95%" : "90%",
                        backgroundColor: skill.color 
                      }}
                    ></div>
                  </div>
                </div>
                
                {/* Hover Indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-8 border border-gray-900/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Skills Summary - Updated for 16 skills */}
          <div className="mt-20 bg-gray-50 rounded-2xl p-8 border border-gray-200">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center md:text-left">
                <div className="text-2xl font-bold text-gray-900 mb-2">{skills.length}</div>
                <div className="text-gray-700 font-medium">Technologies</div>
                <div className="text-sm text-gray-500">Mastered & Applied</div>
              </div>
              
              <div className="text-center md:text-left">
                <div className="text-2xl font-bold text-gray-900 mb-2">3</div>
                <div className="text-gray-700 font-medium">Expert Level</div>
                <div className="text-sm text-gray-500">JavaScript, React, Tailwind CSS</div>
              </div>
              
              <div className="text-center md:text-left">
                <div className="text-2xl font-bold text-gray-900 mb-2">13</div>
                <div className="text-gray-700 font-medium">Advanced Level</div>
                <div className="text-sm text-gray-500">Including Node.js, MongoDB, Next.js, TypeScript</div>
              </div>
              
              <div className="text-center md:text-left">
                <div className="text-2xl font-bold text-gray-900 mb-2">100%</div>
                <div className="text-gray-700 font-medium">Project Ready</div>
                <div className="text-sm text-gray-500">All skills applied in real projects</div>
              </div>
            </div>
            
            {/* Expertise Focus */}
            <div className="mt-10 pt-8 border-t border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Expertise Focus
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 mt-2 bg-gray-900 rounded-full"></div>
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">MERN Stack Development:</span> Full-stack expertise with MongoDB, Express.js, React, and Node.js
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 mt-2 bg-gray-900 rounded-full"></div>
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">Modern Frontend:</span> Next.js for full-stack capabilities, modern CSS with Tailwind/Bootstrap
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 mt-2 bg-gray-900 rounded-full"></div>
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">API Development:</span> RESTful APIs with Express.js, testing with Postman, HTTP client with Axios
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-2 h-2 mt-2 bg-gray-900 rounded-full"></div>
                  <p className="text-gray-600">
                    <span className="font-semibold text-gray-900">Clean Code Philosophy:</span> Emphasis on maintainable, scalable, and efficient solutions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Legend */}
          <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
            <h4 className="text-lg font-bold text-gray-900 mb-4">Skills Proficiency Legend</h4>
            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Expert (95%) - JavaScript, React, Tailwind CSS</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Advanced (90%) - 13 technologies including Node.js, MongoDB, Next.js</span>
              </div>
            </div>
          </div>

          {/* Note about logos */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              All logos are trademarks of their respective owners
            </p>
          </div>
        </div>
      </div>
    </>
  )
}