import { LoaderCircle } from 'lucide-react'

function LoadingSpinner() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/30">
      <LoaderCircle className="h-10 w-10 animate-spin text-violet-300" />
    </div>
  )
}

export default LoadingSpinner
