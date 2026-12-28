import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const pueblos = [
  { name: 'Kaquiabamba', coords: [-13.53237, -73.28863] },
  { name: 'Pacucha', coords: [-13.60934, -73.34389] },
  { name: 'Andarapa', coords: [-13.52819, -73.36579] },
  { name: 'San Jerónimo', coords: [-13.65145, -73.36548] },
  { name: 'Oronccoy', coords: [-13.38077, -73.43589], region: 'La Mar, Ayacucho' },
  { name: 'Kishuara', coords: [-13.69139, -73.11864] },
]

const bounds = L.latLngBounds(pueblos.map(p => p.coords))
const overview = { padding: [36, 42] }

function PueblosMap() {
  const container = useRef(null)
  const showOverview = useRef(null)
  const markers = useRef(null)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const map = L.map(container.current, { scrollWheelZoom: false, maxZoom: 19 })
    const pins = new Map()
    markers.current = pins
    showOverview.current = () => {
      pins.forEach(marker => marker.closeTooltip())
      setSelected(null)
      map.fitBounds(bounds, overview)
    }
    map.fitBounds(bounds, overview)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)

    pueblos.forEach(({ name, coords }, index) => {
      const icon = L.divIcon({
        className: 'pueblo-marker',
        html: `<span class="grid size-full place-items-center rounded-full border-2 border-white bg-[#5e1224] text-sm font-bold text-white shadow-md">${index + 1}</span>`,
        iconSize: [34, 34],
      })
      const marker = L.marker(coords, { icon, title: name }).addTo(map)
      marker.getElement().setAttribute('aria-label', name)
      marker.bindTooltip(name, { direction: 'top', offset: [0, -18] })
      marker.on('click', () => {
        setSelected(name)
        map.setView(coords, 14)
        marker.openTooltip()
      })
      pins.set(name, marker)
    })

    const observer = new ResizeObserver(() => map.invalidateSize())
    observer.observe(container.current)
    return () => {
      observer.disconnect()
      map.remove()
    }
  }, [])

  return (
    <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-[#c5a059]/50 shadow-sm lg:grid-cols-[19rem_1fr]">
      <div className="p-4 sm:p-6">
        <h2 className="text-xl font-bold text-[#5e1224]">Apurímac y Ayacucho</h2>
        <p className="mt-2 mb-4 text-sm text-slate-600">Elige un pueblo para ver su ubicación aproximada.</p>
        <ul className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
          {pueblos.map(({ name, region = 'Andahuaylas, Apurímac' }, index) => (
            <li key={name}>
              <button
                type="button"
                aria-pressed={selected === name}
                onClick={() => {
                  markers.current.get(name).fire('click')
                  container.current.scrollIntoView({ block: 'center' })
                }}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left text-[#5e1224] hover:bg-[#c5a059]/15 aria-pressed:bg-[#5e1224] aria-pressed:text-white aria-pressed:hover:bg-[#5e1224]"
              >
                <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full border border-[#c5a059] text-xs">{index + 1}</span>
                <span>{name}<small className="block text-xs opacity-80">{region}</small></span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => showOverview.current()} className="mt-4 w-full cursor-pointer rounded-lg border border-[#c5a059] py-2 text-sm font-semibold text-[#5e1224] hover:bg-[#c5a059]/10">
          Ver mapa completo
        </button>
      </div>
      <div ref={container} role="region" aria-label="Mapa de pueblos atendidos" className="relative z-0 min-h-[340px] lg:min-h-[480px]" />
    </div>
  )
}

export default PueblosMap
