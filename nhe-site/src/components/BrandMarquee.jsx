import { categories } from '../data/catalog'

const allBrands = [...new Set(categories.flatMap((c) => c.brands.map((b) => b.name)))]
const row = [...allBrands, ...allBrands]

export default function BrandMarquee() {
  return (
    <div className="border-y border-line bg-steelLight/60 overflow-hidden py-6">
      <div className="flex w-max animate-marquee">
        {row.map((b, i) => (
          <span
            key={`${b}-${i}`}
            className="mx-6 text-lg md:text-xl font-display font-semibold uppercase tracking-wide text-navy/70 whitespace-nowrap"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  )
}
