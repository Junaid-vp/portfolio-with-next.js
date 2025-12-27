import React from 'react'

export default function Footer() {
  const socialLinks = [
    {
      name: "WhatsApp",
      url: "https://wa.me/7736355958",
      icon: "https://upload.wikimedia.org/wikipedia/commons/1/19/WhatsApp_logo-color-vertical.svg",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/juxa1d?igsh=ZDZyanJwaHY0OTNn&utm_source=qr",
      icon: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/mohammed-junaid--/",
      icon: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
    },
    {
      name: "GitHub",
      url: "https://github.com/Junaid-vp",
      icon: "https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png",
    },
    {
      name: "LeetCode",
      url: "https://leetcode.com/u/vj8vqmPFQ7/",
      icon: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png",
    }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-lg overflow-hidden border border-gray-900">
                <img 
                  src="/ChatGPT Image Dec 26, 2025, 07_34_35 PM.png"
                  alt="Junaid's Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-gray-900 font-bold text-lg tracking-tight">Junaid</div>
            </div>
            
            <p className="text-gray-600 text-sm">
              © {currentYear} Junaid. All rights reserved.
            </p>
          </div>

          {/* Social Links - Black & White */}
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-2.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all duration-300"
                aria-label={`Visit ${social.name}`}
              >
                {/* Icon - Grayscale */}
                <div className="w-5 h-5">
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                
                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs font-medium rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap">
                  {social.name}
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                </div>
              </a>
            ))}
          </div>

          {/* Tech Stack */}
          <div className="text-center md:text-right">
            <p className="text-sm text-gray-500 mb-1">Built with</p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">Next.js</span>
              <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">TypeScript</span>
              <span className="text-xs font-medium text-gray-700 bg-gray-100 px-2 py-1 rounded">Tailwind</span>
            </div>
          </div>

        </div>

        {/* Bottom Divider */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <div className="text-center">
            <p className="text-xs text-gray-400">
              Software Developer • Based in India,Kerala
            </p>
          </div>
        </div>

      </div>
    </footer>
  )
}