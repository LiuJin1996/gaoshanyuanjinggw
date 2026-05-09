'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { newsItems } from '@/lib/data'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from './animated-section'
import Link from 'next/link'

const categories = [
  { key: 'all', label: '全部' },
  { key: 'company', label: '公司新闻' },
  { key: 'industry', label: '行业资讯' },
  { key: 'project', label: '项目进展' },
] as const

export function NewsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filteredNews =
    activeCategory === 'all'
      ? newsItems
      : newsItems.filter((n) => n.category === activeCategory)

  return (
    <section id="news" className="relative bg-background py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-headline font-bold text-white mb-4">新闻动态</h2>
          <p className="text-white/60">了解高山远景的最新动态与行业洞察</p>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection className="flex justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.key
                  ? 'bg-accent text-background'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </AnimatedSection>

        {/* News Grid */}
        <AnimatedStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
          {filteredNews.map((item) => (
            <AnimatedItem key={item.id}>
              <Link href={`/news/${item.id}/`}>
                <motion.article
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-muted/30 rounded-2xl overflow-hidden border border-white/5 hover:border-accent/30 transition-colors duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover image-cinematic group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-background/80 backdrop-blur-sm text-accent text-xs font-medium rounded-full">
                        {item.categoryLabel}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-white/40 text-sm mb-3">
                      {new Date(item.date).toLocaleDateString('zh-CN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-accent transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed line-clamp-2 mb-4">
                      {item.excerpt}
                    </p>
                    <div className="flex items-center gap-1 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>阅读全文</span>
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </motion.article>
              </Link>
            </AnimatedItem>
          ))}
        </AnimatedStagger>
      </div>
    </section>
  )
}
