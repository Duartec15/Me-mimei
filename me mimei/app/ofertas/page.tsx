'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, Heart, AlertTriangle, Flame, ChevronRight, Users } from 'lucide-react'
import { FavoritesProvider, useFavorites } from '@/lib/favorites-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { SocialButtons } from '@/components/social-buttons'
import { WhatsAppCTA } from '@/components/whatsapp-cta'
import { Countdown } from '@/components/countdown'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { dailyOffers, platformNames, platformColors } from '@/lib/data'
import type { DailyOffer } from '@/lib/types'
import { cn } from '@/lib/utils'

function OfferCard({ offer }: { offer: DailyOffer }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorite = isFavorite(offer.id)
  const discount = offer.originalPrice
    ? Math.round(((offer.originalPrice - offer.price) / offer.originalPrice) * 100)
    : 0
  
  // Gera número aleatório de viewers (apenas no cliente)
  const [viewers, setViewers] = useState(0)
  useEffect(() => {
    setViewers(Math.floor(Math.random() * 50) + 20)
  }, [])

  return (
    <Card className="group relative overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <CardContent className="p-0">
        {/* Urgency Banner */}
        <div className="flex items-center justify-between bg-primary/10 px-4 py-2">
          <div className="flex items-center gap-2 text-primary">
            <Clock className="h-4 w-4" />
            <span className="text-sm font-semibold">Termina em:</span>
          </div>
          <Countdown targetDate={offer.endsAt} />
        </div>

        <div className="flex flex-col lg:flex-row">
          {/* Image */}
          <div className="relative aspect-square lg:w-72 lg:shrink-0 overflow-hidden bg-muted">
            <Image
              src={offer.image}
              alt={offer.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 1024px) 100vw, 288px"
            />

            {/* Favorite Button */}
            <button
              onClick={() => toggleFavorite(offer.id)}
              className={cn(
                "absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-all duration-200",
                favorite ? "text-primary" : "text-muted-foreground hover:text-primary"
              )}
            >
              <Heart className={cn("h-5 w-5", favorite && "fill-current")} />
            </button>

            {/* Discount Badge */}
            {discount > 0 && (
              <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-sm font-bold text-primary-foreground">
                <Flame className="h-4 w-4" />
                -{discount}%
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-6">
            {/* Platform Tag */}
            <div className="mb-3 flex items-center gap-2">
              <span className={cn(
                "rounded-full px-2.5 py-1 text-xs font-medium text-white",
                platformColors[offer.platform]
              )}>
                {platformNames[offer.platform]}
              </span>
              {offer.stock <= 10 && (
                <span className="flex items-center gap-1 rounded-full bg-destructive/20 px-2.5 py-1 text-xs font-medium text-destructive">
                  <AlertTriangle className="h-3 w-3" />
                  Apenas {offer.stock} restantes
                </span>
              )}
            </div>

            {/* Title */}
            <h3 className="mb-3 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              {offer.title}
            </h3>

            {/* Copy */}
            <p className="mb-4 text-sm text-muted-foreground">
              Esse aqui vale cada centavo! Corre que tá acabando.
            </p>
            
            {/* Social Proof */}
            {viewers > 0 && (
              <div className="mb-4 flex items-center gap-2 text-sm text-primary">
                <Users className="h-4 w-4" />
                <span className="font-medium">{viewers} pessoas vendo agora</span>
              </div>
            )}

            {/* Price */}
            <div className="mb-6 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">
                R$ {offer.price.toFixed(2).replace('.', ',')}
              </span>
              {offer.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  R$ {offer.originalPrice.toFixed(2).replace('.', ',')}
                </span>
              )}
            </div>

            {/* CTA - Redireciona para página de transição */}
            <div className="mt-auto">
              <Button
                asChild
                size="lg"
                className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
              >
                <Link href={`/produto/${offer.id}`}>
                  VER OFERTA AGORA
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function OfertasContent() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="mx-auto max-w-5xl px-4 py-12 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Início
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Ofertas do Dia</span>
          </nav>

          {/* Page Header */}
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-primary">
              <Flame className="h-5 w-5" />
              <span className="text-sm font-semibold">Ofertas por tempo limitado</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
              Ofertas do Dia
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Você merece isso! As melhores ofertas selecionadas para você. Aproveite antes que acabe!
            </p>
          </div>

          {/* Offers List */}
          <div className="space-y-6">
            {dailyOffers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-background p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground">
              Quer receber ofertas exclusivas?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Entre no nosso grupo do WhatsApp e seja avisado primeiro!
            </p>
            <Button
              asChild
              size="lg"
              className="mt-6 gap-2 bg-[#25D366] hover:bg-[#25D366]/90 text-white"
            >
              <a
                href="https://wa.me/5511999999999?text=Quero%20entrar%20no%20grupo%20de%20ofertas!"
                target="_blank"
                rel="noopener noreferrer"
              >
                Entrar no grupo
              </a>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
      <SocialButtons />
      <WhatsAppCTA />
    </div>
  )
}

export default function OfertasPage() {
  return (
    <FavoritesProvider>
      <OfertasContent />
    </FavoritesProvider>
  )
}
