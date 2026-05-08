import React from 'react'
import { NavLink } from 'react-router-dom'
import ThemeToggle from '../ui/ThemeToggle.jsx'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur bg-black/30 border-b border-white/5">
      <div className="flex justify-between items-center px-6 sm:px-20 py-5">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
            width="40"
            alt="MockMate logo"
            className="drop-shadow-[0_0_14px_rgba(99,102,241,0.5)]"
          />
          <h2 className="text-xl font-semibold tracking-wide">MockMate AI</h2>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden sm:flex items-center gap-6 text-gray-300">
            <NavLink
              to="/register"
              className={({ isActive }) =>
                'text-sm sm:text-base transition ' +
                (isActive
                  ? 'text-white drop-shadow-[0_0_14px_rgba(99,102,241,0.35)]'
                  : 'text-gray-300 hover:text-white hover:drop-shadow-[0_0_14px_rgba(99,102,241,0.35)]')
              }
            >
              Sign Up
            </NavLink>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                'text-sm sm:text-base transition ' +
                (isActive
                  ? 'text-white drop-shadow-[0_0_14px_rgba(99,102,241,0.35)]'
                  : 'text-gray-300 hover:text-white hover:drop-shadow-[0_0_14px_rgba(99,102,241,0.35)]')
              }
            >
              Login
            </NavLink>
            <NavLink
              to="/result"
              className={({ isActive }) =>
                'text-sm sm:text-base transition ' +
                (isActive
                  ? 'text-white drop-shadow-[0_0_14px_rgba(99,102,241,0.35)]'
                  : 'text-gray-300 hover:text-white hover:drop-shadow-[0_0_14px_rgba(99,102,241,0.35)]')
              }
            >
              Results
            </NavLink>
          </div>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}

