export default function ImagePlaceholder({ className = '' }) {
  return (
    <div className={`flex items-center justify-center bg-slate-100 text-slate-500 ${className}`} role="img" aria-label="Falta imagen">
      <span className="text-sm font-semibold">Falta imagen</span>
    </div>
  )
}
