import {
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  SkipBack,
  SkipForward,
} from 'lucide-react'
import SeekBar from './SeekBar'
import VolumeControl from './VolumeControl'
import PlaybackSpeed from './PlaybackSpeed'
import SubtitleToggle from './SubtitleToggle'
import { formatTime } from '../utils/formatTime'

function VideoControls({
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  playbackRate,
  isFullscreen,
  captionsEnabled,
  onPlayPause,
  onSeek,
  onSeekBy,
  onVolumeChange,
  onMuteToggle,
  onSpeedChange,
  onFullscreenToggle,
  onPiPToggle,
  onSubtitleToggle,
}) {
  return (
    <div className="space-y-3 rounded-b-xl bg-slate-900/90 p-3 md:p-4">
      <SeekBar currentTime={currentTime} duration={duration} onSeek={onSeek} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 md:gap-2">
          <button
            type="button"
            className="control-btn"
            onClick={() => onSeekBy(-5)}
            aria-label="Seek backward 5 seconds"
          >
            <SkipBack size={18} />
          </button>
          <button
            type="button"
            className="control-btn"
            onClick={onPlayPause}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            type="button"
            className="control-btn"
            onClick={() => onSeekBy(5)}
            aria-label="Seek forward 5 seconds"
          >
            <SkipForward size={18} />
          </button>
          <span className="ml-2 text-xs text-slate-300 md:text-sm">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1 md:gap-2">
          <VolumeControl
            volume={volume}
            isMuted={isMuted}
            onVolumeChange={onVolumeChange}
            onMuteToggle={onMuteToggle}
          />
          <PlaybackSpeed value={playbackRate} onChange={onSpeedChange} />
          <SubtitleToggle enabled={captionsEnabled} onToggle={onSubtitleToggle} />
          <button
            type="button"
            className="control-btn"
            onClick={onPiPToggle}
            aria-label="Toggle Picture in Picture"
          >
            <PictureInPicture2 size={18} />
          </button>
          <button
            type="button"
            className="control-btn"
            onClick={onFullscreenToggle}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default VideoControls
