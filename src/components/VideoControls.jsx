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
  bufferedPercent,
  volume,
  isMuted,
  playbackRate,
  isPiP,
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
  const prettyCurrent = formatTime(currentTime)
  const prettyDuration = formatTime(duration)

  return (
    <div className="controls-shell">
      <SeekBar
        currentTime={currentTime}
        duration={duration}
        bufferedPercent={bufferedPercent}
        onSeek={onSeek}
      />

      <div className="controls-row">
        <div className="controls-left">
          <button
            type="button"
            className="icon-btn"
            onClick={() => onSeekBy(-10)}
            aria-label="Seek backward 10 seconds"
            title="Back 10s"
          >
            <SkipBack size={18} />
          </button>
          <button
            type="button"
            className="play-btn"
            onClick={onPlayPause}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            aria-pressed={isPlaying}
          >
            <span className="play-btn-icon">
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </span>
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => onSeekBy(10)}
            aria-label="Seek forward 10 seconds"
            title="Forward 10s"
          >
            <SkipForward size={18} />
          </button>
          <VolumeControl
            volume={volume}
            isMuted={isMuted}
            onVolumeChange={onVolumeChange}
            onMuteToggle={onMuteToggle}
          />
          <span className="time-display">
            {prettyCurrent} <span className="time-separator">/</span> {prettyDuration}
          </span>
        </div>

        <div className="controls-right">
          <PlaybackSpeed value={playbackRate} onChange={onSpeedChange} />
          <SubtitleToggle enabled={captionsEnabled} onToggle={onSubtitleToggle} />
          <button
            type="button"
            className="icon-btn"
            onClick={onPiPToggle}
            aria-label="Toggle Picture in Picture"
            aria-pressed={isPiP}
            title="Picture in Picture"
          >
            <PictureInPicture2 size={18} />
          </button>
          <button
            type="button"
            className="icon-btn icon-btn-large"
            onClick={onFullscreenToggle}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            aria-pressed={isFullscreen}
            title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </div>
    </div>
  )
}

export default VideoControls
