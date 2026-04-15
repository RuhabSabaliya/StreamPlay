import { Volume2, VolumeX } from 'lucide-react'

function VolumeControl({ volume, isMuted, onVolumeChange, onMuteToggle }) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        className="control-btn"
        onClick={onMuteToggle}
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        role="slider"
        className="range-input w-20 md:w-24"
        aria-label="Adjust volume"
        value={isMuted ? 0 : volume}
        onChange={(e) => onVolumeChange(Number(e.target.value))}
      />
    </div>
  )
}

export default VolumeControl
