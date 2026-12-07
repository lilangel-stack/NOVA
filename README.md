# NOVA PRO — Landing Page Cinematográfica

Experiencia web inmersiva orientada al detalle para los audífonos conceptuales **NOVA PRO**, construida con **React 18+**, **Vite**, **CSS puro con variables**, **GSAP + ScrollTrigger** y **Lenis** para smooth scroll sincronizado.

> **Aviso:** NOVA PRO es un producto ficticio creado exclusivamente con fines demostrativos.

---

## Stack y versiones exactas

| Paquete | Versión | Uso |
| :--- | :--- | :--- |
| `react` / `react-dom` | `18.3.1` | UI declarativa y Strict Mode |
| `vite` | `6.4.6` | Entorno de desarrollo y build optimizado |
| `@vitejs/plugin-react` | `4.7.0` | Transformación JSX / Fast Refresh |
| `gsap` | `3.15.1` | Timelines y `ScrollTrigger` |
| `@gsap/react` | `2.1.2` | Hook `useGSAP` con scope y cleanup automático |
| `lenis` | `1.3.30` | Smooth scroll sincronizado con `gsap.ticker` |
| `lucide-react` | `1.88.0` | Iconografía minimalista |
| `@fontsource-variable/inter` | `5.3.1` | Tipografía variable **Inter** autoalojada (sin Google Fonts) |
| `three` | `0.187.0` | Modelo 3D procedural PBR WebGL (lazy-loaded en chunk propio) |

---

## Ejecución local

Requisitos: Node.js 18+ y npm.

```bash
# 1. Instalar dependencias
npm install

# 2. Servidor de desarrollo
npm run dev

# 3. Compilar versión de producción
npm run build

# 4. Previsualizar build de producción
npm run preview
```

*(En Windows PowerShell con política de scripts restringida, puedes ejecutar `npm.cmd run dev` o `node ./node_modules/vite/bin/vite.js`.)*

---

## Arquitectura del proyecto

```text
src/
  animations/
    gsapSetup.js          # Registro único de ScrollTrigger/useGSAP, tokens y matchMedia queries
    scrollAnimations.js   # Una función por sección (S1–S7) animando solo transform, opacity y clip-path
  assets/
    images/               # Carpeta lista para renders definitivos (AVIF/WebP)
  components/
    Button.jsx            # Botón reutilizable (primary, compact, ghost) como <button> o <a>
    Footer.jsx            # Pie minimalista con aviso legal de producto ficticio
    Headphones3D.jsx      # Escenario WebGL Three.js (pausa offscreen, reduced-motion estático, fallback SVG)
    HeadphonesStage.jsx   # Wrapper React.lazy + Suspense con fallback SVG instantáneo (sin CLS)
    HeadphonesSvg.jsx     # Ilustración vectorial modular (front, side, detail, exploded) con IDs aislados vía useId()
    Navbar.jsx            # Barra fija translúcida (backdrop-filter + fallback) y menú móvil accesible
    SectionTitle.jsx      # Encabezados semánticos reutilizables
  three/
    createNovaProModel.js # Modelo 3D procedural PBR (aluminio cepillado, rejilla microperforada, 5 capas explosionables e IBL de estudio)
  data/
    content.js            # Todo el copy visible en español centralizado
  hooks/
    useLenis.js           # Instancia única de Lenis + ScrollTrigger.update + gsap.ticker + cleanup Strict Mode
    useReducedMotion.js   # Suscripción reactiva a prefers-reduced-motion
  sections/
    Hero.jsx              # S1 · Entrada unificada (navbar -> título -> subtítulo -> producto -> cue) + parallax
    ProductReveal.jsx     # S2 · Pinned (~250vh desktop) con scrub 0 -> 1, escala, rotación, callouts y titular
    Technology.jsx        # S3 · 3 composiciones distintas (split explosionado, atmósfera 360° full-bleed, cifra 40 h)
    Immersion.jsx         # S4 · Pinned con expansión clip-path a pantalla completa, zoom y overlay contrastado
    Design.jsx            # S5 · Editorial asimétrico con 4 pilares y parallax diferencial entre capas
    Specifications.jsx    # S6 · Rejilla técnica limpia separada por hairlines con revelado en cascada
    FinalCTA.jsx          # S7 · Iluminación de borde plateada, secuencia de aparición y modal conceptual accesible
  styles/
    variables.css         # Tokens de color, tipografía fluida clamp(), espaciado, radios y easings
    global.css            # Reset, accesibilidad, estilos de componentes, secciones y breakpoints (320px–1920px+)
    animations.css        # Keyframes ambientales sobrios y overrides globales de reduced-motion
  App.jsx                 # LenisProvider, skip-link, Navbar, <main> (S1–S7) y Footer
  main.jsx                # Carga de Inter Variable, estilos globales y montaje en StrictMode
```

---

## Accesibilidad y rendimiento

- **Accesibilidad:** `<html lang="es">`, un único `<h1>`, todos los `<section>` con `aria-labelledby`, enlace *Saltar al contenido principal*, navegación completa por teclado, cierre con `Esc` y retorno de foco en menú móvil y diálogo CTA, y contraste AA verificado sobre fondos oscuros e imágenes.
- **`prefers-reduced-motion: reduce`:** desactiva Lenis, pines, scrub y parallax automáticamente, mostrando cada sección en una composición estática completa y legible.
- **60 fps y Strict Mode:** `useGSAP({ scope })` + `gsap.matchMedia()` garantizan reversión limpia al desmontar sin fugas ni instancias duplicadas; solo se animan propiedades aceleradas por GPU (`transform`, `opacity`, `clip-path`).
- **Sustitución de assets:** reemplaza `<HeadphonesSvg />` por `<picture>` / `<img>` (AVIF/WebP con `width`/`height`, `fetchpriority="high"` en Hero y `loading="lazy" decoding="async"` en el resto); `useLenis.js` invoca `ScrollTrigger.refresh()` al completar fuentes y evento `load`.
