import { SPEED_OPTIONS } from '../utils/constants'

function PlaybackSpeed({ value, onChange }) {
  return (
    <label className="flex items-center gap-2 text-xs text-slate-300 md:text-sm">
      <span className="hidden sm:inline">Speed</span>
      <select
        aria-label="Playback speed"
        className="rounded-md border border-slate-600 bg-slate-800 px-2 py-1 text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {SPEED_OPTIONS.map((speed) => (
          <option key={speed} value={speed}>
            {speed}x
          </option>
        ))}
      </select>
    </label>
  )
}

export default PlaybackSpeed
