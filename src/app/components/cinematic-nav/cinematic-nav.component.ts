import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cinematic-nav',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cinematic-nav.component.html',
  styleUrl: './cinematic-nav.component.scss'
})
export class CinematicNavComponent {
  isScrolled = false;

  @HostListener('window:scroll', [])
  onScroll() {
    this.isScrolled = window.scrollY > 70;
  }
}
