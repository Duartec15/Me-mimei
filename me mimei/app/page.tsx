import { FavoritesProvider } from '@/lib/favorites-context'
import { Header } from '@/components/header'
import { Hero } from '@/components/sections/hero'
import { CategoriesSection } from '@/components/sections/categories-section'
import { TrendingSection } from '@/components/sections/trending-section'
import { SecretsSection } from '@/components/sections/secrets-section'
import { DealsSection } from '@/components/sections/deals-section'
import { CTASection } from '@/components/sections/cta-section'
import { Footer } from '@/components/footer'
import { SocialButtons } from '@/components/social-buttons'
import { WhatsAppCTA } from '@/components/whatsapp-cta'

export default function Home() {
  return (
    <FavoritesProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <CategoriesSection />
          <TrendingSection />
          <SecretsSection />
          <DealsSection />
          <CTASection />
        </main>
        <Footer />
        <SocialButtons />
        <WhatsAppCTA />
      </div>
    </FavoritesProvider>
  )
}
