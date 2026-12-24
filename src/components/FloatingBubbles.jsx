import { useEffect, useRef, useState } from 'react'

import { direccion, contactos, donaciones } from '../data/parroquia'
import BibleIcon from './BibleIcon'

const RADIO_STREAM_URL = 'https://dreamsiteradiocp6.com/proxy/rmperu?mp=/stream'

function FloatingBubbles({ onOpenBible }) {
  const [activePanel, setActivePanel] = useState(null) // 'donar' | 'contacto' | 'sugerencias' | null
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoadingAudio, setIsLoadingAudio] = useState(false)
  const [copiedField, setCopiedField] = useState(null)

  // Estado del Buzón de Sugerencias
  const [suggestionName, setSuggestionName] = useState('')
  const [suggestionType, setSuggestionType] = useState('Sugerencia Pastoral')
  const [suggestionMessage, setSuggestionMessage] = useState('')
  const [suggestionSent, setSuggestionSent] = useState(false)

  const audioRef = useRef(null)
  const panelRef = useRef(null)
  const buttonsRef = useRef(null)
  const suggestionBtnRef = useRef(null)

  const togglePanel = (panel) => {
    setActivePanel((prev) => (prev === panel ? null : panel))
  }

  const handleSendSuggestion = (e) => {
    e.preventDefault()
    if (!suggestionMessage.trim()) return

    setSuggestionSent(true)
    setTimeout(() => {
      setSuggestionSent(false)
      setSuggestionName('')
      setSuggestionMessage('')
    }, 3000)
  }

  const handleCopy = (text, fieldId) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopiedField(fieldId)
          setTimeout(() => {
            setCopiedField((prev) => (prev === fieldId ? null : prev))
          }, 2000)
        })
        .catch(() => {})
    }
  }

  // Cerrar el popover al hacer clic fuera del panel y de la columna de botones
  useEffect(() => {
    if (!activePanel) return
    const handleClickOutside = (e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        buttonsRef.current &&
        !buttonsRef.current.contains(e.target) &&
        (!suggestionBtnRef.current || !suggestionBtnRef.current.contains(e.target))
      ) {
        setActivePanel(null)
      }
    }
    const closeOnEscape = event => { if (event.key === 'Escape') setActivePanel(null) }
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
    }
  }, [activePanel])

  const toggleRadioPlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
      setIsLoadingAudio(false)
    } else {
      setIsLoadingAudio(true)
      // Recargar el stream en vivo para evitar desfase de buffer
      audio.src = RADIO_STREAM_URL
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          setIsLoadingAudio(false)
        })
        .catch(() => {
          setIsPlaying(false)
          setIsLoadingAudio(false)
        })
    }
  }

  return (
    <>
      {/* Elemento de audio real para la señal en vivo de Radio María Perú */}
      <audio
        ref={audioRef}
        preload="none"
        onPlaying={() => {
          setIsPlaying(true)
          setIsLoadingAudio(false)
        }}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false)
          setIsLoadingAudio(false)
        }}
      />

      {/* 1. Modal / Popover Flotante (Donar o Contacto) */}
      {activePanel && (
        <div
          ref={panelRef}
          className="fixed inset-x-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] sm:inset-x-auto sm:bottom-auto sm:right-20 sm:top-1/2 sm:-translate-y-1/2 z-50 w-auto sm:max-w-sm sm:w-[24rem] max-h-[min(76dvh,42rem)] overflow-y-auto rounded-3xl bg-[#fffdf8] border border-[#c5a059]/60 shadow-[0_20px_60px_rgba(94,18,36,0.18)] p-5 text-slate-800 transition-all duration-300"
        >
          {(activePanel === 'donar' || activePanel === 'contacto') && (
            <section>
              <header className="flex items-start justify-between gap-3 border-b border-[#c5a059]/25 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#a07a3a]">Parroquia San Jerónimo</p>
                  <h2 className="mt-1 font-serif text-[1.7rem] leading-none text-[#5e1224]">{activePanel === 'donar' ? 'Ofrendas parroquiales' : 'Despacho parroquial'}</h2>
                  {activePanel === 'donar' && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">Tu apoyo sostiene la vida pastoral y el servicio a la comunidad.</p>
                  )}
                </div>
                <button type="button" onClick={() => setActivePanel(null)} aria-label="Cerrar panel" className="shrink-0 min-h-10 min-w-10 rounded-full border border-[#c5a059]/40 bg-white text-[#5e1224] hover:bg-[#faf3e6] transition-colors">✕</button>
              </header>
              {activePanel === 'donar' ? (
                <div className="mt-4 space-y-4">
                  {donaciones.demostracion && (
                    <p className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2.5 text-[11px] leading-relaxed text-amber-900">
                      <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-200 text-[10px] font-bold text-amber-900">i</span>
                      <span><strong>Modo demostración.</strong> Datos ficticios, no realizar transferencias.</span>
                    </p>
                  )}

                  <div>
                    <label htmlFor="motivo-donacion" className="block text-sm font-semibold text-[#5e1224]">
                      Motivo de donación
                    </label>
                    <select
                      id="motivo-donacion"
                      defaultValue=""
                      aria-describedby="ayuda-donacion"
                      className="mt-2 w-full rounded-xl border border-[#c5a059] bg-white px-3 py-3 text-base text-slate-800 focus:outline-2 focus:outline-[#5e1224]"
                    >
                      <option value="">Selecciona un motivo (opcional)</option>
                      {donaciones.motivos.map((motivo) => (
                        <option key={motivo} value={motivo}>{motivo}</option>
                      ))}
                    </select>
                    <p id="ayuda-donacion" className="mt-2 text-xs text-slate-600">
                      Tu selección no se guarda ni cambia los medios de pago.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#c5a059]/35 bg-gradient-to-b from-[#faf6ed] to-white p-4 text-center shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8a6530]">Escanea para donar</p>
                    <p className="mt-1 text-xs text-slate-500">Yape / Plin</p>
                    {donaciones.qr ? (
                      <div className="mx-auto mt-3 inline-block rounded-2xl border border-[#e8dcc3] bg-white p-3 shadow-inner">
                        <img className="mx-auto w-44 h-44 sm:w-48 sm:h-48 object-contain" src={donaciones.qr} alt={donaciones.demostracion ? 'QR de demostración, sin destino de pago real' : 'QR de donaciones de la parroquia San Jerónimo'} />
                      </div>
                    ) : (
                      <div className="mx-auto mt-3 flex h-44 w-44 items-center justify-center rounded-2xl border border-dashed border-[#d8c9a3] bg-white/70 px-4 text-xs text-slate-500">QR disponible próximamente</div>
                    )}
                    {donaciones.titular && (
                      <div className="mt-3">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Titular</p>
                        <p className="mt-0.5 font-serif text-lg text-[#5e1224]">{donaciones.titular}</p>
                      </div>
                    )}
                  </div>

                  {donaciones.medios && donaciones.medios.length > 0 && (
                    <div>
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#8a6530]">Datos para transferir</p>
                      <div className="space-y-2.5">
                        {donaciones.medios.map((m) => (
                          <div key={m.nombre} className="flex items-center justify-between gap-3 rounded-xl border border-[#eadfca] bg-white px-3.5 py-3">
                            <div className="min-w-0">
                              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">{m.nombre}</p>
                              <p className="mt-0.5 break-all font-medium text-slate-800">{m.valor}</p>
                            </div>
                            {!donaciones.demostracion && (
                              <button
                                type="button"
                                className="shrink-0 rounded-full border border-[#c5a059]/50 bg-[#faf6ed] px-3 py-1.5 text-[11px] font-semibold text-[#5e1224] hover:bg-[#f3ead6] transition-colors"
                                onClick={() => handleCopy(m.valor, m.nombre)}
                              >
                                {copiedField === m.nombre ? 'Copiado' : 'Copiar'}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!donaciones.qr && (!donaciones.medios || !donaciones.medios.length) && (
                    <p className="rounded-xl bg-[#faf6ed] p-4 text-sm text-slate-700">Para hacer una ofrenda, consulta directamente en el despacho parroquial.</p>
                  )}

                  <p className="text-center text-[11px] leading-relaxed text-slate-500">También puedes dejar tu ofrenda en el despacho parroquial.</p>
                </div>
              ) : contactos.map(c => <div key={c.nombre} className="my-4">
                <h3 className="font-semibold">{c.nombre}</h3>
                <a className="mr-4 inline-block py-2 underline" href={'tel:' + c.telefono.replace(/s/g, '')}>{c.telefono}</a>
                {c.whatsapp && <a className="inline-block py-2 underline" href={'https://wa.me/' + c.whatsapp.replace(/D/g, '')}>WhatsApp</a>}
              </div>)}
              <address className="mt-4 rounded-xl bg-[#faf6ed] border border-[#eadfca] p-4 text-sm not-italic text-slate-700">{direccion}</address>
            </section>
          )}
{/* Panel de Buzón de Sugerencias */}
          {activePanel === 'sugerencias' && (
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5e1224]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#5e1224]">
                    Buzón de Sugerencias
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePanel(null)}
                  className="w-7 h-7 flex items-center justify-center rounded-full text-slate-400 hover:text-[#5e1224] hover:bg-slate-100 transition-colors cursor-pointer text-sm font-bold"
                  aria-label="Cerrar modal"
                >
                  ✕
                </button>
              </div>

              <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                Tu opinión nos ayuda a mejorar el servicio pastoral, litúrgico y comunitario de nuestra Parroquia San Jerónimo.
              </p>

              {suggestionSent ? (
                <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-center space-y-1.5">
                  <svg
                    className="w-7 h-7 text-emerald-600 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="text-xs font-bold text-emerald-800">
                    ¡Gracias por tu sugerencia!
                  </p>
                  <p className="text-[11px] text-emerald-700">
                    Hemos recibido tu mensaje con mucha gratitud.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendSuggestion} className="mt-3.5 space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5e1224] mb-1">
                      Tu Nombre (Opcional)
                    </label>
                    <input
                      type="text"
                      value={suggestionName}
                      onChange={(e) => setSuggestionName(e.target.value)}
                      placeholder="Ej. Juan Pérez"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:border-[#5e1224] focus:bg-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5e1224] mb-1">
                      Motivo / Área
                    </label>
                    <select
                      value={suggestionType}
                      onChange={(e) => setSuggestionType(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:border-[#5e1224] focus:bg-white transition-colors"
                    >
                      <option value="Sugerencia Pastoral">Sugerencia Pastoral</option>
                      <option value="Celebraciones y Liturgia">Celebraciones y Liturgia</option>
                      <option value="Atención y Trámites">Atención y Trámites</option>
                      <option value="Comedor y Obras Sociales">Comedor y Obras Sociales</option>
                      <option value="Sitio Web Parroquial">Sitio Web Parroquial</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5e1224] mb-1">
                      Mensaje o Sugerencia *
                    </label>
                    <textarea
                      rows="3"
                      required
                      value={suggestionMessage}
                      onChange={(e) => setSuggestionMessage(e.target.value)}
                      placeholder="Escribe aquí tu sugerencia o comentario para la parroquia..."
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:outline-none focus:border-[#5e1224] focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#5e1224] hover:bg-[#480d1b] text-[#c5a059] border border-[#c5a059] text-xs font-bold uppercase tracking-wider shadow-md transition-all active:scale-98 cursor-pointer"
                  >
                    Enviar Sugerencia
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. Columna de Botones Flotantes (Donar y Contacto) */}
      <div
        ref={buttonsRef}
        className="fixed bottom-[calc(.5rem+env(safe-area-inset-bottom))] left-3 sm:left-auto sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:right-6 z-40 flex sm:flex-col items-end gap-3 select-none"
      >
        {/* Botón Flotante: Donar */}
        <button
          type="button"
          onClick={() => togglePanel('donar')}
          className={`group flex items-center flex-row-reverse rounded-full p-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer ${
            activePanel === 'donar'
              ? 'bg-[#5e1224] text-[#c5a059] ring-2 ring-[#c5a059]'
              : 'bg-white text-[#c5a059]'
          }`}
          aria-label="Donar u Ofrenda Parroquial"
        >
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
              activePanel === 'donar' ? 'bg-[#5e1224]' : 'bg-white'
            }`}
          >
            <svg
              className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                activePanel === 'donar' ? 'text-[#c5a059]' : 'text-[#5e1224] animate-heartbeat'
              }`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
          </div>
          <span
            className={`max-w-0 overflow-hidden sm:group-hover:max-w-xs sm:group-hover:pl-3.5 sm:group-hover:pr-1 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
              activePanel === 'donar' ? 'text-[#c5a059]' : 'text-[#c5a059]'
            }`}
          >
            Donar
          </span>
        </button>

        {/* Botón Flotante: Contactos */}
        <button
          type="button"
          onClick={() => togglePanel('contacto')}
          className={`group flex items-center flex-row-reverse rounded-full p-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer ${
            activePanel === 'contacto'
              ? 'bg-[#5e1224] text-[#c5a059] ring-2 ring-[#c5a059]'
              : 'bg-white text-[#5e1224]'
          }`}
          aria-label="Contactos Parroquiales"
        >
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
              activePanel === 'contacto' ? 'bg-[#5e1224]' : 'bg-white'
            }`}
          >
            <svg
              className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                activePanel === 'contacto' ? 'text-[#c5a059]' : 'text-[#5e1224]'
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </div>
          <span
            className={`max-w-0 overflow-hidden sm:group-hover:max-w-xs sm:group-hover:pl-3.5 sm:group-hover:pr-1 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
              activePanel === 'contacto' ? 'text-[#c5a059]' : 'text-[#5e1224]'
            }`}
          >
            Contacto
          </span>
        </button>

        {/* Botón Flotante: Biblia Virtual */}
        <button
          type="button"
          onClick={() => {
            setActivePanel(null)
            onOpenBible?.()
          }}
          className="group flex items-center flex-row-reverse rounded-full p-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer bg-white text-[#5e1224]"
          aria-label="Abrir Biblia Virtual"
        >
          <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 bg-white">
            <BibleIcon className="w-5 h-5 text-[#5e1224] transition-transform duration-300 group-hover:scale-110" strokeWidth={2} />
          </div>
          <span className="max-w-0 overflow-hidden sm:group-hover:max-w-xs sm:group-hover:pl-3.5 sm:group-hover:pr-1 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 text-[#5e1224]">
            Biblia Virtual
          </span>
        </button>
      </div>

      {/* 3. Botón Flotante: Radio María (Debajo de Biblia Virtual cuando está apagada; sube a la cabecera central cuando se reproduce) */}
      <div
        className={`fixed z-40 select-none transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isPlaying || isLoadingAudio
            ? 'top-2.5 left-1/2 -translate-x-1/2 translate-y-0'
            : 'bottom-[calc(.5rem+env(safe-area-inset-bottom))] right-[4.25rem] sm:bottom-auto sm:top-[calc(50%+7rem)] sm:right-6 sm:-translate-y-1/2'
        }`}
      >
        <button
          type="button"
          onClick={toggleRadioPlay}
          className={`group flex items-center ${
            isPlaying || isLoadingAudio ? 'flex-row' : 'flex-row-reverse'
          } bg-[#5e1224] text-[#c5a059] rounded-full p-0 border-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer`}
          aria-label={isPlaying ? 'Pausar Radio María Perú' : 'Reproducir Radio María Perú'}
        >
          {/* Logo de Radio María con el ícono de apagar/pausar encima de la imagen */}
          <div
            className={`relative rounded-full overflow-hidden flex items-center justify-center shrink-0 transition-all duration-300 ${
              isPlaying || isLoadingAudio ? 'w-9 h-9' : 'w-11 h-11'
            }`}
          >
            <img
              src="/imagenes/logo radio maria.png"
              alt="Radio María"
              className="w-full h-full object-cover"
            />
            <div
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                isLoadingAudio
                  ? 'bg-black/45 opacity-100'
                  : isPlaying
                  ? 'bg-black/40 opacity-100'
                  : 'bg-black/30 opacity-0 group-hover:opacity-100'
              }`}
            >
              {isLoadingAudio ? (
                <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : isPlaying ? (
                <svg className="w-3.5 h-3.5 text-white drop-shadow" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
                </svg>
              ) : (
                <svg className="w-3.5 h-3.5 text-white ml-0.5 drop-shadow" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </div>
          </div>

          {/* Nombre de la radio */}
          <span
            className={`overflow-hidden text-[11px] font-bold uppercase tracking-wider text-[#c5a059] whitespace-nowrap transition-all duration-300 ${
              isPlaying || isLoadingAudio
                ? 'max-w-xs pl-2.5 pr-3.5'
                : 'max-w-0 sm:group-hover:max-w-xs sm:group-hover:pl-3.5 group-hover:pr-2'
            }`}
          >
            {isLoadingAudio
              ? 'Conectando...'
              : isPlaying
              ? 'Radio María • En Vivo'
              : 'Radio María'}
          </span>
        </button>
      </div>

      {/* 4. Botón Flotante: Buzón de Sugerencias (Abajo de la Radio) */}
      <div
        ref={suggestionBtnRef}
        className="fixed bottom-[calc(.5rem+env(safe-area-inset-bottom))] right-3 sm:bottom-auto sm:top-[calc(50%+10.5rem)] sm:right-6 sm:-translate-y-1/2 z-40 select-none"
      >
        <button
          type="button"
          onClick={() => togglePanel('sugerencias')}
          className={`group flex items-center flex-row-reverse rounded-full p-0 shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer ${
            activePanel === 'sugerencias'
              ? 'bg-[#5e1224] text-[#c5a059] ring-2 ring-[#c5a059]'
              : 'bg-white text-[#5e1224]'
          }`}
          aria-label="Buzón de Sugerencias"
        >
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
              activePanel === 'sugerencias' ? 'bg-[#5e1224]' : 'bg-white'
            }`}
          >
            <svg
              className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                activePanel === 'sugerencias' ? 'text-[#c5a059]' : 'text-[#5e1224]'
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <line x1="9" y1="9" x2="15" y2="9" />
              <line x1="9" y1="13" x2="13" y2="13" />
            </svg>
          </div>
          <span
            className={`max-w-0 overflow-hidden sm:group-hover:max-w-xs sm:group-hover:pl-3.5 sm:group-hover:pr-1 text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
              activePanel === 'sugerencias' ? 'text-[#c5a059]' : 'text-[#5e1224]'
            }`}
          >
            Sugerencias
          </span>
        </button>
      </div>
    </>
  )
}

export default FloatingBubbles
