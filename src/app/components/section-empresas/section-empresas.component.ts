import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section-empresas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-empresas.component.html',
  styleUrl: './section-empresas.component.scss'
})
export class SectionEmpresasComponent implements AfterViewInit {
  logos = [
    { url: 'https://s3.us-east-2.amazonaws.com/certiificate-prod-2024/packing/MME860411HHAbbb4fa9a-12ad-4f8c-8ca2-2613690df3c3_2026-02-17T16-37.png' },
    { url: 'https://s3.us-east-2.amazonaws.com/certiificate-prod-2024/packing/MME860411HHAbbb4fa9a-12ad-4f8c-8ca2-2613690df3c3_2026-02-17T16-37.png' },
    { url: 'https://s3.us-east-2.amazonaws.com/certiificate-prod-2024/packing/MME860411HHAbbb4fa9a-12ad-4f8c-8ca2-2613690df3c3_2026-02-17T16-37.png' },
    { url: 'https://s3.us-east-2.amazonaws.com/certiificate-prod-2024/packing/MME860411HHAbbb4fa9a-12ad-4f8c-8ca2-2613690df3c3_2026-02-17T16-37.png' },
    { url: 'https://s3.us-east-2.amazonaws.com/certiificate-prod-2024/packing/MME860411HHAbbb4fa9a-12ad-4f8c-8ca2-2613690df3c3_2026-02-17T16-37.png' },
    { url: 'https://s3.us-east-2.amazonaws.com/certiificate-prod-2024/packing/MME860411HHAbbb4fa9a-12ad-4f8c-8ca2-2613690df3c3_2026-02-17T16-37.png' },
    { url: 'https://s3.us-east-2.amazonaws.com/certiificate-prod-2024/packing/MME860411HHAbbb4fa9a-12ad-4f8c-8ca2-2613690df3c3_2026-02-17T16-37.png' },
    { url: 'https://s3.us-east-2.amazonaws.com/certiificate-prod-2024/packing/MME860411HHAbbb4fa9a-12ad-4f8c-8ca2-2613690df3c3_2026-02-17T16-37.png' },
  ];

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    setTimeout(() => {
      const section = this.el.nativeElement.querySelector('.scene-empresas');
      const video = section.querySelector('video');
      const content = section.querySelector('.empresas-content');
      const exitOverlay = section.querySelector('.v-overlay-exit');
      const logoItems = section.querySelectorAll('.logo-item');
      const contentEls = section.querySelectorAll('.empresas-anim');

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
        gsap.fromTo(video, { scale: 1.04 }, { scale: 1.14, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.8 } });
      }

      gsap.fromTo(contentEls, { opacity: 0, y: 35 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: section, start: 'top 78%', once: true } });

      gsap.to(logoItems, { opacity: 1, duration: 0.55, ease: 'power2.out',
        stagger: { amount: 2, from: 'start' as any },
        scrollTrigger: { trigger: section, start: 'top 65%', once: true } });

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
