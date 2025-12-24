"use client"

import { Mail, MapPin } from "lucide-react"
import { useReveal } from "@/hooks/use-reveal"
import { useState, type FormEvent } from "react"
import { MagneticButton } from "@/components/magnetic-button"
import { InfiniteMarquee } from "@/components/infinite-marquee"

export function ContactSection() {
  const { ref, isVisible } = useReveal(0.3)
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    project: "",
    services: [] as string[],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const greetings = ["Hello", "Ciao", "Oté", "नमस्ते", "你好", "Guten Tag", "Bonjour", "Hola", "こんにちは"]

  const serviceOptions = [
    "Strategic Business Development",
    "Digital Platform Development",
    "Brand & Growth Strategy",
    "Business Intelligence & Analytics",
    "Market Entry & Expansion",
    "Innovation Consulting",
  ]

  const handleCheckboxChange = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!formData.firstName || !formData.email || !formData.project) {
      return
    }

    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitSuccess(true)
    setFormData({ firstName: "", email: "", project: "", services: [] })
    setTimeout(() => setSubmitSuccess(false), 5000)
  }

  return (
    <section
      ref={ref}
      className="flex h-screen w-screen shrink-0 snap-start flex-col justify-center px-4 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="mb-8 overflow-hidden md:mb-12 opacity-40">
        <InfiniteMarquee
          items={greetings}
          speed={50}
          direction="left"
          className="py-3 font-sans text-5xl font-bold text-foreground md:py-4 md:text-5xl lg:text-6xl"
        />
        <InfiniteMarquee
          items={greetings}
          speed={50}
          direction="right"
          className="py-3 font-sans text-5xl font-bold text-foreground md:py-4 md:text-5xl lg:text-6xl"
        />

      </div>

      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16 lg:gap-24">
          <div className="flex flex-col justify-center">
            <div
              className={`mb-6 transition-all duration-700 md:mb-8 ${
                isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
              }`}
            >
              <h2 className="mb-3 font-sans text-3xl font-light leading-tight text-foreground md:text-4xl lg:text-5xl">
                <span className="relative">
                  Good morning!
                  <span className="absolute bottom-0 left-0 h-2 w-full bg-accent/30" />
                </span>
              </h2>
              <p className="text-pretty font-mono text-sm leading-relaxed text-foreground/80 md:text-base">
                Every business is unique, each with distinct growth trajectories and strategic needs. Ready to scale?
                Stratigo Collectives at your service...
              </p>
            </div>

            <div
              className={`space-y-4 transition-all duration-700 md:space-y-6 ${
                isVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <a
                href="mailto:hello@stratigocollectives.com"
                className="group block transition-colors hover:text-foreground/70"
              >
                <div className="mb-1 flex items-center gap-2">
                  <Mail className="h-3 w-3 text-foreground/60" />
                  <span className="font-mono text-xs text-foreground/60">Email</span>
                </div>
                <p className="text-base text-foreground md:text-lg">hello@stratigocollectives.com</p>
              </a>

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <MapPin className="h-3 w-3 text-foreground/60" />
                  <span className="font-mono text-xs text-foreground/60">Location</span>
                </div>
                <p className="text-base text-foreground md:text-lg">Global</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
              <div
                className={`transition-all duration-700 ${
                  isVisible ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0"
                }`}
                style={{ transitionDelay: "200ms" }}
              >
                <h3 className="mb-4 font-mono text-sm font-medium text-foreground/90">What do you need today?</h3>
                <p className="mb-3 font-mono text-xs text-foreground/70">I want...</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {serviceOptions.map((service) => (
                    <label key={service} className="flex items-start gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={formData.services.includes(service)}
                        onChange={() => handleCheckboxChange(service)}
                        className="mt-0.5 h-4 w-4 cursor-pointer rounded border-foreground/30 bg-transparent text-primary focus:ring-1 focus:ring-primary"
                      />
                      <span className="font-mono text-xs text-foreground/80 transition-colors group-hover:text-foreground">
                        {service}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div
                className={`transition-all duration-700 ${
                  isVisible ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0"
                }`}
                style={{ transitionDelay: "350ms" }}
              >
                <label className="mb-1 block font-mono text-xs text-foreground/60 md:mb-2">
                  First name <span className="text-destructive">(Need)</span>
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                  className="w-full border-b border-foreground/30 bg-transparent py-1.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-foreground/50 focus:outline-none md:py-2 md:text-base"
                  placeholder="Your first name"
                />
              </div>

              <div
                className={`transition-all duration-700 ${
                  isVisible ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0"
                }`}
                style={{ transitionDelay: "450ms" }}
              >
                <label className="mb-1 block font-mono text-xs text-foreground/60 md:mb-2">
                  E-mail <span className="text-destructive">(Need)</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="w-full border-b border-foreground/30 bg-transparent py-1.5 text-sm text-foreground placeholder:text-foreground/40 focus:border-foreground/50 focus:outline-none md:py-2 md:text-base"
                  placeholder="your@email.com"
                />
              </div>

              <div
                className={`transition-all duration-700 ${
                  isVisible ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0"
                }`}
                style={{ transitionDelay: "550ms" }}
              >
                <label className="mb-1 block font-mono text-xs text-foreground/60 md:mb-2">
                  Describe your project <span className="text-destructive">(Need)</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.project}
                  onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                  required
                  className="w-full border border-foreground/30 bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-foreground/40 focus:border-foreground/50 focus:outline-none md:text-base"
                  placeholder="Tell us about your business goals and challenges..."
                />
              </div>

              <div
                className={`transition-all duration-700 ${
                  isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                }`}
                style={{ transitionDelay: "650ms" }}
              >
                <MagneticButton
                  variant="primary"
                  size="lg"
                  className="w-full disabled:opacity-50"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "SENDING..." : "START THE DISCUSSION"}
                </MagneticButton>
                {submitSuccess && (
                  <p className="mt-3 text-center font-mono text-sm text-foreground/80">
                    Thank you! We'll be in touch soon.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
