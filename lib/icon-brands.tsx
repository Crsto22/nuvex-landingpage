import type { SVGProps } from "react";

export type BrandIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  size?: number | string;
  color?: string;
  weight?: string;
  secondaryColor?: string;
  strokeWidth?: number | string;
};

type BrandProps = BrandIconProps & { d: string };

/* eslint-disable @typescript-eslint/no-unused-vars */
function Brand({
  d,
  size = "1em",
  color = "currentColor",
  weight: _weight,
  secondaryColor: _secondaryColor,
  strokeWidth: _strokeWidth,
  ...rest
}: BrandProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 256 256"
      fill={color}
      {...rest}
    >
      <path d={d} />
    </svg>
  );
}
/* eslint-enable @typescript-eslint/no-unused-vars */

const PATHS = {
  instagram:
    "M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z",
  whatsapp:
    "M152.58,145.23l23,11.48A24,24,0,0,1,152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155ZM232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-40,24a8,8,0,0,0-4.42-7.16l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88A40,40,0,0,0,192,152Z",
  tiktok:
    "M232,80v40a8,8,0,0,1-8,8,103.25,103.25,0,0,1-48-11.71V156a76,76,0,0,1-152,0c0-36.9,26.91-69.52,62.6-75.88A8,8,0,0,1,96,88v42.69a8,8,0,0,1-4.57,7.23A20,20,0,1,0,120,156V24a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8,48.05,48.05,0,0,0,48,48A8,8,0,0,1,232,80Z",
} as const;

export function InstagramLogo(props: BrandIconProps) {
  return <Brand {...props} d={PATHS.instagram} />;
}

export function WhatsappLogo(props: BrandIconProps) {
  return <Brand {...props} d={PATHS.whatsapp} />;
}

export function TiktokLogo(props: BrandIconProps) {
  return <Brand {...props} d={PATHS.tiktok} />;
}
