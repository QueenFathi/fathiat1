"use client"

import Link from "next/link"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"

export default function Hero() {
  return (
    <section id="home" data-section className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto w-full">
        <div className="absolute top-40 left-2/5 h-60 w-60 sm:w-96 sm:h-96 origin-top-left rotate-[25.55deg] bg-accent rounded-[200px] blur-[250px]" />
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-20 duration-700 text-center items-center">
          <div className="space-y-4">
            <p className="text-accent font-heading font-semibold text-lg">Hello! Nice seeing you here</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold text-balance leading-tight">
              I'm Fathiat Abimbola Odutayo
            </h1>
            <p className="text-lg text-secondary text-balance">
              I build clean, responsive, and user-friendly web applications with modern frontend technologies. Turning
              ideas into functional digital experiences.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent text-primary font-heading font-semibold rounded-lg hover-lift group"
            >
              View My Work
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-accent text-accent font-heading font-semibold rounded-lg hover:bg-accent/10 transition-colors duration-300"
            >
              Get In Touch
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center pt-8 border-t border-border">
            <div className="flex  gap-6 items-center">
              <p className="text-secondary">Connect with me:</p>
              <div className="flex gap-4">
                {[
                  { icon: Github, label: "GitHub", href: "https://github.com/QueenFathi" },
                  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/fathiat-odutayo-94259323a" },
                  { icon: Mail, label: "Email", href: "mailto:fathiat477odutayo@gmail.com" },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="p-3 rounded-lg bg-muted hover:bg-accent hover:text-primary transition-all duration-300 hover-lift"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
