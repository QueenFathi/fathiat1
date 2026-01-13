"use client"

import { useState, useEffect } from "react"
import Footer from "@/components/layout/footer"
import ProjectCard from "@/components/project-card"
import ProjectsNavigation from "@/components/layout/projects_navigation"
import AnimatedSection from "@/components/AnimatedSection"

const PROJECTS = [
  {
    id: 1,
    title: "KSA – Movies Information Hub",
    description:
      "A modern web application that serves as a central hub for discovering and exploring movies with detailed information.",
    image: "/movie-hub-interface-dashboard.jpg",
    tags: ["React", "API Integration", "UI Design", "Responsive"],
    link: "#",
  },
  {
    id: 2,
    title: "QueenMart Clothings App",
    description:
      "An e-commerce clothing website offering stylish apparel with seamless shopping experience and checkout flow.",
    image: "/queenmart.jpeg",
    tags: ["Next.js", "E-commerce", "Tailwind CSS", "Cart System"],
    link: "https://queenmart.vercel.app/",
  },
  {
    id: 3,
    title: "Bytestart – Online Learning Platform",
    description:
      "An interactive online learning platform designed to make skill acquisition accessible and engaging for learners.",
    image: "/byte-start.jpeg",
    tags: ["React", "Education", "User Dashboard", "Accessibility"],
    link: "https://byte-start-queenfathis-projects.vercel.app/",
  },
  {
    id: 4,
    title: "Bizaround – Local Business Discovery App",
    description:
      "A web application helping users find local businesses, handymen, and artisans with location-focused discovery.",
    image: "/bizaround.jpeg",
    tags: ["Maps API", "Location Service", "Community", "Mobile-first"],
    link: "https://bizaround.vercel.app/",
  },
  {
    id: 5,
    title: "JobTrace – Digital Job Finder",
    description:
      "A digital job discovery platform with live job listings, search, and filter options optimized for performance.",
    image: "/jobs-trace-hub.jpeg",
    tags: ["Job Portal", "Search", "Filters", "Performance"],
    link: "https://jobs-trace-hub.vercel.app",
  },
  {
    id: 6,
    title: "Smart Spender",
    description:
      "A financial management application designed to help users track spending and make smarter financial decisions.",
    image: "/smart-spender.jpeg",
    tags: ["Finance", "Dashboard", "Data Visualization", "Analytics"],
    link: "https://smart-spender-sigma.vercel.app/",
  },
  {
    id: 7,
    title: "Payroll App",
    description: "A payroll management system built to simplify salary processing and employee records management.",
    image: "/payroll-system-employee-management.jpg",
    tags: ["Admin Panel", "HR System", "Data Management", "Security"],
    link: "#",
  },
]

export default function ProjectsPage() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isDarkMode = localStorage.getItem("darkMode") === "true"
    setIsDark(isDarkMode)
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    }
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    localStorage.setItem("darkMode", String(newIsDark))
    if (newIsDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <ProjectsNavigation isDark={isDark} toggleTheme={toggleTheme} />
      <main className="pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-16 text-center">
            <AnimatedSection>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 text-balance">
                My <span className="text-accent">Projects</span>
              </h1>
            </AnimatedSection>
            <p className="text-lg text-secondary max-w-2xl mx-auto text-balance">
              A selection of projects I've built, showcasing my skills in frontend development, responsive design, and
              modern web technologies.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
