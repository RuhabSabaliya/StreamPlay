import { Captions, CaptionsOff } from 'lucide-react'

function SubtitleToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      className="control-btn"
      onClick={onToggle}
      aria-label={enabled ? 'Turn subtitles off' : 'Turn subtitles on'}
    >
      {enabled ? <Captions size={18} /> : <CaptionsOff size={18} />}
    </button>
  )
}

export default SubtitleToggle
