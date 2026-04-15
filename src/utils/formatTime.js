export function formatTime(seconds = 0) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00'
  }

  const safeSeconds = Math.floor(seconds)
  const mins = Math.floor(safeSeconds / 60)
  const secs = safeSeconds % 60

  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}
