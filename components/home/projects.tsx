"use client"

import Link from "next/link"
import ProjectCard from "../project-card"
import { ArrowRight } from "lucide-react"
import AnimatedSection from "../AnimatedSection"

const PROJECTS = [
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
        id: 4,
        title: "Bizaround – Local Business Discovery App",
        description:
            "A web application helping users find local businesses, handymen, and artisans with location-focused discovery.",
        image: "/bizaround.jpeg",
        tags: ["Maps API", "Location Service", "Community", "Mobile-first"],
        link: "https://bizaround.vercel.app/",
    },
    {
        id: 6,
        title: "Smart Spender",
        description:
            "A financial management application designed to help users track spending and make smarter financial decisions.",
        image: "/financial-dashboard-expense-tracking.jpg",
        tags: ["Finance", "Dashboard", "Data Visualization", "Analytics"],
        link: "https://smart-spender-sigma.vercel.app/",
    },
]


export default function Projects() {


    return (
        <section id="projects" data-section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <AnimatedSection>
                        <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-4">
                            My Recent <span className="text-accent">Works</span>
                        </h2>
                    </AnimatedSection>
                    <p className="text-lg text-secondary max-w-2xl mx-auto">
                        Recent projects I've built showcasing clean code, performance, and modern design
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {PROJECTS.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-16 justify-center">
                    <Link
                        href="/projects"
                        className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-accent text-primary font-heading font-semibold rounded-lg hover-lift group"
                    >
                        View All Projects
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
