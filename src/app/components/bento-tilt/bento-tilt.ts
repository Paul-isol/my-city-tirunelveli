import { Component, ElementRef, HostBinding, HostListener, Input } from '@angular/core';

@Component({
  selector: 'app-bento-tilt',
  imports: [],
  template: `<ng-content></ng-content>`,
  styles: [`
    :host {
      /* This ensures the component is a block element */
      display: block; 
      /* Add a transition for the reset on mouse leave */
      transition: transform 0.2s ease-out;
    }
  `]
})
export class BentoTilt {
  // We can still keep this for the className
  @Input() @HostBinding('class') className: string = '';

  // --- 1. DELETE this property ---
  // @HostBinding('style.transform') private transformStyle: string = '';

  // We already inject ElementRef, so let's use it
  constructor(private elRef: ElementRef<HTMLElement>) {}

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    const { left, top, width, height } = 
      this.elRef.nativeElement.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;

    // --- 2. Apply the style directly to the DOM element ---
    this.elRef.nativeElement.style.transform = newTransform;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    // --- 3. Reset the style directly ---
    this.elRef.nativeElement.style.transform = '';
  }
}
