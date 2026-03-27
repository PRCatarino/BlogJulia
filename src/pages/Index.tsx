import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import { Zap, Battery, Shield, Smartphone, Wifi, Cable } from "lucide-react";

import powerbank50000 from "@/assets/powerbank-50000.png";
import powerbankI2go from "@/assets/powerbank-i2go.png";
import magsafeCharger from "@/assets/magsafe-charger.png";
import powerbankCasenn1 from "@/assets/powerbank-casenn-1.png";
import powerbankCasenn2 from "@/assets/powerbank-casenn-2.png";

const products = [
  {
    image: powerbank50000,
    title: "Power Bank Turbo Carregador Portátil 50.000mAh",
    capacity: "50.000mAh",
    features: ["Carga Turbo ultra rápida", "Múltiplas portas USB", "Display LED digital", "Alça portátil inclusa"],
    link: "https://meli.la/1VAA4J8",
    badge: "Maior Capacidade",
    featured: true,
  },
  {
    image: powerbankI2go,
    title: "Carregador Portátil Power Bank Turbo i2GO 20000mAh 20W",
    capacity: "20.000mAh • 20W",
    features: ["Marca i2GO", "Carga rápida 20W", "Design compacto premium"],
    link: "https://meli.la/1EDiYYA",
    badge: "Mais Vendido",
  },
  {
    image: magsafeCharger,
    title: "Carregador MagSafe Por Indução Sem Fio Compatível Com iPhone",
    capacity: "Sem Fio",
    features: ["Carregamento por indução", "Compatível com iPhone", "Fixação magnética"],
    link: "https://meli.la/2xN8Z9D",
    badge: "Sem Fio",
  },
  {
    image: powerbankCasenn1,
    title: "Power Bank 20000mAh Carga Rápida 22.5W Turbo USB-C Casenn",
    capacity: "20.000mAh • 22.5W",
    features: ["USB-C Turbo 22.5W", "Cabos embutidos", "Compacto para viagem"],
    link: "https://meli.la/2Ec3QgK",
  },
  {
    image: powerbankCasenn2,
    title: "Carregador Portátil 20000 Turbo 22.5W Premium Casenn",
    capacity: "20.000mAh • 22.5W",
    features: ["Premium Universal", "Display LCD digital", "Cabos integrados"],
    link: "https://meli.la/2Heatc1",
    badge: "Premium",
  },
];

const categories = [
  { icon: Battery, label: "Alta Capacidade", desc: "Até 50.000mAh" },
  { icon: Zap, label: "Carga Turbo", desc: "Até 22.5W" },
  { icon: Wifi, label: "Sem Fio", desc: "MagSafe" },
  { icon: Cable, label: "Cabos Embutidos", desc: "Praticidade" },
  { icon: Smartphone, label: "Universal", desc: "Todos os celulares" },
  { icon: Shield, label: "Compra Segura", desc: "Via Mercado Livre" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Noise texture */}
      <div className="noise-overlay" />

      <HeroSection />

      {/* Categories strip */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="hidden md:block border-y border-border bg-secondary/20 backdrop-blur-sm relative z-10"
      >
        <div className="container mx-auto px-4 py-7">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-7 py-1">
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className="flex items-center gap-3 flex-shrink-0 min-h-12"
              >
                <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center">
                  <cat.icon className="h-[18px] w-[18px] text-primary" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground whitespace-nowrap">{cat.label}</p>
                  <p className="text-[11px] text-muted-foreground whitespace-nowrap">{cat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Products Grid */}
      <section id="produtos" className="container mx-auto px-4 py-20 md:py-28 relative overflow-hidden">
        {/* Background orbs */}
        <div className="floating-orb w-64 h-64 bg-primary/5 top-20 -right-32" style={{ animationDelay: '2s' }} />
        <div className="floating-orb w-48 h-48 bg-accent/5 bottom-40 -left-24" style={{ animationDelay: '4s' }} />

        <div className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 text-xs font-mono text-muted-foreground uppercase tracking-widest"
          >
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Seleção curada
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-foreground"
          >
            Produtos em{" "}
            <span className="text-gradient-primary">Destaque</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-muted-foreground max-w-lg mx-auto text-base"
          >
            Clique em "Comprar Agora" e garanta o seu com os melhores preços do Mercado Livre.
          </motion.p>
        </div>

        {/* Bento-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {/* Featured product spans 2 cols on desktop */}
          <div className="lg:col-span-2 lg:row-span-1">
            <ProductCard {...products[0]} index={0} />
          </div>

          {products.slice(1).map((product, i) => (
            <ProductCard key={i + 1} {...product} index={i + 1} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 pb-20"
      >
        <div className="glass-card rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="floating-orb w-40 h-40 bg-primary/10 -top-10 -right-10" />
          <div className="floating-orb w-32 h-32 bg-accent/10 -bottom-10 -left-10" style={{ animationDelay: '3s' }} />

          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-black tracking-tight text-foreground relative z-10"
          >
            Não fique sem bateria.{" "}
            <span className="text-gradient-primary">Escolha o seu.</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-4 mb-8 max-w-md mx-auto relative z-10"
          >
            Todos os produtos selecionados com frete e garantia pelo Mercado Livre.
          </motion.p>

          <motion.a
            href="#produtos"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-4 text-base font-bold text-primary-foreground shadow-[0_0_30px_hsl(173_80%_50%/0.3)] hover:shadow-[0_0_50px_hsl(173_80%_50%/0.5)] transition-shadow duration-300 relative z-10"
          >
            <Zap className="h-5 w-5" />
            Ver Produtos
          </motion.a>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-border py-8 relative z-10">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 Top Power Banks — Links de afiliado. Preços sujeitos a alteração.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
