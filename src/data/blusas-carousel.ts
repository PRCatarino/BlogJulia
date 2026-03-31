import { hrefFromBlusaPhotoFileName } from "@/lib/blusas-feminas-links";

/** PNGs em `src/assets/blusas-feminas/`. O hero usa só `grupo.png` (nome base `grupo`); não vai para o carrossel. */

export type BlusaCarouselItem = {
  src: string;
  href: string;
  fileName: string;
};

const modules = import.meta.glob<string>("../assets/blusas-feminas/*.png", {
  eager: true,
  import: "default",
});

function pathToFileName(path: string): string {
  const seg = path.split("/");
  return seg[seg.length - 1] ?? path;
}

/** `true` só para **`grupo.png`** (extensão .png; nome base exatamente `grupo`, sem sufixos). */
export function isBlusasGrupoFileName(fileName: string): boolean {
  if (!/\.png$/i.test(fileName)) return false;
  const stem = fileName.replace(/\.[^.]+$/i, "").trim().toLowerCase();
  return stem === "grupo";
}

const allDiscovered: BlusaCarouselItem[] = Object.entries(modules).map(([path, src]) => {
  const fileName = pathToFileName(path);
  return {
    src,
    href: hrefFromBlusaPhotoFileName(fileName),
    fileName,
  };
});

export const blusasGrupoHeroSrc: string | undefined = allDiscovered.find((item) => isBlusasGrupoFileName(item.fileName))
  ?.src;

export const blusasCarouselItems: BlusaCarouselItem[] = allDiscovered
  .filter((item) => !isBlusasGrupoFileName(item.fileName))
  .sort((a, b) => a.fileName.localeCompare(b.fileName));
