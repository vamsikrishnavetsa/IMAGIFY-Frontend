import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className="w-full py-6 mt-20 border-t border-gray-700">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 px-4">

        {/* Left: Logo */}
        <div className="flex-shrink-0">
          <img width={150} src={assets.logo} alt="Logo" />
        </div>

        {/* Center: Thank You Animation */}
        <div className="flex-grow text-center">
          <p className="text-xl sm:text-2xl font-semibold text-purple-400 animate-pulse">
            🎉 Thank You for Visiting! 🎉
          </p>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-3">
          <p className="text-sm text-gray-400 hidden sm:block">Get in touch:</p>
          <a href="https://github.com/vamsikrishnavetsa" target="_blank" rel="noopener noreferrer">
            <img width={35} src={assets.github} alt="GitHub" className="hover:opacity-80 transition-opacity" />
          </a>
          <a href="https://www.linkedin.com/in/vetsa-vamsikrishna/" target="_blank" rel="noopener noreferrer">
            <img width={35} src={assets.linkedin} alt="LinkedIn" className="hover:opacity-80 transition-opacity" />
          </a>
        </div>
      </div>
    </div>
  )
}

export default Footer
