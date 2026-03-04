'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface FloatingParticlesProps {
  count?: number
  speed?: number
  colors?: string[]
  intensity?: 'low' | 'medium' | 'high'
}

export function FloatingParticles({
  count = 20,
  speed = 1,
  colors = ['#ec4899', '#a855f7', '#fb923c', '#f472b6'],
  intensity = 'medium',
}: FloatingParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    container.innerHTML = ''

    // Adjust based on intensity
    const opacityRange = intensity === 'high' ? [0.3, 0.8] : intensity === 'medium' ? [0.15, 0.5] : [0.05, 0.2]
    const sizeRange = intensity === 'high' ? [4, 12] : intensity === 'medium' ? [3, 8] : [2, 5]

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div')
      const size = Math.random() * (sizeRange[1] - sizeRange[0]) + sizeRange[0]
      const x = Math.random() * 100
      const y = Math.random() * 100
      const duration = Math.random() * 8 + 12
      const delay = Math.random() * 3

      const color = colors[Math.floor(Math.random() * colors.length)]
      const opacity = Math.random() * (opacityRange[1] - opacityRange[0]) + opacityRange[0]

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        left: ${x}%;
        top: ${y}%;
        opacity: ${opacity};
        box-shadow: 0 0 ${size * 1.5}px ${color};
        filter: blur(0.5px);
      `

      container.appendChild(particle)

      // Floating animation
      gsap.to(particle, {
        y: -window.innerHeight - 100,
        x: (Math.random() - 0.5) * 200,
        opacity: 0,
        duration: duration / speed,
        delay,
        repeat: -1,
        ease: 'none',
      })

      // Optional wobble
      if (intensity !== 'low') {
        gsap.to(particle, {
          x: `+=${Math.random() * 40 - 20}`,
          y: `+=${Math.random() * 20 - 10}`,
          duration: Math.random() * 4 + 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }
  }, [count, speed, colors, intensity])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ perspective: '1000px' }}
    />
  )
}
