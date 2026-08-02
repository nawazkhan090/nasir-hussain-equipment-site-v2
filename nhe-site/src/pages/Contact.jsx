import { useState } from 'react'
import { Phone, Mail, MapPin, Globe, Send, CheckCircle2 } from 'lucide-react'
import Reveal from '../components/Reveal'
import { company } from '../data/catalog'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Enquiry from ${form.name || 'website'}`)
    const body = encodeURIComponent(`${form.message}\n\n\u2014\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${company.contact.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24">
      <Reveal>
        <span className="text-xs uppercase tracking-[0.25em] text-signal font-medium">Get in touch</span>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold uppercase text-ink leading-[0.95]">
          Let\u2019s talk<br />about your project
        </h1>
      </Reveal>

      <div className="mt-14 grid md:grid-cols-2 xl:grid-cols-3 gap-12 xl:gap-10">
        <Reveal delay={0.05}>
          <ul className="space-y-6">
            <ContactRow icon={Phone} label="Mobile" value={company.contact.mobile} href={`tel:${company.contact.mobile.replace(/\s/g, '')}`} />
            {company.contact.phones.map((p) => (
              <ContactRow key={p} icon={Phone} label="Phone" value={p} href={`tel:${p.replace(/\s/g, '')}`} />
            ))}
            <ContactRow icon={Mail} label="Email" value={company.contact.email} href={`mailto:${company.contact.email}`} />
            <ContactRow icon={Globe} label="Website" value={company.contact.website} href={`https://${company.contact.website}`} />
            <ContactRow icon={MapPin} label="Address" value={`${company.contact.poBox}, ${company.contact.city}`} />
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative overflow-hidden border border-line aspect-[4/3] group">
            <iframe
              title="Nasir Hussain Equipment Trading LLC location"
              src="https://www.google.com/maps?q=Dubai%2C+UAE&output=embed"
              className="w-full h-full grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Nasir+Hussain+Equipment+Trading+LLC+Dubai"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm text-navy hover:text-signal transition-colors font-medium"
          >
            <MapPin size={15} /> Open in Google Maps
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          {sent ? (
            <div className="flex flex-col items-start gap-3 border border-line p-8 h-full justify-center">
              <CheckCircle2 className="text-signal" size={32} />
              <h3 className="font-display text-xl font-semibold uppercase text-ink">Thanks \u2014 opening your email app</h3>
              <p className="text-steel text-sm">If it didn\u2019t open automatically, email us directly at {company.contact.email}.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <Field label="Your name">
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-line px-4 py-3 text-sm focus:outline-none focus:border-navy transition-colors"
                />
              </Field>
              <Field label="Email address">
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-line px-4 py-3 text-sm focus:outline-none focus:border-navy transition-colors"
                />
              </Field>
              <Field label="What do you need?">
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full border border-line px-4 py-3 text-sm focus:outline-none focus:border-navy transition-colors resize-none"
                />
              </Field>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-navy text-white px-7 py-3.5 font-medium hover:bg-signal transition-colors"
              >
                Send Enquiry <Send size={16} />
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wide text-steel mb-2">{label}</span>
      {children}
    </label>
  )
}

function ContactRow({ icon: Icon, label, value, href }) {
  const content = (
    <div className="flex items-center gap-4 py-4 border-b border-line group">
      <span className="hex-clip w-11 h-11 bg-steelLight flex items-center justify-center shrink-0 group-hover:bg-navy transition-colors">
        <Icon size={18} className="text-navy group-hover:text-white transition-colors" />
      </span>
      <div>
        <div className="text-xs text-steel uppercase tracking-wide">{label}</div>
        <div className="text-ink font-medium">{value}</div>
      </div>
    </div>
  )
  return href ? <a href={href}>{content}</a> : <div>{content}</div>
}
