import Image from "next/image";

export function isBlueHero(src: string) {
  return src.includes("fondo2");
}

/**
 * Fondo decorativo del hero.
 * - Naranja (`fondo1`): arriba a la derecha.
 * - Azul (`fondo2`): siempre a la izquierda.
 * Se usa `object-contain` para que la figura se vea completa, sin recortes.
 */
export default function HeroBackground({ src }: { src: string }) {
  const isBlue = isBlueHero(src);

  return (
    <div
      aria-hidden="true"
      className={
        isBlue
          ? "pointer-events-none absolute inset-y-0 left-0 z-0 w-[70%] opacity-30 sm:w-[55%] sm:opacity-100 lg:w-[42%]"
          : "pointer-events-none absolute inset-y-0 right-0 z-0 w-[62%] opacity-30 sm:opacity-100"
      }
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1024px) 46vw, 62vw"
        unoptimized
        loading="eager"
        fetchPriority="high"
        className={
          isBlue
            ? "object-contain object-left"
            : "object-contain object-right"
        }
      />
    </div>
  );
}
