'use client'

import Link from 'next/link'
import { navLinks } from '@/lib/data'
import { Globe, MessageCircle, Send, Briefcase } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="text-2xl font-bold">
              <span className="text-gradient-gold">高山远景</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              专注于短剧影视、工业可视化、AI 动画与 AR 交互的传媒科技公司，用每一帧讲述震撼人心的故事。
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">快速导航</h3>
            <ul className="space-y-2">
              {navLinks.slice(1).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-accent text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">关注我们</h3>
            <div className="flex gap-4">
              {[Globe, MessageCircle, Send, Briefcase].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-accent/20 hover:text-accent transition-all duration-300"
                  aria-label="Social link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} 高山远景传媒. 保留所有权利.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-white/40 hover:text-white text-sm transition-colors">
              隐私政策
            </Link>
            <Link href="#" className="text-white/40 hover:text-white text-sm transition-colors">
              使用条款
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
