"use client"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-20 border-t border-foreground/10 bg-background/50 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 py-8 md:px-12 md:py-12">
        <div className="grid gap-8 md:grid-cols-3 md:gap-12">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg bg-foreground/15">
                <img src="/stratigo-logo.webp" alt="Stratigo Collectives" className="h-7 w-7 object-contain" />
              </div>
              <span className="font-sans text-lg font-semibold tracking-tight text-foreground">
                Stratigo Collectives
              </span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/70">
              A business development studio engineering growth through strategic solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground/50">Quick Links</h3>
            <ul className="space-y-2">
              {["Home", "Work", "Services", "About", "Contact"].map((item) => (
                <li key={item}>
                  <button className="text-sm text-foreground/70 transition-colors hover:text-foreground">{item}</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-foreground/50">Get in Touch</h3>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>hello@stratigocollectives.com</li>
              <li>+1 (555) 123-4567</li>
              <li className="pt-2">
                <div className="flex gap-4">
                  <a href="#" className="transition-colors hover:text-foreground">
                    LinkedIn
                  </a>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Twitter
                  </a>
                  <a href="#" className="transition-colors hover:text-foreground">
                    Instagram
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-foreground/10 pt-8 md:mt-12 md:pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="font-mono text-xs text-foreground/50">
              © {currentYear} Stratigo Collectives. All rights reserved.
            </p>
            <div className="flex gap-6 font-mono text-xs text-foreground/50">
              <a href="#" className="transition-colors hover:text-foreground/70">
                Privacy Policy
              </a>
              <a href="#" className="transition-colors hover:text-foreground/70">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
