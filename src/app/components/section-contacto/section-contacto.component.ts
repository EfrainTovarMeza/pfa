import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-section-contacto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './section-contacto.component.html',
  styleUrl: './section-contacto.component.scss'
})
export class SectionContactoComponent implements AfterViewInit {
  year = new Date().getFullYear();

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    setTimeout(() => {
      const section = this.el.nativeElement.querySelector('.scene-contacto');
      const els = section.querySelectorAll('.contacto-anim');
      gsap.fromTo(els, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.14,
        scrollTrigger: { trigger: section, start: 'top 76%', once: true } });
    }, 200);
  }
}
