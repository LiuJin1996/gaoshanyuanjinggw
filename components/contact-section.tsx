'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle, ArrowRight } from 'lucide-react'
import { AnimatedSection } from './animated-section'
import Link from 'next/link'

interface FormData {
  name: string
  email: string
  phone: string
  company: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  message?: string
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validate = (data: FormData): FormErrors => {
    const newErrors: FormErrors = {}
    if (!data.name.trim()) newErrors.name = '请输入姓名'
    if (!data.email.trim()) {
      newErrors.email = '请输入邮箱'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = '请输入有效的邮箱地址'
    }
    if (!data.phone.trim()) {
      newErrors.phone = '请输入电话'
    } else if (!/^1[3-9]\d{9}$/.test(data.phone)) {
      newErrors.phone = '请输入有效的手机号码'
    }
    if (!data.message.trim()) newErrors.message = '请输入留言内容'
    return newErrors
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validate(formData)
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="relative bg-background py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-headline font-bold text-white mb-4">联系我们</h2>
          <p className="text-white/60">期待与您的合作，让我们一起创造精彩</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form */}
          <AnimatedSection>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-full text-center py-20"
              >
                <CheckCircle size={64} className="text-accent mb-6" />
                <h3 className="text-2xl font-bold text-white mb-2">提交成功</h3>
                <p className="text-white/60">我们会尽快与您取得联系</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">姓名 *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors ${
                        errors.name ? 'border-red-500' : 'border-white/10'
                      }`}
                      placeholder="您的姓名"
                    />
                    {errors.name && <p className="mt-1 text-red-500 text-sm">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">邮箱 *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors ${
                        errors.email ? 'border-red-500' : 'border-white/10'
                      }`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="mt-1 text-red-500 text-sm">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">电话 *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-white/10'
                      }`}
                      placeholder="138xxxxxxx"
                    />
                    {errors.phone && <p className="mt-1 text-red-500 text-sm">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">公司</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors"
                      placeholder="您的公司名称"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">留言 *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white placeholder-white/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors resize-none ${
                      errors.message ? 'border-red-500' : 'border-white/10'
                    }`}
                    placeholder="请描述您的需求..."
                  />
                  {errors.message && <p className="mt-1 text-red-500 text-sm">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 bg-accent text-background font-semibold rounded-lg hover:bg-accent-light hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full"
                    />
                  ) : (
                    <>
                      <Send size={18} />
                      <span>提交留言</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">电话咨询</h3>
                    <p className="text-white/60">+86 400-888-9999</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">邮件联系</h3>
                    <p className="text-white/60">hello@gaoshanyuanjing.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">公司地址</h3>
                    <p className="text-white/60">北京市朝阳区酒仙桥路 10 号恒通商务园</p>
                  </div>
                </div>
              </div>

              {/* QR Code Placeholder */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h3 className="text-white font-medium mb-4">关注微信公众号</h3>
                <div className="w-32 h-32 bg-white/10 rounded-lg flex items-center justify-center">
                  <span className="text-white/30 text-xs text-center">二维码</span>
                </div>
              </div>

              {/* Map Link */}
              <a
                href="https://map.baidu.com/search/%E5%8C%97%E4%BA%AC%E5%B8%82%E6%9C%9D%E9%98%B3%E5%8C%BA%E9%85%92%E4%BB%99%E6%A1%A5%E8%B7%AF10%E5%8F%B7"
                target="_blank"
                rel="noopener noreferrer"
                className="block relative h-48 rounded-2xl overflow-hidden group"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: 'url(https://picsum.photos/seed/map/800/400)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'grayscale(0.5)',
                  }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm rounded-full text-white text-sm">
                    <MapPin size={16} className="text-accent" />
                    <span>查看地图导航</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
