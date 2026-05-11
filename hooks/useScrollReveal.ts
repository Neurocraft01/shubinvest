'use client'

import { useEffect, useRef } from 'react'

export function useScrollReveal(className = 'reveal') {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const elements = document.querySelectorAll(`.${className}`)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [className])

  return ref
}
