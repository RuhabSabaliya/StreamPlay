import VideoPlayer from './components/VideoPlayer'
import { PlayerProvider } from './context/PlayerContext'

function App() {
  return (
    <PlayerProvider>
      <main className="app-shell">
        <div className="app-container">
          <header className="app-header">
            <div>
              <p className="brand-title">
                <span aria-hidden="true">🎬</span> StreamPlay
              </p>
              <p className="brand-subtitle">Your Personal Cinema</p>
            </div>
            <div className="brand-divider" />
          </header>
          <VideoPlayer />
        </div>
      </main>
    </PlayerProvider>
  )
}

export default App
