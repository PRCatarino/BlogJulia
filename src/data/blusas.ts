/**
 * Blusas — fotos em `src/assets/blusas/`, importe e preencha o array.
 *
 * Campos opcionais alinham ao layout Neon (hero / lado / wide):
 * - tagline, bullets, price, compareAt
 */

export type BlusaProduct = {
  image: string;
  title: string;
  link: string;
  badge?: string;
  tagline?: string;
  bullets?: string[];
  price?: string;
  compareAt?: string;
};

export const blusasProducts: BlusaProduct[] = [];
