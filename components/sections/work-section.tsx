"use client"

import { useReveal } from "@/hooks/use-reveal"
import { InfiniteMarquee } from "@/components/infinite-marquee"

export function WorkSection() {
  const { ref, isVisible } = useReveal(0.3)

  const topMarqueeItems = [
    "Digital strategy",
    "Design",
    "Marketing",
    "Business Intelligence",
    "Growth Engineering",
    "Brand Strategy",
  ]

  const bottomMarqueeItems = [
    "Digital Agency",
    "Audit & Consulting",
    "Web application",
    "Internet",
    "Product Development",
    "Innovation Labs",
  ]

  return (
    <section
      ref={ref}
      className="relative flex h-screen w-screen shrink-0 snap-start flex-col justify-center px-6 pt-10 md:px-12 md:pt-0 lg:px-16"
    >

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-12 space-y-6 overflow-hidden md:mb-20"></div>

        <div className="mb-12 transition-all duration-700 md:mb-16">
          <h2 className="mb-2 font-sans text-5xl font-light tracking-tight text-foreground md:text-6xl lg:text-7xl">
            Featured
          </h2>
          <p className="font-mono text-sm text-foreground/60 md:text-base">/ Client success stories</p>
        </div>

        <div className="space-y-6 md:space-y-8">
          {[
            {
              number: "01",
              title: "E-Commerce Transformation",
              category: "Full-Stack Development",
              year: "2024",
              direction: "left",
            },
            {
              number: "02",
              title: "SaaS Platform Launch",
              category: "Product Development",
              year: "2024",
              direction: "right",
            },
            {
              number: "03",
              title: "Enterprise Portal Redesign",
              category: "Digital Strategy",
              year: "2023",
              direction: "left",
            },
          ].map((project, i) => (
            <ProjectCard key={i} project={project} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute mt-108 left-0 right-0 top-1/2 -translate-y-1/2 space-y-3 overflow-hidden opacity-30">
        <InfiniteMarquee
          items={topMarqueeItems}
          speed={30}
          direction="left"
          className="font-sans text-2xl font-medium text-foreground md:text-3xl lg:text-4xl"
        />
        <InfiniteMarquee
          items={bottomMarqueeItems}
          speed={35}
          direction="right"
          className="font-sans text-2xl font-medium text-foreground md:text-3xl lg:text-4xl"
        />
      </div>

    </section>
  )
}

function ProjectCard({
  project,
  index,
  isVisible,
}: {
  project: { number: string; title: string; category: string; year: string; direction: string }
  index: number
  isVisible: boolean
}) {
  const getRevealClass = () => {
    if (!isVisible) {
      return project.direction === "left" ? "-translate-x-16 opacity-0" : "translate-x-16 opacity-0"
    }
    return "translate-x-0 opacity-100"
  }

  return (
    <div
      className={`group flex items-center justify-between border-b border-foreground/10 py-6 transition-all duration-700 hover:border-foreground/20 md:py-8 ${getRevealClass()}`}
      style={{
        transitionDelay: `${index * 150}ms`,
        marginLeft: index % 2 === 0 ? "0" : "auto",
        maxWidth: index % 2 === 0 ? "85%" : "90%",
      }}
    >
      <div className="flex items-baseline gap-4 md:gap-8">
        <span className="font-mono text-sm text-foreground/30 transition-colors group-hover:text-foreground/50 md:text-base">
          {project.number}
        </span>
        <div>
          <h3 className="mb-1 font-sans text-2xl font-light text-foreground transition-transform duration-300 group-hover:translate-x-2 md:text-3xl lg:text-4xl">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-foreground/50 md:text-sm">{project.category}</p>
        </div>
      </div>
      <span className="font-mono text-xs text-foreground/30 md:text-sm">{project.year}</span>
    </div>
  )
}
