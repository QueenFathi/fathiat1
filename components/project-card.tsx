"use client"
import Link from "next/link"
import { ExternalLink } from "lucide-react"
import AnimatedSection from "./AnimatedSection"

interface ProjectCardProps {
  project: {
    id: number
    title: string
    description: string
    image: string
    tags: string[]
    link: string
  }
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <AnimatedSection>
      <div className="group relative rounded-xl border border-border bg-card overflow-hidden hover-lift animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* Image */}
        <div className="relative h-72 overflow-hidden bg-muted">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-heading font-bold group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-secondary line-clamp-2">{project.description}</p>

          {/* Tech Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag text-xs">
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Link
              href={project.link}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-accent/10 text-accent hover:bg-accent hover:text-primary rounded-lg transition-all duration-300 group/btn"
            >
              <ExternalLink size={16} />
              <span className="text-sm font-semibold">View</span>
            </Link>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
