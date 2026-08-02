import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Phone, MessageCircle, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import CategoryImage from '../components/CategoryImage'
import { company } from '../data/catalog'
import { getIcon } from '../lib/icons'
import { getProduct, getProductsByCategory } from '../lib/products'

export default function ProductDetail() {
  const { categoryId, brandSlug } = useParams()
  const product = getProduct(categoryId, brandSlug)
  const [activeImg, setActiveImg] = useState(0)

  if (!product) return <Navigate to="/products" replace />

  const Icon = getIcon(product.categoryIcon)
  const gallery = product.gallery.length ? product.gallery : [null]
  const related = getProductsByCategory(categoryId).filter((p) => p.id !== product.id).slice(0, 4)

  const waMessage = encodeURIComponent(
    `Hi NHE, I'd like a quote for ${product.brandName} (${product.categoryName}).`
  )

  const goImg = (dir) => setActiveImg((i) => (i + dir + gallery.length) % gallery.length)

  return (
    <>
      <section className="bg-steelLight/50 border-b border-line">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-6 md:py-8">
          <div className="flex items-center gap-2 text-xs text-steel flex-wrap">
            <Link to="/products" className="inline-flex items-center gap-1.5 hover:text-navy transition-colors">
              <ArrowLeft size={14} /> All products
            </Link>
            <span>/</span>
            <Link to={`/categories/${categoryId}`} className="hover:text-navy transition-colors">
              {product.categoryName}
            </Link>
            <span>/</span>
            <span className="text-ink">{product.brandName}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-10 md:py-16 grid lg:grid-cols-2 gap-10 md:gap-14">
        {/* Gallery */}
        <Reveal>
          <div className="relative overflow-hidden aspect-[4/3] border border-line group/gal bg-white">
            <CategoryImage
              src={gallery[activeImg]}
              icon={product.categoryIcon}
              label={product.brandName}
              tone="navy"
              className="w-full h-full"
            />
            {gallery.length > 1 && (
              <>
                <button
                  onClick={() => goImg(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-white/90 text-navy opacity-0 group-hover/gal:opacity-100 hover:bg-white transition-opacity duration-200"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => goImg(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-white/90 text-navy opacity-0 group-hover/gal:opacity-100 hover:bg-white transition-opacity duration-200"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            <span className="absolute top-4 left-4 hex-clip w-10 h-10 bg-navyDeep/85 backdrop-blur flex items-center justify-center">
              <Icon size={18} strokeWidth={1.5} className="text-white" />
            </span>
          </div>

          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative aspect-square overflow-hidden border transition-all ${
                    i === activeImg ? 'border-navy ring-1 ring-navy' : 'border-line hover:border-navy/50'
                  }`}
                >
                  <CategoryImage src={img} icon={product.categoryIcon} label={`${product.brandName} ${i + 1}`} tone="steel" className="w-full h-full" />
                </button>
              ))}
            </div>
          )}
        </Reveal>

        {/* Info */}
        <Reveal delay={0.08}>
          <span className="text-xs uppercase tracking-[0.2em] text-signal font-medium">
            {product.categoryName}
          </span>
          <h1 className="mt-2 font-display text-3xl md:text-4xl font-bold uppercase text-ink leading-tight">
            {product.brandName}
          </h1>
          <p className="mt-4 text-steel leading-relaxed">{product.description}</p>

          {/* Specs */}
          <div className="mt-8 border-t border-line pt-6 grid grid-cols-2 gap-y-4 gap-x-6">
            <Spec label="Category" value={product.categoryName} />
            <Spec label="Brand" value={product.brandName} />
            <Spec label="Availability" value="In stock / order" />
            <Spec label="Origin" value="Imported, genuine" />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${company.contact.mobile.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 bg-navy text-white px-6 py-3.5 font-medium tracking-wide hover:bg-signal transition-colors"
            >
              <Phone size={17} /> Enquire Now
            </a>
            <a
              href={`https://wa.me/971521042736?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 font-medium hover:bg-white hover:text-[#25D366] border border-[#25D366] transition-colors"
            >
              <MessageCircle size={17} /> WhatsApp Quote
            </a>
          </div>

          <ul className="mt-8 space-y-2.5 text-sm text-steel">
            <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-signal shrink-0" /> Genuine products, backed by NHE support</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-signal shrink-0" /> Bulk & project pricing available</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={15} className="text-signal shrink-0" /> Delivery across Dubai & the Emirates</li>
          </ul>
        </Reveal>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="border-t border-line bg-steelLight/40">
          <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-16">
            <Reveal className="flex items-end justify-between mb-8 flex-wrap gap-4">
              <h2 className="font-display text-2xl md:text-3xl font-bold uppercase text-ink">
                More in {product.categoryName}
              </h2>
              <Link to={`/categories/${categoryId}`} className="inline-flex items-center gap-2 text-navy font-medium hover:text-signal transition-colors text-sm">
                View category <ArrowRight size={15} />
              </Link>
            </Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <Link
                    to={`/products/${p.categoryId}/${p.brandSlug}`}
                    className="group block border border-line hover:border-navy hover:shadow-lg transition-all bg-white overflow-hidden"
                  >
                    <div className="aspect-square overflow-hidden">
                      <CategoryImage
                        src={p.cover}
                        icon={p.categoryIcon}
                        label={p.name}
                        tone="navy"
                        className="w-full h-full transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-semibold uppercase tracking-wide text-ink group-hover:text-signal transition-colors truncate">
                        {p.brandName}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

function Spec({ label, value }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wide text-steel">{label}</div>
      <div className="text-sm text-ink font-medium mt-0.5">{value}</div>
    </div>
  )
}
