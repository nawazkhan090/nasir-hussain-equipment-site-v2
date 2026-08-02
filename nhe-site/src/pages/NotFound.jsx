import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <h1 className="font-display text-6xl font-bold text-navy">404</h1>
      <p className="mt-4 text-steel">That page doesn\u2019t exist. It may have been moved or the link is broken.</p>
      <Link to="/" className="mt-8 inline-block text-navy font-medium hover:text-signal transition-colors">
        Back to home
      </Link>
    </section>
  )
}
