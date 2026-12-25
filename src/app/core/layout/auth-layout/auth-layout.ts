import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

const SIGNATURE_DURATION_MS = 3000;
const INTRO_REVEAL_MS = 350;
const INTRO_DURATION_MS = 4340;
const PANEL_TRANSITION_MS = 340;

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  templateUrl: './auth-layout.html',
  styleUrls: ['./auth-layout.css', './auth-motion.css', './auth-entry-motion.css'],
})
export class AuthLayout implements AfterViewInit, OnDestroy {
  @ViewChild('authContainer') private authContainer?: ElementRef<HTMLElement>;
  @ViewChild('authIntro') private authIntro?: ElementRef<HTMLElement>;
  @ViewChild('brandWordmark') private brandWordmark?: ElementRef<HTMLElement>;
  @ViewChild('lastLetter') private lastLetter?: ElementRef<HTMLElement>;
  @ViewChild('logoMark') private logoMark?: ElementRef<SVGSVGElement>;
  @ViewChild('logoMorph') private logoMorph?: ElementRef<SVGAnimationElement>;

  protected readonly introReady = signal(false);
  protected readonly introPlaying = signal(false);
  protected readonly signaturePlaying = signal(false);
  protected readonly logoAnimating = signal(false);
  protected readonly panelTransition = signal(false);

  private timers: ReturnType<typeof setTimeout>[] = [];
  private animationFrame?: number;
  private finishCurrentRun?: () => void;
  private runId = 0;

  ngAfterViewInit(): void {
    if (this.prefersReducedMotion()) {
      this.animationFrame = requestAnimationFrame(() => this.introReady.set(true));
      return;
    }
    this.playIntroAnimation();
  }

  /** Presentation-only hook to call after a confirmed login; navigation stays with the caller. */
  playSignatureAnimation(): Promise<void> {
    this.cancelCurrentRun();
    const runId = ++this.runId;
    this.introPlaying.set(false);
    this.introReady.set(true);
    this.signaturePlaying.set(false);
    this.measureBrandMotion();

    return new Promise((resolve) => {
      this.finishCurrentRun = resolve;
      this.animationFrame = requestAnimationFrame(() => {
        this.animationFrame = requestAnimationFrame(() => {
          if (runId !== this.runId) return;
          this.signaturePlaying.set(true);
          if (!this.prefersReducedMotion()) this.startLogoMotion();
          this.schedule(() => {
            this.logoAnimating.set(false);
            this.finishCurrentRun?.();
            this.finishCurrentRun = undefined;
          }, this.prefersReducedMotion() ? 180 : SIGNATURE_DURATION_MS);
        });
      });
    });
  }

  /** Router-outlet activation is presentation state only; the two routes remain unchanged. */
  onAuthPageActivated(): void {
    if (!this.introReady() || this.signaturePlaying()) return;
    this.panelTransition.set(false);
    const runId = this.runId;
    this.animationFrame = requestAnimationFrame(() => {
      if (runId !== this.runId) return;
      this.panelTransition.set(true);
      this.schedule(() => this.panelTransition.set(false), PANEL_TRANSITION_MS);
    });
  }

  ngOnDestroy(): void {
    this.cancelCurrentRun();
  }

  private playIntroAnimation(): void {
    this.cancelCurrentRun();
    window.scrollTo(0, 0);
    if (this.prefersReducedMotion()) {
      this.introPlaying.set(false);
      this.introReady.set(true);
      return;
    }
    const runId = ++this.runId;
    this.signaturePlaying.set(false);
    this.introReady.set(false);
    this.introPlaying.set(false);
    this.panelTransition.set(false);
    this.measureBrandMotion();

    this.animationFrame = requestAnimationFrame(() => {
      this.animationFrame = requestAnimationFrame(() => {
        if (runId !== this.runId) return;
        this.introPlaying.set(true);
        this.schedule(() => {
          if (runId === this.runId) this.startLogoMotion();
        }, INTRO_REVEAL_MS);
        this.schedule(() => {
          if (runId !== this.runId) return;
          this.introPlaying.set(false);
          this.introReady.set(true);
          this.logoAnimating.set(false);
        }, INTRO_DURATION_MS);
      });
    });
  }

  private startLogoMotion(): void {
    this.logoAnimating.set(true);
    this.logoMorph?.nativeElement.beginElement();
  }

  private schedule(callback: () => void, delay: number): void {
    const timer = setTimeout(() => {
      this.timers = this.timers.filter((item) => item !== timer);
      callback();
    }, delay);
    this.timers.push(timer);
  }

  private cancelCurrentRun(): void {
    this.logoMorph?.nativeElement.endElement();
    if (this.animationFrame !== undefined) cancelAnimationFrame(this.animationFrame);
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.animationFrame = undefined;
    this.logoAnimating.set(false);
    this.finishCurrentRun?.();
    this.finishCurrentRun = undefined;
  }

  private prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  private measureBrandMotion(): void {
    const container = this.authContainer?.nativeElement;
    const intro = this.authIntro?.nativeElement;
    const brand = this.brandWordmark?.nativeElement;
    const letter = this.lastLetter?.nativeElement;
    const logo = this.logoMark?.nativeElement;
    if (!container || !intro || !brand || !letter || !logo) return;

    const introRect = intro.getBoundingClientRect();
    const brandRect = brand.getBoundingClientRect();
    const letterRect = letter.getBoundingClientRect();
    const logoRect = logo.getBoundingClientRect();
    const brandCenterX = brandRect.left + brandRect.width / 2;
    const brandCenterY = brandRect.top + brandRect.height / 2;
    const shiftX = window.innerWidth / 2 - brandCenterX;
    const shiftY = window.innerHeight / 2 - brandCenterY;
    // The tight SVG viewBox still leaves a small inset before the visible outline.
    const outlineInset = (logoRect.width * 4) / 74;
    const contact = Math.max(0, logoRect.left - letterRect.right + outlineInset + 2);

    container.style.setProperty('--brand-shift-x', `${shiftX}px`);
    container.style.setProperty('--brand-shift-y', `${shiftY}px`);
    intro.style.setProperty('transform-origin', `${brandCenterX - introRect.left}px ${brandCenterY - introRect.top}px`);
    container.style.setProperty('--logo-contact-x', `${-contact}px`);
    container.style.setProperty('--logo-contact-half-x', `${-contact / 2}px`);
  }
}
