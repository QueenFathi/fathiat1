"use client"

import AnimatedSection from "../AnimatedSection"

export default function About() {
  return (
    <section id="about" data-section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image Placeholder */}
          <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <AnimatedSection>
              <h2 className="text-4xl sm:text-5xl font-heading font-bold">
                About <span className="text-accent">Me</span>
              </h2>
            </AnimatedSection>

            <div className="space-y-4 text-secondary text-justify">
              <p>
                I'm a frontend developer with a strong foundation in Computer Science and a passion for building clean,
                responsive, and user-friendly web applications. I enjoy turning ideas into functional digital
                experiences using modern frontend technologies and thoughtful UI design.
              </p>
              <p>
                With a background that blends software development, data awareness, and problem-solving, I focus on
                creating interfaces that are not only visually appealing but also intuitive and accessible. I'm
                particularly interested in building scalable frontend systems, interactive dashboards, and engaging
                platforms.
              </p>
              <p>
                I value clean code, clear communication, continuous learning, and building products that genuinely help
                users. Whether working independently or as part of a team, I bring dedication, curiosity, and attention
                to detail to every project.
              </p>
            </div>
          </div>


          {/* Right - Content */}
          <div className="grid grid-cols-2 gap-4 pt-6">
            {[
              { number: "3+", label: "Years" },
              { number: "20+", label: "Projects" },
              { number: "100%", label: "Responsive" },
              { number: "Accessible", label: "Design" },
            ].map(({ number, label }) => (
              <div key={label} className="px-4 py-8 rounded-lg bg-muted/50 border border-border hover-lift">
                <p className="text-2xl font-heading font-bold text-accent">{number}</p>
                <p className="text-sm text-secondary">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
