'use client'

import { pricingPlans } from '@/lib/data'

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`p-8 rounded-2xl border ${
              plan.highlight
                ? 'border-[#00d9ff] bg-[#00d9ff]/5'
                : 'border-white/10 bg-white/[0.02]'
            }`}
          >
            <h3 className="text-xl font-bold">{plan.name}</h3>
            <p className="text-3xl font-black mt-2">{plan.price}</p>

            <ul className="mt-6 space-y-2 text-sm text-[#aaa]">
              {plan.features.map((feat) => (
                <li key={feat}>✓ {feat}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}