"use client"
import React from 'react'
import Link from 'next/link'
import { RefreshCw, AlertTriangle, Home, ExternalLink, Info, Clock } from 'lucide-react'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white">
      <div className="max-w-xl w-full">
        {/* Elegant Header */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-black/10 mt-6 mb-6">
            <AlertTriangle className="w-8 h-8 text-black" />
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-black mb-3">
            Something Went Wrong
          </h1>
          <p className="text-gray-500 max-w-sm mx-auto">
            An unexpected error has occurred.
          </p>
        </div>

        {/* Error Details - Minimal */}
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 mb-8">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-8 h-8 bg-black/5 rounded-full flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4 text-black" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-medium text-black mb-2">
                Error Details
              </h3>
              <div className="bg-white rounded-lg p-3 border border-gray-100">
                <code className="text-sm text-gray-700 font-mono break-words">
                  {error.message || 'Unknown error occurred'}
                </code>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons - Clean */}
        <div className="space-y-6">
          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={reset}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Try Again</span>
              </button>
              
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-black text-sm font-medium rounded-lg hover:border-black transition-colors"
              >
                <Home className="w-4 h-4" />
                <span>Go Home</span>
              </Link>
            </div>
          </div>

          {/* Technical Details - Subtle */}
          <div className="pt-6 border-t border-gray-100">
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer text-black text-sm font-medium py-2 hover:text-gray-700">
                <span className="flex items-center gap-2">
                  <ExternalLink className="w-3 h-3" />
                  Technical Details
                </span>
                <span className="transform group-open:rotate-180 transition-transform text-xs">
                  ▼
                </span>
              </summary>
              <div className="mt-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Error Type:</span>
                    <span className="font-mono text-black">{error.name || 'Error'}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Time:</span>
                    <span className="font-mono text-black">
                      {new Date().toLocaleTimeString([], { 
                        hour: '2-digit', 
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  {error.stack && (
                    <div className="mt-3">
                      <pre className="text-xs text-gray-600 bg-white p-3 rounded border border-gray-100 overflow-auto max-h-32">
                        {error.stack}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            </details>
          </div>

          {/* Navigation - Understated */}
          <div className="pt-8">
            <h4 className="text-center text-xs text-gray-400 mb-4 uppercase tracking-wider">
              Navigation
            </h4>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { href: '/', label: 'Home' },
                { href: '/projects', label: 'Projects' },
                { href: '/about', label: 'About' },
                { href: '/skills', label: 'Skills' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-600 hover:text-black transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Footer - Minimal */}
        <div className="mt-12 pt-8 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            Need help?{' '}
            <Link href="/contact" className="text-black hover:underline">
              Contact support
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}