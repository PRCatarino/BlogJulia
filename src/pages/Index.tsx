import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";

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
    features: [
      "Carga turbo ultra rápida para várias recargas no dia.",
      "Múltiplas portas USB",
      "Display LED digital",
      "Alça portátil inclusa",
    ],
    link: "https://meli.la/1VAA4J8",
    badge: "Melhor desempenho",
  },
  {
    image: powerbankI2go,
    title: "Carregador Portátil Power Bank Turbo i2GO 20000mAh 20W",
    capacity: "20.000mAh • 20W",
    features: [
      "Design compacto para bolso e uso urbano.",
      "Carga rápida 20W",
      "Marca i2GO",
    ],
    link: "https://meli.la/1EDiYYA",
    badge: "Mais compacto",
  },
  {
    image: magsafeCharger,
    title: "Carregador MagSafe Por Indução Sem Fio Compatível Com iPhone",
    capacity: "Sem Fio",
    features: ["Indução magnética", "Compatível com iPhone", "Fixação estável"],
    link: "https://meli.la/2xN8Z9D",
    badge: "Sem fio",
  },
  {
    image: powerbankCasenn1,
    title: "Power Bank 20000mAh Carga Rápida 22.5W Turbo USB-C Casenn",
    capacity: "20.000mAh • 22.5W",
    features: ["USB-C turbo", "Cabos embutidos", "Viagem"],
    link: "https://meli.la/2Ec3QgK",
  },
  {
    image: powerbankCasenn2,
    title: "Carregador Portátil 20000 Turbo 22.5W Premium Casenn",
    capacity: "20.000mAh • 22.5W",
    features: [
      "Display LCD para acompanhar carga.",
      "Cabos integrados",
      "Acabamento premium",
      "Universal — celular e acessórios",
    ],
    link: "https://meli.la/2Heatc1",
    badge: "Melhor custo-benefício",
  },
];

const Index = () => {
  return (
    <div className="relative bg-background text-foreground" aria-label="Power banks">
      <HeroSection />

      <section id="produtos" className="page-shell scroll-mt-24 pb-14 pt-8 md:pb-16 md:pt-10">
        <div className="mb-7 max-w-3xl space-y-3 md:mb-9">
          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-black uppercase leading-[1.05] tracking-tight text-foreground sm:text-4xl md:text-[2.75rem]"
          >
            Best picks <span className="text-gradient-primary">Neon</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            Mesma largura do conteúdo, gutter <span className="font-mono text-foreground/80">gap-3</span> e altura dos dois blocos laterais igual à metade do destaque — sem “buracos” desalinhados.
          </motion.p>
        </div>

        <div className="flex flex-col gap-3">
          {/* Grid isolado com altura mínima: 1fr 1fr passa a dividir de verdade entre os dois cards da direita */}
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:grid-rows-[1fr_1fr] lg:items-stretch lg:gap-3 lg:min-h-[28rem]">
            <div className="flex min-h-0 lg:col-span-8 lg:row-span-2">
              <ProductCard {...products[0]} index={0} variant="hero" />
            </div>
            <div className="flex min-h-0 lg:col-span-4 lg:row-start-1">
              <ProductCard {...products[1]} index={1} variant="side" />
            </div>
            <div className="flex min-h-0 lg:col-span-4 lg:row-start-2">
              <ProductCard {...products[2]} index={2} variant="side" />
            </div>
          </div>

          <ProductCard {...products[4]} index={3} variant="wide" badge={products[4].badge} />

          <div className="flex justify-center">
            <div className="w-full lg:w-4/12">
              <ProductCard {...products[3]} index={4} variant="tile" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
