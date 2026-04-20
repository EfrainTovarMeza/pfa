# pfa

Landing page cinematográfica de PFA en Angular 17, lista para publicar en GitHub Pages.

## Stack
- Angular 17 (standalone components)
- GSAP + ScrollTrigger para animaciones de scroll
- SCSS con design system completo

## Estructura
```
src/app/components/
  cinematic-nav/      → Navbar frosted-glass al scroll
  section-hero/       → Hero video de fondo + animación entrada
  section-verifica/   → Canvas 144 frames sincronizado con scroll
  section-ecosistema/ → Actor cards con video de fondo
  section-empresas/   → Logo grid con video de fondo
  section-problema/   → Sección problemática con video
  section-contacto/   → CTA final + footer
```

## Assets requeridos

Coloca los videos y frames de tu proyecto Astro en la carpeta `public/` del proyecto Angular:

```
public/
  videos/
    video1.mov
    video2.mov
    video3.mov
    pfa-intro.mp4
  frames/
    verifica/
      frame_001.jpg … frame_144.jpg
  images/
    logo-pfa.png
```

## Comandos

```bash
npm install
ng serve
ng build
```

## GitHub Pages

El repositorio incluye el workflow [deploy-pages.yml](/Users/heribertopadillaibarra/Documents/Innmortal/landingpfa/.github/workflows/deploy-pages.yml), que publica automáticamente en GitHub Pages cada vez que haces push a `main`.

URL esperada:

```text
https://EfrainTovarMeza.github.io/pfa/
```

## Notas de migración

| Astro | Angular 17 |
|---|---|
| `.astro` files | Standalone `.component.ts` |
| `CinematicLayout.astro` scripts | `AppComponent.ngAfterViewInit()` |
| `<script>` inline GSAP | `ngAfterViewInit()` por componente |
| `{variable}` | `{{variable}}` |
| `{items.map(...)}` | `*ngFor` |
| Video lazy load | IntersectionObserver en `ngAfterViewInit` |
| Canvas image sequence | Idéntico, movido a `ngAfterViewInit` |
