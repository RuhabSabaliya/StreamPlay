export const SPEED_OPTIONS = [0.5, 1, 1.5, 2]

export const KEYBOARD_KEY_MAP = {
  SPACE: ' ',
  RIGHT: 'ArrowRight',
  LEFT: 'ArrowLeft',
  UP: 'ArrowUp',
  DOWN: 'ArrowDown',
  MUTE: 'm',
  FULLSCREEN: 'f',
  PIP: 'p',
}

export const PLAYER_STORAGE_KEY = 'video-player:last-position'

export const DEFAULT_PLAYLIST = [
  {
    id: 'sample',
    title: 'Ocean Motion Sample',
    src: '/sample.mp4',
    thumbnail:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=640&q=80',
    durationLabel: '02:31',
    description: 'Calm ocean visuals',
  },
  {
    id: 'city',
    title: 'City Lights Timelapse',
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    thumbnail:
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=640&q=80',
    durationLabel: '00:30',
    description: 'Urban atmospheric loop',
  },
  {
    id: 'mountain',
    title: 'Alpine Sunrise',
    src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
    thumbnail:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=640&q=80',
    durationLabel: '00:30',
    description: 'Cinematic nature shot',
  },
]
