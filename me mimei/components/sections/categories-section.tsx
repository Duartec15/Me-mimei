import Link from 'next/link'
import { Shirt, Sparkles, Smartphone, Home, ShoppingBag } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const categories = [
  {
    id: 'moda',
    name: 'Moda',
    description: 'Looks incríveis por menos',
    icon: Shirt,
    color: 'from-pink-500/20 to-rose-500/20',
    hoverColor: 'group-hover:from-pink-500/30 group-hover:to-rose-500/30',
  },
  {
    id: 'beleza',
    name: 'Beleza',
    description: 'Skincare e maquiagem',
    icon: Sparkles,
    color: 'from-purple-500/20 to-fuchsia-500/20',
    hoverColor: 'group-hover:from-purple-500/30 group-hover:to-fuchsia-500/30',
  },
  {
    id: 'eletronicos',
    name: 'Eletrônicos',
    description: 'Tech pelo melhor preço',
    icon: Smartphone,
    color: 'from-blue-500/20 to-cyan-500/20',
    hoverColor: 'group-hover:from-blue-500/30 group-hover:to-cyan-500/30',
  },
  {
    id: 'casa',
    name: 'Casa',
    description: 'Decoração e utilitários',
    icon: Home,
    color: 'from-emerald-500/20 to-teal-500/20',
    hoverColor: 'group-hover:from-emerald-500/30 group-hover:to-teal-500/30',
  },
  {
    id: 'acessorios',
    name: 'Acessórios',
    description: 'Detalhes que fazem diferença',
    icon: ShoppingBag,
    color: 'from-amber-500/20 to-orange-500/20',
    hoverColor: 'group-hover:from-amber-500/30 group-hover:to-orange-500/30',
  },
]

export function CategoriesSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
            Explore por categoria
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Encontre exatamente o que você procura
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link key={category.id} href={`/categorias?cat=${category.id}`}>
                <Card className="group relative h-full overflow-hidden border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div
                      className={`mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br transition-all duration-300 ${category.color} ${category.hoverColor}`}
                    >
                      <Icon className="h-8 w-8 text-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {category.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
