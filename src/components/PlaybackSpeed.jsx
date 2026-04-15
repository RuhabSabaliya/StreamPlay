import { Gauge } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SPEED_OPTIONS } from '../utils/constants'

function PlaybackSpeed({ value, onChange }) {
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(''), 1500)
    return () => window.clearTimeout(timer)
  }, [toast])

  const handleChange = (speedValue) => {
    onChange(speedValue)
    setToast(`Speed: ${speedValue}x`)
  }

  return (
    <div className="relative">
      <label className="speed-control">
        <Gauge size={14} className="text-[#A0A0B0] sm:hidden" />
        <span className="hidden sm:inline">Speed</span>
        <select
          aria-label="Playback speed"
          className="speed-select"
          value={value}
          onChange={(e) => handleChange(Number(e.target.value))}
        >
          {SPEED_OPTIONS.map((speed) => (
            <option key={speed} value={speed}>
              {speed}x
            </option>
          ))}
        </select>
      </label>
      <span
        className={`speed-toast ${toast ? 'is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast}
      </span>
    </div>
  )
}

export default PlaybackSpeed
