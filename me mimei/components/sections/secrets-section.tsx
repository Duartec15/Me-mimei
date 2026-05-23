import Link from 'next/link'
import { Sparkles, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/data'

export function SecretsSection() {
  const secretProducts = products.filter((p) => p.badge === 'secret').slice(0, 4)
  const extraProducts = products.filter((p) => !p.badge || p.badge !== 'secret').slice(0, 4 - secretProducts.length)
  const displayProducts = [...secretProducts, ...extraProducts].slice(0, 4)

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-purple-500">
              <Sparkles className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Achadinhos exclusivos
              </span>
            </div>
            <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Só quem procura, acha
            </h2>
            <p className="mt-2 text-muted-foreground">
              Produtos incríveis que você não sabia que precisava
            </p>
          </div>
          <Button asChild variant="outline" className="gap-2 self-start sm:self-auto">
            <Link href="/produtos?filter=secret">
              Ver todos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
