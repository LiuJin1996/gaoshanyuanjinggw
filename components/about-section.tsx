'use client'

import { motion } from 'framer-motion'
import { Eye, Lightbulb, Users, Target } from 'lucide-react'
import { teamMembers, timelineEvents, values, partners } from '@/lib/data'
import { AnimatedSection, AnimatedStagger, AnimatedItem } from './animated-section'

const valueIconMap: Record<string, React.ElementType> = {
  Eye,
  Lightbulb,
  Users,
  Target,
}

export function AboutSection() {
  return (
    <section id="about" className="relative bg-background">
      {/* Mission Statement */}
      <div className="section-fullscreen flex items-center justify-center">
        <AnimatedSection className="text-center max-w-4xl">
          <h2 className="text-headline font-bold text-white mb-8 leading-tight">
            我们相信，<span className="text-gradient-gold">优秀的视觉内容</span>
            <br />
            能够改变世界
          </h2>
          <p className="text-lg text-white/60 leading-relaxed max-w-2xl mx-auto">
            高山远景传媒成立于 2018 年，是一家专注于短剧影视、工业可视化、AI 动画与 AR
            交互的传媒科技公司。我们汇聚了来自 Apple、Pixar、阿里等顶级企业的视觉专家，
            以电影级的制作标准，为每一位客户创造超越期待的视觉体验。
          </p>
        </AnimatedSection>
      </div>

      {/* Timeline */}
      <div className="py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-headline font-bold text-white mb-4">发展历程</h2>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10 -translate-y-1/2 hidden lg:block" />
            <AnimatedStagger className="grid grid-cols-1 lg:grid-cols-7 gap-8" staggerDelay={0.1}>
              {timelineEvents.map((event) => (
                <AnimatedItem key={event.year}>
                  <div className="relative text-center lg:pt-12">
                    <div className="hidden lg:block absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent" />
                    <div className="text-2xl font-bold text-accent mb-2">{event.year}</div>
                    <div className="text-white font-medium mb-1">{event.title}</div>
                    <div className="text-white/50 text-sm">{event.description}</div>
                  </div>
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="py-32 bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-headline font-bold text-white mb-4">核心团队</h2>
            <p className="text-white/60">来自顶级企业与院校的跨界精英</p>
          </AnimatedSection>

          <AnimatedStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" staggerDelay={0.1}>
            {teamMembers.map((member) => (
              <AnimatedItem key={member.id}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="group text-center"
                >
                  <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden ring-2 ring-white/10 group-hover:ring-accent/50 transition-all duration-300">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover image-cinematic"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{member.name}</h3>
                  <p className="text-accent text-sm mb-3">{member.role}</p>
                  <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">
                    {member.bio}
                  </p>
                </motion.div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </div>

      {/* Values */}
      <div className="py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-headline font-bold text-white mb-4">企业文化</h2>
          </AnimatedSection>

          <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" staggerDelay={0.1}>
            {values.map((value) => {
              const Icon = valueIconMap[value.icon] || Eye
              return (
                <AnimatedItem key={value.id}>
                  <div className="p-8 rounded-2xl bg-muted/30 border border-white/5 text-center hover:border-accent/30 transition-colors duration-300">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Icon size={24} className="text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{value.description}</p>
                  </div>
                </AnimatedItem>
              )
            })}
          </AnimatedStagger>
        </div>
      </div>

      {/* Partners */}
      <div className="py-32 bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-headline font-bold text-white mb-4">合作伙伴</h2>
          </AnimatedSection>

          <AnimatedStagger className="grid grid-cols-2 md:grid-cols-4 gap-8" staggerDelay={0.05}>
            {partners.map((partner) => (
              <AnimatedItem key={partner}>
                <div className="flex items-center justify-center h-20 rounded-xl bg-white/5 text-white/30 hover:text-white/60 transition-colors duration-300">
                  <span className="text-lg font-semibold tracking-wider">{partner}</span>
                </div>
              </AnimatedItem>
            ))}
          </AnimatedStagger>
        </div>
      </div>
    </section>
  )
}
