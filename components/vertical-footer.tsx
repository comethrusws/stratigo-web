"use client"

import { useReveal } from "@/hooks/use-reveal"
import { motion } from "framer-motion"
import { MagneticButton } from "@/components/magnetic-button"
import { ArrowUpRight } from "lucide-react"

export function VerticalFooter() {
  const { ref, isVisible } = useReveal()
  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  }

  const headlineVariants = {
    hidden: { opacity: 0, y: 80 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  }

  return (
    <footer
      ref={ref}
      className="relative flex min-h-screen w-screen shrink-0 flex-col justify-between px-6 py-16 md:px-12 md:py-24"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="flex flex-col gap-12"
      >
        {/* Main CTA */}
        <motion.div variants={headlineVariants} className="space-y-6">
          <h2 className="font-sans text-6xl font-light leading-[0.95] tracking-tight text-foreground md:text-7xl lg:text-8xl xl:text-9xl">
            <span className="text-balance">
              Let's build
              <br />
              something
              <br />
              <span className="italic">extraordinary</span>
            </span>
          </h2>
          <div className="flex items-center gap-4">
            <MagneticButton size="lg" variant="primary">
              Start a Project
            </MagneticButton>
            <span className="font-mono text-sm text-foreground/60">— We're ready when you are</span>
          </div>
        </motion.div>

        {/* Contact Grid */}
        <motion.div
          variants={containerVariants}
          className="grid gap-8 border-t border-foreground/10 pt-12 md:grid-cols-3 md:gap-12"
        >
          <motion.div variants={itemVariants}>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground/50">Get in Touch</h3>
            <a
              href="mailto:hello@stratigocollectives.com"
              className="group inline-flex items-center gap-2 font-sans text-xl text-foreground transition-colors hover:text-foreground/80 md:text-2xl"
            >
              hello@stratigocollectives.com
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <p className="mt-2 font-mono text-sm text-foreground/60">+1 (555) 123-4567</p>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground/50">Follow</h3>
            <ul className="space-y-2">
              {[
                { name: "LinkedIn", url: "#" },
                { name: "Twitter", url: "#" },
                { name: "Instagram", url: "#" },
                { name: "Dribbble", url: "#" },
              ].map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    className="group inline-flex items-center gap-2 font-sans text-lg text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {social.name}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground/50">Navigate</h3>
            <ul className="space-y-2">
              {["Home", "Work", "Services", "About", "Contact"].map((item) => (
                <li key={item}>
                  <button className="font-sans text-lg text-foreground/80 transition-colors hover:text-foreground">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Bar */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="flex flex-col items-start justify-between gap-4 border-t border-foreground/10 pt-8 md:flex-row md:items-center"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-foreground/15 backdrop-blur-md">
            <img src="/stratigo-logo.webp" alt="Stratigo Collectives" className="h-7 w-7 object-contain" />
          </div>
          <div>
            <p className="font-sans text-sm font-semibold text-foreground">Stratigo Collectives</p>
            <p className="font-mono text-xs text-foreground/50">Business Development Studio</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
          <div className="flex gap-6 font-mono text-xs text-foreground/50">
            <a href="#" className="transition-colors hover:text-foreground/70">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-foreground/70">
              Terms of Service
            </a>
          </div>
          <p className="font-mono text-xs text-foreground/50">
            © {currentYear} Stratigo Collectives. All rights reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  )
}
