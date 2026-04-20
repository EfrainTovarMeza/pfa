import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section-problema',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-problema.component.html',
  styleUrl: './section-problema.component.scss'
})
export class SectionProblemaComponent implements AfterViewInit {
  problems = ['Deforestación', 'Incendios provocados', 'Cambio de uso de suelo', 'Intervención de cuerpos de agua'];

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    setTimeout(() => {
      const section = this.el.nativeElement.querySelector('.scene-problema');
      const video = section.querySelector('video');
      const content = section.querySelector('.problema-content');
      const exitOverlay = section.querySelector('.v-overlay-exit');
      const problemaEls = section.querySelectorAll('.problema-anim');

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
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.6 } });
      }

      gsap.fromTo(problemaEls, { opacity: 0, y: 38 }, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12,
        scrollTrigger: { trigger: section, start: 'top 75%', once: true } });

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
