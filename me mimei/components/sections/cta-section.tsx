import { MessageCircle, Bell, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-primary/10 to-background border border-primary/20">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
          </div>

          <div className="relative px-6 py-16 sm:px-12 lg:px-16">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Receba ofertas antes de todo mundo
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Entre no nosso grupo do WhatsApp e seja o primeiro a saber das melhores promoções. Você merece isso!
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="gap-2 bg-[#25D366] hover:bg-[#25D366]/90 text-white px-8"
                >
                  <a
                    href="https://wa.me/5511999999999?text=Quero%20entrar%20no%20grupo%20de%20ofertas!"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Entrar no grupo
                  </a>
                </Button>
              </div>

              {/* Benefits */}
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                    <Bell className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground">Alertas em tempo real</h3>
                    <p className="text-sm text-muted-foreground">Saiba primeiro das promoções</p>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                    <Gift className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground">Cupons exclusivos</h3>
                    <p className="text-sm text-muted-foreground">Descontos só para membros</p>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground">Comunidade ativa</h3>
                    <p className="text-sm text-muted-foreground">Troque dicas com outros caçadores</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
