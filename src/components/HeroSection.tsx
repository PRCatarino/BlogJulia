import { motion } from "framer-motion";
import { Zap, ChevronDown, TrendingUp } from "lucide-react";
import powerbank50000 from "@/assets/powerbank-50000.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-gradient">
      {/* Floating orbs */}
      <div className="floating-orb w-72 h-72 bg-primary/20 top-20 -left-20" style={{ animationDelay: '0s' }} />
      <div className="floating-orb w-96 h-96 bg-accent/10 bottom-10 -right-20" style={{ animationDelay: '3s' }} />
      <div className="floating-orb w-48 h-48 bg-primary/10 top-1/2 left-1/2" style={{ animationDelay: '5s' }} />

      {/* Grid overlay */}
      <div className="absolute inset-0 line-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

      <div className="relative z-10 container mx-auto px-4 grid lg:grid-cols-2 gap-10 lg:gap-12 items-center py-16 sm:py-20">
        {/* Text side */}
        <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 text-xs sm:text-sm text-primary font-mono"
          >
            <TrendingUp className="h-4 w-4" />
            Top Vendas 2025
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.95] sm:leading-[0.9]"
          >
            <span className="text-foreground">Os</span>
            <br />
            <span className="text-foreground">Melhores</span>
            <br />
            <span className="text-gradient-hero">Power Banks</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="text-base sm:text-lg text-muted-foreground max-w-md leading-relaxed mx-auto lg:mx-0"
          >
            Carregadores portáteis com carga turbo, alta capacidade e os
            melhores preços. Escolha o seu e nunca fique sem bateria.
          </motion.p>

          <motion.a
            href="#produtos"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 rounded-xl bg-primary px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-primary-foreground shadow-[0_0_30px_hsl(173_80%_50%/0.3)] hover:shadow-[0_0_50px_hsl(173_80%_50%/0.5)] transition-shadow duration-300"
          >
            <Zap className="h-5 w-5" />
            Ver Produtos
          </motion.a>
        </div>

        {/* Hero product showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="relative flex items-center justify-center mt-6 lg:mt-0"
        >
          <div className="relative product-image-glow">
            <motion.img
              src={powerbank50000}
              alt="Power Bank 50.000mAh - O Mais Potente"
              className="w-64 sm:w-80 md:w-96 h-auto drop-shadow-2xl relative z-10"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Specs floating pills */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.2 }}
              className="hidden sm:block absolute top-4 sm:top-8 right-2 sm:-right-4 glass-card rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-mono text-primary"
            >
              50.000mAh
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.4 }}
              className="hidden sm:block absolute bottom-8 sm:bottom-20 left-2 sm:-left-4 glass-card rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-mono text-accent"
            >
              Carga Turbo ⚡
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="h-6 w-6 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
