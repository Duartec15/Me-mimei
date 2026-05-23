'use client'

import { useEffect, useState, use } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Loader2, ShoppingBag, Shield, Clock, Users, Flame, Zap } from 'lucide-react'
import { products } from '@/lib/data'
import { trackClick, getViewersCount } from '@/lib/tracking'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function ProductRedirectPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const [progress, setProgress] = useState(0)
  const [viewers] = useState(() => getViewersCount())
  const [countdown, setCountdown] = useState(2)
  
  const product = products.find(p => p.id === id)
  
  useEffect(() => {
    if (!product) {
      router.push('/')
      return
    }
    
    // Registra o clique
    trackClick(product.id)
    
    // Animação de progresso
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 40)
    
    // Countdown
    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(countdownInterval)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    
    // Redireciona após 2 segundos
    const redirectTimeout = setTimeout(() => {
      // Redireciona para o link afiliado exatamente como está
      window.location.href = product.link
    }, 2000)
    
    return () => {
      clearInterval(progressInterval)
      clearInterval(countdownInterval)
      clearTimeout(redirectTimeout)
    }
  }, [product, router])
  
  if (!product) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }
  
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0
  
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3">
          <div className="relative h-12 w-12">
            <ShoppingBag className="h-12 w-12 text-primary" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-bold text-background">✓</span>
            </div>
          </div>
          <span className="text-2xl font-bold text-primary">ME MIMEI!</span>
        </div>
        
        {/* Produto Preview */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/5">
          <div className="relative mx-auto mb-4 h-40 w-40 overflow-hidden rounded-xl">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover"
            />
            {discount > 0 && (
              <div className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
                <Zap className="h-3 w-3" />
                -{discount}%
              </div>
            )}
          </div>
          
          <h2 className="mb-2 line-clamp-2 text-lg font-semibold text-card-foreground">
            {product.title}
          </h2>
          
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="text-2xl font-bold text-primary">
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>
          
          {/* Social Proof */}
          <div className="mb-4 flex flex-wrap items-center justify-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-primary">
              <Users className="h-3.5 w-3.5" />
              <span className="font-medium">{viewers} pessoas vendo agora</span>
            </div>
            {discount > 0 && (
              <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-emerald-500">
                <Flame className="h-3.5 w-3.5" />
                <span className="font-medium">{discount}% OFF</span>
              </div>
            )}
          </div>
          
          {/* Urgência */}
          <div className="mb-6 flex items-center justify-center gap-2 text-amber-500">
            <Clock className="h-4 w-4" />
            <span className="text-sm font-medium">Oferta por tempo limitado!</span>
          </div>
          
          {/* Loading Animation */}
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2 text-primary">
              <Flame className="h-5 w-5 animate-pulse" />
              <span className="text-lg font-semibold">
                Você está indo para a melhor oferta
              </span>
              <Flame className="h-5 w-5 animate-pulse" />
            </div>
            
            {/* Progress Bar */}
            <div className="h-3 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <p className="text-sm text-muted-foreground">
              Redirecionando em <span className="font-bold text-primary">{countdown}</span> segundos...
            </p>
          </div>
        </div>
        
        {/* Trust Badges */}
        <div className="flex items-center justify-center gap-6 text-muted-foreground">
          <div className="flex items-center gap-1.5 text-xs">
            <Shield className="h-4 w-4" />
            <span>Compra Segura</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <ShoppingBag className="h-4 w-4" />
            <span>Loja Verificada</span>
          </div>
        </div>
        
        {/* Skip Button */}
        <button
          onClick={() => window.location.href = product.link}
          className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
        >
          Ir direto para a oferta
        </button>
      </div>
    </div>
  )
}
