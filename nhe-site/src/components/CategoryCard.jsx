import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { getIcon } from '../lib/icons'
import { categoryCoverImage } from '../lib/products'

export default function CategoryCard({ category, index }) {
  const Icon = getIcon(category.icon)
  const cover = categoryCoverImage(category)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
    >
      <Link
        to={`/categories/${category.id}`}
        className="group relative flex flex-col justify-end h-56 sm:h-60 md:h-64 border border-line hover:border-navy transition-colors overflow-hidden"
      >
        {/* background image / fallback */}
        <div className="absolute inset-0">
          {cover ? (
            <img
              src={cover}
              alt={category.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-navy to-navyDeep flex items-center justify-center">
              <Icon strokeWidth={1} className="w-1/3 h-1/3 text-white/25" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-navyDeep/90 via-navyDeep/40 to-navyDeep/10 group-hover:from-navyDeep/95 transition-colors duration-300" />
        </div>

        <div className="relative flex items-start justify-between p-5">
          <span className="text-xs tracking-[0.2em] text-white/70 font-medium">
            {String(category.number).padStart(2, '0')}
          </span>
          <span className="hex-clip w-9 h-9 bg-white/10 backdrop-blur flex items-center justify-center group-hover:bg-signal transition-colors">
            <Icon strokeWidth={1.5} className="w-4 h-4 text-white" />
          </span>
        </div>

        <div className="relative p-5 pt-0">
          <h3 className="font-display text-lg md:text-xl font-semibold uppercase tracking-wide leading-tight text-white flex items-center gap-1.5">
            {category.name}
            <ArrowUpRight
              size={16}
              className="shrink-0 text-white/60 group-hover:text-signal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            />
          </h3>
          <p className="mt-1 text-xs text-white/60">{category.brands.length} brands</p>
        </div>

        <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-signal group-hover:w-full transition-all duration-500" />
      </Link>
    </motion.div>
  )
}
