"use client"

import { Monitor, Paintbrush, Wrench, Layers } from "lucide-react"
import AnimatedSection from "../AnimatedSection"


export default function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      icon: Monitor,
      skills: ["React.js", "Next.js", "TypeScript", "JavaScript"],
    },
    {
      category: "Styling",
      icon: Paintbrush,
      skills: ["Tailwind CSS", "CSS3", "Responsive Design", "Framer Motion"],
    },
    {
      category: "Tools",
      icon: Wrench,
      skills: ["Git/GitHub", "npm/pnpm", "REST APIs", "Figma"],
    },
    {
      category: "Other Skills",
      icon: Layers,
      skills: ["Problem-Solving", "Graphic Design", "Communication", "Teamwork"],
    },
  ]


  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <AnimatedSection>
            <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-4">
              Tech Stack & <span className="text-accent">Skills</span>
            </h2>
          </AnimatedSection>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            Technologies and tools I use to build modern, scalable web applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <AnimatedSection>
              <div
                key={category.category}
                className="p-6 rounded-xl border border-border bg-card hover-lift animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="p-2 rounded-full bg-accent/10 text-accent">
                    <category.icon size={20} />
                  </span>
                  <h3 className="text-xl font-heading font-bold text-accent">
                    {category.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="tech-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
