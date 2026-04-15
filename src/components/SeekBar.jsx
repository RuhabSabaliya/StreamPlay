import { useMemo, useState } from 'react'
import { formatTime } from '../utils/formatTime'

function SeekBar({ currentTime, duration, bufferedPercent, onSeek }) {
  const [preview, setPreview] = useState({ visible: false, x: 0, time: 0 })
  const safeDuration = duration || 0
  const progress = safeDuration > 0 ? (currentTime / safeDuration) * 100 : 0

  const progressStyle = useMemo(
    () => ({
      background: `linear-gradient(to right,
        rgba(108, 99, 255, 0.95) 0%,
        rgba(0, 229, 255, 0.95) ${progress}%,
        rgba(255, 255, 255, 0.1) ${progress}%,
        rgba(255, 255, 255, 0.1) ${bufferedPercent}%,
        rgba(255, 255, 255, 0.05) ${bufferedPercent}%,
        rgba(255, 255, 255, 0.05) 100%)`,
    }),
    [progress, bufferedPercent],
  )

  const handlePreview = (event) => {
    if (!safeDuration) return
    const rect = event.currentTarget.getBoundingClientRect()
    const clientX = event.touches?.[0]?.clientX ?? event.clientX
    const ratio = (clientX - rect.left) / rect.width
    const previewTime = Math.max(0, Math.min(safeDuration, ratio * safeDuration))
    setPreview({ visible: true, x: clientX - rect.left, time: previewTime })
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
        className="seek-range"
        aria-label="Seek through video"
        aria-valuemin={0}
        aria-valuemax={Math.floor(safeDuration)}
        aria-valuenow={Math.floor(currentTime)}
        aria-valuetext={`${formatTime(currentTime)} of ${formatTime(safeDuration)}`}
        style={progressStyle}
        onChange={(e) => onSeek(Number(e.target.value))}
        onMouseMove={handlePreview}
        onTouchStart={handlePreview}
        onFocus={handlePreview}
        onMouseLeave={() => setPreview((prev) => ({ ...prev, visible: false }))}
        onBlur={() => setPreview((prev) => ({ ...prev, visible: false }))}
      />
      {preview.visible && (
        <span
          className="seek-tooltip"
          style={{ left: preview.x }}
        >
          {formatTime(preview.time).replace(/^0/, '')}
        </span>
      )}
    </div>
  )
}

export default SeekBar
