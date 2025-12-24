"use client"

import { useEffect, useRef } from "react"

interface InfiniteMarqueeProps {
  items: string[]
  speed?: number
  direction?: "left" | "right"
  className?: string
}

export function InfiniteMarquee({ items, speed = 50, direction = "left", className = "" }: InfiniteMarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)
  const positionRef = useRef(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const content = container.querySelector("[data-marquee-content]") as HTMLDivElement
    if (!content) return

    const animate = () => {
      if (!content) return

      const contentWidth = content.offsetWidth / 2
      const pixelsPerFrame = speed / 60

      if (direction === "left") {
        positionRef.current -= pixelsPerFrame
        if (positionRef.current <= -contentWidth) {
          positionRef.current = 0
        }
      } else {
        positionRef.current += pixelsPerFrame
        if (positionRef.current >= 0) {
          positionRef.current = -contentWidth
        }
      }

      content.style.transform = `translateX(${positionRef.current}px)`
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [speed, direction])

  const text = items.join(".")

  return (
    <div ref={containerRef} className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div data-marquee-content className="inline-flex">
        <span className="inline-block px-2">{text}.</span>
        <span className="inline-block px-2">{text}.</span>
      </div>
    </div>
  )
}
