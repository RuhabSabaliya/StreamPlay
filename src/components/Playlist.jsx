import { CirclePlay, ListVideo } from 'lucide-react'
import { formatTime } from '../utils/formatTime'

function Playlist({ playlist, playlistDurations, currentVideoIndex, onSelect }) {
  return (
    <aside className="playlist-shell">
      <div className="playlist-header">
        <h2 className="playlist-title">
          <ListVideo size={16} />
          Up Next
        </h2>
        <span className="playlist-count">{playlist.length} videos</span>
      </div>
      <ul className="playlist-list">
        {playlist.map((video, index) => {
          const isActive = index === currentVideoIndex
          const resolvedDuration = playlistDurations?.[video.id]
          const durationDisplay = Number.isFinite(resolvedDuration)
            ? formatTime(resolvedDuration)
            : video.durationLabel
          return (
            <li key={video.id}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                className={`playlist-item ${
                  isActive
                    ? 'playlist-item-active'
                    : 'playlist-item-default'
                }`}
                aria-label={`Play ${video.title}`}
                aria-current={isActive ? 'true' : undefined}
              >
                <div className="playlist-thumb-wrap">
                  <img src={video.thumbnail} alt="" className="playlist-thumb" />
                  <span className="duration-pill">{durationDisplay}</span>
                  <span className="playlist-play-overlay">
                    <CirclePlay size={18} />
                  </span>
                </div>
                <span className="playlist-text-wrap">
                  <span className="playlist-item-title">{video.title}</span>
                  <span className="playlist-item-subtitle">{video.description}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default Playlist
