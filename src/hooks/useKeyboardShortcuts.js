import { useEffect } from 'react'
import { KEYBOARD_KEY_MAP } from '../utils/constants'

export function useKeyboardShortcuts({
  togglePlay,
  seekBy,
  adjustVolume,
  toggleMute,
  toggleFullscreen,
  togglePiP,
}) {
  useEffect(() => {
    const handleKey = (e) => {
      const activeElement = document.activeElement
      const activeTag = activeElement?.tagName
      const isFormControl = ['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)
      const isEditable = activeElement?.isContentEditable
      if (isFormControl || isEditable) return

      switch (e.key.toLowerCase() === ' ' ? ' ' : e.key) {
        case KEYBOARD_KEY_MAP.SPACE:
          e.preventDefault()
          togglePlay()
          break
        case KEYBOARD_KEY_MAP.RIGHT:
          seekBy(5)
          break
        case KEYBOARD_KEY_MAP.LEFT:
          seekBy(-5)
          break
        case KEYBOARD_KEY_MAP.UP:
          e.preventDefault()
          adjustVolume(0.1)
          break
        case KEYBOARD_KEY_MAP.DOWN:
          e.preventDefault()
          adjustVolume(-0.1)
          break
        case KEYBOARD_KEY_MAP.MUTE:
          toggleMute()
          break
        case KEYBOARD_KEY_MAP.FULLSCREEN:
          toggleFullscreen()
          break
        case KEYBOARD_KEY_MAP.PIP:
          togglePiP()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [togglePlay, seekBy, adjustVolume, toggleMute, toggleFullscreen, togglePiP])
}
