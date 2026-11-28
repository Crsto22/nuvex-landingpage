"use client";

import type { ComponentType, ReactElement, SVGProps } from "react";
import {
  ArrowLeft as RiArrowLeft,
  ArrowRight as RiArrowRight,
  Check as RiCheck,
  ChevronDown as RiChevronDown,
  ChevronLeft as RiChevronLeft,
  ChevronRight as RiChevronRight,
  ChevronUp as RiChevronUp,
  Loader as RiLoader,
  Minus as RiMinus,
  More as RiMore,
  MoreH as RiMoreH,
  Record as RiRecord,
  Search as RiSearch,
  SidebarLeft as RiSidebarLeft,
  X as RiX,
} from "reicon-react";

export type LucideIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  size?: number | string;
  color?: string;
  strokeWidth?: number | string;
  className?: string;
};

type ReiconComponent = ComponentType<{
  size?: number | string;
  color?: string;
  weight?: "Outline" | "Filled";
  strokeWidth?: number | string;
  className?: string;
}>;

export type LucideIcon = (props: LucideIconProps) => ReactElement;

function create(Comp: ReiconComponent): LucideIcon {
  function IconComponent({ size = 24, strokeWidth = 2, ...rest }: LucideIconProps) {
    return (
      <Comp size={size} weight="Outline" strokeWidth={strokeWidth} {...rest} />
    );
  }

  return IconComponent;
}

export const ArrowLeft = create(RiArrowLeft);
export const ArrowRight = create(RiArrowRight);
export const CheckIcon = create(RiCheck);
export const ChevronDownIcon = create(RiChevronDown);
export const ChevronLeftIcon = create(RiChevronLeft);
export const ChevronRight = create(RiChevronRight);
export const ChevronRightIcon = create(RiChevronRight);
export const ChevronUpIcon = create(RiChevronUp);
export const CircleIcon = create(RiRecord);
export const GripVerticalIcon = create(RiMore);
export const Loader2Icon = create(RiLoader);
export const MinusIcon = create(RiMinus);
export const MoreHorizontal = create(RiMoreH);
export const MoreHorizontalIcon = create(RiMoreH);
export const PanelLeftIcon = create(RiSidebarLeft);
export const SearchIcon = create(RiSearch);
export const X = create(RiX);
export const XIcon = create(RiX);
