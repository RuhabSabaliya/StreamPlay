function Playlist({ playlist, currentVideoIndex, onSelect }) {
  return (
    <aside className="w-full rounded-xl bg-slate-900/80 p-3 md:w-72">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-300">
        Playlist
      </h2>
      <ul className="space-y-2">
        {playlist.map((video, index) => {
          const isActive = index === currentVideoIndex
          return (
            <li key={video.id}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                className={`flex w-full items-center gap-3 rounded-lg p-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  isActive
                    ? 'bg-violet-500/20 text-violet-200'
                    : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                }`}
                aria-label={`Play ${video.title}`}
              >
                <img
                  src={video.thumbnail}
                  alt=""
                  className="h-14 w-20 rounded object-cover"
                />
                <span className="line-clamp-2 text-sm">{video.title}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default Playlist
