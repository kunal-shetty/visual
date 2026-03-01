'use client'

import { motion } from 'framer-motion'
import { features } from '@/lib/data'

export default function Features() {
  return (
    <section id="features" className="py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        {features.map((f) => (
          <motion.div
            key={f.title}
            whileHover={{ y: -6 }}
            className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]"
          >
            <f.icon className="w-6 h-6 text-[#00d9ff]" />
            <h3 className="mt-4 font-bold">{f.title}</h3>
            <p className="text-[#777] mt-2 text-sm">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}