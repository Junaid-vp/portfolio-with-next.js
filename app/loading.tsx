import React from 'react'

export default function Loading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        
        {/* Loading Spinner */}
        <div className="relative">
          {/* Outer Ring */}
          <div className="w-24 h-24 border-4 border-gray-200 rounded-full"></div>
          
          {/* Inner Ring with Animation */}
          <div className="absolute top-0 left-0 w-24 h-24 border-4 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
          
          {/* Center Dot */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gray-900 rounded-full"></div>
        </div>

        {/* Loading Text */}
        <div className="mt-8">
          <div className="w-32 h-2 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
            <div className="h-full bg-gray-900 rounded-full animate-loading-bar"></div>
          </div>
          
          <p className="text-gray-600 font-medium tracking-wide">
            Loading Portfolio
          </p>
          <p className="text-gray-400 text-sm mt-2">
            Preparing your experience...
          </p>
        </div>

        {/* Logo/Brand */}
        <div className="mt-12 opacity-50">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 border-2 border-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-gray-900 font-bold">J</span>
            </div>
            <span className="text-gray-900 font-bold">Junaid VP</span>
          </div>
        </div>

      </div>
    </div>
  )
}