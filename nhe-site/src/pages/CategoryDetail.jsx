import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Phone } from 'lucide-react'
import Reveal from '../components/Reveal'
import BrandGallery from '../components/BrandGallery'
import { categories, company } from '../data/catalog'
import { getIcon } from '../lib/icons'
import { slugify } from '../lib/products'

export default function CategoryDetail() {
  const { id } = useParams()
  const category = categories.find((c) => c.id === id)
  if (!category) return <Navigate to="/categories" replace />

  const Icon = getIcon(category.icon)
  const idx = categories.findIndex((c) => c.id === id)
  const next = categories[(idx + 1) % categories.length]

  return (
    <>
      <section className="bg-steelLight/50 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-20">
          <Link to="/categories" className="inline-flex items-center gap-2 text-sm text-steel hover:text-navy transition-colors">
            <ArrowLeft size={16} /> All categories
          </Link>
          <div className="mt-6 flex items-start gap-5">
            <span className="hex-clip w-16 h-16 md:w-20 md:h-20 bg-navy flex items-center justify-center shrink-0">
              <Icon strokeWidth={1.25} className="w-8 h-8 md:w-9 md:h-9 text-white" />
            </span>
            <div>
              <span className="text-xs tracking-[0.2em] text-signal font-medium">
                CATEGORY {String(category.number).padStart(2, '0')}
              </span>
              <h1 className="mt-1 font-display text-3xl md:text-5xl font-bold uppercase text-ink leading-tight">
                {category.name}
              </h1>
              <p className="mt-3 max-w-2xl text-steel leading-relaxed">{category.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-20">
        <Reveal className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-xl font-semibold uppercase tracking-wide text-ink">
            Brands ({category.brands.length})
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {category.brands.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (i % 6) * 0.05 }}
              className="group border border-line hover:border-navy hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white overflow-hidden"
            >
              <Link to={`/products/${category.id}/${slugify(brand.name)}`} className="block">
                <div className="relative overflow-hidden aspect-[16/10]">
                  <BrandGallery
                    categoryId={category.id}
                    brandName={brand.name}
                    icon={category.icon}
                    tone={i % 3 === 0 ? 'signal' : 'navy'}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navyDeep/70 via-navyDeep/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 pointer-events-none">
                    <span className="text-white text-xs uppercase tracking-wide font-medium flex items-center gap-1.5">
                      View details <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-ink group-hover:text-signal transition-colors">
                    {brand.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-steel leading-relaxed">
                    {brand.note || `Genuine ${brand.name} products for ${category.name.toLowerCase()}, supplied and supported by NHE.`}
                  </p>
                </div>
              </Link>
              <div className="px-5 pb-5 flex items-center gap-4">
                <a
                  href={`tel:${company.contact.mobile.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wide font-medium text-navy hover:text-signal transition-colors"
                >
                  <Phone size={13} /> Enquire
                </a>
                <a
                  href={`https://wa.me/971521042736?text=${encodeURIComponent(`Hi NHE, I'd like a quote for ${brand.name} (${category.name}).`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wide font-medium text-[#25D366] hover:text-navy transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-10 flex items-center justify-between">
          <span className="text-sm text-steel">Next category</span>
          <Link
            to={`/categories/${next.id}`}
            className="inline-flex items-center gap-2 font-display text-xl md:text-2xl font-semibold uppercase text-ink hover:text-signal transition-colors"
          >
            {next.name} <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </>
  )
}
