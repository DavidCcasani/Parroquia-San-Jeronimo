import { contactos, direccion, redes } from '../data/parroquia'
import { HISTORIA_SUBROUTES, TRAMITES_SUBROUTES, PUBLICACIONES_SUBROUTES, SERVICIOS_SUBROUTES, COMUNIDAD_SUBROUTES } from '../constants/routes'

const grupos = [
  ['Historia', HISTORIA_SUBROUTES], ['Sacramentos', TRAMITES_SUBROUTES],
  ['Vida parroquial', [...PUBLICACIONES_SUBROUTES, {path:'/festividades', label:'Festividades'}, {path:'/galeria', label:'Galería'}]],
  ['Obras de misericordia', SERVICIOS_SUBROUTES], ['Comunidad', COMUNIDAD_SUBROUTES],
]

export default function Footer({onNavigate}) {
  return (
    <footer className="border-t-4 border-[#c5a059] bg-[#3d0b17] px-6 pt-10 pb-20 sm:pb-10 text-[#f5efe6] sm:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#c5a059]/40 pb-6">
          <a href="/" onClick={e => onNavigate(e, '/')} className="flex items-center gap-4">
            <img src="/imagenes/logo principal dorado.png" alt="" className="h-14 w-auto" />
            <span className="font-serif text-2xl">Parroquia de San Jerónimo<small className="block text-sm text-[#e9ce97]">Diócesis de Abancay · Templo Matriz</small></span>
          </a>
          <address className="max-w-xs text-sm not-italic">{direccion}</address>
        </div>
        <nav aria-label="Enlaces del pie de página" className="grid grid-cols-2 gap-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
          {grupos.map(([nombre, links]) => <section key={nombre}>
            <h2 className="mb-3 font-serif text-lg text-[#e9ce97]">{nombre}</h2>
            <ul>{links.map(link => <li key={link.path}><a href={link.path} onClick={e => onNavigate(e, link.path)} className="inline-block py-1.5 text-sm hover:underline">{link.label}</a></li>)}</ul>
          </section>)}
        </nav>
        <p className="mb-4 text-sm">Secretaría · Lunes a sábado de 9:00 a 13:00 y de 15:00 a 18:00. Domingos antes de las misas.</p>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#c5a059]/40 pt-5 text-sm">
          <p>© {2026} Parroquia de San Jerónimo</p>
          {contactos.map(c => <a key={c.nombre} href={'tel:' + c.telefono.replace(/\s/g, '')}>{c.nombre} · {c.telefono}</a>)}
          {redes.map(r => <a key={r.nombre} href={r.url} target="_blank" rel="noreferrer">{r.nombre}</a>)}
          <button type="button" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Volver arriba ↑</button>
        </div>
      </div>
    </footer>
  )
}
