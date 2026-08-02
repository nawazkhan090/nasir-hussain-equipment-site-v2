import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import CategoryCard from '../components/CategoryCard'
import Reveal from '../components/Reveal'
import { categories } from '../data/catalog'

export default function Categories() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return categories
    return categories.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.brands.some((b) => b.name.toLowerCase().includes(q))
    )
  }, [query])

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24">
      <Reveal>
        <span className="text-xs uppercase tracking-[0.25em] text-signal font-medium">Full Catalog</span>
        <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold uppercase text-ink">
          Product Categories
        </h1>
        <p className="mt-4 max-w-xl text-steel">
          Sixteen categories covering every stage of a build \u2014 search by category or brand name.
        </p>

        <div className="mt-8 relative max-w-md">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-steel" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories or brands..."
            className="w-full border border-line pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-navy transition-colors"
          />
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
        {filtered.map((c, i) => (
          <CategoryCard key={c.id} category={c} index={i} />
        ))}
        {filtered.length === 0 && (
          <p className="col-span-full text-steel">No categories or brands match \u201c{query}\u201d.</p>
        )}
      </div>
    </section>
  )
}
