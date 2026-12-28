export default function ImagePlaceholder({ className = '' }) {
  return (
    <div className={`relative bg-[#faf6ed] ${className}`} role="img" aria-label="Fotografía pendiente">
      <span
        aria-hidden="true"
        className="absolute inset-[12%] bg-[#a07a3a]/30"
        style={{ mask: 'url("/imagenes/logo principal.png") center / contain no-repeat' }}
      />
    </div>
  )
}
