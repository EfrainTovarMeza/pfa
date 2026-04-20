import { Component, OnInit, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section-verifica',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-verifica.component.html',
  styleUrl: './section-verifica.component.scss'
})
export class SectionVerificaComponent implements AfterViewInit {
  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    setTimeout(() => this.initAnimations(), 200);
  }

  private initAnimations() {
    const section = this.el.nativeElement.querySelector('.scene-verifica');
    const vCanvas = this.el.nativeElement.querySelector('#verifica-canvas') as HTMLCanvasElement;
    const vContent = this.el.nativeElement.querySelector('.verifica-content');
    const vExit = this.el.nativeElement.querySelector('.v-overlay-exit');

    const vLabel = section.querySelector('.v-label');
    const vWords = Array.from(section.querySelectorAll('.vw-i')) as Element[];
    const vSub1 = section.querySelector('.v-sub1');
    const vSub2 = section.querySelector('.v-sub2');
    const vInstruccion = section.querySelector('.v-instruccion');
    const vInputGroup = section.querySelector('.v-input-group');
    const vMicro = section.querySelector('.v-micro');
    const vBadge = section.querySelector('.v-badge');

    // Initial state
    gsap.set(vLabel, { opacity: 0, y: 14 });
    gsap.set(vWords, { yPercent: 110 });
    gsap.set(vSub1, { opacity: 0, y: 18 });
    gsap.set(vSub2, { opacity: 0, y: 18 });
    gsap.set(vInstruccion, { opacity: 0 });
    gsap.set(vInputGroup, { opacity: 0, x: -22 });
    gsap.set(vMicro, { opacity: 0 });
    gsap.set(vBadge, { opacity: 0, scale: 0.88 });
    if (vExit) gsap.set(vExit, { opacity: 0 });

    const tl = gsap.timeline();
    tl
      .to(vLabel, { opacity: 1, y: 0, duration: 0.1, ease: 'none' }, 0)
      .to(vWords[0], { yPercent: 0, duration: 0.22, ease: 'power1.out' }, 0.08)
      .to(vWords[1], { yPercent: 0, duration: 0.18, ease: 'power1.out' }, 0.22)
      .to(vWords[2], { yPercent: 0, duration: 0.22, ease: 'power1.out' }, 0.34)
      .to(vSub1, { opacity: 1, y: 0, duration: 0.14, ease: 'none' }, 0.50)
      .to(vSub2, { opacity: 1, y: 0, duration: 0.14, ease: 'none' }, 0.58)
      .to(vInstruccion, { opacity: 1, duration: 0.12, ease: 'none' }, 0.66)
      .to(vInputGroup, { opacity: 1, x: 0, duration: 0.16, ease: 'none' }, 0.73)
      .to(vMicro, { opacity: 1, duration: 0.1, ease: 'none' }, 0.83)
      .to(vBadge, { opacity: 1, scale: 1, duration: 0.1, ease: 'none' }, 0.89)
      .to({}, { duration: 0.38 }, 0.98)
      .to(vContent, { opacity: 0, y: -58, duration: 0.28, ease: 'none' }, 1.36)
      .to(vExit, { opacity: 0.9, duration: 0.30, ease: 'none' }, 1.42);

    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: '+=400%',
      pin: true,
      anticipatePin: 1,
      scrub: 1.1,
      animation: tl,
    });

    // Canvas image sequence
    if (vCanvas) {
      const ctx = vCanvas.getContext('2d');
      const TOTAL = 144;
      const frames: HTMLImageElement[] = new Array(TOTAL);
      let currentIdx = -1;

      for (let i = 0; i < TOTAL; i++) {
        const img = new Image();
        img.src = `../../../assets/frames/verifica/frame_${String(i + 1).padStart(3, '0')}.jpg`;
        frames[i] = img;
      }

      const drawFrame = (idx: number) => {
        const clamped = Math.max(0, Math.min(TOTAL - 1, idx));
        if (clamped === currentIdx) return;
        currentIdx = clamped;
        const img = frames[clamped];
        if (img?.complete && img.naturalWidth > 0 && ctx) {
          ctx.drawImage(img, 0, 0, vCanvas.width, vCanvas.height);
        }
      };

      frames[0].onload = () => drawFrame(0);

      gsap.fromTo(vCanvas,
        { scale: 1.02 },
        { scale: 1.14, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: '+=400%', scrub: 2 } }
      );

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=400%',
        scrub: true,
        onUpdate: (self) => { drawFrame(Math.round(self.progress * (TOTAL - 1))); }
      });
    }
  }
}
