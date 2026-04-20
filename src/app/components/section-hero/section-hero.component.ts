import { Component, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-hero.component.html',
  styleUrl: './section-hero.component.scss'
})
export class SectionHeroComponent implements OnInit {
  constructor(private el: ElementRef) {}

  ngOnInit() {
    setTimeout(() => this.initAnimations(), 100);
  }

  private initAnimations() {
    const section = this.el.nativeElement.querySelector('.scene-hero');
    const heroEls = this.el.nativeElement.querySelectorAll('.hero-anim');
    const heroVideo = this.el.nativeElement.querySelector('video');
    const heroContent = this.el.nativeElement.querySelector('.hero-content');
    const exitOverlay = this.el.nativeElement.querySelector('.v-overlay-exit');

    // Lazy load video
    if (heroVideo) {
      const src = heroVideo.getAttribute('data-src') || heroVideo.getAttribute('src');
      if (src) {
        this.loadAndPlayVideo(heroVideo, src);
      }
    }

    // Entrance animation
    gsap.fromTo(heroEls,
      { opacity: 0, y: 52 },
      { opacity: 1, y: 0, duration: 1.35, ease: 'expo.out', stagger: 0.14, delay: 0.45 }
    );

    // Video zoom on scroll
    if (heroVideo) {
      gsap.fromTo(heroVideo,
        { scale: 1.04 },
        { scale: 1.14, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: 1.8 } }
      );
    }

    // Exit animation
    if (heroContent) {
      gsap.to(heroContent, {
        opacity: 0, y: -55, ease: 'none',
        scrollTrigger: { trigger: section, start: '28% top', end: '72% top', scrub: 0.85 }
      });
    }
    if (exitOverlay) {
      gsap.to(exitOverlay, {
        opacity: 0.9, ease: 'none',
        scrollTrigger: { trigger: section, start: '55% top', end: 'bottom top', scrub: true }
      });
    }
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
