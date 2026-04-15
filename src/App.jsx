import VideoPlayer from './components/VideoPlayer'
import { PlayerProvider } from './context/PlayerContext'

function App() {
  return (
    <PlayerProvider>
      <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center p-4 md:p-8">
        <VideoPlayer />
      </main>
    </PlayerProvider>
  )
}

export default App
