export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="w-8 h-8 rounded-full border-2 border-slate-200 border-t-clinic-primary animate-spin" />
      <div className="text-xs text-slate-500 mt-2">Loading...</div>
    </div>
  )
}
