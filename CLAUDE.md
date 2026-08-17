## Project Overview

Fase 1 del sitio Macroquil: versión navegable en **AstroJS 7 + Tailwind CSS v4** (`@tailwindcss/vite`), con datos mock (sin backend todavía). Fiel al diseño Figma (ver `../CLAUDE.md` en la raíz del proyecto para el contexto de negocio y los archivos Figma). Páginas: Home (`/`), Nosotros (`/nosotros`), Productos (`/productos`, `/productos/[slug]`), Contáctenos (`/contactenos`).

### Capa de datos (mock → futuro backend)

`src/lib/repository.ts` es el único punto de acceso a datos (`getAllProducts`, `getFeaturedProducts`, `getAllCategories`, `getAllBrands`, `getMainNav`, etc.), leyendo hoy de `src/data/mock/*.ts`. Cuando se integren WordPress/Odoo, solo cambia el cuerpo de estas funciones — páginas y componentes no se tocan. Los tipos de dominio (`Product`, `Category`, `Brand`, `NavItem`, etc.) viven en `src/types/index.ts`.

### Design tokens (`src/styles/global.css`)

Colores y espaciado están definidos en `@theme` como `--color-primary-*` / `--color-secondary-*` (escalas 100–900). Cada valor tiene un comentario `confirmado` (leído de variables reales de Figma) o `interpolado` (estimado — reemplazar si Figma expone el valor real). No asumir un hex nuevo sin marcarlo igual.

### Convenciones establecidas

- **Responsive mobile-first**: `px-4 sm:px-6 lg:px-12` es el padding lateral estándar de página/sección en todo el sitio (no usar `px-12` fijo).
- **Íconos**: se descargan y commitean desde Figma (`get_design_context` + `download_assets`), nunca se dibujan a mano. Cuando un ícono necesita mostrarse sobre fondo claro y oscuro, se guardan dos archivos (`icon-x.svg` oscuro / `icon-x-light.svg` claro) y se cruzan con `opacity` (ver `ProductsSidebar.astro`), siguiendo el mismo patrón que el swap cart/plus de `ProductCard.astro`. Un ícono nunca se fuerza a un tamaño de contenedor mayor a su tamaño natural (usar `flex size-N items-center justify-center` + `<img class="max-h-full max-w-full">`).
- **Acordeones desplegables** (`ProductsSidebar.astro`): `<details>/<summary>` nativos + variante Tailwind `group-open:` para estilos, con una animación de alto vía Web Animations API (`details.animate({ height: [...] })`) — no CSS puro, porque los navegadores no animan el toggle nativo de `<details>`.
- **Secciones con efecto de scroll a pantalla completa** (`WhyMacroquil.astro`, `MissionVisionValues.astro`): patrón de track alto (`style="height: Nvh"`) + `sticky top-0 h-screen` + script que calcula `progress` (0–1) frame a frame con `requestAnimationFrame`. Disparan el evento `fullbleed-section-active` para que `HeaderScrollClone.astro` oculte el header clonado mientras están pineadas.
- **Reveal de un solo disparo** (`DistributorBanner.astro`, y la imagen de `MissionVisionValues.astro`): para efectos que no necesitan pin a pantalla completa, se usa `IntersectionObserver` + clase `.is-revealed` + transición CSS (definida en `global.css`, no en JS) — más liviano que scroll-scrubbing. Preferir este patrón sobre el de scroll-pin salvo que el efecto necesite estar atado 1:1 al progreso del scroll.
- **`prefers-reduced-motion` y mobile (`max-width: 767px`)**: todo efecto de scroll-pin se desactiva en ambos casos, mostrando el estado final sin animar (ver bloques `@media` dedicados por sección en `global.css`).
- **Rutas absolutas y `base` (GitHub Pages)**: el sitio se despliega bajo un subpath (`/macroquil_website/`, ver sección Deployment), así que **ninguna ruta raíz-absoluta se escribe a mano** (`src="/assets/..."`, `href="/productos"`, etc.) — siempre se prefija con `import.meta.env.BASE_URL` (global de Vite, disponible sin import en cualquier `.astro`/`.ts`), p. ej. `` src={`${import.meta.env.BASE_URL}assets/icons/x.svg`} ``. `src/lib/constants.ts` (`ROUTES`) ya lo resuelve para las rutas internas — reusar `ROUTES.*` en vez de hardcodear hrefs. Única excepción: las claves del diccionario `images` en `HeroSlider.astro`, que son claves de lookup contra imágenes importadas por ESM, no URLs — deben coincidir tal cual con el campo `image` de `src/data/mock/hero.ts` (ambos sin prefijo).
- **Mobile: copy centrado, controles no**: títulos y párrafos de copy centran su texto en mobile y vuelven a la alineación normal (izquierda, o como pida el diseño) en el breakpoint donde la sección cambia de layout (`sm:`/`md:`/`lg:`, según corresponda). No se centran: el Hero, los links destacables del footer, ni ninguna fila de control interactivo (acordeones, checkboxes, toolbars con `justify-between`) — esos mantienen su alineación natural en todos los tamaños.
- **Imágenes destacadas en mobile**: en vez de una altura fija que no guarda relación con el ancho angosto de mobile, se usa `aspect-[4/3]` en la base (mobile) y se vuelve a la altura fija original desde el breakpoint donde la sección tiene más ancho disponible (`sm:aspect-auto sm:h-[Npx]`, y `lg:h-[Mpx]` si el diseño tiene un tercer alto para desktop grande). Ver `HeroImage`/`MissionVisionValues.astro` (Nosotros) y `ContactForm.astro`.
- **Reordenar contenido en mobile**: cuando el orden de lectura debe cambiar según el viewport (p. ej. Productos: en mobile primero la grilla, luego el aside de filtros), se usa `order-N` de Tailwind en vez de reordenar el DOM — más simple que duplicar markup o usar JS.

## Deployment

GitHub Pages (project site, no dominio propio): `astro.config.mjs` tiene `site`/`base` apuntando a `https://robmanuix.github.io/macroquil_website/`. `.github/workflows/deploy.yml` builda y publica automáticamente en cada push a `master` (`withastro/action@v3`, Node fijado en 22 porque Astro exige `>=22.12` y el runner por defecto trae Node 20). El source de Pages en la configuración del repo debe estar en "GitHub Actions" (ya configurado). Sitio en vivo: https://robmanuix.github.io/macroquil_website/.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
