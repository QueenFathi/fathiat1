"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import AnimatedSection from "../AnimatedSection"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatedSection>
          <div className="flex justify-center items-center gap-8 mb-8">
            <div className="flex gap-4">
              {[
                { icon: Github, href: "https://github.com/QueenFathi", label: "GitHub" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/fathiat-odutayo-94259323a", label: "LinkedIn" },
                { icon: Mail, href: "mailto:fathiat477odutayo@gmail.com", label: "Email" },
                // { icon: Twitter, href: "#", label: "Twitter" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2 rounded-lg bg-muted hover:bg-accent hover:text-primary transition-colors duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Copyright */}
        <div className="text-center text-secondary text-sm">
          <p>© {currentYear} Fathiat Abimbola Odutayo. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
