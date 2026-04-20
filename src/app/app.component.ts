import { Component, AfterViewInit } from '@angular/core';
import { CinematicNavComponent } from './components/cinematic-nav/cinematic-nav.component';
import { SectionHeroComponent } from './components/section-hero/section-hero.component';
import { SectionVerificaComponent } from './components/section-verifica/section-verifica.component';
import { SectionEcosistemaComponent } from './components/section-ecosistema/section-ecosistema.component';
import { SectionEmpresasComponent } from './components/section-empresas/section-empresas.component';
import { SectionProblemaComponent } from './components/section-problema/section-problema.component';
import { SectionContactoComponent } from './components/section-contacto/section-contacto.component';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CinematicNavComponent,
    SectionHeroComponent,
    SectionVerificaComponent,
    SectionEcosistemaComponent,
    SectionEmpresasComponent,
    SectionProblemaComponent,
    SectionContactoComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit {
  ngAfterViewInit() {
    setTimeout(() => {
      document.querySelectorAll('.scene-connector > div').forEach((line) => {
        gsap.to(line, {
          width: '100%', duration: 1.1, ease: 'power2.inOut',
          scrollTrigger: { trigger: line.parentElement, start: 'top 55%', once: true }
        });
      });
    }, 500);
  }
}
