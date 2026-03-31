import { motion } from "framer-motion";
import { Battery, ExternalLink, ShoppingCart, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type ProductCardVariant = "hero" | "side" | "tile" | "wide";

export interface ProductCardProps {
  image: string;
  title: string;
  capacity: string;
  features: string[];
  link: string;
  badge?: string;
  index: number;
  variant?: ProductCardVariant;
  price?: string;
  compareAt?: string;
}

function badgeTone(badge?: string) {
  if (!badge) return "bg-primary text-primary-foreground";
  if (badge.includes("Capacidade") || badge.includes("desempenho") || badge.includes("Desempenho")) return "bg-amber-400 text-black";
  if (badge.includes("Vendido") || badge.includes("Compacto")) return "bg-violet-500 text-white";
  if (badge.includes("Fio")) return "bg-sky-500 text-white";
  if (badge.includes("Premium") || badge.includes("custo")) return "bg-emerald-600 text-white";
  return "bg-primary text-primary-foreground";
}

/** Evita badge + linha de capacidade repetindo o mesmo texto (ex.: "Sem fio" em cima e embaixo). */
function normalizeLabel(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isCapacityRedundantWithBadge(badge: string | undefined, capacity: string) {
  if (!badge) return false;
  return normalizeLabel(badge) === normalizeLabel(capacity);
}

const ProductCard = ({
  image,
  title,
  capacity,
  features,
  link,
  badge,
  index,
  variant = "tile",
  price,
  compareAt,
}: ProductCardProps) => {
  const isHero = variant === "hero";
  const isSide = variant === "side";
  const isTile = variant === "tile";
  const isWide = variant === "wide";

  const shortDesc = features[0] ?? "";
  const tagItems = isHero || isSide ? features.slice(1, 4) : features.slice(0, 3);
  const hideCapacityRow = isCapacityRedundantWithBadge(badge, capacity);

  const shell = cn(
    "group relative flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-card/95 shadow-[0_16px_40px_hsl(0_0%_0%/0.35)] transition-[border-color,box-shadow] duration-300",
    "hover:border-primary/30 hover:shadow-[0_0_32px_hsl(168_100%_50%/0.06)]",
    isHero && "border-primary/35 ring-1 ring-primary/20",
  );

  const textBlock = (compact?: boolean) => (
    <div className={cn("flex flex-col justify-center space-y-3", compact ? "px-4 pb-1 pt-4" : "px-5 pb-2 pt-5")}>
      <div className="flex flex-wrap items-center gap-2">
        {badge ? (
          <span
            className={cn(
              "shrink-0 rounded-md px-2.5 py-1 text-[8px] font-black uppercase tracking-widest sm:text-[9px]",
              badgeTone(badge),
            )}
          >
            {badge}
          </span>
        ) : null}
        {!hideCapacityRow ? (
          <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
            <Battery className="h-3.5 w-3.5 shrink-0 opacity-85" />
            <span className="min-w-0 truncate">{capacity}</span>
          </div>
        ) : null}
      </div>
      <h3
        className={cn(
          "font-bold leading-snug text-foreground",
          isHero && "text-xl md:text-2xl",
          isSide && "text-sm leading-snug md:text-[15px]",
          isTile && "text-base",
        )}
      >
        {title}
      </h3>
      {shortDesc && (isHero || isSide) ? (
        <p className="text-[13px] leading-relaxed text-muted-foreground line-clamp-2">{shortDesc}</p>
      ) : null}
      <ul className="flex flex-wrap gap-1.5">
        {tagItems.map((t, i) => (
          <li
            key={i}
            className="rounded border border-white/10 bg-background/55 px-2 py-1 text-[9px] font-mono font-semibold uppercase tracking-wide text-muted-foreground"
          >
            {t.length > 26 ? `${t.slice(0, 26)}…` : t}
          </li>
        ))}
      </ul>
    </div>
  );

  const imageInner = (compact: boolean) => (
    <motion.img
      src={image}
      alt={title}
      loading="lazy"
      className={cn(
        "relative z-10 object-contain drop-shadow-2xl",
        isHero && "max-h-[200px] w-auto max-w-full sm:max-h-[240px] md:max-h-[260px]",
        compact && "max-h-[112px] w-auto sm:max-h-[132px]",
        isTile && "max-h-36 w-auto max-w-full sm:max-h-40",
        isWide && "max-h-48 w-auto max-w-full sm:max-h-52 lg:max-h-64",
      )}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.35 }}
    />
  );

  const heroFooter = (
    <div className="mt-auto flex shrink-0 flex-wrap items-center gap-2 border-t border-white/10 px-4 py-3 sm:gap-3 sm:px-5 sm:py-4">
      {price ? (
        <span className="text-sm font-bold tabular-nums text-foreground sm:text-base">{price}</span>
      ) : (
        <span className="hidden w-0 flex-1 sm:block" aria-hidden />
      )}
      <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="inline-flex min-h-11 w-full flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-[11px] font-black uppercase tracking-wide text-primary-foreground shadow-[0_0_22px_hsl(168_100%_50%/0.3)] sm:min-w-0 sm:w-auto sm:text-xs"
      >
        <ExternalLink className="h-3.5 w-3.5" />
        Comprar agora
      </motion.a>
    </div>
  );

  const sideFooter = (
    <div className="mt-auto flex shrink-0 items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
      {price ? <span className="text-sm font-bold tabular-nums text-foreground">{price}</span> : <span className="text-[11px] text-muted-foreground">Oferta</span>}
      <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-[0_0_18px_hsl(168_100%_50%/0.35)]"
        aria-label="Comprar agora"
      >
        <ShoppingCart className="h-4 w-4" />
      </motion.a>
    </div>
  );

  const tileBody = (
    <div className="space-y-2 px-5 pt-4">
      {!hideCapacityRow ? (
        <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
          <Battery className="h-3.5 w-3.5" />
          {capacity}
        </div>
      ) : null}
      <h3 className="text-[15px] font-bold leading-snug text-foreground">{title}</h3>
    </div>
  );

  const tileFooter = (
    <div className="mt-auto flex shrink-0 flex-wrap items-center gap-2 border-t border-white/10 px-4 py-3">
      {price ? <span className="text-sm font-bold text-foreground">{price}</span> : null}
      <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg bg-primary px-4 text-[11px] font-black uppercase tracking-wide text-primary-foreground"
      >
        Comprar agora
      </motion.a>
    </div>
  );

  const wideBody = (
    <div className="flex min-h-0 flex-1 flex-col justify-center gap-3 p-5 sm:p-6 md:p-7">
      {badge ? (
        <span className={cn("w-fit rounded-md px-2.5 py-1 text-[9px] font-black uppercase tracking-widest", badgeTone(badge))}>{badge}</span>
      ) : null}
      <div className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{capacity}</div>
      <h3 className="text-base font-bold leading-tight text-foreground sm:text-lg md:text-xl">{title}</h3>
      <ul className="space-y-1.5 sm:space-y-2">
        {features.map((feature, i) => (
          <li key={i} className="flex gap-2 text-[13px] text-muted-foreground sm:text-sm">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="pt-1">
        {compareAt ? (
          <p className="text-xs text-muted-foreground">
            De: <span className="line-through">{compareAt}</span>
          </p>
        ) : null}
        {price ? <p className="text-lg font-black tabular-nums text-primary sm:text-xl md:text-2xl">{price}</p> : null}
      </div>
      <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="inline-flex w-full items-center justify-center rounded-lg bg-foreground py-3 text-[11px] font-black uppercase tracking-wide text-background sm:w-auto sm:px-7 sm:text-sm"
      >
        Ver oferta exclusiva
      </motion.a>
    </div>
  );

  const wideImageWrap = (
    <div className="relative flex min-h-[200px] flex-1 items-center justify-center bg-gradient-to-b from-white/[0.03] to-transparent p-5 md:min-h-0 lg:max-w-[46%] lg:p-7">
      {imageInner(false)}
      <div className="pointer-events-none absolute inset-x-1/4 bottom-2 h-1/3 rounded-full bg-primary/12 blur-3xl opacity-80" />
    </div>
  );

  return (
    <motion.article
     initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.04 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={shell}
    >
      {badge && isTile ? (
        <span
          className={cn(
            "absolute left-3 top-3 z-20 rounded-md px-2.5 py-1 text-[8px] font-black uppercase tracking-widest sm:left-4 sm:top-4 sm:text-[9px]",
            badgeTone(badge),
          )}
        >
          {badge}
        </span>
      ) : null}

      {isWide ? (
        <div className="flex min-h-0 flex-1 flex-col-reverse lg:flex-row lg:items-stretch">
          {wideBody}
          {wideImageWrap}
        </div>
      ) : isHero ? (
        <>
          <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
            <div className="flex min-w-0 flex-1 flex-col justify-center lg:w-[52%] lg:max-w-[52%]">{textBlock(false)}</div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-2 pt-2 lg:w-[48%] lg:max-w-[48%] lg:px-5 lg:pb-5 lg:pt-5">
              {imageInner(false)}
              <div className="pointer-events-none absolute inset-x-1/4 bottom-4 h-1/3 rounded-full bg-primary/12 blur-3xl opacity-90" />
            </div>
          </div>
          {heroFooter}
        </>
      ) : isSide ? (
        <>
          {textBlock(true)}
          <div className="relative flex flex-1 items-center justify-center px-4 py-3">
            {imageInner(true)}
            <div className="pointer-events-none absolute inset-x-1/4 bottom-0 h-1/4 rounded-full bg-primary/10 blur-2xl" />
          </div>
          {sideFooter}
        </>
      ) : (
        <>
          <div className="relative flex aspect-square max-h-[280px] flex-1 items-center justify-center bg-gradient-to-b from-white/[0.03] to-transparent p-4 sm:max-h-none">
            {imageInner(false)}
            <div className="pointer-events-none absolute inset-x-1/4 bottom-0 h-1/3 rounded-full bg-primary/10 blur-3xl" />
          </div>
          {tileBody}
          {tileFooter}
        </>
      )}
    </motion.article>
  );
};

export default ProductCard;
