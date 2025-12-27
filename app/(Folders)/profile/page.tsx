import React from 'react'
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: "Junaid - Crafting Digital Experiences | Developer Profile",
  description: "A passionate full-stack developer specializing in React, Next.js, and modern web technologies. Combining technical expertise with creative design to build exceptional digital solutions.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        
        {/* Header Section with Profile Image */}
       <div className="flex items-center gap-6 mb-10">
  <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg">
    <img 
      src="https://media.licdn.com/dms/image/v2/D4E03AQEXqU8ZfdI1HA/profile-displayphoto-scale_400_400/B4EZmTm98EIMAg-/0/1759118095116?e=1768435200&v=beta&t=jfa_yI8ZDNLBmNj2UctQDnXD78w38MYJhv8sU1tc5jA"
      alt="Junaid's Profile Picture"
      className="w-full h-full object-cover"
    />
  </div>
  
  <div>
    <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
     Professional <span className="text-blue-600">Summary</span>
    </h1>
    <p className="text-gray-600 text-sm mt-1">Software Developer | India</p>
  </div>
</div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column - Text Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100">
              
              {/* Introduction */}
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                   Hi, I'm <span className="text-blue-600">Junaid</span>
                </h2>
                <p className="text-gray-700 leading-relaxed mb-6">
                  I'm a <span className="font-semibold text-gray-900">Software Developer</span> based in India, Kerala, passionate about building modern, scalable, and user-friendly web applications.
                </p>
                
                <p className="text-gray-700 leading-relaxed mb-6">
                  Although I completed my Higher Secondary education (+2) in Bio Science, my strong interest in technology and coding led me to transition into web development.
                </p>
              </div>

              {/* Education & Career */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  📚 Education & Career
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 mt-2 bg-blue-600 rounded-full"></div>
                    <p className="text-gray-700">
                      Currently working as a <span className="font-semibold">Software Developer Intern at Bridgeon</span>
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 mt-2 bg-blue-600 rounded-full"></div>
                    <p className="text-gray-700">
                      Pursuing online BCA degree from <span className="font-semibold">Manipal University</span>
                    </p>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 mt-2 bg-blue-600 rounded-full"></div>
                    <p className="text-gray-700">
                      Higher Secondary education (+2) in <span className="font-semibold">Bio Science</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-gray-900 mb-6">
                  🔧 Tech Stack
                </h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    "HTML", "CSS", "JavaScript", "React", 
                    "Redux", "TypeScript", "Next.js", 
                    "Tailwind CSS", "Bootstrap", "Git"
                  ].map((tech) => (
                    <span 
                      key={tech}
                      className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 font-medium text-sm hover:shadow-md transition-all duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Experience */}
              <div className="mb-12">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  🛠️ Project Experience
                </h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Through my internship and personal learning, I've built multiple projects including:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {[
                    "UI Clone Projects",
                    "Personal Portfolio",
                    "Calculator Application", 
                    "React-based E-Commerce Application"
                  ].map((project) => (
                    <div key={project} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      <span className="text-gray-700">{project}</span>
                    </div>
                  ))}
                </div>
                
                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                  <h4 className="font-bold text-gray-900 mb-3">
                    E-Commerce Project Features:
                  </h4>
                  <div className="space-y-2">
                    {['Add to cart', 'Add to wishlist', 'Complete product purchase flow'].map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Personal Philosophy */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  💭 My Philosophy
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  I enjoy learning new technologies, improving my problem-solving skills, and writing clean, maintainable code. My goal is to continue growing as a developer and move toward becoming a full-stack engineer, while building meaningful and impactful web applications.
                </p>
              </div>

            </div>
          </div>

          {/* Right Column - LinkedIn Images */}
          <div className="space-y-8">
            
            {/* Work/Learning Images */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Learning Journey
              </h3>
              
              <div className="space-y-6">
                {/* Image 1 */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
                  <img 
                    src="https://media.licdn.com/dms/image/v2/D5622AQGeiyMkXY2tyA/feedshare-shrink_1280/B56ZrtfQuYLoAs-/0/1764920991471?e=1768435200&v=beta&t=nDaCcqHp7M3qJxTStmwesYVTyP4OAeIpy0YYAHvAvh0" 
                    alt="Learning and development"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-sm text-gray-600">Continuous learning & skill development</p>
                  </div>
                </div>

                {/* Image 2 */}
                <div className="bg-white rounded-xl overflow-hidden shadow-lg border border-gray-100">
                  <img 
                    src="https://media.licdn.com/dms/image/v2/D5622AQF4xCW0HMsPIA/feedshare-shrink_1280/B56Zs0yjOAG4As-/0/1766117233672?e=1768435200&v=beta&t=nCGpkYCpziZ8t3dI2QXWGji0MbDB9m8lutFE72VTHY8" 
                    alt="Coding journey"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <p className="text-sm text-gray-600">Coding journey & project work</p>
                  </div>
                </div>
              </div>
            </div>


            {/* Single Combined Box */}
            <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-8">
                Coding Profiles
              </h3>
              
              <div className="space-y-6">
                {/* LeetCode Profile */}
                <a 
                  href="https://leetcode.com/u/vj8vqmPFQ7/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-200">
                      <img 
                        src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" 
                        alt="LeetCode Logo" 
                        className="w-9 h-9 object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">LeetCode</h4>
                      <p className="text-gray-600 text-sm">Algorithmic problem solving</p>
                    </div>
                  </div>
                  <div className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-2 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </div>
                </a>

                {/* GitHub Profile */}
                <a 
                  href="https://github.com/Junaid-vp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 border border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-lg bg-gray-50 flex items-center justify-center border border-gray-200">
                      <img 
                        src="https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png" 
                        alt="GitHub Logo" 
                        className="w-9 h-9 object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-lg">GitHub</h4>
                      <p className="text-gray-600 text-sm">Code repositories & projects</p>
                    </div>
                  </div>
                  <div className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-2 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                  </div>
                </a>
              </div>

              {/* Separator */}
              <div className="my-8 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

              {/* Quick Info */}
              <div className="text-center">
                <p className="text-gray-600 text-sm">
                  Check out my coding practice and project contributions
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}