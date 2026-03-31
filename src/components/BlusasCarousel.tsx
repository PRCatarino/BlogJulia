import { useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BlusaCarouselItem } from "@/data/blusas-carousel";
import { cn } from "@/lib/utils";

type BlusasCarouselProps = {
  items: BlusaCarouselItem[];
  className?: string;
};

/** Slides horizontais com snap; fundo uniforme; recorte evita vazar slide vizinho; degradê só na base da foto. */
const BlusasCarousel = ({ items, className }: BlusasCarouselProps) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const n = items.length;

  const scrollByDir = useCallback((dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const slide = el.querySelector<HTMLElement>("[data-carousel-slide]");
    const step = slide?.offsetWidth ?? Math.min(el.clientWidth * 0.88, 440);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, []);

  if (n === 0) return null;

  const slideClass =
    "relative flex h-[min(74vw,540px)] w-[min(88vw,460px)] shrink-0 snap-center items-stretch justify-center overflow-hidden bg-background outline-none sm:h-[520px] sm:w-[460px] md:h-[560px] md:w-[500px]";

  const imgClass =
    "relative z-0 h-full w-full max-h-full max-w-full rounded-none object-contain motion-safe:transition-transform motion-safe:duration-300 hover:scale-[1.02]";

  return (
    <div className={cn("w-full select-none py-6 sm:py-10 md:py-12", className)}>
      <div className="relative overflow-hidden">
        <button
          type="button"
          aria-label="Anterior"
          onClick={() => scrollByDir(-1)}
          className="absolute left-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border-0 bg-primary/15 text-primary shadow-[0_0_24px_hsl(168_100%_50%/0.2)] backdrop-blur-sm transition-colors hover:bg-primary/25 max-sm:-left-1 md:-left-2"
          disabled={n < 2}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          aria-label="Próximo"
          onClick={() => scrollByDir(1)}
          className="absolute right-0 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg border-0 bg-primary/15 text-primary shadow-[0_0_24px_hsl(168_100%_50%/0.2)] backdrop-blur-sm transition-colors hover:bg-primary/25 max-sm:-right-1 md:-right-2"
          disabled={n < 2}
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div
          ref={scrollerRef}
          className={cn(
            "flex gap-4 overflow-x-auto overflow-y-hidden scroll-smooth bg-background px-12 py-3 sm:gap-5 sm:px-14 sm:py-4 md:gap-6 md:px-16",
            "snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          )}
        >
          {items.map((item) => {
            const inner = (
              <div className="relative isolate flex h-full min-h-0 w-full items-center justify-center overflow-hidden bg-background">
                <img src={item.src} alt="" className={imgClass} draggable={false} loading="lazy" />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[42%] bg-gradient-to-t from-background from-20% via-background/40 to-transparent"
                  aria-hidden
                />
              </div>
            );
            return item.href !== "#" ? (
              <a
                key={item.fileName}
                data-carousel-slide
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  slideClass,
                  "cursor-pointer rounded-none outline-none ring-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:[&_img]:brightness-[1.08]",
                )}
                title="Abrir oferta"
              >
                {inner}
              </a>
            ) : (
              <div key={item.fileName} data-carousel-slide className={cn(slideClass, "cursor-default rounded-none opacity-90")}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BlusasCarousel;
