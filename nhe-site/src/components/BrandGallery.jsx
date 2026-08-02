import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getIcon } from '../lib/icons'
import { imageManifest } from '../data/imageManifest'

/**
 * Shows a swipeable/clickable gallery of up to N real photos for a brand,
 * with dot indicators and prev/next arrows on hover. Falls back to a
 * generated icon placeholder if the manifest has no images for this brand.
 */
export default function BrandGallery({ categoryId, brandName, icon = 'Cog', tone = 'navy', className = '' }) {
  const slug = slugify(brandName)
  const key = `${categoryId}/${slug}`
  const count = imageManifest[key] || 0
  const [index, setIndex] = useState(0)
  const [errored, setErrored] = useState({})

  const Icon = getIcon(icon)
  const tones = {
    navy: 'from-navy to-navyDeep text-white',
    steel: 'from-steelLight to-white text-navy',
    signal: 'from-signal to-[#B5410F] text-white',
  }

  if (count === 0) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}
        role="img"
        aria-label={brandName}
      >
        <div className="hex-clip absolute inset-6 border border-white/15" />
        <Icon strokeWidth={1.25} className="relative w-1/3 h-1/3 opacity-90" />
      </div>
    )
  }

  const src = (i) => `/images/brands/${categoryId}/${slug}-${i + 1}.jpg`
  const safeIndex = Math.min(index, count - 1)

  const go = (dir, e) => {
    e.preventDefault()
    e.stopPropagation()
    setIndex((i) => (i + dir + count) % count)
  }

  return (
    <div className={`relative overflow-hidden group/gal ${className}`}>
      <img
        src={src(safeIndex)}
        alt={`${brandName} product photo ${safeIndex + 1}`}
        onError={() => setErrored((e) => ({ ...e, [safeIndex]: true }))}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />

      {count > 1 && (
        <>
          <button
            onClick={(e) => go(-1, e)}
            aria-label="Previous photo"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/85 text-navy opacity-0 group-hover/gal:opacity-100 hover:bg-white transition-opacity duration-200"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={(e) => go(1, e)}
            aria-label="Next photo"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/85 text-navy opacity-0 group-hover/gal:opacity-100 hover:bg-white transition-opacity duration-200"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {Array.from({ length: count }).map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  setIndex(i)
                }}
                aria-label={`Show photo ${i + 1}`}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === safeIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}
