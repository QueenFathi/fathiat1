"use client"

import { Mail, MessageSquare, Phone } from "lucide-react"
import Link from "next/link"
import AnimatedSection from "../AnimatedSection"

export default function Contact() {
  return (
    <section id="contact" data-section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="space-y-4">
          <AnimatedSection>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold">
              Let's Work <span className="text-accent">Together</span>
            </h2>
          </AnimatedSection>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            I'm open to internships, entry-level roles, and collaborative projects. Feel free to reach out if you'd like
            to discuss opportunities.
          </p>
        </div>

        {/* Contact Methods */}
        <AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Mail,
                label: "Email",
                value: "fathiat477odutayo@gmail.com",
                href: "mailto:fathiat477odutayo@gmail.com",
              },
              {
                icon: MessageSquare,
                label: "WhatsApp",
                value: "Message me",
                href: "https://wa.me/qr/7V45ZDMIYB3JA1",
              },
              {
                icon: Phone,
                label: "LinkedIn",
                value: "Connect with me",
                href: "https://www.linkedin.com/in/fathiat-odutayo-94259323a",
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="p-6 rounded-xl border border-border bg-card hover-lift hover:border-accent transition-all duration-300 group"
              >
                <Icon
                  size={32}
                  className="mx-auto mb-4 text-accent group-hover:scale-110 transition-transform duration-300"
                />
                <h3 className="font-heading font-semibold mb-2 group-hover:text-accent transition-colors duration-300">
                  {label}
                </h3>
                <p className="text-secondary text-sm">{value}</p>
              </a>
            ))}
          </div>
        </AnimatedSection>

        {/* CTA Button */}
        <Link href="/cv.pdf" download="Fathiat Abimbola Odutayo.pdf">
          <button className="px-8 py-4 bg-accent text-primary font-heading font-semibold rounded-lg hover-lift transition-all duration-300">
            Download CV
          </button>
        </Link>
      </div>
    </section>
  )
}
