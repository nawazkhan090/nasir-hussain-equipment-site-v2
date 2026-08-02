import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { company, categories } from '../data/catalog'
import { getIcon } from '../lib/icons'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const closeTimer = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openCat = () => {
    clearTimeout(closeTimer.current)
    setCatOpen(true)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setCatOpen(false), 150)
  }

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || catOpen ? 'bg-white/95 backdrop-blur border-b border-line shadow-sm' : 'bg-white/0 border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <span className="hex-clip w-9 h-9 md:w-10 md:h-10 bg-navy flex items-center justify-center text-white font-display font-bold text-sm tracking-wide group-hover:bg-signal transition-colors">
            NHE
          </span>
          <span className="hidden sm:block leading-tight">
            <span className="block font-display font-semibold text-sm md:text-base tracking-wide text-ink uppercase">
              Nasir Hussain
            </span>
            <span className="block text-[10px] md:text-[11px] text-steel tracking-[0.2em] uppercase">
              Equipment Trading L.L.C.
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm font-medium tracking-wide uppercase transition-colors ${
                isActive ? 'text-signal' : 'text-ink/80 hover:text-navy'
              }`
            }
          >
            Home
          </NavLink>

          {/* Categories hover dropdown */}
          <div className="relative" onMouseEnter={openCat} onMouseLeave={scheduleClose}>
            <NavLink
              to="/categories"
              className={({ isActive }) =>
                `flex items-center gap-1 text-sm font-medium tracking-wide uppercase transition-colors ${
                  isActive || catOpen ? 'text-signal' : 'text-ink/80 hover:text-navy'
                }`
              }
            >
              Categories
              <ChevronDown size={14} className={`transition-transform duration-200 ${catOpen ? 'rotate-180' : ''}`} />
            </NavLink>

            <AnimatePresence>
              {catOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px] max-w-[90vw]"
                >
                  <div className="bg-white border border-line shadow-2xl p-6 grid grid-cols-2 gap-x-8 gap-y-1">
                    {categories.map((c) => {
                      const Icon = getIcon(c.icon)
                      return (
                        <Link
                          key={c.id}
                          to={`/categories/${c.id}`}
                          onClick={() => setCatOpen(false)}
                          className="group flex items-center gap-3 py-2.5 border-b border-line/70 hover:border-navy transition-colors"
                        >
                          <span className="hex-clip w-8 h-8 bg-steelLight flex items-center justify-center shrink-0 group-hover:bg-navy transition-colors">
                            <Icon size={15} strokeWidth={1.5} className="text-navy group-hover:text-white transition-colors" />
                          </span>
                          <span className="text-sm text-ink group-hover:text-signal transition-colors leading-tight">
                            {c.name}
                          </span>
                        </Link>
                      )
                    })}
                  </div>
                  <div className="bg-navyDeep px-6 py-3 flex items-center justify-between">
                    <span className="text-xs text-white/60">{categories.length} categories · view full catalog</span>
                    <Link
                      to="/products"
                      onClick={() => setCatOpen(false)}
                      className="text-xs uppercase tracking-wide font-medium text-signal hover:text-white transition-colors"
                    >
                      Shop all products →
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              `text-sm font-medium tracking-wide uppercase transition-colors ${
                isActive ? 'text-signal' : 'text-ink/80 hover:text-navy'
              }`
            }
          >
            Products
          </NavLink>

          {links.slice(1).map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide uppercase transition-colors ${
                  isActive ? 'text-signal' : 'text-ink/80 hover:text-navy'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

          <a
            href={`tel:${company.contact.mobile.replace(/\s/g, '')}`}
            className="flex items-center gap-2 rounded-full bg-navy text-white text-sm font-medium px-4 py-2 hover:bg-signal transition-colors"
          >
            <Phone size={15} /> {company.contact.mobile}
          </a>
        </nav>

        <button
          className="md:hidden p-2 text-ink"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-white px-5 py-4 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          <NavLink to="/" end onClick={() => setOpen(false)} className={({ isActive }) => `text-base font-medium uppercase tracking-wide ${isActive ? 'text-signal' : 'text-ink'}`}>
            Home
          </NavLink>
          <NavLink to="/categories" onClick={() => setOpen(false)} className={({ isActive }) => `text-base font-medium uppercase tracking-wide ${isActive ? 'text-signal' : 'text-ink'}`}>
            Categories
          </NavLink>
          <div className="pl-3 flex flex-col gap-2.5 border-l border-line">
            {categories.map((c) => (
              <Link
                key={c.id}
                to={`/categories/${c.id}`}
                onClick={() => setOpen(false)}
                className="text-sm text-steel hover:text-navy transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
          <NavLink to="/products" onClick={() => setOpen(false)} className={({ isActive }) => `text-base font-medium uppercase tracking-wide ${isActive ? 'text-signal' : 'text-ink'}`}>
            Products
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)} className={({ isActive }) => `text-base font-medium uppercase tracking-wide ${isActive ? 'text-signal' : 'text-ink'}`}>
            About
          </NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)} className={({ isActive }) => `text-base font-medium uppercase tracking-wide ${isActive ? 'text-signal' : 'text-ink'}`}>
            Contact
          </NavLink>
          <a href={`tel:${company.contact.mobile.replace(/\s/g, '')}`} className="text-navy font-semibold">
            {company.contact.mobile}
          </a>
        </div>
      )}
    </header>
  )
}
