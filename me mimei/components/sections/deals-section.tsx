import Link from 'next/link'
import { Percent, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/data'

export function DealsSection() {
  // Get products with highest discounts
  const dealsProducts = products
    .filter((p) => p.originalPrice)
    .sort((a, b) => {
      const discountA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) : 0
      const discountB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) : 0
      return discountB - discountA
    })
    .slice(0, 4)

  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-primary">
              <Percent className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Promoções imperdíveis
              </span>
            </div>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Descontos de verdade
            </h2>
            <p className="mt-2 text-muted-foreground">
              Corre que tá acabando! Os melhores preços da internet
            </p>
          </div>
          <Button asChild variant="outline" className="gap-2 self-start sm:self-auto">
            <Link href="/ofertas">
              Ver todas as ofertas
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dealsProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
