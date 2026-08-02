import { Link } from 'react-router-dom'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'
import Hero from '../components/Hero'
import BrandMarquee from '../components/BrandMarquee'
import CategoryCard from '../components/CategoryCard'
import Reveal from '../components/Reveal'
import MediaFrame from '../components/MediaFrame'
import { categories, company } from '../data/catalog'

export default function Home() {
  const featured = categories.slice(0, 8)

  return (
    <>
      <Hero />
      <BrandMarquee />

      {/* About strip */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <MediaFrame
            icon="HardHat"
            tone="navy"
            label="Nasir Hussain Equipment Trading"
            className="w-full aspect-[4/3]"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="text-xs uppercase tracking-[0.25em] text-signal font-medium">About Us</span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold uppercase text-ink leading-tight">
            The leading name in Dubai for construction supplies
          </h2>
          <p className="mt-5 text-steel leading-relaxed">{company.about[0]}</p>
          <p className="mt-4 text-steel leading-relaxed">{company.about[1]}</p>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 text-navy font-medium hover:text-signal transition-colors"
          >
            Read more about us <ArrowRight size={16} />
          </Link>
        </Reveal>
      </section>

      {/* Categories grid */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 pb-24">
        <Reveal className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-signal font-medium">What we stock</span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold uppercase text-ink">
              16 Categories, 80+ Brands
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/categories" className="inline-flex items-center gap-2 text-navy font-medium hover:text-signal transition-colors">
              View all categories <ArrowRight size={16} />
            </Link>
            <Link to="/products" className="inline-flex items-center gap-2 text-navy font-medium hover:text-signal transition-colors">
              Browse products <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map((c, i) => (
            <CategoryCard key={c.id} category={c} index={i} />
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-navyDeep text-white">
        <Reveal className="mx-auto max-w-7xl px-5 md:px-8 py-20 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase leading-tight">
            Have a project?<br />Let\u2019s talk supplies.
          </h2>
          <p className="mt-4 text-white/60 max-w-lg mx-auto">
            Our sales team can quote your full material list, from fasteners to power tools, in one call.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`tel:${company.contact.mobile.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 bg-signal text-white px-7 py-3.5 font-medium hover:bg-white hover:text-navy transition-colors"
            >
              <Phone size={18} /> {company.contact.mobile}
            </a>
            <a
              href="https://wa.me/971521042736?text=Hi%20NHE%2C%20I%20have%20a%20question%20about%20your%20products."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-7 py-3.5 font-medium hover:bg-white hover:text-[#25D366] transition-colors"
            >
              <MessageCircle size={18} /> WhatsApp
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-white/30 px-7 py-3.5 font-medium hover:border-white transition-colors"
            >
              Contact Form <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
