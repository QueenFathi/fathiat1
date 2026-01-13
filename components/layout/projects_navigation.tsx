"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Sun, Moon } from "lucide-react"
import clsx from "clsx"
import { usePathname } from "next/navigation"

interface NavigationProps {
  isDark: boolean
  toggleTheme: () => void
}

export default function ProjectsNavigation({ isDark, toggleTheme }: NavigationProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 glass-effect border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-heading font-bold text-xl sm:text-2xl">
            <span className="text-accent">F</span>athiat
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={clsx(
                "relative text-secondary hover:text-accent transition-colors duration-300",
                "after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-9 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500",
                {
                  "after:scale-x-100": pathname === "/",
                  "hover:after:scale-x-100": pathname !== "/",
                }
              )}
            >
              Home
            </Link>
            <Link
              href="/projects"
              className={clsx(
                "relative text-secondary hover:text-accent transition-colors duration-300",
                "after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-9 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500",
                {
                  "after:scale-x-100": pathname === "/projects",
                  "hover:after:scale-x-100": pathname !== "/projects",
                }
              )}
            >
              Projects
            </Link>
          </div>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-muted rounded-lg transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex flex-col gap-4 pt-4">
              <Link
                href="/"
                className={clsx("relative text-secondary hover:text-accent transition-colors duration-300",
                  "after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-9 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500",
                  {
                    "after:scale-x-100": pathname === "/",
                    "hover:after:scale-x-100": pathname !== "/",
                  })}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/projects"
                className={clsx("relative text-secondary hover:text-accent transition-colors duration-300",
                  "after:absolute after:left-0 after:-bottom-1 after:h-0.75 after:w-9 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-500",
                  {
                    "after:scale-x-100": pathname === "/projects",
                    "hover:after:scale-x-100": pathname !== "/projects",
                  })}
                onClick={() => setIsOpen(false)}
              >
                Projects
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
