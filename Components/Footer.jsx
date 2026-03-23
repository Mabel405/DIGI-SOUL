import React from "react"
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-black">

      {/* Main footer */}
      <div className="flex flex-col sm:flex-row justify-between items-center px-8 lg:px-28 py-10 gap-6">

        {/* Logo */}
        <span className="font-serif text-2xl font-bold text-white">
          DIGI<span className="text-amber-400">SOUL</span>
        </span>

        {/* Copy */}
        <p className="text-gray-500 text-xs tracking-wider text-center">
          © 2026 DIGISOUL · Ideas para la mente digital
        </p>

        {/* Social + admin oculto */}
        <div className="flex items-center gap-5">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors text-xs tracking-wider">
            LinkedIn
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors text-xs tracking-wider">
            Twitter
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
            className="text-gray-500 hover:text-white transition-colors text-xs tracking-wider">
            Instagram
          </a>
          {/* Link secreto al admin — discreto, solo tú lo sabes */}
          <Link href="/login"
            className="text-gray-800 hover:text-gray-600 transition-colors text-xs">
            ·
          </Link>
        </div>

      </div>

    </footer>
  )
}

export default Footer