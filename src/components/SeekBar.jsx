import { useMemo, useState } from 'react'
import { formatTime } from '../utils/formatTime'

function SeekBar({ currentTime, duration, onSeek }) {
  const [preview, setPreview] = useState({ visible: false, x: 0, time: 0 })
  const safeDuration = duration || 0
  const progress = safeDuration > 0 ? (currentTime / safeDuration) * 100 : 0

  const progressStyle = useMemo(
    () => ({
      background: `linear-gradient(to right, rgb(167 139 250) ${progress}%, rgb(71 85 105) ${progress}%)`,
    }),
    [progress],
  )

  const handlePreview = (event) => {
    if (!safeDuration) return
    const rect = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    const previewTime = Math.max(0, Math.min(safeDuration, ratio * safeDuration))
    setPreview({ visible: true, x: event.clientX - rect.left, time: previewTime })
  }

  return (
    <div className="relative w-full">
      <input
        type="range"
        role="slider"
        min={0}
        max={safeDuration || 0}
        step={0.1}
        value={currentTime}
        className="range-input"
        aria-label="Seek through video"
        style={progressStyle}
        onChange={(e) => onSeek(Number(e.target.value))}
        onMouseMove={handlePreview}
        onMouseLeave={() => setPreview((prev) => ({ ...prev, visible: false }))}
      />
      {preview.visible && (
        <span
          className="pointer-events-none absolute -top-8 -translate-x-1/2 rounded bg-slate-900 px-2 py-1 text-xs text-slate-100"
          style={{ left: preview.x }}
        >
          {formatTime(preview.time)}
        </span>
      )}
    </div>
  )
}

export default SeekBar
