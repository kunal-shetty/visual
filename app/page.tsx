'use client'

import { useEffect } from 'react'
import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import Features from '@/components/sections/Features'
import Pricing from '@/components/sections/Pricing'
import Footer from '@/components/layout/Footer'

export default function Page() {
  useEffect(() => {
    // Custom cursor
    const dot = document.createElement('div')
    dot.className = 'custom-cursor'
    const ring = document.createElement('div')
    ring.className = 'custom-cursor-ring'
    document.body.appendChild(dot)
    document.body.appendChild(ring)

    let ringX = 0, ringY = 0, rafId: number

    const onMove = (e: MouseEvent) => {
      const x = e.clientX, y = e.clientY
      dot.style.transform = `translate(${x - 5}px, ${y - 5}px)`
      ringX += (x - 18 - ringX) * 0.12
      ringY += (y - 18 - ringY) * 0.12
    }

    const animateRing = () => {
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`
      rafId = requestAnimationFrame(animateRing)
    }

    const onEnter = () => { dot.classList.add('hover-state'); ring.classList.add('hover-state') }
    const onLeave = () => { dot.classList.remove('hover-state'); ring.classList.remove('hover-state') }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })
    rafId = requestAnimationFrame(animateRing)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
      dot.remove()
      ring.remove()
    }
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: 'var(--background)' }}>
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      <Footer />
    </div>
  )
}