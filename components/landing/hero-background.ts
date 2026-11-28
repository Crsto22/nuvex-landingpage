/**
 * Elige el fondo decorativo del hero de forma determinista según la página.
 * Así cada página recibe una figura distinta (naranja o azul) sin parpadeos
 * ni desajustes de hidratación en un sitio estático.
 */

export const HERO_BACKGROUNDS = [
  "/fondos/fondo1.webp",
  "/fondos/fondo2.webp",
] as const;

export function pickHeroBackground(seed: string): string {
  let hash = 0;

  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }

  return HERO_BACKGROUNDS[hash % HERO_BACKGROUNDS.length];
}
