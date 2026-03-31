import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import SectorNav from "@/components/SectorNav";
import ScrollToHash from "@/components/ScrollToHash";

const SiteShell = () => {
  return (
    <div className="min-h-screen relative flex flex-col">
      <div className="noise-overlay" />
      <ScrollToHash />
      <SectorNav />
      <div className="flex-1">
        <Outlet />
      </div>
      <footer className="relative z-10 border-t border-white/[0.07] bg-background py-8">
        <div className="page-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Link
              to="/"
              className="inline-block font-black tracking-tight text-primary"
              style={{ textShadow: "0 0 16px hsl(168 100% 50% / 0.26)" }}
            >
              NEON CURATOR
            </Link>
            <p className="max-w-md text-[11px] leading-relaxed text-muted-foreground/85">
              Links de afiliado. Preços e estoque nas lojas parceiras.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            <Link to="/" className="transition-colors hover:text-primary">
              Power banks
            </Link>
            <Link to="/blusas" className="transition-colors hover:text-primary">
              Blusas
            </Link>
          </div>
        </div>
        <p className="page-shell mt-6 text-[10px] text-muted-foreground/65">© 2026 Neon Curator</p>
      </footer>
    </div>
  );
};

export default SiteShell;
