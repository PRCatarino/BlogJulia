import FashionSectionHeader from "@/components/FashionSectionHeader";
import BlusasCarousel from "@/components/BlusasCarousel";
import { blusasCarouselItems, blusasGrupoHeroSrc } from "@/data/blusas-carousel";

const BlusasPage = () => {
  return (
    <div className="relative bg-background pb-20 text-foreground md:pb-28 lg:pb-36">
      <FashionSectionHeader heroImageSrc={blusasGrupoHeroSrc} />

      <section
        id="carrossel-blusas"
        className="page-shell scroll-mt-24 pb-12 pt-10 md:pb-16 md:pt-12 lg:pt-14"
        aria-label="Carrossel de blusas"
      >
        <h2 className="mb-6 text-2xl font-black uppercase tracking-tight text-foreground md:mb-8 md:text-3xl">
          Peças em <span className="text-primary">destaque</span>
        </h2>
        <BlusasCarousel items={blusasCarouselItems} />
      </section>
    </div>
  );
};

export default BlusasPage;
