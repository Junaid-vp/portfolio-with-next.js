"use client"

import React from "react";

export default function Home() {
  // Function to handle CV download
  const handleDownloadCV = () => {
    // Create a temporary link element
    const link = document.createElement('a');
    
    // Correct path: Files in public folder are accessible from root
    link.href = '/MOHAMMED-JUNAID.VP-MERN-RESUME.pdf'; // Path from root
    link.download = 'Junaid_CV.pdf'; // Clean filename for download
    
    // Append to body, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Alternative approach that shows better error handling
  const handleDownloadCVAternative = () => {
    try {
      const link = document.createElement('a');
      link.href = '/MOHAMMED-JUNAID.VP-MERN-RESUME.pdf';
      link.download = 'Junaid_Resume.pdf';
      link.target = '_blank'; // Open in new tab as fallback
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Optional: Show success message
      alert('CV download started! If it doesn\'t download, check your downloads folder.');
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. You can access the CV directly at: /MOHAMMED-JUNAID-FlowCV-Resume-20251209 (2).pdf');
    }
  };
     
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Left - Image */}
          <div className="md:w-2/5">
            <div className="relative">
              {/* Premium frame effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-gray-200 to-gray-100 rounded-3xl blur-xl opacity-50"></div>
              <div className="relative w-80 h-80 mx-auto rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="https://media.licdn.com/dms/image/v2/D4E03AQEXqU8ZfdI1HA/profile-displayphoto-crop_800_800/B4EZmTm98EIMAI-/0/1759118095032?e=1770854400&v=beta&t=K1MKj3rwakeiwSH27A1fKbn9DsOesUPOhN4pDQGuvRo"
                  alt="Junaid's Profile Picture"
                  className="w-full h-full object-cover"
                />
                
              </div>
              {/* Decorative corner accents */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gray-900"></div>
              <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-gray-900"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-gray-900"></div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gray-900"></div>
            </div>
          </div>

          {/* Right - Text */}
          <div className="md:w-3/5 text-center md:text-left">
            {/* Premium badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full mb-6">
              <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700 tracking-wide">
                AVAILABLE FOR WORK
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4 tracking-tight">
              Hey, I'm <span className="text-blue-600">Junaid</span>
            </h1>

            <h2 className="text-2xl md:text-3xl text-gray-600 mb-10 font-light tracking-wide">
              Welcome to my corner of the internet!
            </h2>

            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
              <p className="text-gray-700 text-lg leading-relaxed tracking-wide">
                I'm a passionate{" "}
                <span className="font-semibold text-gray-900">
                  Full-Stack Developer
                </span>{" "}
                skilled in{" "}
                <span className="font-medium text-gray-900">
                  HTML, CSS, JavaScript, React, Redux, Tailwind CSS,
                  Bootstrap, TypeScript, Next.js, Node.js, Express.js,
                  MongoDB, Postman, Axios, and Formik
                </span>
                . I enjoy building{" "}
                <span className="italic text-gray-800">
                  modern, user-friendly web applications
                </span>
                , learning new technologies, and solving problems through{" "}
                <span className="font-medium text-blue-600">
                  clean, scalable code
                </span>
                . My goal is to continuously grow as a developer and contribute to{" "}
                <span className="font-semibold text-gray-900">
                  impactful full-stack projects
                </span>
                .
              </p>

              {/* Download CV button */}
              <div className="flex flex-wrap gap-4 mt-10">
                <button 
                  onClick={handleDownloadCV}
                  className="px-8 py-3 bg-gray-900 text-white rounded-lg font-medium tracking-wide hover:bg-gray-800 transition-colors duration-300 shadow-lg hover:shadow-xl active:scale-[0.98]"
                >
                  Download CV
                </button>
                
                {/* Optional: Direct link as backup */}
                {/* <a 
                  href="/MOHAMMED-JUNAID-FlowCV-Resume-20251209 (2).pdf" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium tracking-wide hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 active:scale-[0.98]"
                >
                  View CV
                </a> */}
              </div>
              
              {/* CV File Info */}
              {/* <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                  <span>CV File: MOHAMMED-JUNAID-FlowCV-Resume-20251209 (2).pdf</span>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}