import { Component, Input,OnChanges, 
  SimpleChanges, 
  ElementRef, 
  ViewChild, 
  AfterViewInit, 
  OnDestroy } from '@angular/core';
import { CommonModule, NgClass } from "@angular/common";

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-animated-title',
  imports: [CommonModule],
  templateUrl: './animated-title.html',
  styles: ``,
})
export class AnimatedTitle {
  @Input() title?: string;
  @Input() containerClass?: string;

  @ViewChild('containerRef') containerRef!: ElementRef<HTMLDivElement>;

  public lines: string[][] = [];
  private ctx!: gsap.Context;
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['title']) {
      this.processTitle();
    }
  }

  ngAfterViewInit(): void {
    // this.containerRef.nativeElement is the equivalent of containerRef.current
    this.ctx = gsap.context(() => {
      const titleAnimation = gsap.timeline({
        scrollTrigger: {
          trigger: this.containerRef.nativeElement,
          start: "100 bottom", // "100px from the top of the trigger hits the bottom of the viewport"
          end: "center bottom",
          toggleActions: "play none none reverse",
        },
      });

      // The animation logic is identical to your React component
      titleAnimation.to(
        ".animated-word", // Selector is scoped to the context (this.containerRef.nativeElement)
        {
          opacity: 1,
          transform: "translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)",
          ease: "power2.inOut",
          stagger: 0.02,
        },
        0
      );
    }, this.containerRef.nativeElement); // Scope the context
  }

  ngOnDestroy(): void {
    this.ctx.revert(); // Clean up all GSAP animations and ScrollTriggers
  }

  // This helper function processes the title string into a 2D array
  private processTitle(): void {
    if (!this.title) {
      this.lines = [];
      return;
    }
    const lineStrings = this.title.split('<br />');
    this.lines = lineStrings.map(line => line.split(' '));
  }
}
