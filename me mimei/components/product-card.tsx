'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, TrendingUp, Crown, Sparkles, Users, Flame, Clock, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useFavorites } from '@/lib/favorites-context'
import type { Product } from '@/lib/types'
import { platformNames, platformColors } from '@/lib/data'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  showBadge?: boolean
  showUrgency?: boolean
}

const badgeConfig = {
  bestseller: {
    label: 'Mais vendido',
    icon: Crown,
    className: 'bg-primary text-primary-foreground',
  },
  secret: {
    label: 'Achado secreto',
    icon: Sparkles,
    className: 'bg-purple-600 text-white',
  },
  trending: {
    label: 'Bombando',
    icon: TrendingUp,
    className: 'bg-emerald-600 text-white',
  },
  limited: {
    label: 'Últimas unidades',
    icon: Sparkles,
    className: 'bg-amber-600 text-white',
  },
}

export function ProductCard({ product, showBadge = true, showUrgency = true }: ProductCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(product.id)
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const badge = product.badge ? badgeConfig[product.badge] : null
  const BadgeIcon = badge?.icon
  
  // Gera número aleatório de viewers (apenas no cliente)
  const [viewers, setViewers] = useState(0)
  useEffect(() => {
    setViewers(Math.floor(Math.random() * 40) + 12)
  }, [])

  return (
    <Card className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <CardContent className="p-0">
        {/* Image Container - Também clicável */}
        <Link href={`/produto/${product.id}`} className="block">
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />

            {/* Discount Badge */}
            {discount > 0 && (
              <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground">
                <Flame className="h-3 w-3" />
                -{discount}%
              </div>
            )}

            {/* Product Badge */}
            {showBadge && badge && BadgeIcon && (
              <div className={cn(
                "absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
                badge.className
              )}>
                <BadgeIcon className="h-3.5 w-3.5" />
                {badge.label}
              </div>
            )}
            
            {/* Urgência Overlay */}
            {showUrgency && discount >= 40 && (
              <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-amber-500/90 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                <Clock className="h-3 w-3" />
                Acaba hoje
              </div>
            )}
          </div>
        </Link>

        {/* Favorite Button - Fora do link para não interferir */}
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            toggleFavorite(product.id)
          }}
          className={cn(
            "absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-all duration-200",
            favorite ? "text-primary" : "text-muted-foreground hover:text-primary"
          )}
        >
          <Heart className={cn("h-5 w-5", favorite && "fill-current")} />
        </button>

        {/* Content */}
        <div className="p-4">
          {/* Platform Tag + Viewers */}
          <div className="mb-2 flex items-center justify-between">
            <span className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium text-white",
              platformColors[product.platform]
            )}>
              {platformNames[product.platform]}
            </span>
            
            {showUrgency && viewers > 0 && (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Users className="h-3 w-3" />
                {viewers} vendo
              </span>
            )}
          </div>

          {/* Title */}
          <Link href={`/produto/${product.id}`}>
            <h3 className="mb-2 line-clamp-2 text-sm font-medium text-card-foreground group-hover:text-primary transition-colors cursor-pointer">
              {product.title}
            </h3>
          </Link>

          {/* Price */}
          <div className="mb-3 flex items-baseline gap-2">
            <span className="text-lg font-bold text-primary">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>

          {/* CTA Button - CRÍTICO: Redireciona para /produto/[id] */}
          <Button
            asChild
            className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
          >
            <Link href={`/produto/${product.id}`}>
              VER OFERTA AGORA
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

export function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden border-border bg-card">
      <CardContent className="p-0">
        <div className="aspect-square animate-pulse bg-muted" />
        <div className="p-4 space-y-3">
          <div className="h-4 w-16 animate-pulse rounded bg-muted" />
          <div className="space-y-2">
            <div className="h-4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
          </div>
          <div className="h-6 w-24 animate-pulse rounded bg-muted" />
          <div className="h-10 animate-pulse rounded bg-muted" />
        </div>
      </CardContent>
    </Card>
  )
}
