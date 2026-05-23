'use client'

import Link from 'next/link'
import { Heart, ChevronRight, ShoppingBag } from 'lucide-react'
import { FavoritesProvider, useFavorites } from '@/lib/favorites-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SocialButtons } from '@/components/social-buttons'
import { WhatsAppCTA } from '@/components/whatsapp-cta'
import { ProductCard } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { products } from '@/lib/data'

function FavoritosContent() {
  const { favorites } = useFavorites()
  const favoriteProducts = products.filter((p) => favorites.includes(p.id))

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Início
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Favoritos</span>
          </nav>

          {/* Page Header */}
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
              <Heart className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">
                Meus Favoritos
              </h1>
              <p className="text-muted-foreground">
                {favoriteProducts.length} produto{favoriteProducts.length !== 1 ? 's' : ''} salvo{favoriteProducts.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>

          {/* Content */}
          {favoriteProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {favoriteProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
                <Heart className="h-12 w-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground">
                Nenhum favorito ainda
              </h2>
              <p className="mt-2 max-w-md text-muted-foreground">
                Explore nossos produtos e clique no coração para salvar seus mimos preferidos aqui.
              </p>
              <Button asChild className="mt-6 gap-2 bg-primary text-primary-foreground">
                <Link href="/produtos">
                  <ShoppingBag className="h-4 w-4" />
                  Explorar produtos
                </Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <SocialButtons />
      <WhatsAppCTA />
    </div>
  )
}

export default function FavoritosPage() {
  return (
    <FavoritesProvider>
      <FavoritosContent />
    </FavoritesProvider>
  )
}
