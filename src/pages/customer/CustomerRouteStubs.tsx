import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowRight, BookOpen, MapPin, Phone } from 'lucide-react'
import { PageMeta } from '@/components/common/PageMeta'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { DEMO_STORE_SETTINGS } from '@/data/seedData'

interface CustomerRouteViewProps {
  title: string
  description: string
}

export function CustomerRouteStub({ title, description }: CustomerRouteViewProps) {
  const params = useParams()
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q')

  return (
    <>
      <PageMeta title={title} description={description} />
      <div className="editorial-container py-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-burgundy">
            Madhyavarti Book Sellers · Vaduj
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base text-warm-grey">{description}</p>
          {params.slug || params.id || query ? (
            <p className="mt-4 text-sm text-charcoal">
              Selection:{' '}
              <span className="rounded-xs border border-stone bg-ivory px-2.5 py-0.5 font-medium">
                {params.slug || params.id || query}
              </span>
            </p>
          ) : null}
        </div>

        <Card className="mt-8 border-stone bg-ivory">
          <CardContent className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center">
            <div className="space-y-2 text-sm text-charcoal">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                <span>{DEMO_STORE_SETTINGS.storeAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-forest" />
                <a href="tel:7397860548" className="font-medium hover:text-forest">
                  {DEMO_STORE_SETTINGS.supportPhone}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/">
                  <BookOpen className="h-4 w-4" />
                  Return to Homepage
                </Link>
              </Button>
              <Button asChild variant="outline">
                <a href="tel:7397860548">
                  Call Store <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
