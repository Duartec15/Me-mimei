import Link from 'next/link'
import { TrendingUp, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/data'

export function TrendingSection() {
  const trendingProducts = products.filter((p) => p.badge === 'trending' || p.badge === 'bestseller').slice(0, 4)

  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-primary">
              <TrendingUp className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Tendências do momento
              </span>
            </div>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              O que está bombando
            </h2>
            <p className="mt-2 text-muted-foreground">
              Os produtos mais desejados da semana
            </p>
          </div>
          <Button asChild variant="outline" className="gap-2 self-start sm:self-auto">
            <Link href="/produtos?filter=trending">
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
