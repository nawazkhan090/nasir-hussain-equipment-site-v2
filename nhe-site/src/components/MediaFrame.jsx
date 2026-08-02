import { useState } from 'react'
import { getIcon } from '../lib/icons'

/**
 * Renders /public/images/{src} if it exists; falls back to a hexagon
 * icon placeholder. Drop a real photo at that exact path (see README)
 * and it will appear automatically — no code changes needed.
 */
export default function MediaFrame({ src, icon = 'Cog', label, className = '', tone = 'navy' }) {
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
        src={`/images/${src}`}
        alt={label || ''}
        onError={() => setFailed(true)}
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
