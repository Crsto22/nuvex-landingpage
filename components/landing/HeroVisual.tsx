import Image from "next/image";

export type HeroVisualVariant =
  | "facturacion"
  | "pos"
  | "precios"
  | "envios"
  | "custom";

const ILLUSTRATIONS: Record<
  Exclude<HeroVisualVariant, "envios">,
  { src: string; alt: string; width: number; height: number }
> = {
  facturacion: {
    src: "/iconos/comprobantes.png",
    alt: "Comprobantes electrónicos emitidos con Nuvex",
    width: 1086,
    height: 1448,
  },
  pos: {
    src: "/iconos/caracteristica (1).webp",
    alt: "Punto de venta con lector de código de barras",
    width: 700,
    height: 700,
  },
  precios: {
    src: "/iconos/caracteristica (2).webp",
    alt: "Sucursales y planes conectados a Nuvex",
    width: 700,
    height: 700,
  },
  custom: {
    src: "/iconos/medida.webp",
    alt: "Sistema a medida con panel de control y editor de código",
    width: 900,
    height: 450,
  },
};

export default function HeroVisual({
  variant = "facturacion",
}: {
  variant?: HeroVisualVariant;
}) {
  if (variant === "envios") {
    return (
      <div className="relative mx-auto w-full max-w-[190px]">
        <div className="overflow-hidden rounded-[1.7rem] border-[6px] border-[#101d69] bg-white shadow-2xl">
          <Image
            src="/capturas/formulario.jpeg"
            alt="Formulario de envío en el celular"
            width={720}
            height={1600}
            unoptimized
            loading="eager"
            className="h-auto w-full"
          />
        </div>
      </div>
    );
  }

  const visual = ILLUSTRATIONS[variant];

  return (
    <div className="relative mx-auto flex h-64 w-full max-w-[460px] items-center justify-center sm:h-72 lg:h-[360px]">
      <Image
        src={visual.src}
        alt={visual.alt}
        width={visual.width}
        height={visual.height}
        unoptimized
        loading="eager"
        className="h-auto max-h-full w-auto max-w-full object-contain drop-shadow-2xl"
      />
    </div>
  );
}
