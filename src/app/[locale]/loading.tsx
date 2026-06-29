export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-on-surface-variant">
        <div className="w-10 h-10 border-2 border-outline-variant border-t-primary rounded-full animate-spin" />
        <p className="font-label-sm text-label-sm uppercase tracking-widest">Loading</p>
      </div>
    </div>
  )
}
