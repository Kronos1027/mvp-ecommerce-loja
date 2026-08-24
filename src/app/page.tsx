"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingBag, Search, Heart, Star, Truck, Shield, RefreshCw, CreditCard, ChevronRight, ArrowUp, Check, Plus, Minus, Trash2, Zap, Award, Headphones, Watch, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "sonner";

// ============================================================
// Data
// ============================================================

const CATEGORIES = [
  { id: "todos", name: "Todos", icon: Zap },
  { id: "audio", name: "Áudio", icon: Headphones },
  { id: "wearable", name: "Wearables", icon: Watch },
  { id: "mobile", name: "Smartphones", icon: Smartphone },
];

const PRODUCTS = [
  { id: 1, name: "Fone Bluetooth Lumen Pro X", category: "audio", price: 449.90, oldPrice: 599.90, rating: 4.9, reviews: 1240, badge: "Mais vendido", colors: ["#1a1a2e", "#4F46E5", "#dc2626"] },
  { id: 2, name: "Smartwatch Lumen Active 2", category: "wearable", price: 899.00, oldPrice: 1199.00, rating: 4.8, reviews: 856, badge: "Novo", colors: ["#1a1a2e", "#f59e0b"] },
  { id: 3, name: "Caixa de Som Lumen Boom", category: "audio", price: 329.00, oldPrice: 449.00, rating: 4.7, reviews: 432, badge: null, colors: ["#1a1a2e", "#10b981"] },
  { id: 4, name: "Earbuds Lumen Air Mini", category: "audio", price: 199.90, oldPrice: 279.90, rating: 4.6, reviews: 2103, badge: "Oferta", colors: ["#ffffff", "#1a1a2e"] },
  { id: 5, name: "Smartphone Lumen Phone 5", category: "mobile", price: 2499.00, oldPrice: 2999.00, rating: 4.9, reviews: 567, badge: "Lançamento", colors: ["#1a1a2e", "#4F46E5", "#dc2626"] },
  { id: 6, name: "Pulseira Fitness Lumen Band", category: "wearable", price: 179.90, oldPrice: 249.90, rating: 4.5, reviews: 1890, badge: null, colors: ["#1a1a2e", "#f59e0b", "#10b981"] },
  { id: 7, name: "Carregador Wireless Lumen Charge", category: "mobile", price: 89.90, oldPrice: 129.90, rating: 4.4, reviews: 745, badge: "Oferta", colors: ["#1a1a2e"] },
  { id: 8, name: "Fone Gamer Lumen RGB Ultra", category: "audio", price: 559.00, oldPrice: 699.00, rating: 4.8, reviews: 623, badge: "Gamer", colors: ["#1a1a2e", "#dc2626"] },
];

const BENEFITS = [
  { icon: Truck, title: "Frete grátis", desc: "Para todo o Brasil em compras acima de R$ 99" },
  { icon: RefreshCw, title: "30 dias de troca", desc: "Não gostou? Devolva sem custo" },
  { icon: Shield, title: "Garantia estendida", desc: "Até 12 meses em todos os produtos" },
  { icon: CreditCard, title: "Parcele sem juros", desc: "Até 12x no cartão" },
];

// ============================================================
// Cart
// ============================================================

type CartItem = { id: number; name: string; price: number; qty: number };

function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const add = (p: typeof PRODUCTS[0]) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === p.id);
      if (existing) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { id: p.id, name: p.name, price: p.price, qty: 1 }];
    });
    toast.success(`${p.name} adicionado ao carrinho`);
  };
  const remove = (id: number) => setItems(prev => prev.filter(i => i.id !== id));
  const updateQty = (id: number, delta: number) => setItems(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = items.reduce((sum, i) => sum + i.qty, 0);
  return { items, add, remove, updateQty, total, count };
}

// ============================================================
// Components
// ============================================================

function Navbar({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-all ${scrolled ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm" : "bg-background"}`}>
      <div className="bg-primary text-primary-foreground text-center text-xs py-2 font-medium">
        🚚 Frete grátis em todo o Brasil · Parcele em até 12x sem juros
      </div>
      <nav className="container mx-auto max-w-6xl px-4 lg:px-6 h-16 flex items-center justify-between gap-4">
        <a href="#topo" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">Lumen</span>
        </a>
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Buscar produtos..." className="pl-9 rounded-full bg-secondary/50" />
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="hidden sm:flex"><Heart className="w-5 h-5" /></Button>
          <Button variant="ghost" size="icon" className="relative" onClick={onCartClick}>
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 flex items-center justify-center text-[10px] rounded-full">{cartCount}</Badge>}
          </Button>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)}>{open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}</button>
        </div>
      </nav>
      {open && <div className="lg:hidden border-t border-border px-4 py-3"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" /><Input placeholder="Buscar..." className="pl-9 rounded-full" /></div></div>}
    </header>
  );
}

function BenefitsBar() {
  return (
    <section className="border-b border-border bg-secondary/30">
      <div className="container mx-auto max-w-6xl px-4 lg:px-6 py-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {BENEFITS.map((b, i) => {
            const Icon = b.icon;
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{b.title}</div>
                  <div className="text-xs text-muted-foreground truncate hidden sm:block">{b.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section id="topo" className="relative py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-primary/8 blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/30 blur-3xl" />
      </div>
      <div className="container mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <Badge className="mb-4 rounded-full">🔥 Black Week — até 40% OFF</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] text-balance">
              Tecnologia que <span className="gradient-text">ilumina</span> seu dia
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-lg">
              Fones, smartwatches e gadgets premium com a melhor relação custo-benefício do mercado. Frete grátis e parcelamento sem juros.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="rounded-xl h-12 px-8"><a href="#produtos"><ShoppingBag className="w-4 h-4 mr-2" />Comprar agora</a></Button>
              <Button asChild size="lg" variant="outline" className="rounded-xl h-12 px-8"><a href="#beneficios">Saiba mais</a></Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5"><div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}</div><span>4.8 · 8.500+ avaliações</span></div>
            </div>
          </div>
          <div className="relative animate-fade-in">
            <div className="aspect-square max-w-md mx-auto relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 via-accent to-secondary rotate-6" />
              <div className="absolute inset-0 rounded-3xl bg-card border border-border shadow-2xl flex items-center justify-center -rotate-3">
                <div className="text-center p-8">
                  <Headphones className="w-24 h-24 text-primary/30 mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">[Imagem do produto em destaque]</p>
                  <div className="mt-6 flex justify-center gap-2">
                    <Badge variant="secondary">ANC</Badge>
                    <Badge variant="secondary">40h bateria</Badge>
                    <Badge variant="secondary">Bluetooth 5.3</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductGrid({ onAdd }: { onAdd: (p: typeof PRODUCTS[0]) => void }) {
  const [activeCat, setActiveCat] = useState("todos");
  const filtered = activeCat === "todos" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCat);
  return (
    <section id="produtos" className="py-16 lg:py-24">
      <div className="container mx-auto max-w-6xl px-4 lg:px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Produtos em destaque</h2>
            <p className="text-muted-foreground mt-1">{filtered.length} produtos encontrados</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(c => (
              <button key={c.id} onClick={() => setActiveCat(c.id)} className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${activeCat === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"}`}>
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {filtered.map(p => (
            <Card key={p.id} className="group hover:shadow-lg transition-all border-border/60 overflow-hidden">
              <div className="relative aspect-square bg-gradient-to-br from-secondary/50 to-accent/30 flex items-center justify-center">
                {p.badge && <Badge className="absolute top-3 left-3 rounded-full text-[10px]">{p.badge}</Badge>}
                <Button variant="ghost" size="icon" className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity"><Heart className="w-4 h-4" /></Button>
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {p.category === "audio" && <Headphones className="w-8 h-8 text-primary/40" />}
                  {p.category === "wearable" && <Watch className="w-8 h-8 text-primary/40" />}
                  {p.category === "mobile" && <Smartphone className="w-8 h-8 text-primary/40" />}
                </div>
              </div>
              <CardContent className="p-3 lg:p-4">
                <div className="flex items-center gap-1 mb-1.5">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-muted-foreground">{p.rating} · {p.reviews}</span>
                </div>
                <h3 className="font-medium text-sm leading-tight mb-2 line-clamp-2 min-h-[2.5rem]">{p.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  {p.colors.map((c, i) => <div key={i} className="w-3.5 h-3.5 rounded-full border border-border" style={{ background: c }} />)}
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-lg font-bold">R$ {p.price.toFixed(2).replace(".", ",")}</span>
                  {p.oldPrice && <span className="text-xs text-muted-foreground line-through">R$ {p.oldPrice.toFixed(2).replace(".", ",")}</span>}
                </div>
                <Button onClick={() => onAdd(p)} size="sm" className="w-full rounded-lg h-9 text-xs">
                  <ShoppingBag className="w-3.5 h-3.5 mr-1" />Adicionar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CartSheet({ open, onOpenChange, items, onRemove, onUpdateQty, total }: {
  open: boolean; onOpenChange: (v: boolean) => void; items: CartItem[]; onRemove: (id: number) => void; onUpdateQty: (id: number, delta: number) => void; total: number;
}) {
  const freight = total >= 99 ? 0 : 15.90;
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0">
        <SheetHeader className="p-5 border-b border-border">
          <SheetTitle className="flex items-center gap-2"><ShoppingBag className="w-5 h-5" />Carrinho ({items.length})</SheetTitle>
        </SheetHeader>
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <ShoppingBag className="w-12 h-12 text-muted-foreground/30 mb-3" />
            <p className="text-muted-foreground">Seu carrinho está vazio</p>
            <Button variant="outline" className="mt-4" onClick={() => onOpenChange(false)}>Continuar comprando</Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scroll-smooth">
              {items.map(item => (
                <div key={item.id} className="flex gap-3 p-3 rounded-xl border border-border/60">
                  <div className="w-16 h-16 rounded-lg bg-secondary/50 flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-6 h-6 text-muted-foreground/40" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium leading-tight line-clamp-2">{item.name}</h4>
                    <div className="text-sm font-bold text-primary mt-1">R$ {item.price.toFixed(2).replace(".", ",")}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <Button variant="outline" size="icon" className="w-7 h-7 rounded-md" onClick={() => onUpdateQty(item.id, -1)}><Minus className="w-3 h-3" /></Button>
                      <span className="text-sm font-medium w-6 text-center">{item.qty}</span>
                      <Button variant="outline" size="icon" className="w-7 h-7 rounded-md" onClick={() => onUpdateQty(item.id, 1)}><Plus className="w-3 h-3" /></Button>
                      <Button variant="ghost" size="icon" className="w-7 h-7 rounded-md ml-auto text-muted-foreground hover:text-destructive" onClick={() => onRemove(item.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border p-5 space-y-3">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>R$ {total.toFixed(2).replace(".", ",")}</span></div>
                <div className="flex justify-between text-muted-foreground"><span>Frete</span><span>{freight === 0 ? "Grátis" : `R$ ${freight.toFixed(2).replace(".", ",")}`}</span></div>
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-base"><span>Total</span><span>R$ {(total + freight).toFixed(2).replace(".", ",")}</span></div>
              </div>
              <Button className="w-full rounded-xl h-12" onClick={() => { toast.success("Pedido finalizado!", { description: "Redirecionando para pagamento..." }); onOpenChange(false); }}>
                Finalizar compra <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
              <p className="text-xs text-center text-muted-foreground">🔒 Pagamento seguro · SSL 256-bit</p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto max-w-2xl px-4 lg:px-6 text-center">
        <h2 className="text-3xl font-bold mb-3">Receba ofertas exclusivas</h2>
        <p className="text-primary-foreground/80 mb-6">Cadastre-se e ganhe 10% OFF na primeira compra + cupons semanais.</p>
        {done ? (
          <div className="flex items-center justify-center gap-2 text-lg font-medium"><Check className="w-5 h-5" />Cadastrado! Verifique seu email.</div>
        ) : (
          <form onSubmit={e => { e.preventDefault(); if (email) { setDone(true); toast.success("Cadastrado com sucesso!"); } }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input type="email" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} required className="flex-1 h-12 rounded-xl bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
            <Button type="submit" size="lg" variant="secondary" className="rounded-xl h-12 px-6">Quero meu cupom</Button>
          </form>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto max-w-6xl px-4 lg:px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center"><Zap className="w-5 h-5 text-primary-foreground" /></div>
              <span className="font-bold text-xl">Lumen Store</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">Tecnologia premium com o melhor preço. Frete grátis, parcelamento sem juros e 30 dias de troca garantida.</p>
          </div>
          <div><div className="text-xs uppercase tracking-widest text-primary mb-3">Loja</div><ul className="space-y-2 text-sm text-muted-foreground"><li><a href="#produtos" className="hover:text-primary">Produtos</a></li><li>Promoções</li><li>Lançamentos</li><li>Mais vendidos</li></ul></div>
          <div><div className="text-xs uppercase tracking-widest text-primary mb-3">Ajuda</div><ul className="space-y-2 text-sm text-muted-foreground"><li>Frete e entrega</li><li>Trocas e devoluções</li><li>Formas de pagamento</li><li><a href="https://wa.me/5531984204881?text=Olá!%20Vi%20a%20Lumen%20Store%20e%20tenho%20uma%20dúvida." target="_blank" rel="noopener noreferrer" className="hover:text-primary inline-flex items-center gap-1"><svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>WhatsApp (31) 98420-4881</a></li></ul></div>
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} Lumen Store. CNPJ 00.000.000/0001-00</div>
          <div>Site por <a href="https://kronos1027.github.io/portifolio/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">NATSKY</a></div>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const onScroll = () => setShow(window.scrollY > 600); window.addEventListener("scroll", onScroll); return () => window.removeEventListener("scroll", onScroll); }, []);
  if (!show) return null;
  return <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full border border-border bg-card shadow-md hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center"><ArrowUp className="w-5 h-5" /></button>;
}

export default function Home() {
  const cart = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar cartCount={cart.count} onCartClick={() => setCartOpen(true)} />
      <main className="flex-1">
        <BenefitsBar />
        <Hero />
        <ProductGrid onAdd={cart.add} />
        <NewsletterSection />
      </main>
      <Footer />
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} items={cart.items} onRemove={cart.remove} onUpdateQty={cart.updateQty} total={cart.total} />
      <BackToTop />
    </div>
  );
}
