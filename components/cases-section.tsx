'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronUp, ChevronDown } from 'lucide-react'
import { cases } from '@/lib/data'
import type { Case } from '@/lib/data'
import Link from 'next/link'

const categories = [
  { key: 'all', label: '全部' },
  { key: 'short-drama', label: '短剧影视' },
  { key: 'industrial-viz', label: '工业可视化' },
  { key: 'ai-animation', label: 'AI 动画' },
  { key: 'ar-interactive', label: 'AR 交互' },
] as const

export function CasesSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)

  const filteredCases =
    activeCategory === 'all'
      ? cases
      : cases.filter((c) => c.category === activeCategory)

  const currentCase: Case | undefined = filteredCases[currentIndex]

  useEffect(() => {
    setCurrentIndex(0)
  }, [activeCategory])

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % filteredCases.length)
  }, [filteredCases.length])

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + filteredCases.length) % filteredCases.length)
  }, [filteredCases.length])

  // Wheel scroll to change case
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let accumulatedDelta = 0
    const threshold = 100

    const handleWheel = (e: WheelEvent) => {
      if (!container.matches(':hover')) return
      e.preventDefault()
      accumulatedDelta += e.deltaY

      if (accumulatedDelta > threshold) {
        goToNext()
        accumulatedDelta = 0
      } else if (accumulatedDelta < -threshold) {
        goToPrev()
        accumulatedDelta = 0
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [goToNext, goToPrev])

  return (
    <section id="cases" className="relative bg-background">
      {/* Category Tabs */}
      <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-white/5">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.key
                    ? 'bg-accent text-background'
                    : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Case Showcase */}
      <div ref={containerRef} className="relative h-[calc(100vh-80px)] overflow-hidden group">
        <AnimatePresence mode="wait">
          {currentCase && (
            <motion.div
              key={currentCase.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              {/* Background Image */}
              <motion.div
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <div
                  className="absolute inset-0 image-cinematic"
                  style={{
                    backgroundImage: `url(${currentCase.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div className="absolute inset-0 bg-black/50" />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.3) 100%)',
                  }}
                />
              </motion.div>

              {/* Content */}
              <div className="absolute inset-0 flex items-end">
                <div className="w-full px-[10%] pb-20">
                  <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-2xl"
                  >
                    <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full mb-4">
                      {currentCase.categoryLabel}
                    </span>
                    <h2 className="text-headline font-bold text-white mb-3">
                      {currentCase.title}
                    </h2>
                    <p className="text-lg text-white/80 mb-2">{currentCase.subtitle}</p>
                    <p className="text-white/60 mb-6 max-w-lg">{currentCase.description}</p>
                    <Link
                      href={`/cases/${currentCase.id}/`}
                      className="inline-flex items-center gap-2 text-accent font-medium group/link"
                    >
                      <span className="link-underline">查看详情</span>
                      <ArrowRight
                        size={18}
                        className="transform group-hover/link:translate-x-1 transition-transform"
                      />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Indicator */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
          {filteredCases.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'h-8 bg-accent'
                  : 'h-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to case ${index + 1}`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="absolute right-8 bottom-20 z-20 flex flex-col gap-2">
          <button
            onClick={goToPrev}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Previous case"
          >
            <ChevronUp size={20} />
          </button>
          <button
            onClick={goToNext}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            aria-label="Next case"
          >
            <ChevronDown size={20} />
          </button>
        </div>
      </div>
    </section>
  )
}
