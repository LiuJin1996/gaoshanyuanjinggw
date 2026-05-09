import { notFound } from 'next/navigation'
import { newsItems } from '@/lib/data'
import { NewsDetailClient } from '@/components/news-detail-client'

interface Props {
  params: Promise<{ id: string }>
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params
  const newsItem = newsItems.find((n) => n.id === id)

  if (!newsItem) {
    notFound()
  }

  return <NewsDetailClient newsItem={newsItem} />
}

export async function generateStaticParams() {
  return newsItems.map((n) => ({
    id: n.id,
  }))
}
