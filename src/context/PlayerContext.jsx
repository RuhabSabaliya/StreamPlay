import { createContext, useContext, useMemo, useState } from 'react'

const PlayerContext = createContext(null)

const defaultPlaylist = [
  {
    id: 'sample',
    title: 'Ocean Motion Sample',
    src: '/sample.mp4',
    thumbnail:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=60',
  },
  {
    id: 'city',
    title: 'City Timelapse',
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    thumbnail:
      'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=400&q=60',
  },
]

export function PlayerProvider({ children }) {
  const [playlist] = useState(defaultPlaylist)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const currentVideo = playlist[currentVideoIndex]

  const value = useMemo(
    () => ({
      playlist,
      currentVideoIndex,
      setCurrentVideoIndex,
      currentVideo,
      isPlaying,
      setIsPlaying,
    }),
    [playlist, currentVideoIndex, currentVideo, isPlaying],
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
