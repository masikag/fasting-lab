import { Component, ElementRef, HostListener, ViewChild, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navigation',
  templateUrl: './navigation.html',
  styleUrls: ['./navigation.css', './navigation-motion.css'],
})
export class Navigation {
  @ViewChild('menuToggle') private menuToggle?: ElementRef<HTMLButtonElement>;

  protected readonly isOpen = signal(false);

  constructor(private readonly host: ElementRef<HTMLElement>) {}

  toggleMenu(): void {
    this.isOpen.update((open) => !open);
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: Event): void {
    if (!this.isOpen()) return;
    const focusWasInside = this.host.nativeElement.contains(document.activeElement);
    this.isOpen.set(false);
    if (focusWasInside) {
      event.preventDefault();
      this.menuToggle?.nativeElement.focus();
    }
  }

  @HostListener('document:pointerdown', ['$event'])
  onOutsidePointer(event: Event): void {
    if (this.isOpen() && !this.host.nativeElement.contains(event.target as Node)) {
      this.isOpen.set(false);
    }
  }
}
