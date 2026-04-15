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
  const fileInputRef = useRef(null)
  const {
    playlist,
    currentVideoIndex,
    setCurrentVideoIndex,
    setLocalVideo,
    currentVideo,
    isPlaying,
    setIsPlaying,
  } = usePlayerContext()

  const {
    currentTime,
    duration,
    bufferedPercent,
    volume,
    isMuted,
    playbackRate,
    isBuffering,
    isFullscreen,
    isPiP,
    captionsEnabled,
    playlistDurations,
    isDragActive,
    uploadError,
    uploadToast,
    loadLocalVideo,
    handleDragOver,
    handleDragLeave,
    handleDrop,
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
    playlist,
    currentVideo,
    isPlaying,
    setIsPlaying,
    setLocalVideo,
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

  const handleFileUpload = async (event) => {
    const file = event.target.files?.[0]
    await loadLocalVideo(file)
    event.target.value = ''
  }

  const handlePlaylistSelect = (index) => {
    setLocalVideo(null)
    setCurrentVideoIndex(index)
  }

  return (
    <section className="player-grid">
      <div
        ref={containerRef}
        className={`video-shell ${isFullscreen ? 'video-shell-fullscreen' : ''} ${
          isDragActive ? 'scale-[1.02] border-[#00E5FF] shadow-[0_0_0_2px_rgba(0,229,255,0.4),0_0_30px_rgba(0,229,255,0.35)]' : ''
        } transition-all duration-200`}
        onMouseMove={registerActivity}
        onTouchStart={registerActivity}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="absolute left-4 top-3 z-20 flex max-w-[85%] items-center gap-2">
          <p className="truncate text-sm font-medium text-white">
            {currentVideo.title}
          </p>
          <span className="text-xs text-[#A0A0B0]">{currentVideo.type === 'local' ? 'Local' : 'Playlist'}</span>
        </div>

        <div className="absolute right-4 top-3 z-20">
          <input
            ref={fileInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleFileUpload}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-full border border-[#6C63FF] bg-[rgba(108,99,255,0.2)] px-3 py-1 text-xs text-white transition-all duration-200 hover:shadow-[0_0_16px_rgba(108,99,255,0.45)]"
            aria-label="Upload local video"
          >
            Upload Video
          </button>
        </div>

        <video
          ref={videoRef}
          key={currentVideo.src}
          src={currentVideo.src}
          className="video-frame"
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

        {isDragActive && (
          <div className="absolute inset-0 z-30 grid place-items-center bg-black/65">
            <p className="rounded-full border border-[#00E5FF] px-5 py-2 text-sm font-medium text-[#00E5FF] shadow-[0_0_18px_rgba(0,229,255,0.45)]">
              Drop your video here
            </p>
          </div>
        )}

        {isBuffering && <LoadingSpinner />}

        {uploadError && (
          <div className="absolute left-1/2 top-14 z-30 -translate-x-1/2 rounded-full border border-red-400/60 bg-red-500/15 px-3 py-1 text-xs text-red-200">
            {uploadError}
          </div>
        )}

        {uploadToast && (
          <div className="absolute left-1/2 top-14 z-30 -translate-x-1/2 rounded-full border border-[#6C63FF] bg-[#111118] px-3 py-1 text-xs text-white">
            {uploadToast}
          </div>
        )}

        <div className={`controls-overlay ${isIdle && isPlaying ? 'controls-hidden' : ''}`}>
          <VideoControls
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            bufferedPercent={bufferedPercent}
            volume={volume}
            isMuted={isMuted}
            playbackRate={playbackRate}
            isPiP={isPiP}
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
        playlistDurations={playlistDurations}
        currentVideoIndex={currentVideoIndex}
        onSelect={handlePlaylistSelect}
      />
    </section>
  )
}

export default VideoPlayer
