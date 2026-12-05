import {
  PaintRoller,
  Grid3x3,
  SquareStack,
  Plug,
  Droplets,
  ShieldCheck,
  Hammer,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconKey } from "@/content/services";

/** Map serializable service icon keys to lucide icon components. */
export const serviceIcons: Record<IconKey, LucideIcon> = {
  paint: PaintRoller,
  tile: Grid3x3,
  gypsum: SquareStack,
  electric: Plug,
  plumbing: Droplets,
  insulation: ShieldCheck,
  renovation: Hammer,
  install: Wrench,
};
