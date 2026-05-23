'use client'

export interface ClickData {
  productId: string
  timestamp: Date
  origin?: string
  utm?: {
    source?: string
    medium?: string
    campaign?: string
  }
}

const STORAGE_KEY = 'memimei_clicks'

export function trackClick(productId: string, origin?: string): void {
  try {
    const clicks = getClicks()
    
    const clickData: ClickData = {
      productId,
      timestamp: new Date(),
      origin: origin || window.location.pathname,
      utm: getUTMParams(),
    }
    
    clicks.push(clickData)
    
    // Mantém apenas os últimos 1000 cliques
    if (clicks.length > 1000) {
      clicks.splice(0, clicks.length - 1000)
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clicks))
    
    // Atualiza contador de cliques do produto
    updateProductClicks(productId)
  } catch (error) {
    console.error('Erro ao registrar clique:', error)
  }
}

export function getClicks(): ClickData[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    
    const clicks = JSON.parse(stored)
    return clicks.map((click: ClickData) => ({
      ...click,
      timestamp: new Date(click.timestamp),
    }))
  } catch {
    return []
  }
}

export function getClicksByProduct(productId: string): ClickData[] {
  return getClicks().filter(click => click.productId === productId)
}

export function getClickStats() {
  const clicks = getClicks()
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const todayClicks = clicks.filter(
    click => new Date(click.timestamp) >= today
  )
  
  const productCounts = clicks.reduce((acc, click) => {
    acc[click.productId] = (acc[click.productId] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  
  const topProducts = Object.entries(productCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([productId, count]) => ({ productId, count }))
  
  return {
    total: clicks.length,
    today: todayClicks.length,
    topProducts,
  }
}

function getUTMParams() {
  if (typeof window === 'undefined') return undefined
  
  const params = new URLSearchParams(window.location.search)
  const utm = {
    source: params.get('utm_source') || undefined,
    medium: params.get('utm_medium') || undefined,
    campaign: params.get('utm_campaign') || undefined,
  }
  
  return utm.source || utm.medium || utm.campaign ? utm : undefined
}

function updateProductClicks(productId: string) {
  try {
    const key = 'memimei_product_clicks'
    const stored = localStorage.getItem(key)
    const counts = stored ? JSON.parse(stored) : {}
    counts[productId] = (counts[productId] || 0) + 1
    localStorage.setItem(key, JSON.stringify(counts))
  } catch {
    // Silently fail
  }
}

export function getProductClickCount(productId: string): number {
  try {
    const key = 'memimei_product_clicks'
    const stored = localStorage.getItem(key)
    if (!stored) return 0
    const counts = JSON.parse(stored)
    return counts[productId] || 0
  } catch {
    return 0
  }
}

// Gera número aleatório de "pessoas vendo" para social proof
export function getViewersCount(): number {
  return Math.floor(Math.random() * 50) + 15
}

// Adiciona UTMs ao link se necessário
export function appendUTMs(link: string, utms?: Record<string, string>): string {
  if (!utms || Object.keys(utms).length === 0) return link
  
  try {
    const url = new URL(link)
    Object.entries(utms).forEach(([key, value]) => {
      if (value) {
        url.searchParams.set(key, value)
      }
    })
    return url.toString()
  } catch {
    return link
  }
}
