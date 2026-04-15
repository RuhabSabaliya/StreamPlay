import { Volume2, VolumeX } from 'lucide-react'

function VolumeControl({ volume, isMuted, onVolumeChange, onMuteToggle }) {
  const hasVolume = (isMuted ? 0 : volume) > 0

  return (
    <div className="volume-wrap">
      <button
        type="button"
        className={`icon-btn ${hasVolume ? 'volume-active' : ''}`}
        onClick={onMuteToggle}
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        aria-pressed={isMuted}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>
      <div className="volume-slider-shell">
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          role="slider"
          className="volume-range"
          aria-label="Adjust volume"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round((isMuted ? 0 : volume) * 100)}
          aria-valuetext={`${Math.round((isMuted ? 0 : volume) * 100)} percent`}
          value={isMuted ? 0 : volume}
          onChange={(e) => onVolumeChange(Number(e.target.value))}
        />
      </div>
    </div>
  )
}

export default VolumeControl
