'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import Link from 'next/link'

export default function MagneticButton({
  children,
  className,
  href,
}: {
  children: React.ReactNode
  className: string
  href?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(ref.current, { x: x * 0.25, y: y * 0.25, duration: 0.3 })
  }

  const handleMouseLeave = () => {
    if (!ref.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5 })
  }

  const content = (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </div>
  )

  if (href) return <Link href={href}>{content}</Link>
  return content
}