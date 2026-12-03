"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function ScrollReveal({ children }: { children: ReactNode }) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return
    }

    if (element.getBoundingClientRect().top <= window.innerHeight) {
      return
    }

    element.dataset.scrollReveal = "pending"
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        delete element.dataset.scrollReveal
        observer.disconnect()
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={elementRef} className="scroll-reveal">
      {children}
    </div>
  )
}
