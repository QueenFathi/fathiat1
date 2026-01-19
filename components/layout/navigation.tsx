"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Sun, Moon } from "lucide-react"
import { useScrollSpy } from "../useScrollSpy"

interface NavigationProps {
  isDark: boolean
  toggleTheme: () => void
}

interface CustomLinkProps {
  href: string;
  title: string;
  isActive: boolean;
}

const CustomLink = ({ href, title, isActive }: CustomLinkProps) => {
  return (
    <Link
      href={href}
      className={`relative transition-colors duration-300
        ${isActive ? "text-accent" : "text-secondary"}`}
    >
      {title}

      {/* animated underline */}
      <span
        className={`absolute left-0 -bottom-1 h-0.75 bg-accent transition-all duration-500
          ${isActive ? "w-9" : "w-0"}`}
      />
    </Link>
  );
};



export default function Navigation({ isDark, toggleTheme }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const activeSection = useScrollSpy()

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
            <CustomLink
              href="/"
              title="Home"
              isActive={activeSection === "home"}
            />
            <CustomLink
              href="#about"
              title="About"
              isActive={activeSection === "about"}
            />
            <CustomLink
              href="#projects"
              title="Projects"
              isActive={activeSection === "projects"}
            />
            <CustomLink
              href="#contact"
              title="Contact"
              isActive={activeSection === "contact"}
            />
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
              <CustomLink
                href="#home"
                title="Home"
                isActive={activeSection === "home"}
              />
              <CustomLink
                href="#about"
                title="About"
                isActive={activeSection === "about"}
              />
              <CustomLink
                href="#projects"
                title="Projects"
                isActive={activeSection === "projects"}
              />
              <CustomLink
                href="#contact"
                title="Contact"
                isActive={activeSection === "contact"}
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
