import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Duration } from '@/types'

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))

export const durationToSlides = (duration: Duration): number => Math.round(duration * 1.2)

export const slideCountLabel = (duration: Duration) =>
  `${durationToSlides(duration)} slides · ${duration} min`

export const templateConfig = {
  minimal: { label: 'Minimal', desc: 'Clean serif, white bg', emoji: '○' },
  corporate: { label: 'Corporate', desc: 'Navy, professional', emoji: '▣' },
  gradient: { label: 'Gradient', desc: 'Purple→Pink vibrant', emoji: '◈' },
  glass: { label: 'Glass', desc: 'Dark glass morphism', emoji: '◫' },
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
