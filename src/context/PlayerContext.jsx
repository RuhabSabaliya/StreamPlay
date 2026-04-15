/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useMemo, useState } from 'react'
import { DEFAULT_PLAYLIST } from '../utils/constants'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const [playlist] = useState(DEFAULT_PLAYLIST)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [localVideo, setLocalVideo] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const currentVideo = localVideo ?? playlist[currentVideoIndex]

  const value = useMemo(
    () => ({
      playlist,
      currentVideoIndex,
      setCurrentVideoIndex,
      localVideo,
      setLocalVideo,
      currentVideo,
      isPlaying,
      setIsPlaying,
    }),
    [playlist, currentVideoIndex, localVideo, currentVideo, isPlaying],
  )

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayerContext() {
  const context = useContext(PlayerContext)
  if (!context) {
    throw new Error('usePlayerContext must be used inside PlayerProvider')
  }
  return context
}
