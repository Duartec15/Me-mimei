import Link from 'next/link'
import { ArrowRight, Sparkles, ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-24 text-center lg:px-8">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
          <Sparkles className="h-4 w-4" />
          <span>Curadoria exclusiva de produtos</span>
        </div>

        {/* Headline */}
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Se mime todos os dias{' '}
          <span className="text-primary">sem gastar muito</span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
          Os produtos mais desejados da internet, em um só lugar. Shopee, Magalu, Mercado Livre, Natura e Shein com preços que você não vai acreditar.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="group gap-2 bg-primary text-primary-foreground hover:bg-primary/90 glow-primary px-8 py-6 text-lg"
          >
            <Link href="/produtos">
              <ShoppingBag className="h-5 w-5" />
              Explorar Mimos
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="gap-2 border-border px-8 py-6 text-lg hover:bg-muted"
          >
            <Link href="/ofertas">
              Ver Ofertas do Dia
            </Link>
          </Button>
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/20">
              <span className="text-lg">S</span>
            </div>
            <span className="text-sm">Shopee</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600/20">
              <span className="text-lg">M</span>
            </div>
            <span className="text-sm">Magalu</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500/20">
              <span className="text-lg">ML</span>
            </div>
            <span className="text-sm">Mercado Livre</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-600/20">
              <span className="text-lg">N</span>
            </div>
            <span className="text-sm">Natura</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground/20">
              <span className="text-lg">SH</span>
            </div>
            <span className="text-sm">Shein</span>
          </div>
        </div>
      </div>
    </section>
  )
}
