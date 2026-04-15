import { useRef } from 'react'
import VideoControls from './VideoControls'
import Playlist from './Playlist'
import LoadingSpinner from './LoadingSpinner'
import { usePlayerContext } from '../context/PlayerContext'
import { useVideoPlayer } from '../hooks/useVideoPlayer'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts'
import { useIdleTimer } from '../hooks/useIdleTimer'

function VideoPlayer() {
  const videoRef = useRef(null)
  const containerRef = useRef(null)
  const { playlist, currentVideoIndex, setCurrentVideoIndex, currentVideo, isPlaying, setIsPlaying } =
    usePlayerContext()

  const {
    currentTime,
    duration,
    volume,
    isMuted,
    playbackRate,
    isBuffering,
    isFullscreen,
    captionsEnabled,
    togglePlay,
    seekTo,
    seekBy,
    setVolumeLevel,
    adjustVolume,
    toggleMute,
    setSpeed,
    toggleFullscreen,
    togglePiP,
    toggleCaptions,
  } = useVideoPlayer({
    videoRef,
    containerRef,
    currentVideo,
    setIsPlaying,
  })

  const { isIdle, registerActivity } = useIdleTimer(3000)

  useKeyboardShortcuts({
    togglePlay,
    seekBy,
    adjustVolume,
    toggleMute,
    toggleFullscreen,
    togglePiP,
  })

  return (
    <section className="flex w-full flex-col gap-4 md:flex-row">
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden rounded-xl border border-slate-700 bg-black shadow-xl"
        onMouseMove={registerActivity}
        onTouchStart={registerActivity}
      >
        <video
          ref={videoRef}
          key={currentVideo.src}
          src={currentVideo.src}
          className="aspect-video w-full bg-black"
          onClick={togglePlay}
          controls={false}
          preload="metadata"
        >
          <track
            kind="captions"
            src="/captions.vtt"
            srcLang="en"
            label="English"
            default
          />
        </video>

        {isBuffering && <LoadingSpinner />}

        <div
          className={`absolute bottom-0 left-0 right-0 transition-opacity duration-300 ${
            isIdle && isPlaying ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <VideoControls
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            volume={volume}
            isMuted={isMuted}
            playbackRate={playbackRate}
            isFullscreen={isFullscreen}
            captionsEnabled={captionsEnabled}
            onPlayPause={togglePlay}
            onSeek={seekTo}
            onSeekBy={seekBy}
            onVolumeChange={setVolumeLevel}
            onMuteToggle={toggleMute}
            onSpeedChange={setSpeed}
            onFullscreenToggle={toggleFullscreen}
            onPiPToggle={togglePiP}
            onSubtitleToggle={toggleCaptions}
          />
        </div>
      </div>

      <Playlist
        playlist={playlist}
        currentVideoIndex={currentVideoIndex}
        onSelect={setCurrentVideoIndex}
      />
    </section>
  )
}

export default VideoPlayer
