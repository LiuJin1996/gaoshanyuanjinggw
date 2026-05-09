'use client'

import { motion } from 'framer-motion'
import { ArrowLeft, Share2, Calendar, Tag } from 'lucide-react'
import type { NewsItem } from '@/lib/data'
import Link from 'next/link'

interface NewsDetailClientProps {
  newsItem: NewsItem
}

export function NewsDetailClient({ newsItem }: NewsDetailClientProps) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: newsItem.title,
          text: newsItem.excerpt,
          url: window.location.href,
        })
      } catch {
        // User cancelled
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(window.location.href)
      alert('链接已复制到剪贴板')
    }
  }

  return (
    <div className="bg-background min-h-screen">
      {/* Header Image */}
      <section className="relative h-[50vh] overflow-hidden">
        <div
          className="absolute inset-0 image-cinematic"
          style={{
            backgroundImage: `url(${newsItem.image})`,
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
            href="/#news"
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm">返回新闻</span>
          </Link>
        </div>
      </section>

      {/* Content */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full">
              <Tag size={12} />
              {newsItem.categoryLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-white/40 text-sm">
              <Calendar size={14} />
              {new Date(newsItem.date).toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </span>
          </div>

          <h1 className="text-headline font-bold text-white mb-8">{newsItem.title}</h1>

          <div className="prose prose-invert prose-lg max-w-none">
            {newsItem.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-white/70 leading-relaxed mb-6">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-between mt-12 pt-8 border-t border-white/10"
        >
          <Link
            href="/#news"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            <span>返回新闻列表</span>
          </Link>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Share2 size={16} />
            <span>分享</span>
          </button>
        </motion.div>
      </article>
    </div>
  )
}
