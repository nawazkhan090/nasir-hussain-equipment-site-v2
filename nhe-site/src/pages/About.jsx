import Reveal from '../components/Reveal'
import MediaFrame from '../components/MediaFrame'
import { company, stats, categories } from '../data/catalog'

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 md:px-8 pt-16 md:pt-24 pb-12">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.25em] text-signal font-medium">About Us</span>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold uppercase text-ink leading-[0.95]">
            Built on trust,<br />stocked for every trade
          </h1>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 grid md:grid-cols-2 gap-12 pb-20">
        <Reveal>
          <MediaFrame icon="HardHat" tone="navy" label="About NHE" className="w-full aspect-square" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-center gap-5 text-steel leading-relaxed">
          {company.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
      </section>

      <section className="border-y border-line bg-steelLight/50">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 grid grid-cols-3 divide-x divide-line text-center">
          {stats.map((s) => (
            <Reveal key={s.label}>
              <div className="font-display text-4xl md:text-5xl font-bold text-navy">
                {s.value}{s.suffix}
              </div>
              <div className="text-xs md:text-sm text-steel mt-2 uppercase tracking-wide">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20">
        <Reveal className="mb-10">
          <h2 className="font-display text-3xl font-bold uppercase text-ink">Everything We Distribute</h2>
        </Reveal>
        <Reveal delay={0.05} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-3">
          {categories.map((c) => (
            <div key={c.id} className="flex items-baseline gap-3 border-b border-line py-2">
              <span className="text-xs text-steel w-6 shrink-0">{String(c.number).padStart(2, '0')}</span>
              <span className="text-sm text-ink">{c.name}</span>
            </div>
          ))}
        </Reveal>
      </section>
    </>
  )
}
