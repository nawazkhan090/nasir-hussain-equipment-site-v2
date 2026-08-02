import { useState } from 'react'
import { getIcon } from '../lib/icons'

/**
 * Shows the real first product photo for a category if one exists in the
 * image manifest; otherwise falls back to a generated icon placeholder.
 */
export default function CategoryImage({ src, icon = 'Cog', label, tone = 'navy', className = '' }) {
  const [failed, setFailed] = useState(false)
  const Icon = getIcon(icon)

  const tones = {
    navy: 'from-navy to-navyDeep text-white',
    steel: 'from-steelLight to-white text-navy',
    signal: 'from-signal to-[#B5410F] text-white',
  }

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={label || ''}
        onError={() => setFailed(true)}
        loading="lazy"
        className={`object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}
      role="img"
      aria-label={label || 'Placeholder image'}
    >
      <div className="hex-clip absolute inset-6 border border-white/15" />
      <Icon strokeWidth={1.25} className="relative w-1/3 h-1/3 opacity-90" />
    </div>
  )
}
