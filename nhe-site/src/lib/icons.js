import {
  Cog, Slice, Bone, ShowerHead, HardHat, CircleDot, Beaker, Disc3, Drill,
  Bolt, BedDouble, DoorClosed, Wrench, Layers, ShieldCheck, Flame, Package,
} from 'lucide-react'

export const iconMap = {
  Cog, Slice, Bone, ShowerHead, HardHat, CircleDot, Beaker, Disc3, Drill,
  Bolt, BedDouble, DoorClosed, Wrench, Layers, ShieldCheck, Flame,
}

export function getIcon(name) {
  return iconMap[name] || Package
}
