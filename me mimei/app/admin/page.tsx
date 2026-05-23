'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  TrendingUp,
  ShoppingBag,
  MousePointerClick,
  DollarSign,
  Search,
  MoreVertical,
  Eye,
  EyeOff,
} from 'lucide-react'
import { Header } from '@/components/header'
import { FavoritesProvider } from '@/lib/favorites-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { platformNames, categories } from '@/lib/data'
import type { AffiliateLink, Category, Platform } from '@/lib/types'
import { cn } from '@/lib/utils'
import { getClickStats } from '@/lib/tracking'

// Mock affiliate links data
const initialLinks: AffiliateLink[] = [
  {
    id: '1',
    title: 'Vestido Midi Floral Elegante',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
    link: 'https://shopee.com.br/produto-1',
    category: 'moda',
    platform: 'shopee',
    price: 89.90,
    originalPrice: 159.90,
    badge: 'bestseller',
    active: true,
    clicks: 1234,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    title: 'Kit Skincare Completo 7 Passos',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    link: 'https://natura.com.br/produto-2',
    category: 'beleza',
    platform: 'natura',
    price: 129.90,
    originalPrice: 249.90,
    badge: 'trending',
    active: true,
    clicks: 856,
    createdAt: new Date('2024-01-20'),
  },
  {
    id: '3',
    title: 'Fone Bluetooth TWS Premium',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
    link: 'https://mercadolivre.com.br/produto-3',
    category: 'eletronicos',
    platform: 'mercadolivre',
    price: 79.90,
    originalPrice: 149.90,
    badge: 'secret',
    active: false,
    clicks: 2341,
    createdAt: new Date('2024-01-10'),
  },
]

const stats = [
  {
    title: 'Total de Produtos',
    value: '234',
    change: '+12%',
    icon: ShoppingBag,
  },
  {
    title: 'Cliques Totais',
    value: '45.2K',
    change: '+23%',
    icon: MousePointerClick,
  },
  {
    title: 'Taxa de Conversão',
    value: '3.2%',
    change: '+0.5%',
    icon: TrendingUp,
  },
  {
    title: 'Receita Estimada',
    value: 'R$ 12.4K',
    change: '+18%',
    icon: DollarSign,
  },
]

interface LinkFormData {
  title: string
  image: string
  link: string
  category: Category
  platform: Platform
  price: string
  originalPrice: string
  badge: AffiliateLink['badge'] | ''
}

const emptyForm: LinkFormData = {
  title: '',
  image: '',
  link: '',
  category: 'moda',
  platform: 'shopee',
  price: '',
  originalPrice: '',
  badge: '',
}

export default function AdminPage() {
  const [links, setLinks] = useState<AffiliateLink[]>(initialLinks)
  const [search, setSearch] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingLink, setEditingLink] = useState<AffiliateLink | null>(null)
  const [trackingStats, setTrackingStats] = useState({ total: 0, today: 0, topProducts: [] as { productId: string; count: number }[] })
  
  // Carrega estatísticas de tracking
  useEffect(() => {
    const stats = getClickStats()
    setTrackingStats(stats)
  }, [])
  const [formData, setFormData] = useState<LinkFormData>(emptyForm)

  const filteredLinks = links.filter((link) =>
    link.title.toLowerCase().includes(search.toLowerCase())
  )

  const handleOpenDialog = (link?: AffiliateLink) => {
    if (link) {
      setEditingLink(link)
      setFormData({
        title: link.title,
        image: link.image,
        link: link.link,
        category: link.category,
        platform: link.platform,
        price: link.price.toString(),
        originalPrice: link.originalPrice?.toString() || '',
        badge: link.badge || '',
      })
    } else {
      setEditingLink(null)
      setFormData(emptyForm)
    }
    setIsDialogOpen(true)
  }

  const handleSave = () => {
    if (!formData.title || !formData.link || !formData.price) return

    if (editingLink) {
      setLinks((prev) =>
        prev.map((l) =>
          l.id === editingLink.id
            ? {
                ...l,
                ...formData,
                price: parseFloat(formData.price),
                originalPrice: formData.originalPrice
                  ? parseFloat(formData.originalPrice)
                  : undefined,
                badge: formData.badge || undefined,
              }
            : l
        )
      )
    } else {
      const newLink: AffiliateLink = {
        id: Date.now().toString(),
        ...formData,
        price: parseFloat(formData.price),
        originalPrice: formData.originalPrice
          ? parseFloat(formData.originalPrice)
          : undefined,
        badge: formData.badge || undefined,
        active: true,
        clicks: 0,
        createdAt: new Date(),
      }
      setLinks((prev) => [newLink, ...prev])
    }

    setIsDialogOpen(false)
    setEditingLink(null)
    setFormData(emptyForm)
  }

  const handleDelete = (id: string) => {
    setLinks((prev) => prev.filter((l) => l.id !== id))
  }

  const handleToggleActive = (id: string) => {
    setLinks((prev) =>
      prev.map((l) => (l.id === id ? { ...l, active: !l.active } : l))
    )
  }

  return (
    <FavoritesProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20">
          <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            {/* Page Header */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Dashboard Admin
                </h1>
                <p className="mt-1 text-muted-foreground">
                  Gerencie seus links de afiliados
                </p>
              </div>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button
                    className="gap-2 bg-primary text-primary-foreground"
                    onClick={() => handleOpenDialog()}
                  >
                    <Plus className="h-4 w-4" />
                    Adicionar Produto
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>
                      {editingLink ? 'Editar Produto' : 'Novo Produto'}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="title">Título</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) =>
                          setFormData({ ...formData, title: e.target.value })
                        }
                        placeholder="Nome do produto"
                        className="bg-input"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="image">URL da Imagem</Label>
                      <Input
                        id="image"
                        value={formData.image}
                        onChange={(e) =>
                          setFormData({ ...formData, image: e.target.value })
                        }
                        placeholder="https://..."
                        className="bg-input"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="link">Link de Afiliado</Label>
                      <Input
                        id="link"
                        value={formData.link}
                        onChange={(e) =>
                          setFormData({ ...formData, link: e.target.value })
                        }
                        placeholder="https://..."
                        className="bg-input"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="category">Categoria</Label>
                        <Select
                          value={formData.category}
                          onValueChange={(value) =>
                            setFormData({
                              ...formData,
                              category: value as Category,
                            })
                          }
                        >
                          <SelectTrigger className="bg-input">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat.id} value={cat.id}>
                                {cat.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="platform">Plataforma</Label>
                        <Select
                          value={formData.platform}
                          onValueChange={(value) =>
                            setFormData({
                              ...formData,
                              platform: value as Platform,
                            })
                          }
                        >
                          <SelectTrigger className="bg-input">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(platformNames).map(([key, name]) => (
                              <SelectItem key={key} value={key}>
                                {name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="price">Preço (R$)</Label>
                        <Input
                          id="price"
                          type="number"
                          step="0.01"
                          value={formData.price}
                          onChange={(e) =>
                            setFormData({ ...formData, price: e.target.value })
                          }
                          placeholder="99.90"
                          className="bg-input"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="originalPrice">Preço Original (R$)</Label>
                        <Input
                          id="originalPrice"
                          type="number"
                          step="0.01"
                          value={formData.originalPrice}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              originalPrice: e.target.value,
                            })
                          }
                          placeholder="199.90"
                          className="bg-input"
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="badge">Badge (opcional)</Label>
                      <Select
                        value={formData.badge}
                        onValueChange={(value) =>
                          setFormData({
                            ...formData,
                            badge: value as AffiliateLink['badge'] | '',
                          })
                        }
                      >
                        <SelectTrigger className="bg-input">
                          <SelectValue placeholder="Selecione um badge" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">Nenhum</SelectItem>
                          <SelectItem value="bestseller">Mais vendido</SelectItem>
                          <SelectItem value="trending">Bombando</SelectItem>
                          <SelectItem value="secret">Achado secreto</SelectItem>
                          <SelectItem value="limited">Últimas unidades</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setIsDialogOpen(false)}
                    >
                      Cancelar
                    </Button>
                    <Button
                      className="bg-primary text-primary-foreground"
                      onClick={handleSave}
                    >
                      {editingLink ? 'Salvar' : 'Adicionar'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats Grid */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <Card key={stat.title} className="border-border bg-card">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </CardTitle>
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-foreground">
                        {stat.value}
                      </div>
                      <p className="text-xs text-emerald-500">{stat.change} este mês</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Links Table */}
            <Card className="border-border bg-card">
              <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-foreground">Links de Afiliados</CardTitle>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Buscar produtos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10 bg-input"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                          Produto
                        </th>
                        <th className="hidden py-3 text-left text-sm font-medium text-muted-foreground md:table-cell">
                          Plataforma
                        </th>
                        <th className="hidden py-3 text-left text-sm font-medium text-muted-foreground sm:table-cell">
                          Preço
                        </th>
                        <th className="hidden py-3 text-left text-sm font-medium text-muted-foreground lg:table-cell">
                          Cliques
                        </th>
                        <th className="py-3 text-left text-sm font-medium text-muted-foreground">
                          Status
                        </th>
                        <th className="py-3 text-right text-sm font-medium text-muted-foreground">
                          Ações
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLinks.map((link) => (
                        <tr
                          key={link.id}
                          className="border-b border-border last:border-0"
                        >
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-muted shrink-0">
                                <Image
                                  src={link.image}
                                  alt={link.title}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate font-medium text-foreground">
                                  {link.title}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  {categories.find((c) => c.id === link.category)?.name}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="hidden py-4 md:table-cell">
                            <span className="text-sm text-foreground">
                              {platformNames[link.platform]}
                            </span>
                          </td>
                          <td className="hidden py-4 sm:table-cell">
                            <div>
                              <span className="font-medium text-primary">
                                R$ {link.price.toFixed(2).replace('.', ',')}
                              </span>
                              {link.originalPrice && (
                                <span className="ml-2 text-sm text-muted-foreground line-through">
                                  R$ {link.originalPrice.toFixed(2).replace('.', ',')}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="hidden py-4 lg:table-cell">
                            <span className="text-sm text-foreground">
                              {link.clicks.toLocaleString()}
                            </span>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center gap-2">
                              <Switch
                                checked={link.active}
                                onCheckedChange={() => handleToggleActive(link.id)}
                              />
                              <span
                                className={cn(
                                  "text-sm",
                                  link.active
                                    ? "text-emerald-500"
                                    : "text-muted-foreground"
                                )}
                              >
                                {link.active ? 'Ativo' : 'Inativo'}
                              </span>
                            </div>
                          </td>
                          <td className="py-4">
                            <div className="flex items-center justify-end gap-2">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem
                                    onClick={() => handleOpenDialog(link)}
                                  >
                                    <Pencil className="mr-2 h-4 w-4" />
                                    Editar
                                  </DropdownMenuItem>
                                  <DropdownMenuItem asChild>
                                    <a
                                      href={link.link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <ExternalLink className="mr-2 h-4 w-4" />
                                      Ver link
                                    </a>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={() => handleToggleActive(link.id)}
                                  >
                                    {link.active ? (
                                      <>
                                        <EyeOff className="mr-2 h-4 w-4" />
                                        Desativar
                                      </>
                                    ) : (
                                      <>
                                        <Eye className="mr-2 h-4 w-4" />
                                        Ativar
                                      </>
                                    )}
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    className="text-destructive"
                                    onClick={() => handleDelete(link.id)}
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Excluir
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  {filteredLinks.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                      <h3 className="mt-4 text-lg font-semibold text-foreground">
                        Nenhum produto encontrado
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        Adicione seu primeiro link de afiliado
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </FavoritesProvider>
  )
}
