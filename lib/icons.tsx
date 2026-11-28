"use client";

import type { ComponentType, ReactElement, SVGProps } from "react";
import {
  ArrowRight as RiArrowRight,
  ArrowSwapHorizontal as RiArrowSwapHorizontal,
  Barcode as RiBarcode,
  BatteryFull as RiBatteryFull,
  Buildings as RiBuildings,
  Calendar as RiCalendar,
  ChartBar as RiChartBar,
  ChartLine as RiChartLine,
  CheckCircle as RiCheckCircle,
  Code as RiCode,
  ChevronDown as RiChevronDown,
  ChevronLeft as RiChevronLeft,
  ChevronRight as RiChevronRight,
  Cloud as RiCloud,
  Database as RiDatabase,
  Globe as RiGlobe,
  Lightbulb as RiLightbulb,
  Lightning as RiLightning,
  List as RiList,
  Login as RiLogin,
  Menu as RiMenu,
  Package as RiPackage,
  PaperPlane as RiPaperPlane,
  Receipt as RiReceipt,
  Search as RiSearch,
  ShieldCheck as RiShieldCheck,
  Signal as RiSignal,
  Star as RiStar,
  Store as RiStore,
  Tag as RiTag,
  Target as RiTarget,
  Truck as RiTruck,
  Users as RiUsers,
  Wifi as RiWifi,
  XCircle as RiXCircle,
} from "reicon-react";

export {
  InstagramLogo,
  TiktokLogo,
  WhatsappLogo,
} from "./icon-brands";

export type IconWeight =
  | "regular"
  | "bold"
  | "fill"
  | "duotone"
  | "Outline"
  | "Filled";

export type IconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  size?: number | string;
  color?: string;
  secondaryColor?: string;
  weight?: IconWeight;
  strokeWidth?: number | string;
  className?: string;
};

type ReiconComponent = ComponentType<{
  size?: number | string;
  color?: string;
  secondaryColor?: string;
  weight?: "Outline" | "Filled";
  strokeWidth?: number | string;
  className?: string;
}>;

function resolveWeight(weight?: IconWeight, strokeWidth?: number | string) {
  if (weight === "fill" || weight === "Filled") {
    return { weight: "Filled" as const, strokeWidth };
  }
  if (strokeWidth != null) {
    return { weight: "Outline" as const, strokeWidth };
  }
  if (weight === "bold") {
    return { weight: "Outline" as const, strokeWidth: 2.25 };
  }
  return { weight: "Outline" as const };
}

function withClass(base: string | undefined, extra: string) {
  return [base, extra].filter(Boolean).join(" ");
}

export type Icon = (props: IconProps) => ReactElement;

function create(Comp: ReiconComponent): Icon {
  function IconComponent({
    weight,
    strokeWidth,
    size = "1em",
    ...rest
  }: IconProps) {
    // Reicon has no duotone weight: emulate it with a filled base + outline.
    if (weight === "duotone") {
      return (
        <span className="relative inline-flex">
          <Comp
            {...rest}
            size={size}
            weight="Filled"
            className={withClass(rest.className, "opacity-20")}
          />
          <Comp
            {...rest}
            size={size}
            weight="Outline"
            strokeWidth={strokeWidth ?? 1.5}
            className={withClass(rest.className, "absolute inset-0")}
          />
        </span>
      );
    }

    return <Comp size={size} {...rest} {...resolveWeight(weight, strokeWidth)} />;
  }

  return IconComponent;
}

export const ArrowRight = create(RiArrowRight);
export const ArrowsLeftRight = create(RiArrowSwapHorizontal);
export const Barcode = create(RiBarcode);
export const BatteryFull = create(RiBatteryFull);
export const Buildings = create(RiBuildings);
export const CalendarBlank = create(RiCalendar);
export const CaretDown = create(RiChevronDown);
export const CaretLeft = create(RiChevronLeft);
export const CaretRight = create(RiChevronRight);
export const CellSignalFull = create(RiSignal);
export const ChartBar = create(RiChartBar);
export const ChartLineUp = create(RiChartLine);
export const CheckCircle = create(RiCheckCircle);
export const Cloud = create(RiCloud);
export const Database = create(RiDatabase);
export const Globe = create(RiGlobe);
export const Lightbulb = create(RiLightbulb);
export const Lightning = create(RiLightning);
export const List = create(RiList);
export const Menu = create(RiMenu);
export const MagnifyingGlass = create(RiSearch);
export const Package = create(RiPackage);
export const PaperPlaneTilt = create(RiPaperPlane);
export const Receipt = create(RiReceipt);
export const ShieldCheck = create(RiShieldCheck);
export const SignIn = create(RiLogin);
export const Star = create(RiStar);
export const Storefront = create(RiStore);
export const Target = create(RiTarget);
export const Users = create(RiUsers);
export const WifiHigh = create(RiWifi);
export const XCircle = create(RiXCircle);
export const Code = create(RiCode);
export const Tag = create(RiTag);
export const Truck = create(RiTruck);
