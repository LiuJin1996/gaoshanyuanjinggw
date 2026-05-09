import { notFound } from 'next/navigation'
import { cases } from '@/lib/data'
import { CaseDetailClient } from '@/components/case-detail-client'

interface Props {
  params: Promise<{ id: string }>
}

export default async function CaseDetailPage({ params }: Props) {
  const { id } = await params
  const caseItem = cases.find((c) => c.id === id)

  if (!caseItem) {
    notFound()
  }

  return <CaseDetailClient caseItem={caseItem} />
}

export async function generateStaticParams() {
  return cases.map((c) => ({
    id: c.id,
  }))
}
