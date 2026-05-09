import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: '高山远景传媒 | 短剧影视・工业可视化・AI 动画・AR 交互',
  description:
    '高山远景传媒专注于短剧影视制作、工业可视化、AI 动画创作与 AR 交互体验，以电影级标准打造每一帧画面。',
  keywords: ['短剧', '影视制作', '工业可视化', 'AI 动画', 'AR 交互', '数字孪生'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className={inter.variable}>
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
