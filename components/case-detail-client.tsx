'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { cases } from '@/lib/data'
import type { Case } from '@/lib/data'
import Link from 'next/link'

interface CaseDetailClientProps {
  caseItem: Case
}

export function CaseDetailClient({ caseItem }: CaseDetailClientProps) {
  const relatedCases = caseItem.relatedIds
    .map((id) => cases.find((c) => c.id === id))
    .filter(Boolean) as Case[]

  const currentIndex = cases.findIndex((c) => c.id === caseItem.id)
  const nextCase = cases[(currentIndex + 1) % cases.length]

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="relative h-[70vh] overflow-hidden">
        <div
          className="absolute inset-0 image-cinematic"
          style={{
            backgroundImage: `url(${caseItem.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
          }}
        />

        <div className="absolute top-6 left-6 z-10">
          <Link
            href="/#cases"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm">返回案例</span>
          </Link>
        </div>

        <div className="absolute inset-0 flex items-end">
          <div className="w-full px-[10%] pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full mb-4">
                {caseItem.categoryLabel}
              </span>
              <h1 className="text-headline font-bold text-white mb-3">{caseItem.title}</h1>
              <p className="text-xl text-white/80">{caseItem.subtitle}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-20 space-y-20">
        {/* Project Background */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-8">项目背景</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-muted/30 border border-white/5">
              <h3 className="text-accent text-sm font-medium uppercase tracking-wider mb-3">客户需求</h3>
              <p className="text-white/70 text-sm leading-relaxed">{caseItem.clientNeed}</p>
            </div>
            <div className="p-6 rounded-xl bg-muted/30 border border-white/5">
              <h3 className="text-accent text-sm font-medium uppercase tracking-wider mb-3">行业痛点</h3>
              <p className="text-white/70 text-sm leading-relaxed">{caseItem.painPoint}</p>
            </div>
            <div className="p-6 rounded-xl bg-muted/30 border border-white/5">
              <h3 className="text-accent text-sm font-medium uppercase tracking-wider mb-3">项目目标</h3>
              <p className="text-white/70 text-sm leading-relaxed">{caseItem.goal}</p>
            </div>
          </div>
        </motion.section>

        {/* Process */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-8">制作过程</h2>
          <div className="space-y-8">
            {caseItem.process.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                  <span className="text-accent font-bold">{index + 1}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-white/60 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Result */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold text-white mb-8">最终效果</h2>
          <p className="text-white/70 leading-relaxed mb-8">{caseItem.result}</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            {caseItem.metrics.map((metric, i) => (
              <div key={i} className="text-center p-6 rounded-xl bg-muted/30 border border-white/5">
                <div className="text-3xl font-bold text-accent mb-1">{metric.value}</div>
                <div className="text-white/50 text-sm">{metric.label}</div>
              </div>
            ))}
          </div>

          <blockquote className="p-8 rounded-xl bg-white/5 border-l-4 border-accent">
            <p className="text-white/80 italic text-lg leading-relaxed mb-4">"{caseItem.testimonial}"</p>
            <cite className="text-white/40 text-sm not-italic">—— 客户评价</cite>
          </blockquote>
        </motion.section>
      </div>

      {/* Related Cases */}
      <section className="border-t border-white/5 py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <h2 className="text-xl font-bold text-white mb-8">相关案例</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {relatedCases.map((related) => (
              <Link key={related.id} href={`/cases/${related.id}/`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group relative h-48 rounded-xl overflow-hidden"
                >
                  <div
                    className="absolute inset-0 image-cinematic"
                    style={{
                      backgroundImage: `url(${related.image})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute inset-0 flex items-end p-6">
                    <div>
                      <span className="text-accent text-xs font-medium">{related.categoryLabel}</span>
                      <h3 className="text-white font-semibold">{related.title}</h3>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Next Case */}
          <Link href={`/cases/${nextCase.id}/`}>
            <motion.div
              whileHover={{ x: 8 }}
              className="flex items-center justify-between p-6 rounded-xl bg-muted/30 border border-white/5 hover:border-accent/30 transition-colors"
            >
              <div>
                <span className="text-white/40 text-sm">下一个案例</span>
                <h3 className="text-white font-semibold">{nextCase.title}</h3>
              </div>
              <ArrowRight size={24} className="text-accent" />
            </motion.div>
          </Link>
        </div>
      </section>
    </div>
  )
}
