'use client'
import { motion } from 'framer-motion'
import { BarChart, Bar, PieChart, Pie, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import type { Slide, Template } from '@/types'

interface Props { slide: Slide; template: Template; fullscreen?: boolean }

const templateStyles: Record<Template, { bg: string; text1: string; text2: string; accent: string; surface: string }> = {
  minimal: { bg: '#FFFFFF', text1: '#160D30', text2: '#4B3882', accent: '#7B2FFF', surface: '#F5F0FF' },
  corporate: { bg: '#1e3a5f', text1: '#FFFFFF', text2: '#93c5fd', accent: '#60A5FA', surface: 'rgba(255,255,255,0.1)' },
  gradient: { bg: 'linear-gradient(135deg, #7B2FFF 0%, #FF3DAA 100%)', text1: '#FFFFFF', text2: 'rgba(255,255,255,0.85)', accent: '#FFFFFF', surface: 'rgba(255,255,255,0.15)' },
  glass: { bg: 'linear-gradient(135deg, #0A0612 0%, #1C1535 100%)', text1: '#F0EAFF', text2: '#C4B3F0', accent: '#A855F7', surface: 'rgba(255,255,255,0.05)' },
}

const CHART_COLORS = ['#7B2FFF','#FF3DAA','#3B7BFF','#00C48C','#FF9800','#A855F7']

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }) }

export function SlideRenderer({ slide, template, fullscreen }: Props) {
  const s = templateStyles[template]
  const isGrad = template === 'gradient' || template === 'corporate' || template === 'glass'
  const serif = template === 'minimal' || template === 'gradient'

  return (
    <div className={`slide-canvas flex flex-col items-center justify-center relative overflow-hidden ${fullscreen ? 'rounded-none w-screen h-screen' : ''}`}
      style={{ background: s.bg, width: fullscreen ? '100vw' : '100%', height: fullscreen ? '100vh' : undefined, aspectRatio: fullscreen ? undefined : '16/9' }}>

      {/* Background decoration */}
      {template === 'gradient' && (
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #FF3DAA 0%, transparent 60%), radial-gradient(circle at 80% 20%, #3B7BFF 0%, transparent 60%)' }} />
      )}
      {template === 'glass' && (
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #A855F7 0%, transparent 70%)' }} />
      )}

      <div className={`relative z-10 w-full h-full flex flex-col justify-center px-12 py-10 ${fullscreen ? 'px-24 py-16' : ''}`}>
        {slide.type === 'title' && <TitleSlide slide={slide} s={s} serif={serif} fullscreen={fullscreen} />}
        {slide.type === 'content' && <ContentSlide slide={slide} s={s} serif={serif} fullscreen={fullscreen} />}
        {slide.type === 'quote' && <QuoteSlide slide={slide} s={s} serif={serif} />}
        {slide.type === 'chart' && <ChartSlide slide={slide} s={s} fullscreen={fullscreen} />}
        {slide.type === 'summary' && <SummarySlide slide={slide} s={s} serif={serif} fullscreen={fullscreen} />}
        {slide.type === 'image' && <ImageSlide slide={slide} s={s} serif={serif} />}
      </div>
    </div>
  )
}

function TitleSlide({ slide, s, serif, fullscreen }: any) {
  return (
    <div className="text-center max-w-4xl mx-auto">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6, ease: [0.34,1.56,0.64,1] }}
        className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6`}
        style={{ background: 'rgba(255,255,255,0.2)', color: s.accent }}>
        ✦ Presentation
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
        className={`${serif ? 'font-serif' : 'font-sans'} ${fullscreen ? 'text-6xl' : 'text-4xl'} font-bold leading-tight mb-6`}
        style={{ color: s.text1 }}>
        {slide.heading}
      </motion.h1>
      {slide.subheading && (
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
          className={`${fullscreen ? 'text-2xl' : 'text-lg'} opacity-80`} style={{ color: s.text2 }}>
          {slide.subheading}
        </motion.p>
      )}
    </div>
  )
}

function ContentSlide({ slide, s, serif, fullscreen }: any) {
  return (
    <div className="max-w-4xl w-full mx-auto">
      <motion.h2 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
        className={`${serif ? 'font-serif' : 'font-sans'} ${fullscreen ? 'text-4xl' : 'text-2xl'} font-bold mb-8`}
        style={{ color: s.text1, borderLeft: `4px solid ${s.accent}`, paddingLeft: '16px' }}>
        {slide.heading}
      </motion.h2>
      <div className="space-y-3">
        {slide.points?.map((point: string, i: number) => (
          <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" animate="visible"
            className="flex items-start gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
              style={{ background: s.accent, color: '#fff' }}>{i + 1}</span>
            <span className={`${fullscreen ? 'text-xl' : 'text-sm'}`} style={{ color: s.text2 }}>{point}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function QuoteSlide({ slide, s, serif }: any) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
        <span className="text-8xl leading-none opacity-30" style={{ color: s.accent }}>&ldquo;</span>
        <p className={`${serif ? 'font-serif' : 'font-sans'} text-2xl font-bold leading-relaxed -mt-8 mb-8`} style={{ color: s.text1 }}>
          {slide.quote}
        </p>
        {slide.author && <p className="text-sm font-medium opacity-70" style={{ color: s.text2 }}>— {slide.author}</p>}
      </motion.div>
    </div>
  )
}

function ChartSlide({ slide, s, fullscreen }: any) {
  const data = slide.chartData?.labels?.map((label: string, i: number) => ({
    name: label,
    value: slide.chartData.datasets?.[0]?.data?.[i] ?? 0,
  })) ?? []

  return (
    <div className="w-full max-w-4xl mx-auto">
      <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold mb-8" style={{ color: s.text1 }}>
        {slide.heading}
      </motion.h2>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} style={{ height: fullscreen ? 320 : 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          {slide.chartType === 'pie' ? (
            <PieChart><Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={fullscreen ? 120 : 80}>
              {data.map((_: any, i: number) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
            </Pie><Tooltip /></PieChart>
          ) : slide.chartType === 'line' ? (
            <LineChart data={data}><XAxis dataKey="name" stroke={s.text2} tick={{ fontSize: 11 }} /><YAxis stroke={s.text2} tick={{ fontSize: 11 }} />
              <Tooltip /><Line type="monotone" dataKey="value" stroke={s.accent} strokeWidth={2} dot={{ fill: s.accent }} /></LineChart>
          ) : (
            <BarChart data={data}><XAxis dataKey="name" stroke={s.text2} tick={{ fontSize: 11 }} /><YAxis stroke={s.text2} tick={{ fontSize: 11 }} />
              <Tooltip /><Bar dataKey="value" fill={s.accent} radius={[4,4,0,0]} /></BarChart>
          )}
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}

function SummarySlide({ slide, s, serif, fullscreen }: any) {
  return (
    <div className="max-w-4xl w-full mx-auto">
      <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className={`${serif ? 'font-serif' : 'font-sans'} ${fullscreen ? 'text-4xl' : 'text-2xl'} font-bold text-center mb-10`}
        style={{ color: s.text1 }}>
        {slide.heading || 'Key Takeaways'}
      </motion.h2>
      <div className="grid grid-cols-2 gap-3">
        {slide.points?.map((point: string, i: number) => (
          <motion.div key={i} custom={i} variants={fadeUp} initial="hidden" animate="visible"
            className="flex items-center gap-3 p-4 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <span className="text-lg">✦</span>
            <span className={`${fullscreen ? 'text-lg' : 'text-sm'} font-medium`} style={{ color: s.text2 }}>{point}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function ImageSlide({ slide, s, serif }: any) {
  return (
    <div className="text-center max-w-4xl mx-auto">
      <div className="w-full h-48 rounded-2xl mb-6 flex items-center justify-center opacity-30"
        style={{ background: 'rgba(255,255,255,0.1)', border: '2px dashed rgba(255,255,255,0.3)' }}>
        <span className="text-4xl">🖼</span>
      </div>
      {slide.heading && <h2 className={`${serif ? 'font-serif' : 'font-sans'} text-xl font-bold mb-3`} style={{ color: s.text1 }}>{slide.heading}</h2>}
      {slide.caption && <p className="text-sm opacity-70" style={{ color: s.text2 }}>{slide.caption}</p>}
    </div>
  )
}
