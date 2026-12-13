# Contexto Técnico — Parroquia San Jerónimo

## 1. Stack y herramientas

- **Framework y runtime:** React `^19.3.1` y `react-dom` `^19.3.1` en JavaScript/JSX (ESM `"type": "module"`, sin TypeScript, aunque incluye `@types/react` `^19.3.0` y `@types/react-dom` `^19.3.0` en `devDependencies` para soporte de IDE/tipos).
- **Bundler y dev server:** Vite `^8.3.6` con `@vitejs/plugin-react` `^6.1.2` (Oxc) y el plugin local `nefImagesPlugin` en `vite.config.js`.
- **Gestor de paquetes:** Coexisten `package-lock.json` (`npm`) y `pnpm-lock.yaml` (`pnpm`); `.claude/launch.json` ejecuta el servidor con `npm`. Scripts en `package.json`: `dev`, `build`, `lint`, `preview`.
- **Rutas:** Sin librería de routing (`react-router-dom` no está instalado); SPA manual sobre `window.history.pushState` / `replaceState` y evento `popstate` en `src/App.jsx`.
- **Estilos:** Tailwind CSS v4 (`tailwindcss` `^4.3.5` + `@tailwindcss/vite` `^4.3.5`) importado en `src/index.css`.
- **Iconos:** SVG inline escritos directamente en JSX (sin librería externa de iconos).
- **Animaciones y librerías clave:**
  - `page-flip` `^2.0.7` (StPageFlip) para el libro interactivo en `src/components/historia/CreacionHistoriaSection.jsx`.
  - Transiciones CSS de Tailwind (`cubic-bezier(0.76,0,0.24,1)` en telón y burbujas flotantes) y `@keyframes heartbeat` en `src/index.css`.
- **Linter:** `oxlint` `^1.90.0` configurado en `.oxlintrc.json`.

---

## 2. Estructura de carpetas y archivos

```text
src/
├── main.jsx
├── App.jsx
├── index.css
├── assets/
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── constants/
│   ├── routes.js
│   └── seoData.js
├── hooks/
│   └── useDynamicSeo.js
├── data/
│   ├── parroquia.js
│   └── eventosData.js
├── pages/
│   ├── HomePage.jsx
│   ├── HistoriaPage.jsx
│   ├── TramitesPage.jsx
│   ├── PublicacionesPage.jsx
│   ├── ServiciosPage.jsx
│   ├── GaleriaPage.jsx
│   ├── FestividadesPage.jsx
│   └── GruposParroquialesPage.jsx
└── components/
    ├── IntroCurtain.jsx
    ├── HeroCarousel.jsx
    ├── Navbar.jsx
    ├── Footer.jsx
    ├── FloatingBubbles.jsx
    ├── PageShell.jsx
    ├── ImagePlaceholder.jsx
    ├── home/
    │   ├── MassSchedulesSection.jsx
    │   ├── FeaturedPostsSection.jsx
    │   └── LocationContactSection.jsx
    ├── historia/
    │   ├── historiaData.js
    │   ├── CreacionHistoriaSection.jsx
    │   ├── ArquitecturaArteSection.jsx
    │   ├── ParrocosHistoricosSection.jsx
    │   ├── HistoriaAudioPlayer.jsx
    │   └── ImageLightboxModal.jsx
    ├── publicaciones/
    │   ├── EventosSection.jsx
    │   └── AudiovisualesSection.jsx
    └── tramites/
        ├── tramitesData.js
        ├── BautismoSection.jsx
        ├── MatrimonioSection.jsx
        ├── RequirementsList.jsx
        └── PreparationSchedules.jsx
```

- **Raíz de `src/` y `assets/`:**
  - `src/main.jsx`: Punto de entrada que monta `App` dentro de `StrictMode` e importa `index.css`.
  - `src/App.jsx`: Controla la ruta SPA, transición del telón (`IntroCurtain`), estado sticky del `Navbar`, SEO dinámico y layout global.
  - `src/index.css`: Carga Tailwind v4, define fuente base (`Roboto Slab`), `font-size: 112.5%`, `@keyframes heartbeat` y sombras de `page-flip`.
  - `src/assets/*`: Recursos residuales de la plantilla inicial de Vite (no referenciados en `src/`).
- **`constants/`:**
  - `src/constants/routes.js`: Define `NAV_ROUTES`, subrutas por sección (`*_SUBROUTES`), `normalizePath` y `resolveRouteInfo`.
  - `src/constants/seoData.js`: Mapa `SEO_ROUTES_DATA`, `DEFAULT_SEO`, `SITE_URL` y `getSeoForPath` para título, descripción, canonical y Open Graph/Twitter.
- **`hooks/`:**
  - `src/hooks/useDynamicSeo.js`: Sincroniza `document.title`, `<link rel="canonical">` y etiquetas `<meta>` al cambiar `currentPath`.
- **`data/`:**
  - `src/data/parroquia.js`: Exporta `direccion`, `contactos`, `redes` y `donaciones` (actualmente con `demostracion: true`).
  - `src/data/eventosData.js`: Exporta el catálogo `EVENTOS_PARROQUIALES` y las categorías `EVENTOS_CATEGORIAS`.
- **`pages/`:**
  - `src/pages/HomePage.jsx`: Página principal que agrupa horarios de misas, carrusel de publicaciones destacadas y ubicación/contacto.
  - `src/pages/HistoriaPage.jsx`: Orquesta las subvistas `creacion`, `arquitectura` y `parrocos`, `ImageLightboxModal` y `HistoriaAudioPlayer` (solo fuera de `creacion`).
  - `src/pages/TramitesPage.jsx`: Renderiza `BautismoSection` o `MatrimonioSection` dentro de `PageShell` según `activeTab`.
  - `src/pages/PublicacionesPage.jsx`: Alterna entre `EventosSection` y `AudiovisualesSection` según `activePublicacion`.
  - `src/pages/ServiciosPage.jsx`: Renderiza las subvistas `comedor` (`COMEDOR_DATA`), `preparacion` (`PREPARACION_PROGRAMAS`) y `asilo`.
  - `src/pages/GaleriaPage.jsx`: Muestra la galería masonry (`GALLERY_IMAGES`) con modal lightbox navegable por clic y teclado.
  - `src/pages/FestividadesPage.jsx`: Lista cronológica de celebraciones anuales (`FESTIVIDADES_ANUALES`) con acordeón `<details>` para el programa horario.
  - `src/pages/GruposParroquialesPage.jsx`: Renderiza `directorio` (`DIRECTORIO_PERSONAS`), `grupos` (`GRUPOS_PARROQUIALES`) o `pueblos` según `activeComunidad`.
- **`components/`:**
  - `src/components/IntroCurtain.jsx`: Telón animado de pantalla completa en guinda y dorado mostrado al cargar y al cambiar de ruta.
  - `src/components/HeroCarousel.jsx`: Carrusel de portada a pantalla completa (solo en `/`) con 3 fotos, autoplay de 5s y control pausar/reanudar.
  - `src/components/Navbar.jsx`: Cabecera sticky con dropdowns independientes en desktop y menú desplegable `<details>` en móvil.
  - `src/components/Footer.jsx`: Pie de página con mapa de enlaces desde `routes.js`, horario de secretaría y contactos de `parroquia.js`.
  - `src/components/FloatingBubbles.jsx`: Columna de botones y popovers flotantes para Donar, Contacto, stream en vivo de Radio María Perú y Buzón de Sugerencias.
  - `src/components/PageShell.jsx`: Contenedor estándar de páginas internas (`max-w-7xl`) con título centrado y divisor dorado.
  - `src/components/ImagePlaceholder.jsx`: Recuadro neutro con etiqueta `"Falta imagen"` para ítems sin fotografía confirmada.
- **`components/home/`:**
  - `src/components/home/MassSchedulesSection.jsx`: Grilla de 3 tarjetas con los horarios fijos de misas (lunes a viernes, sábados y domingos).
  - `src/components/home/FeaturedPostsSection.jsx`: Carrusel responsivo de eventos con `destacado: true`, autoplay de 5.5s, swipe táctil y CTA a eventos.
  - `src/components/home/LocationContactSection.jsx`: Tarjeta de dirección, horario y canales de contacto junto a un `<iframe>` de Google Maps.
- **`components/historia/`:**
  - `src/components/historia/historiaData.js`: Exporta `CHAPTERS` (sin uso en componentes), `PARROCOS_HISTORICOS`, `CREACION_STAGES` (sin uso) y `ARQUITECTURA_IMAGES`.
  - `src/components/historia/CreacionHistoriaSection.jsx`: Libro interactivo de 32 páginas (`page-flip` en `>= 640px`, `MobileBook` en `< 640px`) con `INTERIOR_PAGES` y reproductor propio de `/audio/historia.mp3`.
  - `src/components/historia/ArquitecturaArteSection.jsx`: Grilla de patrimonio sacro (`ARQUITECTURA_IMAGES`) conectada a `ImageLightboxModal`.
  - `src/components/historia/ParrocosHistoricosSection.jsx`: Línea cronológica serpenteante con conectores SVG y retratos ampliables de `PARROCOS_HISTORICOS`.
  - `src/components/historia/HistoriaAudioPlayer.jsx`: Control flotante inferior izquierdo para reproducir/silenciar `/audio/historia.mp3` en `arquitectura` y `parrocos`.
  - `src/components/historia/ImageLightboxModal.jsx`: Modal lightbox compartido por las 3 subvistas de Historia con enlace al archivo original.
- **`components/publicaciones/`:**
  - `src/components/publicaciones/EventosSection.jsx`: Cartelera filtrable por `EVENTOS_CATEGORIAS` sobre `EVENTOS_PARROQUIALES` con modal de detalle.
  - `src/components/publicaciones/AudiovisualesSection.jsx`: Grilla de embeds de YouTube (`AUDIOVISUAL_VIDEOS`) con enlaces externos.
- **`components/tramites/`:**
  - `src/components/tramites/tramitesData.js`: Exporta `SACRAMENTS` con requisitos, horarios de charlas y advertencias para `bautismo` y `matrimonio`.
  - `src/components/tramites/BautismoSection.jsx`: Conecta `SACRAMENTS.bautismo` con `RequirementsList` y `PreparationSchedules`.
  - `src/components/tramites/MatrimonioSection.jsx`: Conecta `SACRAMENTS.matrimonio` con `RequirementsList` y `PreparationSchedules`.
  - `src/components/tramites/RequirementsList.jsx`: Lista numerada de requisitos documentales de un sacramento.
  - `src/components/tramites/PreparationSchedules.jsx`: Tarjetas de horarios de charlas catequéticas y notas/advertencias importantes.

---

## 3. Rutas y flujo de navegación

El enrutamiento se resuelve en `src/App.jsx` mediante `normalizePath` y `resolveRouteInfo` (`src/constants/routes.js`). Al entrar a una ruta padre sin subruta (p. ej. `/tramites` o `/historia`), un `useEffect` ejecuta `window.history.replaceState` para mostrar la ruta canónica normalizada. Cada transición interna (`navigate`) o del historial (`popstate`) baja el `IntroCurtain` (~450–500 ms), actualiza `currentPath` y hace scroll instantáneo al inicio (`top: 0`), espera `150 ms` y levanta el telón (~750–800 ms).

| Ruta / Alias | Ruta normalizada | Página y subcomponente renderizado |
| :--- | :--- | :--- |
| `/` | `/` | `HomePage` (única vista con `HeroCarousel` y `Navbar` transparente inicial) |
| `/tramites`, `/tramites/bautismo` | `/tramites/bautismo` | `TramitesPage` (`activeTab="bautismo"`) → `BautismoSection` |
| `/tramites/matrimonio` | `/tramites/matrimonio` | `TramitesPage` (`activeTab="matrimonio"`) → `MatrimonioSection` |
| `/historia`, `/historia/creacion` | `/historia/creacion` | `HistoriaPage` (`activeChapter="creacion"`) → `CreacionHistoriaSection` |
| `/historia/arquitectura` | `/historia/arquitectura` | `HistoriaPage` (`activeChapter="arquitectura"`) → `ArquitecturaArteSection` + `HistoriaAudioPlayer` |
| `/historia/parrocos` | `/historia/parrocos` | `HistoriaPage` (`activeChapter="parrocos"`) → `ParrocosHistoricosSection` + `HistoriaAudioPlayer` |
| `/publicaciones`, `/publicaciones/eventos` | `/publicaciones/eventos` | `PublicacionesPage` (`activePublicacion="eventos"`) → `EventosSection` |
| `/publicaciones/audiovisuales`, `/publicaciones/documentales` | `/publicaciones/audiovisuales` | `PublicacionesPage` (`activePublicacion="audiovisuales"`) → `AudiovisualesSection` |
| `/servicios`, `/servicios/comedor` | `/servicios/comedor` | `ServiciosPage` (`activeServicio="comedor"`) |
| `/servicios/preparacion`, `/preparacion` | `/servicios/preparacion` | `ServiciosPage` (`activeServicio="preparacion"`) |
| `/servicios/asilo` | `/servicios/asilo` | `ServiciosPage` (`activeServicio="asilo"`) |
| `/galeria` | `/galeria` | `GaleriaPage` |
| `/festividades` | `/festividades` | `FestividadesPage` |
| `/comunidad`, `/comunidad/directorio`, `/directorio` | `/comunidad/directorio` | `GruposParroquialesPage` (`activeComunidad="directorio"`) |
| `/comunidad/grupos`, `/grupos-parroquiales` | `/comunidad/grupos` | `GruposParroquialesPage` (`activeComunidad="grupos"`) |
| `/comunidad/pueblos` | `/comunidad/pueblos` | `GruposParroquialesPage` (`activeComunidad="pueblos"`) |
| *Cualquier otra ruta* | *(sin cambio)* | Fallback a `HomePage` |

---

## 4. Manejo de datos y estado

- **Origen de los contenidos (100% estático en cliente):** No existe backend, base de datos ni consumo de APIs REST desde `src/` (aunque `vite.config.js` expone `/api/imagenes` en dev server y el módulo virtual `virtual:imagenes`, ningún archivo en `src/` los importa).
  - **Datos compartidos (`src/data/`):** `parroquia.js` alimenta `Footer`, `FloatingBubbles`, `LocationContactSection` y `ServiciosPage`; `eventosData.js` alimenta `FeaturedPostsSection` y `EventosSection`.
  - **Datos co-ubicados por módulo:** `src/components/historia/historiaData.js`, `src/components/tramites/tramitesData.js` y `src/constants/seoData.js`.
  - **Datos embebidos en componentes/páginas:** `INTERIOR_PAGES` (`CreacionHistoriaSection`), `GALLERY_IMAGES` (`GaleriaPage`), `FESTIVIDADES_ANUALES` (`FestividadesPage`), `COMEDOR_DATA` / `PREPARACION_PROGRAMAS` (`ServiciosPage`), `GRUPOS_PARROQUIALES` / `DIRECTORIO_PERSONAS` (`GruposParroquialesPage`), `AUDIOVISUAL_VIDEOS` (`AudiovisualesSection`), horarios de misas (`MassSchedulesSection`) e imágenes del hero (`HeroCarousel`).
  - **Recursos externos y estáticos:** Imágenes y audio (`/audio/historia.mp3`) residen en `public/`. Embeds y streams externos: Radio María (`FloatingBubbles`), YouTube (`AudiovisualesSection`) y Google Maps (`LocationContactSection`).
- **Estado y comunicación entre componentes:**
  - Sin Context API ni librerías de estado global.
  - `src/App.jsx` centraliza `currentPath`, `isNavAtTop`, `isCurtainUp` y `curtainDuration`, pasando `onNavigate` y las props de subruta activa (`activeTab`, `activeChapter`, `activePublicacion`, `activeServicio`, `activeComunidad`) por props.
  - Los estados efímeros (modales/lightbox, filtros, carruseles, audio, dropdowns y el formulario de sugerencias de `FloatingBubbles`, que solo simula confirmación local por 3s) viven en estado local (`useState` / `useRef`) de cada componente.

---

## 5. Sistema de estilos y diseño

- **Configuración CSS:** Tailwind CSS v4 mediante `@tailwindcss/vite` (`@import "tailwindcss";` en `src/index.css`), sin `tailwind.config.js`.
- **Variables y reglas globales en `src/index.css`:**
  - `@theme` define `--font-sans: "Roboto Slab", serif;` y `--font-serif: "Roboto Slab", serif;`.
  - `html` fija `font-size: 112.5%` (base `18px`), y `html, body` aplican `"Roboto Slab", serif`.
  - Define `@keyframes heartbeat` / `.animate-heartbeat` (botón Donar) y sombras internas `.stf__item.--left` / `.--right` para las hojas de `page-flip`.
- **Tipografías:** `index.html` carga `Figtree` y `Roboto Slab` desde Google Fonts, pero `--font-sans` fuerza `"Roboto Slab", serif` en toda la app y varios encabezados reiteran `style={{ fontFamily: "'Roboto Slab', serif" }}`.
- **Paleta cromática (valores hex en clases arbitrarias Tailwind):**
  - **Guinda institucional:** `#5e1224` (variantes oscuras `#480d1b`, `#420815`, `#3a0814`, footer `#3d0b17`).
  - **Dorado sacro:** `#c5a059` (variantes `#d6af66`, `#e9ce97`, `#8a6530`, `#8a6233`, `#a07a3a`).
  - **Superficies claras / pergamino:** `#ffffff`, `slate-50`, `#fdfaf3`, `#fffdfa`, `#fffdf8`, `#faf6ed`, con texto en `slate-800`/`slate-900` y secundarios `slate-500`/`slate-600`.
- **Convenciones visuales:** Las páginas internas usan `PageShell.jsx`; los encabezados siguen el patrón kicker dorado (`uppercase tracking-[0.2em]`), título guinda y barra divisoria `h-0.5 w-12 bg-[#c5a059]`; las tarjetas usan `rounded-xl`/`rounded-2xl` con borde `border-2 border-[#c5a059]/40` y transición a `border-[#5e1224]` en hover.

---

## 6. Convenciones importantes

- **Archivos de configuración relevantes:**
  - `vite.config.js`: Incluye `@vitejs/plugin-react`, `@tailwindcss/vite` y `nefImagesPlugin` (extrae JPEGs de archivos `.NEF` solo en la raíz de `public/imagenes/`, sin recorrer subcarpetas).
  - `vercel.json`: Rewrite SPA `/(.*) -> /index.html` indispensable para evitar 404 al recargar rutas limpias en producción.
  - `.oxlintrc.json`: Activa plugins `react` y `oxc` con `react/rules-of-hooks: "error"` y `react/only-export-components: "warn"`.
  - `.claude/launch.json`: Configura el servidor de desarrollo local (`npm run dev -- --port 5173 --strictPort`).
- **Patrones a respetar al solicitar o implementar cambios:**
  - **Alta o edición de rutas:** Mantener sincronizados `src/constants/routes.js` (`NAV_ROUTES`, `*_SUBROUTES`, `normalizePath`, `resolveRouteInfo`), `PAGE_COMPONENTS` en `src/App.jsx`, `src/constants/seoData.js`, `src/components/Navbar.jsx` y `src/components/Footer.jsx`.
  - **Enlaces internos:** Usar siempre `<a href="..." onClick={(e) => onNavigate(e, path)}>` para disparar la transición con `IntroCurtain` y conservar navegación accesible estándar.
  - **Libro `page-flip` en desktop:** `CreacionHistoriaSection.jsx` clona los nodos de `pagesSourceRef` mediante `cloneNode(true)`, por lo que los clics dentro de páginas del libro no conservan handlers React y deben delegarse sobre `host` con atributos `data-*` (p. ej. `data-zoom-src`).
  - **Imágenes pendientes y `ImagePlaceholder`:** `ServiciosPage.jsx` (preparación), `FestividadesPage.jsx` (todas salvo `senor-de-la-exaltacion`) y `GruposParroquialesPage.jsx` (salvo el párroco, coro procesional y centro cultural) renderizan `ImagePlaceholder` aunque los objetos incluyan `photo` de referencia; al confirmar fotos reales, sustituir ese render condicional. Respetar los espacios y paréntesis existentes en rutas de `public/imagenes/`.
  - **Modo demostración de donaciones:** Mientras `donaciones.demostracion` sea `true` en `src/data/parroquia.js`, `FloatingBubbles.jsx` muestra el aviso de demostración y oculta los botones de copiar cuenta.
  - **Detalles técnicos existentes a vigilar:** En `src/components/FloatingBubbles.jsx` (líneas 199–200), las regex de limpieza para `tel:` y `wa.me/` usan `/s/g` y `/D/g` sin barra invertida en lugar de `/\s/g` y `/\D/g`. Asimismo, clases como `animate-in` / `fade-in` / `zoom-in-95` en `Navbar`, `GaleriaPage` y `EventosSection` carecen de plugin de animación instalado en `package.json`.
  - **Verificación:** Validar todo cambio ejecutando `npm run lint` y `npm run build`.
