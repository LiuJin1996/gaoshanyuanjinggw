'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background - using div with gradient as fallback since we don't have actual video */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-background to-black">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'url(https://picsum.photos/seed/hero/1920/1080)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'contrast(1.1) saturate(0.9)',
          }}
        />
      </div>

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-display font-bold text-white mb-6"
        >
          用每一帧，
          <br />
          <span className="text-gradient-gold">讲述震撼人心的故事</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-subhead text-white/80 mb-10"
        >
          短剧影视 · 工业可视化 · AI 动画 · AR 交互
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/#cases"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-background font-semibold rounded-full hover:bg-accent-light hover:scale-105 transition-all duration-300"
          >
            探索作品
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 hover:border-white/50 hover:scale-105 transition-all duration-300"
          >
            联系我们
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 text-white/50"
        >
          <span className="text-xs tracking-widest uppercase">向下滚动</span>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  )
}
