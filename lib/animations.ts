// Animation preset configurations for Framer Motion

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
  transition: { duration: 0.4, ease: 'easeOut' },
}

export const fadeInDown = {
  initial: { opacity: 0, y: -30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 30 },
  transition: { duration: 0.4, ease: 'easeOut' },
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
  transition: { duration: 0.4, ease: 'easeOut' },
}

export const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 30 },
  transition: { duration: 0.4, ease: 'easeOut' },
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
  transition: { duration: 0.3, ease: 'easeOut' },
}

export const slideInFromLeft = {
  initial: { opacity: 0, x: -100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 },
  transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
}

export const slideInFromRight = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 100 },
  transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
}

export const slideInFromTop = {
  initial: { opacity: 0, y: -100 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -100 },
  transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
}

export const slideInFromBottom = {
  initial: { opacity: 0, y: 100 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 100 },
  transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
}

export const popIn = {
  initial: { opacity: 0, scale: 0 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0 },
  transition: {
    type: 'spring',
    stiffness: 300,
    damping: 20,
    duration: 0.4,
  },
}

export const bounceIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: {
    type: 'spring',
    stiffness: 400,
    damping: 15,
    mass: 1,
  },
}

export const spin = {
  animate: { rotate: 360 },
  transition: { duration: 2, repeat: Infinity, ease: 'linear' },
}

export const pulse = {
  animate: { scale: [1, 1.05, 1] },
  transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
}

export const shimmer = {
  animate: { backgroundPosition: ['200% 0', '-200% 0'] },
  transition: { duration: 3, repeat: Infinity, ease: 'linear' },
}

export const float = {
  animate: { y: [0, -10, 0] },
  transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
}

export const glow = {
  animate: { boxShadow: ['0 0 0 0 rgba(236, 72, 153, 0.7)', '0 0 0 10px rgba(236, 72, 153, 0)'] },
  transition: { duration: 2, repeat: Infinity, ease: 'easeOut' },
}

export const hoverLift = {
  whileHover: { y: -4 },
  whileTap: { scale: 0.95 },
  transition: { type: 'spring', stiffness: 300, damping: 20 },
}

export const hoverGlow = {
  whileHover: { boxShadow: '0 0 20px rgba(236, 72, 153, 0.5)' },
  transition: { duration: 0.3 },
}

export const staggerContainer = {
  initial: 'hidden',
  animate: 'visible',
  variants: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0,
      },
    },
  },
}

export const staggerItem = {
  variants: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  transition: { duration: 0.4, ease: 'easeOut' },
}

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4, ease: 'easeInOut' },
}

export const modalEnter = {
  initial: { opacity: 0, scale: 0.9, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.9, y: 20 },
  transition: {
    type: 'spring',
    stiffness: 300,
    damping: 30,
  },
}

// Hover animations
export const buttonHover = {
  whileHover: { scale: 1.05, y: -2 },
  whileTap: { scale: 0.98 },
  transition: { type: 'spring', stiffness: 400, damping: 25 },
}

export const cardHover = {
  whileHover: { y: -8, boxShadow: '0 16px 40px rgba(236, 72, 153, 0.2)' },
  whileTap: { scale: 0.98 },
  transition: { type: 'spring', stiffness: 300, damping: 25 },
}

export const linkHover = {
  whileHover: { x: 4 },
  transition: { duration: 0.2 },
}

// Spring presets
export const springSmooth = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
}

export const springBouncy = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 15,
}

export const springSnappy = {
  type: 'spring' as const,
  stiffness: 500,
  damping: 20,
}

// Easing presets
export const easeOutQuad = [0.25, 0.46, 0.45, 0.94]
export const easeOutCubic = [0.215, 0.61, 0.355, 1]
export const easeOutQuart = [0.165, 0.84, 0.44, 1]
export const easeOutQuint = [0.23, 1, 0.32, 1]
export const easeOutCirc = [0.075, 0.82, 0.165, 1]
export const easeOutExpo = [0.19, 1, 0.22, 1]
export const easeOutBack = [0.175, 0.885, 0.32, 1.275]

// Container and item combinations for staggered lists
export const listContainer = {
  initial: 'hidden',
  animate: 'visible',
  variants: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0,
      },
    },
  },
}

export const listItem = {
  variants: {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  },
  transition: { duration: 0.3, ease: 'easeOut' },
}
