import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowUpRight, ChevronDown } from 'lucide-react'
import Reveal from '../components/Reveal'
import CategoryImage from '../components/CategoryImage'
import { categories } from '../data/catalog'
import { getIcon } from '../lib/icons'
import { products } from '../lib/products'

export default function Products() {
  const [query, setQuery] = useState('')
  const [categoryId, setCategoryId] = useState('all')
  const [brand, setBrand] = useState('all')

  const brandsForCategory = useMemo(() => {
    const pool = categoryId === 'all' ? products : products.filter((p) => p.categoryId === categoryId)
    return [...new Set(pool.map((p) => p.brandName))].sort()
  }, [categoryId])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      if (categoryId !== 'all' && p.categoryId !== categoryId) return false
      if (brand !== 'all' && p.brandName !== brand) return false
      if (q && !(`${p.name} ${p.categoryName} ${p.description}`.toLowerCase().includes(q))) return false
      return true
    })
  }, [query, categoryId, brand])

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24">
      <Reveal>
        <span className="text-xs uppercase tracking-[0.25em] text-signal font-medium">Full Catalog</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold uppercase text-ink">
          All Products
        </h1>
        <p className="mt-4 max-w-xl text-steel">
          Browse every brand we stock across all 16 categories, or filter down to exactly what you need.
        </p>
      </Reveal>

      {/* Filter bar */}
      <Reveal delay={0.05} className="mt-8 flex flex-col md:flex-row gap-3 md:items-center">
        <div className="relative flex-1 min-w-0">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-steel pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands, categories..."
            className="w-full border border-line pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-navy transition-colors"
          />
        </div>

        <div className="relative">
          <select
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value)
              setBrand('all')
            }}
            className="appearance-none w-full md:w-56 border border-line pl-4 pr-10 py-3 text-sm bg-white focus:outline-none focus:border-navy transition-colors cursor-pointer"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-steel pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="appearance-none w-full md:w-48 border border-line pl-4 pr-10 py-3 text-sm bg-white focus:outline-none focus:border-navy transition-colors cursor-pointer"
          >
            <option value="all">All Brands</option>
            {brandsForCategory.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-steel pointer-events-none" />
        </div>
      </Reveal>

      <p className="mt-6 text-xs text-steel uppercase tracking-wide">
        {filtered.length} product{filtered.length === 1 ? '' : 's'}
      </p>

      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((p, i) => {
          const Icon = getIcon(p.categoryIcon)
          return (
            <Link
              key={p.id}
              to={`/products/${p.categoryId}/${p.brandSlug}`}
              className="group border border-line hover:border-navy hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden flex flex-col"
            >
              <div className="relative overflow-hidden aspect-[4/3]">
                <CategoryImage
                  src={p.cover}
                  icon={p.categoryIcon}
                  label={p.name}
                  tone={i % 3 === 0 ? 'signal' : 'navy'}
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navyDeep/70 via-navyDeep/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 pointer-events-none">
                  <span className="text-white text-xs uppercase tracking-wide font-medium flex items-center gap-1.5">
                    View product <ArrowUpRight size={14} />
                  </span>
                </div>
                <span className="absolute top-3 left-3 hex-clip w-8 h-8 bg-navyDeep/80 backdrop-blur flex items-center justify-center">
                  <Icon size={15} strokeWidth={1.5} className="text-white" />
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] uppercase tracking-wide text-signal font-medium">{p.categoryName}</span>
                <h3 className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-ink group-hover:text-signal transition-colors">
                  {p.name}
                </h3>
                <p className="mt-1.5 text-sm text-steel leading-relaxed line-clamp-2">{p.description}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-wide font-medium text-navy group-hover:text-signal transition-colors">
                  Details <ArrowUpRight size={13} />
                </span>
              </div>
            </Link>
          )
        })}

        {filtered.length === 0 && (
          <p className="col-span-full text-steel py-10 text-center">No products match your filters.</p>
        )}
      </div>
    </section>
  )
}
