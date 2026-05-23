'use client'

import { useState, useMemo } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { FavoritesProvider } from '@/lib/favorites-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SocialButtons } from '@/components/social-buttons'
import { WhatsAppCTA } from '@/components/whatsapp-cta'
import { ProductCard, ProductCardSkeleton } from '@/components/product-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { products, platformNames, categories } from '@/lib/data'
import type { Category, Platform } from '@/lib/types'

type SortOption = 'recent' | 'price-asc' | 'price-desc' | 'discount'

export default function ProdutosPage() {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all')
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | 'all'>('all')
  const [sortBy, setSortBy] = useState<SortOption>('recent')
  const [isLoading] = useState(false)

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase()
      result = result.filter((p) =>
        p.title.toLowerCase().includes(searchLower)
      )
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // Platform filter
    if (selectedPlatform !== 'all') {
      result = result.filter((p) => p.platform === selectedPlatform)
    }

    // Sort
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
  }, [search, selectedCategory, selectedPlatform, sortBy])

  const clearFilters = () => {
    setSearch('')
    setSelectedCategory('all')
    setSelectedPlatform('all')
    setSortBy('recent')
  }

  const hasActiveFilters = search || selectedCategory !== 'all' || selectedPlatform !== 'all'

  const FilterControls = () => (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium text-foreground">Categoria</label>
        <Select
          value={selectedCategory}
          onValueChange={(value) => setSelectedCategory(value as Category | 'all')}
        >
          <SelectTrigger className="mt-2 w-full bg-input">
            <SelectValue placeholder="Todas as categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as categorias</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Plataforma</label>
        <Select
          value={selectedPlatform}
          onValueChange={(value) => setSelectedPlatform(value as Platform | 'all')}
        >
          <SelectTrigger className="mt-2 w-full bg-input">
            <SelectValue placeholder="Todas as plataformas" />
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
      </div>

      <div>
        <label className="text-sm font-medium text-foreground">Ordenar por</label>
        <Select
          value={sortBy}
          onValueChange={(value) => setSortBy(value as SortOption)}
        >
          <SelectTrigger className="mt-2 w-full bg-input">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Mais recentes</SelectItem>
            <SelectItem value="price-asc">Menor preço</SelectItem>
            <SelectItem value="price-desc">Maior preço</SelectItem>
            <SelectItem value="discount">Maior desconto</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <Button
          variant="outline"
          className="w-full gap-2"
          onClick={clearFilters}
        >
          <X className="h-4 w-4" />
          Limpar filtros
        </Button>
      )}
    </div>
  )

  return (
    <FavoritesProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
                Todos os Produtos
              </h1>
              <p className="mt-2 text-muted-foreground">
                Explore nossa seleção de mimos incríveis
              </p>
            </div>

            {/* Search and Filter Bar */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Buscar produtos..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-input"
                />
              </div>

              <div className="flex items-center gap-3">
                {/* Desktop Filters */}
                <div className="hidden lg:flex lg:items-center lg:gap-3">
                  <Select
                    value={selectedCategory}
                    onValueChange={(value) => setSelectedCategory(value as Category | 'all')}
                  >
                    <SelectTrigger className="w-40 bg-input">
                      <SelectValue placeholder="Categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={selectedPlatform}
                    onValueChange={(value) => setSelectedPlatform(value as Platform | 'all')}
                  >
                    <SelectTrigger className="w-40 bg-input">
                      <SelectValue placeholder="Plataforma" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todas</SelectItem>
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
                    <SelectTrigger className="w-40 bg-input">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Mais recentes</SelectItem>
                      <SelectItem value="price-asc">Menor preço</SelectItem>
                      <SelectItem value="price-desc">Maior preço</SelectItem>
                      <SelectItem value="discount">Maior desconto</SelectItem>
                    </SelectContent>
                  </Select>

                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={clearFilters}
                      title="Limpar filtros"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="gap-2 lg:hidden">
                      <SlidersHorizontal className="h-4 w-4" />
                      Filtros
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filtros</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterControls />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {/* Results count */}
            <p className="mb-6 text-sm text-muted-foreground">
              {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
            </p>

            {/* Products Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Nenhum produto encontrado
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Tente ajustar seus filtros ou buscar por outro termo
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={clearFilters}
                >
                  Limpar filtros
                </Button>
              </div>
            )}
          </div>
        </main>
        <Footer />
        <SocialButtons />
        <WhatsAppCTA />
      </div>
    </FavoritesProvider>
  )
}
