import { motion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const tabBase =
  "relative flex flex-1 items-center justify-center rounded-md px-4 py-2.5 text-[11px] font-black uppercase leading-none tracking-[0.18em] transition-colors duration-200 sm:px-8 sm:text-xs";

const SectorNav = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="sticky top-0 z-[60] border-b border-white/[0.07] bg-background/95 backdrop-blur-xl"
      aria-label="Navegação principal"
    >
      <div className="page-shell flex flex-col items-stretch gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/"
          className="shrink-0 font-black text-lg tracking-tight text-primary sm:text-xl"
          style={{ textShadow: "0 0 20px hsl(168 100% 50% / 0.3)" }}
        >
          NEON CURATOR
        </Link>

        <nav className="flex w-full sm:w-auto sm:max-w-md" aria-label="Abas">
          <div className="flex w-full rounded-lg border border-white/[0.1] bg-secondary/50 p-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  tabBase,
                  isActive
                    ? "bg-primary text-primary-foreground shadow-[0_0_24px_hsl(168_100%_50%/0.35)]"
                    : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              Power banks
            </NavLink>
            <NavLink
              to="/blusas"
              className={({ isActive }) =>
                cn(
                  tabBase,
                  isActive
                    ? "bg-primary text-primary-foreground shadow-[0_0_24px_hsl(168_100%_50%/0.35)]"
                    : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              Blusas
            </NavLink>
          </div>
        </nav>
      </div>
    </motion.header>
  );
};

export default SectorNav;
