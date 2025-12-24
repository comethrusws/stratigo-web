"use client"

import { Mail, MapPin } from "lucide-react"
import { useReveal } from "@/hooks/use-reveal"
import { useState, type FormEvent, useEffect } from "react"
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
  const [greeting, setGreeting] = useState("")
  const [displayedGreeting, setDisplayedGreeting] = useState("")

  useEffect(() => {
    const hour = new Date().getHours()
    let text = "Good evening!"
    if (hour >= 5 && hour < 12) text = "Good morning!"
    else if (hour >= 12 && hour < 18) text = "Good afternoon!"

    setGreeting(text)
  }, [])

  useEffect(() => {
    if (isVisible && greeting) {
      let i = 0
      const timer = setInterval(() => {
        if (i <= greeting.length) {
          setDisplayedGreeting(greeting.slice(0, i))
          i++
        } else {
          clearInterval(timer)
        }
      }, 100)
      return () => clearInterval(timer)
    }
  }, [isVisible, greeting])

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
      className="relative flex h-screen w-screen shrink-0 snap-start flex-col justify-center overflow-hidden px-4 pt-20 md:px-12 md:pt-0 lg:px-16"
    >
      <div className="absolute left-0 top-1/4 -z-10 w-full opacity-40 mix-blend-overlay">
        <InfiniteMarquee
          items={greetings}
          speed={50}
          direction="left"
          className="py-3 font-sans text-5xl font-bold text-foreground md:py-0 md:text-5xl lg:text-6xl"
        />
        <InfiniteMarquee
          items={greetings}
          speed={50}
          direction="right"
          className="py-3 font-sans text-5xl font-bold text-foreground md:py-0 md:text-5xl lg:text-6xl"
        />
      </div>

      <div className="mx-auto w-full max-w-7xl">
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16 lg:gap-24">
          <div className="flex flex-col justify-center">
            <div
              className={`mb-6 transition-all duration-700 md:mb-8 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
                }`}
            >
              <h2 className="mb-3 h-12 font-sans text-3xl font-light leading-tight text-foreground md:text-4xl lg:text-5xl">
                <span className="relative">
                  {displayedGreeting}
                  <span className="animate-pulse">|</span>
                  <span className="absolute bottom-0 left-0 h-2 w-full bg-accent/30" />
                </span>
              </h2>
              <p className="text-pretty font-mono text-sm leading-relaxed text-foreground/80 md:text-base">
                Every business is unique, each with distinct growth trajectories and strategic needs. Ready to scale?
                Stratigo Collectives at your service...
              </p>
            </div>

            <div
              className={`space-y-4 transition-all duration-700 md:space-y-6 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-16 opacity-0"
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
            <form
              onSubmit={handleSubmit}
              className={`space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all duration-700 md:p-8 lg:p-10 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-16 opacity-0"
                }`}
              style={{ transitionDelay: "200ms" }}
            >
              <div>
                <h3 className="mb-2 font-sans text-xl font-medium text-foreground">What do you need today?</h3>
                <p className="mb-6 font-mono text-xs text-foreground/60">Select all that apply</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {serviceOptions.map((service) => (
                    <label
                      key={service}
                      className={`group flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-all hover:bg-white/5 ${formData.services.includes(service)
                        ? "border-primary/50 bg-primary/5"
                        : "border-white/10 bg-transparent"
                        }`}
                    >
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

              <div className="space-y-4">
                <div className="group relative">
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                    className="peer w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-transparent focus:border-primary/50 focus:bg-white/10"
                    placeholder="Name"
                    id="name"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-3 text-xs text-foreground/50 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-primary"
                  >
                    First name <span className="text-destructive">*</span>
                  </label>
                </div>

                <div className="group relative">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="peer w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-transparent focus:border-primary/50 focus:bg-white/10"
                    placeholder="Email"
                    id="email"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-3 text-xs text-foreground/50 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-primary"
                  >
                    E-mail <span className="text-destructive">*</span>
                  </label>
                </div>

                <div className="group relative">
                  <textarea
                    rows={4}
                    value={formData.project}
                    onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                    required
                    className="peer w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground outline-none transition-all placeholder:text-transparent focus:border-primary/50 focus:bg-white/10"
                    placeholder="Project"
                    id="project"
                  />
                  <label
                    htmlFor="project"
                    className="absolute left-4 top-3 text-xs text-foreground/50 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-primary"
                  >
                    Describe your project <span className="text-destructive">*</span>
                  </label>
                </div>
              </div>

              <div className="pt-2">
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
