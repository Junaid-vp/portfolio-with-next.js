"use client"

import React from 'react'
import Link from 'next/link'
import { Home, ArrowLeft, Compass, AlertCircle } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        
        {/* Error Number - Premium Design */}
        <div className="relative mb-8">
          <div className="text-[160px] sm:text-[200px] font-black text-gray-100 leading-none select-none">
            404
          </div>
          
          {/* Overlay Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-8 h-8 text-gray-400" />
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Page Not Found
              </h1>
            </div>
            <p className="text-gray-500">The page you're looking for doesn't exist</p>
          </div>
        </div>

        {/* Message */}
        <div className="bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-gray-100 mb-8">
          <div className="w-16 h-1 bg-gray-900 mx-auto mb-6"></div>
          
          <p className="text-lg text-gray-600 mb-6">
            This page isn't available in my portfolio. The content might have been moved or doesn't exist yet.
          </p>
          
          <div className="flex items-center justify-center gap-2 text-gray-500">
            <Compass className="w-4 h-4" />
            <span className="text-sm">Let's navigate back to familiar territory</span>
          </div>
        </div>

        {/* Primary Action */}
        <div className="mb-10">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-xl font-medium tracking-wide hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl active:scale-[0.98]"
          >
            <Home className="w-5 h-5" />
            <span>Return to Homepage</span>
            <ArrowLeft className="w-5 h-5 transform rotate-180 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>

        {/* Quick Navigation */}
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
            Quick Navigation
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { name: "Profile", path: "/profile" },
              { name: "Skills", path: "/skills" },
              { name: "Projects", path: "/projects" },
              { name: "Education", path: "/education" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <Link
                key={item.name}
                href={item.path}
                className="px-4 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 active:scale-[0.98] text-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <p className="text-sm text-gray-400">
            If you believe this is an error, please{' '}
            <Link href="/contact" className="text-gray-600 hover:text-gray-900 font-medium">
              contact me
            </Link>
          </p>
        </div>

      </div>
    </div>
  )
}