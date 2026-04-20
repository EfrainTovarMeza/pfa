import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section-ecosistema',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-ecosistema.component.html',
  styleUrl: './section-ecosistema.component.scss'
})
export class SectionEcosistemaComponent implements AfterViewInit {
  actors = [
    { num: '01', icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11 2C6 2 2 6 2 11s4 9 9 9 9-4 9-9-4-9-9-9z"/><path d="M11 2c0 0-3 4-3 9s3 9 3 9"/><path d="M2 11h18"/></svg>`, name: 'Agricultores', active: false,
      items: ['Validación objetiva de tu huerta', 'Protección ante denuncias falsas', 'Acceso a mercados más exigentes', 'Diferenciación por prácticas responsables'],
      close: 'Tu producción respaldada con evidencia.' },
    { num: '02', icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="18" height="13" rx="2"/><path d="M7 7V5a4 4 0 0 1 8 0v2"/></svg>`, name: 'Empacadores', active: false,
      items: ['Trazabilidad ambiental de proveedores', 'Reducción de riesgo reputacional', 'Cumplimiento con estándares internacionales', 'Control sobre origen del producto'],
      close: 'Menos riesgo. Más control.' },
    { num: '03', icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M17 13l1.5 6M9 19h4"/></svg>`, name: 'Retailers', active: false,
      items: ['Garantía de origen responsable', 'Protección de marca frente a crisis ambientales', 'Transparencia para el consumidor final', 'Cumplimiento ESG verificable'],
      close: 'Confianza que se comunica.' },
    { num: '04', icon: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="8" r="4"/><path d="M3 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`, name: 'Consumidores', active: false,
      items: ['Saber de dónde viene lo que consumes', 'Evitar productos ligados a daño ambiental', 'Acceso a información clara y verificable', 'Decisiones de compra más responsables'],
      close: 'Consumir con conciencia.' },
  ];

  constructor(private el: ElementRef) {}

  toggle(actor: any) {
    const wasActive = actor.active;
    this.actors.forEach(a => a.active = false);
    actor.active = !wasActive;
  }

  ngAfterViewInit() {
    setTimeout(() => {
      const section = this.el.nativeElement.querySelector('.scene-ecosistema');
      const video = section.querySelector('video');
      const content = section.querySelector('.ecosistema-content');
      const exitOverlay = section.querySelector('.v-overlay-exit');
      const headerEls = section.querySelectorAll('.ecosistema-anim');
      const cards = section.querySelectorAll('.actor-card');

      if (video) {
        const src = video.getAttribute('data-src') || video.getAttribute('src');
        if (src) {
          const obs = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
              this.loadAndPlayVideo(video, src);
              obs.disconnect();
            }
          }, { rootMargin: '500px' });
          obs.observe(video);
        }
        gsap.fromTo(video, { scale: 1.04 }, { scale: 1.12, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.8 } });
      }

      gsap.fromTo(headerEls, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: section, start: 'top 76%', once: true } });

      gsap.fromTo(cards, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out', stagger: 0.1,
        scrollTrigger: { trigger: section, start: 'top 72%', once: true } });

      // Exit
      if (content) gsap.to(content, { opacity: 0, y: -55, ease: 'none',
        scrollTrigger: { trigger: section, start: '28% top', end: '72% top', scrub: 0.85 } });
      if (exitOverlay) gsap.to(exitOverlay, { opacity: 0.9, ease: 'none',
        scrollTrigger: { trigger: section, start: '55% top', end: 'bottom top', scrub: true } });
    }, 200);
  }

  private loadAndPlayVideo(video: HTMLVideoElement, src: string) {
    const tryPlay = () => {
      video.muted = true;
      void video.play().catch(() => {});
    };

    if (video.getAttribute('src') !== src) {
      video.src = src;
    }

    video.addEventListener('loadeddata', tryPlay, { once: true });
    video.load();
    tryPlay();
  }
}
