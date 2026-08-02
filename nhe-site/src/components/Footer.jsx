import { Link } from 'react-router-dom'
import { Phone, Mail, Globe, MapPin } from 'lucide-react'
import { company, categories } from '../data/catalog'

export default function Footer() {
  return (
    <footer className="bg-navyDeep text-white/85 mt-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="hex-clip w-9 h-9 bg-white text-navy flex items-center justify-center font-display font-bold text-sm">
              NHE
            </span>
            <span className="font-display uppercase tracking-wide text-sm text-white">
              Nasir Hussain<br />Equipment Trading L.L.C.
            </span>
          </div>
          <p className="text-sm text-white/60 leading-relaxed">{company.tagline}.</p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-signal mb-4">Categories</h4>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 8).map((c) => (
              <li key={c.id}>
                <Link to={`/categories/${c.id}`} className="text-white/70 hover:text-white transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-signal mb-4">&nbsp;</h4>
          <ul className="space-y-2 text-sm">
            {categories.slice(8).map((c) => (
              <li key={c.id}>
                <Link to={`/categories/${c.id}`} className="text-white/70 hover:text-white transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] text-signal mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2"><Phone size={15} className="mt-0.5 shrink-0" /> {company.contact.mobile}</li>
            {company.contact.phones.map((p) => (
              <li key={p} className="flex items-start gap-2 pl-6">{p}</li>
            ))}
            <li className="flex items-start gap-2"><Mail size={15} className="mt-0.5 shrink-0" /> {company.contact.email}</li>
            <li className="flex items-start gap-2"><Globe size={15} className="mt-0.5 shrink-0" /> {company.contact.website}</li>
            <li className="flex items-start gap-2"><MapPin size={15} className="mt-0.5 shrink-0" /> {company.contact.poBox}, {company.contact.city}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Nasir Hussain Equipment Trading L.L.C. All rights reserved.
      </div>
    </footer>
  )
}
