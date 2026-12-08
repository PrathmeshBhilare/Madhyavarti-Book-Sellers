import { useParams } from 'react-router-dom'
import { Wrench } from 'lucide-react'
import { PageMeta } from '@/components/common/PageMeta'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/ui/empty-state'

interface AdminRouteStubProps {
  title: string
  phase: string
  description: string
}

export function AdminRouteStub({ title, phase, description }: AdminRouteStubProps) {
  const params = useParams()

  return (
    <>
      <PageMeta title={`Admin · ${title}`} />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-ink">{title}</h1>
            {params.id ? (
              <p className="mt-1 text-xs text-ink-muted">Record ID: {params.id}</p>
            ) : null}
          </div>
          <Badge variant="marigold">Scheduled: {phase}</Badge>
        </div>

        <EmptyState
          icon={Wrench}
          title={`${title} workspace ready for ${phase}`}
          description={description}
        />
      </div>
    </>
  )
}
