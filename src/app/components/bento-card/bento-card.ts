import { Component, Input } from '@angular/core';
import { NgClass } from "../../../../node_modules/@angular/common";

@Component({
  selector: 'app-bento-card',
  imports: [NgClass],
  templateUrl: './bento-card.html',
  styles: ``,
})
export class BentoCard {
  @Input() source?: string;
  @Input() title?: string;
  @Input() description?: string;
  @Input() isComingSoon?: boolean;
  @Input() containerClass?: string;

  // Public properties replace 'useState'
  public cursorPosition = { x: 0, y: 0 };
  public hoverOpacity = 0;

  // --- Event Handlers for the "Coming Soon" button ---

  handleMouseMove(event: MouseEvent): void {
    // Get the button element from the event
    const rect = (event.target as HTMLElement).getBoundingClientRect();

    this.cursorPosition = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  }

  handleMouseEnter(): void {
    this.hoverOpacity = 1;
  }

  handleMouseLeave(): void {
    this.hoverOpacity = 0;
  }
}
