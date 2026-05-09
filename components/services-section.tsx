'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Film, BarChart3, Sparkles, Glasses, X, ArrowRight } from 'lucide-react'
import { services, cases } from '@/lib/data'
import type { Service } from '@/lib/data'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from './animated-section'
import Link from 'next/link'

const iconMap: Record<string, React.ElementType> = {
  Film,
  BarChart3,
  Sparkles,
  Glasses,
}

export function ServicesSection() {
  const [expandedService, setExpandedService] = useState<string | null>(null)

  const activeService = services.find((s) => s.id === expandedService)

  return (
    <section id="services" className="relative bg-background py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center mb-20">
          <h2 className="text-headline font-bold text-white mb-4">业务范围</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            四大核心业务板块，覆盖从内容创作到技术实现的全链条服务
          </p>
        </AnimatedSection>

        <AnimatedStagger className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.15}>
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Film
            return (
              <AnimatedItem key={service.id}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setExpandedService(service.id)}
                  className="group relative h-[60vh] min-h-[500px] rounded-2xl overflow-hidden cursor-pointer bg-muted/30 border border-white/5 hover:border-accent/30 transition-colors duration-300"
                >
                  <div className="absolute inset-0 flex flex-col justify-between p-8 lg:p-12">
                    <div>
                      <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                        <Icon
                          size={28}
                          className="text-white/70 group-hover:text-accent transition-colors duration-300"
                        />
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                        {service.title}
                      </h3>
                      <p className="text-white/60 leading-relaxed max-w-md">
                        {service.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {service.process.map((step, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/50"
                          >
                            {step}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span>了解详情</span>
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatedItem>
            )
          })}
        </AnimatedStagger>
      </div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setExpandedService(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-primary rounded-2xl p-8 lg:p-12 border border-white/10"
            >
              <button
                onClick={() => setExpandedService(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X size={20} />
              </button>

              <div className="mb-8">
                <h3 className="text-3xl font-bold text-white mb-4">{activeService.title}</h3>
                <p className="text-white/70 leading-relaxed">{activeService.description}</p>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                    服务流程
                  </h4>
                  <div className="flex flex-wrap gap-3">
                    {activeService.process.map((step, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg"
                      >
                        <span className="w-6 h-6 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center font-medium">
                          {i + 1}
                        </span>
                        <span className="text-white/80 text-sm">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                    技术优势
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.advantages.map((adv, i) => (
                      <li key={i} className="flex items-center gap-2 text-white/70 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {adv}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-accent uppercase tracking-wider mb-4">
                    相关案例
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeService.caseIds.map((caseId) => {
                      const caseItem = cases.find((c) => c.id === caseId)
                      if (!caseItem) return null
                      return (
                        <Link
                          key={caseId}
                          href={`/cases/${caseId}/`}
                          onClick={() => setExpandedService(null)}
                          className="group relative h-32 rounded-xl overflow-hidden"
                        >
                          <div
                            className="absolute inset-0 image-cinematic"
                            style={{
                              backgroundImage: `url(${caseItem.image})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                            }}
                          />
                          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors" />
                          <div className="absolute inset-0 flex items-end p-4">
                            <span className="text-white font-medium text-sm">{caseItem.title}</span>
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
