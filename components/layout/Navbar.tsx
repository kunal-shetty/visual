'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import MagneticButton from '@/components/ui/MagneticButton'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 w-full z-50 border-b border-white/5 backdrop-blur-xl bg-[#0a0a0a]/70"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#00d9ff] rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-black" />
          </div>
          <span className="font-bold text-lg">PresentAI</span>
        </Link>

        <MagneticButton
          href="/dashboard/new"
          className="px-5 py-2 rounded-full bg-[#00d9ff] text-black text-sm font-semibold cursor-pointer"
        >
          Get Started
        </MagneticButton>
      </div>
    </motion.nav>
  )
}