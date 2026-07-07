export function Pulse({ className = "" }) {
  return (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
  )
}

export function CardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-8 shadow-md border border-gray-100">
      <Pulse className="w-20 h-20 rounded-full mx-auto mb-4" />
      <Pulse className="h-5 w-2/3 mx-auto mb-2" />
      <Pulse className="h-4 w-1/3 mx-auto mb-4" />
      <Pulse className="h-4 w-full mb-2" />
      <Pulse className="h-4 w-5/6 mx-auto" />
    </div>
  )
}
