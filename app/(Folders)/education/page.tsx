import React from 'react'
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: "Education & Qualifications | Junaid ▫️ Portfolio",
  description: "View my academic background, professional certifications, skills development journey, and continuous learning initiatives in technology and design.",
  keywords: ["education", "qualifications", "academic background", "certifications", "web development education", "computer science"],
  openGraph: {
    title: "Education & Qualifications | Junaid ▫️ Portfolio",
    description: "Academic background and professional learning journey",
    type: "profile",
  },
};

export default function EducationPage() {
  const educationItems = [
    {
      id: 1,
      title: "CBHSS School — Higher Secondary (+2)",
      institution: "CBHSS School",
      period: "Completed",
      description: "Completed higher secondary education in Bio Science. Realized my passion for technology and programming during this time.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUB0SSd8FNghofXV-QXCxel-UEbJa9jLnSgg&s",
      category: "Education"
    },
    {
      id: 2,
      title: "Bachelor of Computer Applications (BCA)",
      institution: "Manipal University",
      period: "Currently Pursuing",
      description: "Pursuing degree in Computer Applications with focus on programming, software development, and web development.",
      image: "https://i.pinimg.com/736x/38/be/19/38be19f681177a7ff4148de54df36e2c.jpg",
      category: "Degree"
    },
    {
      id: 3,
      title: "Frontend Developer Intern",
      institution: "Bridegon",
      period: "Currently Pursuing",
      description: "Gaining hands-on experience in software development, contributing to real-world projects and building scalable applications.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTJ8WAJH9h3_f2VjFPs9v3OCqPKsDcJZ0ph0I7mjeTfhFasImB9qffJvu9yUmvKxb4tCk&usqp=CAU",
      category: "Experience"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="w-24 h-1 bg-gray-900 mx-auto mb-4"></div>
            <span className="text-sm font-medium text-gray-600 tracking-wider uppercase">
              EDUCATION & EXPERIENCE
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            My <span className="text-gray-900">Journey</span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From Bio Science to Software Development
          </p>
        </div>

        {/* Compact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {educationItems.map((item) => (
            <div 
              key={item.id}
              className={`bg-white rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border transition-all duration-300 hover:shadow-lg ${
                item.period === "Currently Pursuing" 
                  ? "border-blue-100" 
                  : "border-gray-100"
              }`}
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-gray-500">{item.category}</span>
                {item.period === "Currently Pursuing" && (
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium text-blue-600">Active</span>
                  </div>
                )}
              </div>
              
              {/* Image & Title */}
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 rounded-lg overflow-hidden border ${
                  item.period === "Currently Pursuing" 
                    ? "border-blue-200" 
                    : "border-gray-200"
                }`}>
                  <img 
                    src={item.image}
                    alt={item.institution}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1">
                    <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                    </svg>
                    <span className="text-sm text-gray-700">{item.institution}</span>
                  </div>
                </div>
              </div>
              
              {/* Period */}
              <div className={`mb-4 px-3 py-1.5 rounded-full text-sm font-medium inline-block ${
                item.period === "Currently Pursuing" 
                  ? "bg-blue-50 text-blue-700" 
                  : "bg-gray-100 text-gray-700"
              }`}>
                {item.period}
              </div>
              
              {/* Description */}
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {item.description}
              </p>
              
              {/* Focus Areas */}
              <div className="pt-4 border-t border-gray-100">
                <div className="flex flex-wrap gap-1.5">
                  {item.category === 'Education' && ["Bio Science", "Tech Interest", "Career Shift"].map((focus) => (
                    <span key={focus} className="px-2 py-0.5 bg-gray-50 border border-gray-200 text-gray-600 text-xs rounded">
                      {focus}
                    </span>
                  ))}
                  {item.category === 'Degree' && ["Programming", "Web Dev", "Problem-Solving"].map((focus) => (
                    <span key={focus} className="px-2 py-0.5 bg-gray-50 border border-gray-200 text-gray-600 text-xs rounded">
                      {focus}
                    </span>
                  ))}
                  {item.category === 'Experience' && ["Frontend Dev", "Real Projects", "Scalable Apps"].map((focus) => (
                    <span key={focus} className="px-2 py-0.5 bg-gray-50 border border-gray-200 text-gray-600 text-xs rounded">
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Current Pursuits */}
        <div className="mb-12">
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Current Pursuits</h3>
                <p className="text-sm text-gray-600">Balancing education with professional experience</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-sm font-medium text-gray-900">BCA Degree</div>
                  <div className="text-xs text-gray-500">Manipal University</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                <div>
                  <div className="text-sm font-medium text-gray-900">Internship</div>
                  <div className="text-xs text-gray-500">Bridegon</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Summary */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
          <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">Progress Timeline</h3>
          
          <div className="flex items-center justify-between mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">1</div>
              <div className="text-xs text-gray-600">Foundation</div>
              <div className="text-xs text-gray-500 mt-1">Completed</div>
            </div>
            
            <div className="flex-1 h-1 bg-gray-200 mx-4">
              <div className="h-full bg-gray-900 rounded-full" style={{ width: '100%' }}></div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">2</div>
              <div className="text-xs text-gray-600">Education</div>
              <div className="text-xs text-blue-600 mt-1">In Progress</div>
            </div>
            
            <div className="flex-1 h-1 bg-gray-200 mx-4">
              <div className="h-full bg-blue-200 rounded-full" style={{ width: '60%' }}></div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">3</div>
              <div className="text-xs text-gray-600">Experience</div>
              <div className="text-xs text-blue-600 mt-1">In Progress</div>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Building a career in software development through continuous learning
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}