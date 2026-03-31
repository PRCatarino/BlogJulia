import { motion } from "framer-motion";

type FashionSectionHeaderProps = {
  /** Imagem “grupo” à direita no desktop (ex.: arquivo com `grupo` no nome em `blusas-feminas/`). */
  heroImageSrc?: string;
};

const FashionSectionHeader = ({ heroImageSrc }: FashionSectionHeaderProps) => {
  return (
    <div className="relative overflow-x-clip border-b border-white/[0.06] md:overflow-visible">
      <div className="absolute inset-0 mesh-gradient opacity-95" />
      <div className="absolute inset-0 line-grid opacity-[0.12]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 text-center md:py-24 md:text-left lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-28">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex rounded-full border border-white/10 bg-card/60 px-4 py-2 text-[10px] font-mono font-medium uppercase tracking-[0.35em] text-muted-foreground"
          >
            Guia de compra&nbsp;|&nbsp;2025
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="block text-foreground">As mais vendidas</span>
            <span className="mt-1 block text-gradient-fashion">blusas femininas</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.22 }}
            className="mx-auto max-w-lg text-base leading-relaxed text-muted-foreground md:mx-0"
          >
            Visual Neon com carrossel horizontal: fotos reais e links diretos para cada peça.
          </motion.p>

          <motion.a
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            href="#carrossel-blusas"
            className="inline-flex rounded-xl border border-primary/35 bg-primary/10 px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary/20"
          >
            Ver carrossel
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 hidden min-h-[min(42vh,400px)] py-4 [perspective:1800px] lg:mt-0 lg:flex lg:min-h-[min(52vh,540px)] lg:items-center lg:justify-end lg:overflow-visible lg:py-10 lg:pl-4"
        >
          {heroImageSrc ? (
            <div
              className="relative isolate origin-[center_center] [transform-style:preserve-3d] motion-safe:will-change-transform"
              style={{
                transform: "rotateY(-11deg) rotateX(2deg) scale(1.02)",
              }}
            >
              <div
                className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,hsl(168_100%_50%/0.14),transparent_72%)] blur-2xl"
                aria-hidden
              />
              <div className="relative inline-block max-w-[min(92vw,620px)]">
                <img
                  src={heroImageSrc}
                  alt="Blusas femininas em destaque"
                  className="relative max-h-[min(48vh,520px)] w-auto max-w-full rounded-[1.75rem] object-contain shadow-[0_28px_56px_-8px_rgba(0,0,0,0.5)] lg:max-h-[min(54vh,580px)] sm:rounded-[2.25rem]"
                  loading="eager"
                  draggable={false}
                />
                <div
                  className="pointer-events-none absolute inset-x-[-4%] bottom-0 z-10 h-[45%] rounded-b-[1.75rem] bg-gradient-to-t from-background from-25% via-background/40 to-transparent sm:rounded-b-[2.25rem]"
                  aria-hidden
                />
              </div>
            </div>
          ) : (
            <div
              className="h-64 w-full max-w-lg bg-gradient-to-br from-primary/10 via-transparent to-accent/5"
              aria-hidden
            />
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default FashionSectionHeader;
