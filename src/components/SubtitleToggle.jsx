import { Captions, CaptionsOff } from 'lucide-react'

function SubtitleToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      className={`icon-btn icon-btn-subtitle ${enabled ? 'is-active' : ''}`}
      onClick={onToggle}
      aria-label={enabled ? 'Turn subtitles off' : 'Turn subtitles on'}
      aria-pressed={enabled}
      title="Toggle subtitles"
    >
      {enabled ? <Captions size={18} /> : <CaptionsOff size={18} />}
      <span className={`subtitle-dot ${enabled ? 'opacity-100' : 'opacity-0'}`} />
    </button>
  )
}

export default SubtitleToggle
