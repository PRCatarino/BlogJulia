import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import powerbank50000 from "@/assets/powerbank-50000.png";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden mesh-gradient">
      <div className="floating-orb w-72 h-72 bg-primary/18 top-16 -left-24" style={{ animationDelay: "0s" }} />
      <div className="floating-orb w-96 h-96 bg-primary/8 bottom-8 -right-24" style={{ animationDelay: "3s" }} />

      <div className="absolute inset-0 line-grid opacity-[0.14]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      <div className="page-shell relative z-10 grid w-full items-center gap-10 py-16 lg:grid-cols-2 lg:gap-14 lg:py-22">
        <div className="space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex rounded-full border border-white/10 bg-card/60 px-4 py-2 text-[10px] font-mono font-medium uppercase tracking-[0.35em] text-muted-foreground"
          >
            Guia de compra&nbsp;|&nbsp;2025
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="block text-foreground">Os melhores</span>
            <span className="mt-1 block text-gradient-hero">power banks</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mx-auto max-w-md text-base leading-relaxed text-muted-foreground lg:mx-0"
          >
            Comparativo visual com links reais para compra: capacidade, formato compacto, MagSafe e opções com melhor equilíbrio — no estilo Neon Curator.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.25, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative product-image-glow">
            <motion.img
              src={powerbank50000}
              alt="Power bank em destaque — imagem do catálogo do projeto"
              className="relative z-10 w-64 max-w-full drop-shadow-2xl sm:w-72 md:w-80"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.4, repeat: Infinity }}>
          <a href="#produtos" aria-label="Rolar para os produtos" className="text-muted-foreground transition-colors hover:text-primary">
            <ChevronDown className="h-6 w-6" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
