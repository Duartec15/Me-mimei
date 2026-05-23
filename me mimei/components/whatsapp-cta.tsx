'use client'

import { useState, useEffect } from 'react'
import { X, MessageCircle, Users, Gift, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { socialLinks } from '@/lib/data'

interface WhatsAppCTAProps {
  whatsappLink?: string
}

export function WhatsAppCTA({ whatsappLink = socialLinks.whatsapp }: WhatsAppCTAProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  
  useEffect(() => {
    // Mostra após 3 segundos de navegação
    const timer = setTimeout(() => {
      const dismissed = sessionStorage.getItem('whatsapp_cta_dismissed')
      if (!dismissed) {
        setIsVisible(true)
      }
    }, 3000)
    
    return () => clearTimeout(timer)
  }, [])
  
  const handleDismiss = () => {
    setIsDismissed(true)
    setIsVisible(false)
    sessionStorage.setItem('whatsapp_cta_dismissed', 'true')
  }
  
  if (isDismissed || !isVisible) return null
  
  return (
    <div className={cn(
      "fixed bottom-4 left-4 right-4 z-50 md:left-auto md:right-4 md:max-w-sm",
      "animate-in slide-in-from-bottom-4 duration-500"
    )}>
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/95 to-background/95 p-4 shadow-xl backdrop-blur-md">
        {/* Close Button */}
        <button
          onClick={handleDismiss}
          className="absolute top-2 right-2 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
        
        {/* Content */}
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/20">
            <MessageCircle className="h-6 w-6 text-emerald-500" />
          </div>
          
          <div className="flex-1 pr-4">
            <h3 className="mb-1 font-semibold text-card-foreground">
              Entre no grupo VIP!
            </h3>
            <p className="mb-3 text-sm text-muted-foreground">
              Receba as melhores ofertas antes de todo mundo
            </p>
            
            {/* Benefits */}
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs text-emerald-400">
                <Gift className="h-3 w-3" />
                Ofertas exclusivas
              </span>
              <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs text-emerald-400">
                <Bell className="h-3 w-3" />
                Alertas em tempo real
              </span>
            </div>
            
            {/* CTA Button */}
            <Button
              asChild
              className="w-full gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
            >
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" />
                Entrar no grupo
                <span className="ml-auto flex items-center gap-1 rounded-full bg-white/20 px-2 py-0.5 text-xs">
                  <Users className="h-3 w-3" />
                  +5k membros
                </span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
