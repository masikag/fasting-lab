import { Component, DestroyRef, ElementRef, ViewChild, inject, signal } from '@angular/core';

const STEP_COUNT = 5;

@Component({
  imports: [],
  selector: 'app-end-fast',
  styleUrls: ['./end-fast.css', './end-fast-controls.css', './end-fast-actions.css'],
  templateUrl: './end-fast.html',
})
export class EndFast {
  @ViewChild('questionPanel') private questionPanel?: ElementRef<HTMLElement>;
  private readonly destroyRef = inject(DestroyRef);
  private transitionTimer?: ReturnType<typeof setTimeout>;

  // Only the visual question transition and focus transfer remain here.
  protected readonly step = signal(0);
  protected readonly transitioning = signal(false);

  constructor() {
    this.destroyRef.onDestroy(() => clearTimeout(this.transitionTimer));
  }

  protected goToStep(index: number): void {
    if (index < 0 || index >= STEP_COUNT || index === this.step()) return;
    clearTimeout(this.transitionTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.step.set(index);
      this.transitioning.set(false);
      this.focusQuestion(index);
      return;
    }
    this.transitioning.set(true);
    this.transitionTimer = setTimeout(() => {
      this.step.set(index);
      this.transitioning.set(false);
      this.focusQuestion(index);
    }, 140);
  }

  private focusQuestion(index: number): void {
    requestAnimationFrame(() => {
      this.questionPanel?.nativeElement.querySelector<HTMLElement>(`#question-title-${index}`)?.focus();
    });
  }

}
