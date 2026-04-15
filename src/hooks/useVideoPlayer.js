import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { PLAYER_STORAGE_KEY } from '../utils/constants'

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export function useVideoPlayer({
  videoRef,
  containerRef,
  playlist,
  currentVideo,
  isPlaying,
  setIsPlaying,
  setLocalVideo,
}) {
  const localObjectUrlRef = useRef(null)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [bufferedPercent, setBufferedPercent] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [isBuffering, setIsBuffering] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isPiP, setIsPiP] = useState(false)
  const [captionsEnabled, setCaptionsEnabled] = useState(true)
  const [playlistDurations, setPlaylistDurations] = useState({})
  const [isDragActive, setIsDragActive] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [uploadToast, setUploadToast] = useState('')
  const { readValue, writeValue } = useLocalStorage(PLAYER_STORAGE_KEY)

  const clearLocalObjectUrl = useCallback(() => {
    if (localObjectUrlRef.current) {
      URL.revokeObjectURL(localObjectUrlRef.current)
      localObjectUrlRef.current = null
    }
  }, [])

  const loadLocalVideo = useCallback(
    async (file) => {
      if (!file) return false

      if (!file.type.startsWith('video/')) {
        const errorMessage = 'Only video files are supported.'
        setUploadError(errorMessage)
        console.error(errorMessage)
        return false
      }

      clearLocalObjectUrl()
      const objectUrl = URL.createObjectURL(file)
      localObjectUrlRef.current = objectUrl

      setLocalVideo({
        id: `local-${file.name}-${file.lastModified}`,
        title: file.name,
        src: objectUrl,
        type: 'local',
        durationLabel: '--:--',
        description: 'Uploaded from device',
        thumbnail:
          'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=640&q=80',
      })

      setCurrentTime(0)
      setDuration(0)
      setBufferedPercent(0)
      setUploadError('')
      setUploadToast(`Loaded: ${file.name}`)
      setIsPlaying(true)
      return true
    },
    [clearLocalObjectUrl, setIsPlaying, setLocalVideo],
  )

  const handleDragOver = useCallback((event) => {
    event.preventDefault()
    setIsDragActive(true)
  }, [])

  const handleDragLeave = useCallback((event) => {
    event.preventDefault()
    setIsDragActive(false)
  }, [])

  const handleDrop = useCallback(
    async (event) => {
      event.preventDefault()
      setIsDragActive(false)
      const file = event.dataTransfer?.files?.[0]
      await loadLocalVideo(file)
    },
    [loadLocalVideo],
  )

  const togglePlay = useCallback(async () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      try {
        await video.play()
        setIsPlaying(true)
      } catch {
        setIsPlaying(false)
      }
      return
    }

    video.pause()
    setIsPlaying(false)
  }, [videoRef, setIsPlaying])

  const playVideo = useCallback(async () => {
    const video = videoRef.current
    if (!video) return
    try {
      await video.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }, [videoRef, setIsPlaying])

  const pauseVideo = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.pause()
    setIsPlaying(false)
  }, [videoRef, setIsPlaying])

  const seekTo = useCallback(
    (time) => {
      const video = videoRef.current
      if (!video) return
      video.currentTime = clamp(time, 0, duration || 0)
    },
    [videoRef, duration],
  )

  const seekBy = useCallback(
    (seconds) => {
      const video = videoRef.current
      if (!video) return
      seekTo(video.currentTime + seconds)
    },
    [videoRef, seekTo],
  )

  const setVolumeLevel = useCallback(
    (level) => {
      const video = videoRef.current
      if (!video) return
      const nextVolume = clamp(level, 0, 1)
      video.volume = nextVolume
      video.muted = nextVolume === 0
      setVolume(nextVolume)
      setIsMuted(video.muted)
    },
    [videoRef],
  )

  const adjustVolume = useCallback(
    (delta) => {
      setVolumeLevel((videoRef.current?.volume ?? volume) + delta)
    },
    [setVolumeLevel, volume, videoRef],
  )

  const toggleMute = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }, [videoRef])

  const setSpeed = useCallback(
    (speed) => {
      const video = videoRef.current
      if (!video) return
      video.playbackRate = speed
      setPlaybackRate(speed)
    },
    [videoRef],
  )

  const toggleFullscreen = useCallback(async () => {
    const container = containerRef.current
    if (!container) return

    const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)

    if (!document.fullscreenElement) {
      await container.requestFullscreen()
      
      if (isMobile) {
        // Slight delay before locking orientation for a smooth transition
        setTimeout(() => {
          if (window.screen?.orientation?.lock) {
            window.screen.orientation.lock('landscape').catch(() => {})
          }
        }, 150)
      }
      return
    }

    await document.exitFullscreen()

    if (isMobile) {
      if (window.screen?.orientation?.unlock) {
        window.screen.orientation.unlock()
      }
    }
  }, [containerRef])

  const togglePiP = useCallback(async () => {
    const video = videoRef.current
    if (!video || !document.pictureInPictureEnabled) return

    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture()
      setIsPiP(false)
      return
    }

    await video.requestPictureInPicture()
    setIsPiP(true)
  }, [videoRef])

  const toggleCaptions = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    const track = video.textTracks?.[0]
    if (!track) return
    const nextMode = track.mode === 'showing' ? 'hidden' : 'showing'
    // The TextTrack API is imperative by design.
    // eslint-disable-next-line react-hooks/immutability
    track.mode = nextMode
    setCaptionsEnabled(nextMode === 'showing')
  }, [videoRef])

  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFull = Boolean(document.fullscreenElement)
      setIsFullscreen(isFull)

      const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
      if (!isMobile) return

      if (isFull) {
        setTimeout(() => {
          if (window.screen?.orientation?.lock) {
            window.screen.orientation.lock('landscape').catch(() => {})
          }
        }, 150)
      } else {
        if (window.screen?.orientation?.unlock) {
          window.screen.orientation.unlock()
        }
      }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () =>
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Keep DOM media element and React state in sync.
    video.volume = volume
    video.muted = isMuted
    video.playbackRate = playbackRate
  }, [videoRef, volume, isMuted, playbackRate])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const syncDuration = () => setDuration(video.duration || 0)
    const syncCurrentTime = () => setCurrentTime(video.currentTime || 0)
    const syncBuffered = () => {
      if (!video.duration || !video.buffered?.length) {
        setBufferedPercent(0)
        return
      }
      const bufferedEnd = video.buffered.end(video.buffered.length - 1)
      setBufferedPercent(Math.min((bufferedEnd / video.duration) * 100, 100))
    }
    const syncPlaybackState = () => setIsPlaying(!video.paused)
    const handleWaiting = () => setIsBuffering(true)
    const handlePlaying = () => setIsBuffering(false)
    const handlePiPLeave = () => setIsPiP(false)
    const handlePiPEnter = () => setIsPiP(true)

    // Restore the last known timestamp when a source changes.
    const restorePosition = () => {
      const storageMap = readValue({})
      const savedTime = storageMap[currentVideo.id] ?? 0
      video.currentTime = savedTime
      setCurrentTime(savedTime)
      const track = video.textTracks?.[0]
      if (track) track.mode = captionsEnabled ? 'showing' : 'hidden'
    }

    video.addEventListener('loadedmetadata', syncDuration)
    video.addEventListener('loadeddata', restorePosition)
    video.addEventListener('timeupdate', syncCurrentTime)
    video.addEventListener('timeupdate', syncBuffered)
    video.addEventListener('progress', syncBuffered)
    video.addEventListener('play', syncPlaybackState)
    video.addEventListener('pause', syncPlaybackState)
    video.addEventListener('waiting', handleWaiting)
    video.addEventListener('playing', handlePlaying)
    video.addEventListener('enterpictureinpicture', handlePiPEnter)
    video.addEventListener('leavepictureinpicture', handlePiPLeave)

    syncDuration()
    syncCurrentTime()
    syncBuffered()

    return () => {
      video.removeEventListener('loadedmetadata', syncDuration)
      video.removeEventListener('loadeddata', restorePosition)
      video.removeEventListener('timeupdate', syncCurrentTime)
      video.removeEventListener('timeupdate', syncBuffered)
      video.removeEventListener('progress', syncBuffered)
      video.removeEventListener('play', syncPlaybackState)
      video.removeEventListener('pause', syncPlaybackState)
      video.removeEventListener('waiting', handleWaiting)
      video.removeEventListener('playing', handlePlaying)
      video.removeEventListener('enterpictureinpicture', handlePiPEnter)
      video.removeEventListener('leavepictureinpicture', handlePiPLeave)
    }
  }, [videoRef, setIsPlaying, currentVideo.id, captionsEnabled, readValue])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      void playVideo()
    } else {
      pauseVideo()
    }
  }, [isPlaying, playVideo, pauseVideo, currentVideo.id, videoRef])

  useEffect(() => {
    const storageMap = readValue({})
    writeValue({
      ...storageMap,
      [currentVideo.id]: currentTime,
    })
  }, [readValue, writeValue, currentVideo.id, currentTime])

  useEffect(() => {
    if (!uploadToast) return undefined
    const timer = window.setTimeout(() => setUploadToast(''), 1800)
    return () => window.clearTimeout(timer)
  }, [uploadToast])

  useEffect(() => {
    let isMounted = true

    const readDuration = (videoItem) =>
      new Promise((resolve) => {
        const probe = document.createElement('video')
        probe.preload = 'metadata'
        probe.src = videoItem.src

        const cleanup = () => {
          probe.removeEventListener('loadedmetadata', handleLoadedMetadata)
          probe.removeEventListener('error', handleError)
          probe.src = ''
        }

        const handleLoadedMetadata = () => {
          const durationValue = Number.isFinite(probe.duration) ? probe.duration : null
          cleanup()
          resolve([videoItem.id, durationValue])
        }

        const handleError = () => {
          cleanup()
          resolve([videoItem.id, null])
        }

        probe.addEventListener('loadedmetadata', handleLoadedMetadata)
        probe.addEventListener('error', handleError)
      })

    const hydratePlaylistDurations = async () => {
      const entries = await Promise.all(playlist.map((item) => readDuration(item)))
      if (!isMounted) return
      setPlaylistDurations(Object.fromEntries(entries))
    }

    void hydratePlaylistDurations()
    return () => {
      isMounted = false
    }
  }, [playlist])

  useEffect(() => {
    if (currentVideo.type !== 'local') {
      clearLocalObjectUrl()
    }
  }, [currentVideo.type, clearLocalObjectUrl])

  useEffect(
    () => () => {
      clearLocalObjectUrl()
    },
    [clearLocalObjectUrl],
  )

  return {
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
    playVideo,
    pauseVideo,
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
  }
}
