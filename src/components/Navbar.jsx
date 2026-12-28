import { useState, useRef, useEffect } from 'react'
import {
  NAV_ROUTES,
  HISTORIA_SUBROUTES,
  RECURSOS_LINKS,
  PUBLICACIONES_SUBROUTES,
  SERVICIOS_SUBROUTES,
  COMUNIDAD_SUBROUTES,
} from '../constants/routes'

function isCurrentPath(current, path) {
  return current === path || current.startsWith(`${path}/`)
}

function ResourceLink({ resource, className, onClick, onNavigate, currentPath }) {
  if (resource.path) {
    return (
      <a href={resource.path} className={className}
        aria-current={isCurrentPath(currentPath, resource.path) ? 'page' : undefined}
        onClick={(event) => {
          onClick()
          onNavigate(event, resource.path)
        }}>
        {resource.label}
      </a>
    )
  }
  return (
    <a href={resource.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {resource.label} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (se abre en otra pestaña)</span>
    </a>
  )
}

function Navbar({
  navRef,
  isHome,
  navIsWhite,
  currentPath,
  onNavigate,
  onOpenSubmenu,
}) {
  const mobileMenu = useRef(null)
  const mobileGroups = {
    '/historia': HISTORIA_SUBROUTES, '/recursos': RECURSOS_LINKS,
    '/publicaciones': PUBLICACIONES_SUBROUTES, '/servicios': SERVICIOS_SUBROUTES,
    '/comunidad': COMUNIDAD_SUBROUTES,
  }
  const [historiaOpen, setHistoriaOpen] = useState(false)
  const [recursosOpen, setRecursosOpen] = useState(false)
  const [publicacionesOpen, setPublicacionesOpen] = useState(false)
  const [serviciosOpen, setServiciosOpen] = useState(false)
  const [comunidadOpen, setComunidadOpen] = useState(false)
  const historiaDropdownRef = useRef(null)
  const recursosDropdownRef = useRef(null)
  const publicacionesDropdownRef = useRef(null)
  const serviciosDropdownRef = useRef(null)
  const comunidadDropdownRef = useRef(null)

  const lowerPath = (currentPath || '/').toLowerCase()

  // Cerrar al hacer clic fuera de los dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        historiaDropdownRef.current &&
        !historiaDropdownRef.current.contains(e.target)
      ) {
        setHistoriaOpen(false)
      }
      if (
        recursosDropdownRef.current &&
        !recursosDropdownRef.current.contains(e.target)
      ) {
        setRecursosOpen(false)
      }
      if (
        publicacionesDropdownRef.current &&
        !publicacionesDropdownRef.current.contains(e.target)
      ) {
        setPublicacionesOpen(false)
      }
      if (
        serviciosDropdownRef.current &&
        !serviciosDropdownRef.current.contains(e.target)
      ) {
        setServiciosOpen(false)
      }
      if (
        comunidadDropdownRef.current &&
        !comunidadDropdownRef.current.contains(e.target)
      ) {
        setComunidadOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <nav
      ref={navRef}
      className={`sticky top-0 z-30 w-full transition-colors duration-300 ${
        isHome ? '-mt-16' : ''
      } ${
        navIsWhite
          ? 'bg-white text-slate-900 border-b border-slate-200 shadow-sm'
          : 'bg-black/35 text-white border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="/"
          onClick={(e) => onNavigate(e, '/')}
          className="flex items-center"
        >
          <img
            src="/imagenes/logo navbar dorado.png"
            alt="Parroquia de San Jerónimo"
            className="h-10 sm:h-11 w-auto object-contain transition-all duration-300"
          />
        </a>
        <details ref={mobileMenu} className="lg:hidden" onKeyDown={(event) => {
          if (event.key === 'Escape') {
            mobileMenu.current.open = false
            mobileMenu.current.querySelector('summary').focus()
          }
        }}>
          <summary className="cursor-pointer rounded-lg bg-[#5e1224] px-4 py-3 text-sm font-semibold text-white">Menú</summary>
          <div className="absolute inset-x-0 top-full max-h-[65dvh] overflow-y-auto border-b border-[#c5a059] bg-white px-5 py-2 text-slate-900 shadow-lg">
            {NAV_ROUTES.map(({path, label}) => {
              const link = (route) => (
                <ResourceLink key={route.path ?? route.href} resource={route}
                  currentPath={lowerPath} onNavigate={onNavigate}
                  className="block py-3 text-sm aria-[current=page]:font-bold"
                  onClick={() => { mobileMenu.current.open = false }} />
              )
              return mobileGroups[path] ? (
                <details key={path} className="border-b border-slate-100">
                  <summary onClick={onOpenSubmenu} className="cursor-pointer py-3 font-semibold">{label}</summary>
                  <div className="pl-4">{mobileGroups[path].map(link)}</div>
                </details>
              ) : link({path, label})
            })}
          </div>
        </details>
        <ul className="hidden lg:flex items-center gap-4 lg:gap-5 xl:gap-7 text-xs lg:text-sm font-semibold uppercase tracking-wider text-[#c5a059] flex-wrap justify-end">
          {NAV_ROUTES.map((route) => {
            const isActiveRoute =
              isCurrentPath(lowerPath, route.path) ||
              (route.path === '/recursos' && RECURSOS_LINKS.some(
                (item) => item.path && isCurrentPath(lowerPath, item.path)
              ))

            if (route.path === '/historia') {
              return (
                <li
                  key={route.path}
                  ref={historiaDropdownRef}
                  className="relative"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenSubmenu()
                      setRecursosOpen(false)
                      setPublicacionesOpen(false)
                      setServiciosOpen(false)
                      setComunidadOpen(false)
                      setHistoriaOpen((prev) => !prev)
                    }}
                    className={`transition-colors pb-1 whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer font-semibold uppercase tracking-wider ${
                      isActiveRoute
                        ? 'text-[#5e1224] border-b-2 border-[#c5a059]'
                        : navIsWhite
                        ? 'hover:text-[#5e1224]'
                        : 'hover:text-white'
                    }`}
                  >
                    <span>{route.label}</span>
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${
                        historiaOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 12 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M1 1.5 6 6.5l5-5" />
                    </svg>
                  </button>

                  {/* Menú Desplegable con las sub-rutas de Historia */}
                  {historiaOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border-2 border-[#c5a059] py-2 z-50 text-slate-800 animate-in fade-in zoom-in-95 duration-150">
                      {HISTORIA_SUBROUTES.map((chap) => {
                        const isSubActive =
                          lowerPath === chap.path.toLowerCase()
                        return (
                          <a
                            key={chap.id}
                            href={chap.path}
                            onClick={(e) => {
                              e.stopPropagation()
                              setHistoriaOpen(false)
                              onNavigate(e, chap.path)
                            }}
                            className={`w-full text-left px-5 py-2.5 transition-colors block text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                              isSubActive
                                ? 'bg-[#5e1224] text-[#c5a059]'
                                : 'hover:bg-[#5e1224]/10 hover:text-[#5e1224]'
                            }`}
                          >
                            <span className="whitespace-nowrap">
                              {chap.label}
                            </span>
                          </a>
                        )
                      })}
                    </div>
                  )}
                </li>
              )
            }

            if (route.path === '/recursos') {
              return (
                <li
                  key={route.path}
                  ref={recursosDropdownRef}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={recursosOpen}
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenSubmenu()
                      setHistoriaOpen(false)
                      setPublicacionesOpen(false)
                      setServiciosOpen(false)
                      setComunidadOpen(false)
                      setRecursosOpen((prev) => !prev)
                    }}
                    className={`transition-colors pb-1 whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer font-semibold uppercase tracking-wider ${
                      isActiveRoute
                        ? 'text-[#5e1224] border-b-2 border-[#c5a059]'
                        : navIsWhite
                        ? 'hover:text-[#5e1224]'
                        : 'hover:text-white'
                    }`}
                  >
                    <span>{route.label}</span>
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${
                        recursosOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 12 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M1 1.5 6 6.5l5-5" />
                    </svg>
                  </button>

                  {recursosOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border-2 border-[#c5a059] py-2 z-50 text-slate-800 animate-in fade-in zoom-in-95 duration-150">
                      {RECURSOS_LINKS.map((resource) => (
                        <ResourceLink
                          key={resource.path ?? resource.href}
                          resource={resource}
                          currentPath={lowerPath}
                          onNavigate={onNavigate}
                          onClick={() => setRecursosOpen(false)}
                          className="block px-5 py-3 text-xs font-semibold uppercase tracking-wider hover:bg-[#5e1224]/10 hover:text-[#5e1224]"
                        />
                      ))}
                    </div>
                  )}
                </li>
              )
            }

            if (route.path === '/publicaciones') {
              return (
                <li
                  key={route.path}
                  ref={publicacionesDropdownRef}
                  className="relative"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenSubmenu()
                      setHistoriaOpen(false)
                      setRecursosOpen(false)
                      setServiciosOpen(false)
                      setComunidadOpen(false)
                      setPublicacionesOpen((prev) => !prev)
                    }}
                    className={`transition-colors pb-1 whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer font-semibold uppercase tracking-wider ${
                      isActiveRoute
                        ? 'text-[#5e1224] border-b-2 border-[#c5a059]'
                        : navIsWhite
                        ? 'hover:text-[#5e1224]'
                        : 'hover:text-white'
                    }`}
                  >
                    <span>{route.label}</span>
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${
                        publicacionesOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 12 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M1 1.5 6 6.5l5-5" />
                    </svg>
                  </button>

                  {/* Menú Desplegable con las sub-rutas de Publicaciones */}
                  {publicacionesOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border-2 border-[#c5a059] py-2 z-50 text-slate-800 animate-in fade-in zoom-in-95 duration-150">
                      {PUBLICACIONES_SUBROUTES.map((pub) => {
                        const isSubActive =
                          lowerPath === pub.path.toLowerCase()
                        return (
                          <a
                            key={pub.id}
                            href={pub.path}
                            onClick={(e) => {
                              e.stopPropagation()
                              setPublicacionesOpen(false)
                              onNavigate(e, pub.path)
                            }}
                            className={`w-full text-left px-5 py-2.5 transition-colors block text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                              isSubActive
                                ? 'bg-[#5e1224] text-[#c5a059]'
                                : 'hover:bg-[#5e1224]/10 hover:text-[#5e1224]'
                            }`}
                          >
                            <span className="whitespace-nowrap">
                              {pub.label}
                            </span>
                          </a>
                        )
                      })}
                    </div>
                  )}
                </li>
              )
            }

            if (route.path === '/servicios') {
              return (
                <li
                  key={route.path}
                  ref={serviciosDropdownRef}
                  className="relative"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenSubmenu()
                      setHistoriaOpen(false)
                      setRecursosOpen(false)
                      setPublicacionesOpen(false)
                      setComunidadOpen(false)
                      setServiciosOpen((prev) => !prev)
                    }}
                    className={`transition-colors pb-1 whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer font-semibold uppercase tracking-wider ${
                      isActiveRoute
                        ? 'text-[#5e1224] border-b-2 border-[#c5a059]'
                        : navIsWhite
                        ? 'hover:text-[#5e1224]'
                        : 'hover:text-white'
                    }`}
                  >
                    <span>{route.label}</span>
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${
                        serviciosOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 12 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M1 1.5 6 6.5l5-5" />
                    </svg>
                  </button>

                  {/* Menú Desplegable con las sub-rutas de Servicios */}
                  {serviciosOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-60 bg-white rounded-xl shadow-2xl border-2 border-[#c5a059] py-2 z-50 text-slate-800 animate-in fade-in zoom-in-95 duration-150">
                      {SERVICIOS_SUBROUTES.map((srv) => {
                        const isSubActive =
                          lowerPath === srv.path.toLowerCase()
                        return (
                          <a
                            key={srv.id}
                            href={srv.path}
                            onClick={(e) => {
                              e.stopPropagation()
                              setServiciosOpen(false)
                              onNavigate(e, srv.path)
                            }}
                            className={`w-full text-left px-5 py-2.5 transition-colors block text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                              isSubActive
                                ? 'bg-[#5e1224] text-[#c5a059]'
                                : 'hover:bg-[#5e1224]/10 hover:text-[#5e1224]'
                            }`}
                          >
                            <span className="whitespace-nowrap">
                              {srv.label}
                            </span>
                          </a>
                        )
                      })}
                    </div>
                  )}
                </li>
              )
            }

            if (route.path === '/comunidad') {
              return (
                <li
                  key={route.path}
                  ref={comunidadDropdownRef}
                  className="relative"
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onOpenSubmenu()
                      setHistoriaOpen(false)
                      setRecursosOpen(false)
                      setPublicacionesOpen(false)
                      setServiciosOpen(false)
                      setComunidadOpen((prev) => !prev)
                    }}
                    className={`transition-colors pb-1 whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer font-semibold uppercase tracking-wider ${
                      isActiveRoute
                        ? 'text-[#5e1224] border-b-2 border-[#c5a059]'
                        : navIsWhite
                        ? 'hover:text-[#5e1224]'
                        : 'hover:text-white'
                    }`}
                  >
                    <span>{route.label}</span>
                    <svg
                      className={`w-3 h-3 transition-transform duration-200 ${
                        comunidadOpen ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 12 8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M1 1.5 6 6.5l5-5" />
                    </svg>
                  </button>

                  {/* Menú Desplegable con las sub-rutas de Comunidad */}
                  {comunidadOpen && (
                    <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-xl shadow-2xl border-2 border-[#c5a059] py-2 z-50 text-slate-800 animate-in fade-in zoom-in-95 duration-150">
                      {COMUNIDAD_SUBROUTES.map((item) => {
                        const isSubActive =
                          lowerPath === item.path.toLowerCase()
                        return (
                          <a
                            key={item.id}
                            href={item.path}
                            onClick={(e) => {
                              e.stopPropagation()
                              setComunidadOpen(false)
                              onNavigate(e, item.path)
                            }}
                            className={`w-full text-left px-5 py-2.5 transition-colors block text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                              isSubActive
                                ? 'bg-[#5e1224] text-[#c5a059]'
                                : 'hover:bg-[#5e1224]/10 hover:text-[#5e1224]'
                            }`}
                          >
                            <span className="whitespace-nowrap">
                              {item.label}
                            </span>
                          </a>
                        )
                      })}
                    </div>
                  )}
                </li>
              )
            }

            return (
              <li key={route.path}>
                <a
                  href={route.path}
                  onClick={(e) => onNavigate(e, route.path)}
                  className={`transition-colors pb-1 whitespace-nowrap ${
                    isActiveRoute
                      ? 'text-[#5e1224] border-b-2 border-[#c5a059]'
                      : navIsWhite
                      ? 'hover:text-[#5e1224]'
                      : 'hover:text-white'
                  }`}
                >
                  {route.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
