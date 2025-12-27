"use client";

import { useState, useEffect } from "react";
import { Menu, X, Home, User, Briefcase, GraduationCap, Folder } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { 
      id: "/", 
      label: "Home", 
      icon: <Home className="w-4 h-4" /> 
    },
    { 
      id: "/profile", 
      label: "Profile", 
      icon: <User className="w-4 h-4" /> 
    },
    { 
      id: "/skills", 
      label: "Skills", 
      icon: <Briefcase className="w-4 h-4" /> 
    },
    { 
      id: "/education", 
      label: "Education", 
      icon: <GraduationCap className="w-4 h-4" /> 
    },
    { 
      id: "/projects", 
      label: "Projects", 
      icon: <Folder className="w-4 h-4" /> 
    },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? "bg-white/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border-b border-gray-100" 
        : "bg-white/80 backdrop-blur-lg"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo/Brand - Premium with your image */}
          <Link href="/" className="flex items-center space-x-3 group relative">
            <div className="relative">
              {/* Logo Image Container */}
              <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-gray-900/10 group-hover:border-gray-900/20 transition-all duration-500 shadow-lg">
                <img 
                  src="/ChatGPT Image Dec 26, 2025, 07_34_35 PM.png"
                  alt="Junaid's Logo"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              {/* Animated Ring Effect */}
              {/* <div className="absolute -inset-2 rounded-xl border border-gray-900/5 group-hover:border-gray-900/10 transition-all duration-500"></div>
              <div className="absolute -inset-3 rounded-xl border border-gray-900/3 group-hover:border-gray-900/5 transition-all duration-700"></div> */}
            </div>
            
            {/* Brand Text */}
            <div className="flex flex-col">
              <span className="text-xs text-gray-500 font-medium tracking-wider group-hover:text-gray-600 transition-colors duration-300">
                Software Developer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Enhanced Premium Style */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.id}
                className="relative group"
              >
                <div className={`flex items-center space-x-2 px-6 py-3 transition-all duration-300 ${
                  pathname === item.id
                    ? "text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}>
                  <div className={`transition-transform duration-300 ${
                    pathname === item.id ? "scale-110" : "group-hover:scale-110"
                  }`}>
                    {item.icon}
                  </div>
                  <span className="font-medium tracking-wide text-sm uppercase">{item.label}</span>
                </div>
                
                {/* Animated Underline */}
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 transition-all duration-500 ${
                  pathname === item.id
                    ? "w-8 bg-gray-900"
                    : "w-0 group-hover:w-8 bg-gray-900/30"
                }`}></div>
                
                {/* Subtle Background on Active/Hover */}
                <div className={`absolute inset-0 rounded-xl transition-all duration-300 -z-10 ${
                  pathname === item.id
                    ? "bg-gray-50/50"
                    : "group-hover:bg-gray-50/30"
                }`}></div>
              </Link>
            ))}
            
            {/* Premium CTA Button */}
            <div className="ml-6 relative group">
              <Link
                href="/contact"
                className="relative px-8 py-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl font-medium tracking-wider hover:shadow-2xl transition-all duration-300 shadow-lg flex items-center gap-2 overflow-hidden"
              >
                {/* Button Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Shine Effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700">
                  <div className="w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                </div>
                
                <span className="relative">Contact Me</span>
                <svg className="w-4 h-4 relative transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7"></path>
                </svg>
              </Link>
              
              {/* Button Shadow Extension */}
              <div className="absolute inset-0 rounded-xl bg-gray-900/20 blur-lg -z-10 group-hover:blur-xl transition-all duration-500"></div>
            </div>
          </div>

          {/* Mobile menu button - Premium */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-3 rounded-xl border border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50 transition-all duration-300 shadow-sm hover:shadow-md active:scale-95"
          >
            <div className="relative w-6 h-6">
              <div className={`absolute inset-0 transition-all duration-300 ${
                isMenuOpen ? "opacity-0 rotate-90" : "opacity-100"
              }`}>
                <Menu size={24} className="text-gray-700" />
              </div>
              <div className={`absolute inset-0 transition-all duration-300 ${
                isMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
              }`}>
                <X size={24} className="text-gray-700" />
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu - Premium Style */}
      <div className={`md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-2xl transition-all duration-500 ${
        isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
      }`}>
        <div className="px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.id}
              onClick={() => setIsMenuOpen(false)}
              className={`group flex items-center justify-between px-4 py-4 rounded-2xl transition-all duration-300 ${
                pathname === item.id
                  ? "bg-gradient-to-r from-gray-50 to-gray-100/50 border border-gray-200"
                  : "hover:bg-gray-50/50 border border-transparent hover:border-gray-100"
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  pathname === item.id 
                    ? "bg-gradient-to-r from-gray-900 to-gray-800 text-white" 
                    : "bg-gray-100 text-gray-600 group-hover:bg-gray-200"
                }`}>
                  {item.icon}
                </div>
                <div>
                  <span className={`font-medium tracking-wide block ${
                    pathname === item.id ? "text-gray-900" : "text-gray-700"
                  }`}>
                    {item.label}
                  </span>
                  <span className="text-xs text-gray-500">
                    {pathname === item.id ? "Current page" : "Click to navigate"}
                  </span>
                </div>
              </div>
              
              <div className={`w-2 h-2 rounded-full transition-all duration-300 ${
                pathname === item.id 
                  ? "bg-gray-900 scale-100" 
                  : "bg-gray-300 scale-0 group-hover:scale-100"
              }`}></div>
            </Link>
          ))}
          
          <div className="pt-6 border-t border-gray-100">
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full px-6 py-4 text-center bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl font-medium tracking-wider hover:shadow-xl transition-all duration-300 shadow-lg active:scale-[0.98]"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative accent line */}
      <div className={`hidden md:block absolute bottom-0 left-1/2 transform -translate-x-1/2 transition-all duration-700 ${
        scrolled ? "w-0 opacity-0" : "w-32 opacity-100"
      }`}>
        <div className="h-px bg-gradient-to-r from-transparent via-gray-900/20 to-transparent"></div>
      </div>
    </nav>
  );
};

export default Navbar;