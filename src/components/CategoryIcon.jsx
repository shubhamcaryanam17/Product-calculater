import { Car, Package, Refrigerator, Smartphone, Tv, WashingMachine } from 'lucide-react'

const ICON_MAP = {
  Car,
  Refrigerator,
  WashingMachine,
  Tv,
  Smartphone,
  Package,
}

export default function CategoryIcon({ name, slug, className = 'h-5 w-5' }) {
  let Icon = ICON_MAP[name]
  if (!Icon && slug) {
    if (slug.includes('car')) Icon = Car
    else if (slug.includes('fridge') || slug.includes('refrigerator')) Icon = Refrigerator
    else if (slug.includes('wash')) Icon = WashingMachine
    else if (slug.includes('tv')) Icon = Tv
    else if (slug.includes('mobile') || slug.includes('phone')) Icon = Smartphone
  }
  const Resolved = Icon || Package
  return <Resolved className={className} />
}
