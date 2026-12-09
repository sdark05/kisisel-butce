import {
  Briefcase, Bus, Ellipsis, Film, GraduationCap, HeartPulse, House, Laptop, PiggyBank, Receipt, Repeat,
  ShoppingBag, ShoppingCart, TrendingUp, Utensils, type LucideIcon,
} from 'lucide-react'
import { getCategory } from '../../utils/categories'

const ICONS: Record<string, LucideIcon> = {
  Briefcase, Bus, Ellipsis, Film, GraduationCap, HeartPulse, House, Laptop, PiggyBank, Receipt, Repeat,
  ShoppingBag, ShoppingCart, TrendingUp, Utensils,
}

interface Props {
  category: string
  size?: 'sm' | 'md'
}

/** Kategori rengine boyanmış yuvarlak ikon */
export default function CategoryIcon({ category, size = 'md' }: Props) {
  const cat = getCategory(category)
  const Icon = ICONS[cat.icon] ?? Ellipsis
  const box = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
  return (
    <span
      className={`${box} inline-flex shrink-0 items-center justify-center rounded-xl`}
      style={{ backgroundColor: cat.color + '1f', color: cat.color }}
    >
      <Icon size={size === 'sm' ? 16 : 18} strokeWidth={2.2} />
    </span>
  )
}
