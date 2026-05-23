'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Shirt, Sparkles, Smartphone, Home, ShoppingBag, ChevronRight } from 'lucide-react'
import { FavoritesProvider } from '@/lib/favorites-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SocialButtons } from '@/components/social-buttons'
import { WhatsAppCTA } from '@/components/whatsapp-cta'
import { ProductCard, ProductCardSkeleton } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { products, platformNames } from '@/lib/data'
import type { Category, Platform } from '@/lib/types'
import { cn } from '@/lib/utils'

const categoryConfig = {
  moda: {
    name: 'Moda',
    description: 'Looks incríveis por menos. Roupas, calçados e muito mais.',
    icon: Shirt,
    color: 'from-pink-500/20 to-rose-500/20',
  },
  beleza: {
    name: 'Beleza',
    description: 'Skincare, maquiagem e cuidados pessoais.',
    icon: Sparkles,
    color: 'from-purple-500/20 to-fuchsia-500/20',
  },
  eletronicos: {
    name: 'Eletrônicos',
    description: 'Tecnologia e gadgets pelo melhor preço.',
    icon: Smartphone,
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  casa: {
    name: 'Casa',
    description: 'Decoração, organização e utilitários para o lar.',
    icon: Home,
    color: 'from-emerald-500/20 to-teal-500/20',
  },
  acessorios: {
    name: 'Acessórios',
    description: 'Bolsas, bijuterias, relógios e muito mais.',
    icon: ShoppingBag,
    color: 'from-amber-500/20 to-orange-500/20',
  },
}

type SortOption = 'recent' | 'price-asc' | 'price-desc' | 'discount'

function CategoriasContent() {
  const searchParams = useSearchParams()
  const catParam = searchParams.get('cat') as Category | null

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(catParam)
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'all'>('all')
  const [sortBy, setSortBy] = useState<SortOption>('recent')

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return []

    let result = products.filter((p) => p.category === selectedCategory)

    if (selectedPlatform !== 'all') {
      result = result.filter((p) => p.platform === selectedPlatform)
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'discount':
        result.sort((a, b) => {
          const discountA = a.originalPrice ? ((a.originalPrice - a.price) / a.originalPrice) : 0
          const discountB = b.originalPrice ? ((b.originalPrice - b.price) / b.originalPrice) : 0
          return discountB - discountA
        })
        break
      default:
        result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    }

    return result
  }, [selectedCategory, selectedPlatform, sortBy])

  const currentCategoryConfig = selectedCategory ? categoryConfig[selectedCategory] : null
  const CurrentIcon = currentCategoryConfig?.icon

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
            <span className="text-foreground">Categorias</span>
            {selectedCategory && (
              <>
                <ChevronRight className="h-4 w-4" />
                <span className="text-foreground">{categoryConfig[selectedCategory].name}</span>
              </>
            )}
          </nav>

          {!selectedCategory ? (
            // Category Selection View
            <>
              <div className="mb-12 text-center">
                <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
                  Escolha uma categoria
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                  Navegue pelos melhores produtos de cada categoria
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {(Object.keys(categoryConfig) as Category[]).map((catId) => {
                  const cat = categoryConfig[catId]
                  const Icon = cat.icon
                  const productCount = products.filter((p) => p.category === catId).length

                  return (
                    <button
                      key={catId}
                      onClick={() => setSelectedCategory(catId)}
                      className="text-left"
                    >
                      <Card className="group h-full overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                        <CardContent className="p-6">
                          <div
                            className={cn(
                              "mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br transition-all duration-300",
                              cat.color
                            )}
                          >
                            <Icon className="h-8 w-8 text-foreground" />
                          </div>
                          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                            {cat.name}
                          </h3>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {cat.description}
                          </p>
                          <p className="mt-4 text-sm font-medium text-primary">
                            {productCount} produto{productCount !== 1 ? 's' : ''}
                          </p>
                        </CardContent>
                      </Card>
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            // Category Products View
            <>
              {/* Category Header */}
              <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="flex items-start gap-4">
                  {CurrentIcon && (
                    <div
                      className={cn(
                        "flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br shrink-0",
                        currentCategoryConfig.color
                      )}
                    >
                      <CurrentIcon className="h-8 w-8 text-foreground" />
                    </div>
                  )}
                  <div>
                    <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
                      {currentCategoryConfig?.name}
                    </h1>
                    <p className="mt-2 text-muted-foreground">
                      {currentCategoryConfig?.description}
                    </p>
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={() => setSelectedCategory(null)}
                >
                  Ver todas as categorias
                </Button>
              </div>

              {/* Filters */}
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Select
                  value={selectedPlatform}
                  onValueChange={(value) => setSelectedPlatform(value as Platform | 'all')}
                >
                  <SelectTrigger className="w-full sm:w-48 bg-input">
                    <SelectValue placeholder="Plataforma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas as plataformas</SelectItem>
                    {Object.entries(platformNames).map(([key, name]) => (
                      <SelectItem key={key} value={key}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select
                  value={sortBy}
                  onValueChange={(value) => setSortBy(value as SortOption)}
                >
                  <SelectTrigger className="w-full sm:w-48 bg-input">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Mais recentes</SelectItem>
                    <SelectItem value="price-asc">Menor preço</SelectItem>
                    <SelectItem value="price-desc">Maior preço</SelectItem>
                    <SelectItem value="discount">Maior desconto</SelectItem>
                  </SelectContent>
                </Select>

                <p className="text-sm text-muted-foreground sm:ml-auto">
                  {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                    <ShoppingBag className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Nenhum produto encontrado
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Tente ajustar seus filtros
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
      <SocialButtons />
      <WhatsAppCTA />
    </div>
  )
}

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <div className="mb-8 h-8 w-48 animate-pulse rounded bg-muted" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default function CategoriasPage() {
  return (
    <FavoritesProvider>
      <Suspense fallback={<LoadingFallback />}>
        <CategoriasContent />
      </Suspense>
    </FavoritesProvider>
  )
}
