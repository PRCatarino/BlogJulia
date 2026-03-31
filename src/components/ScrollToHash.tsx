import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Após mudança de rota/hash, rola suavemente até o elemento com id correspondente.
 */
const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      const topTid = window.setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }, 0);
      return () => clearTimeout(topTid);
    }

    const id = decodeURIComponent(hash.slice(1));
    if (!id) return;

    const tid = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);

    return () => clearTimeout(tid);
  }, [pathname, hash]);

  return null;
};

export default ScrollToHash;
