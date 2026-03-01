import {
  Brain,
  Image as ImageIcon,
  Zap,
  BarChart3,
  Layers,
  Download,
  Sparkles,
} from 'lucide-react'

export const features = [
  { icon: Brain, title: 'Multi-Stage AI Pipeline', desc: '5-stage system: prompt enhancement, content generation, image planning, UI composition, and quality review.', color: 'from-[#00d9ff]/20 to-[#00d9ff]/5' },
  { icon: ImageIcon, title: 'AI Image Generation', desc: 'Automatically generates relevant, high-quality images for each slide with perfect placement and styling.', color: 'from-[#c644ff]/20 to-[#c644ff]/5' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Generate complete presentations in under 60 seconds with optimized streaming and progressive rendering.', color: 'from-[#ffd700]/20 to-[#ffd700]/5' },
  { icon: BarChart3, title: 'Smart Animations', desc: 'Automatic animations and smooth transitions.', color: 'from-[#00ff88]/20 to-[#00ff88]/5' },
  { icon: Layers, title: 'Multiple Themes', desc: 'Professional themes with full colour customisation.', color: 'from-[#ff6b6b]/20 to-[#ff6b6b]/5' },
  { icon: Download, title: 'Easy Export', desc: 'Download as self-contained HTML.', color: 'from-[#00d9ff]/20 to-[#00d9ff]/5' },
]

export const steps = [
  { n: '01', title: 'Describe Your Topic', desc: 'Type your topic or outline.', icon: Sparkles },
  { n: '02', title: 'Choose Your Style', desc: 'Select theme and audience.', icon: Layers },
  { n: '03', title: 'AI Pipeline Runs', desc: 'Specialised agents generate slides.', icon: Brain },
  { n: '04', title: 'Review & Export', desc: 'Download or share.', icon: Download },
]

export const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    features: ['5 presentations/month', 'Basic themes', 'HTML export'],
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: '/mo',
    features: ['Unlimited presentations', 'PDF export', 'Priority support'],
    highlight: true,
  },
]