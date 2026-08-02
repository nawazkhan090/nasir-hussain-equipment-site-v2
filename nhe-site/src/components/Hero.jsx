import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { company, stats } from '../data/catalog'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* ambient hexagon field */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 14 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.35, 0.15], y: [0, -16, 0] }}
            transition={{ duration: 8 + (i % 5), repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
            className="hex-clip absolute border border-navy/10"
            style={{
              width: 40 + (i % 4) * 22,
              height: 40 + (i % 4) * 22,
              left: `${(i * 137) % 100}%`,
              top: `${(i * 71) % 100}%`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8 pt-16 pb-20 md:pt-24 md:pb-28">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item} className="flex items-center gap-3 mb-8">
            <span className="hex-clip w-14 h-14 md:w-16 md:h-16 bg-navy flex items-center justify-center text-white font-display font-bold text-lg">
              NHE
            </span>
            <span className="h-px flex-1 bg-line max-w-[80px]" />
            <span className="text-xs tracking-[0.3em] uppercase text-steel">Est. {company.founded} · Dubai, U.A.E.</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-extrabold uppercase leading-[0.95] text-ink text-[13vw] sm:text-[9vw] md:text-[5.6rem] lg:text-[6.4rem] tracking-tight"
          >
            Nasir Hussain
            <br />
            <span className="text-navy">Equipment</span>{' '}
            <span className="relative inline-block text-signal">
              Trading
              <motion.svg
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.9, ease: 'easeInOut' }}
                viewBox="0 0 300 20"
                className="absolute -bottom-2 left-0 w-full h-4"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M2 14 Q150 2 298 14"
                  fill="none"
                  stroke="#D6521A"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>{' '}
            L.L.C.
          </motion.h1>

          <motion.p variants={item} className="mt-8 max-w-xl text-base md:text-lg text-steel leading-relaxed">
            {company.tagline}. From bandsaw machines to safety products, we stock 16 categories
            and {company.founded ? '80+' : ''} trusted brands for builders, contractors, and homeowners across the Emirates.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/categories"
              className="group inline-flex items-center gap-2 bg-navy text-white px-7 py-3.5 font-medium tracking-wide hover:bg-signal transition-colors"
            >
              View More
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-ink/20 text-ink px-7 py-3.5 font-medium tracking-wide hover:border-navy hover:text-navy transition-colors"
            >
              Request a Quote
            </Link>
          </motion.div>

          <motion.div variants={item} className="mt-16 grid grid-cols-3 max-w-lg border-t border-line pt-6">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl md:text-4xl font-bold text-navy">
                  {s.value}{s.suffix}
                </div>
                <div className="text-xs text-steel mt-1 uppercase tracking-wide">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
