import { Component } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatedTitle } from "../animated-title/animated-title";
gsap.registerPlugin(ScrollTrigger);
@Component({
  selector: 'app-about',
  imports: [AnimatedTitle],
  templateUrl: './about.html',
  styles: ``,
})
export class About {
  constructor() { }

  ngAfterViewInit(): void {
    // This hook runs after the component's view is initialized
    // It's the Angular equivalent of where you'd use useGSAP() in React
    this.initScrollAnimation();
  }

  initScrollAnimation(): void {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip", // The ID from your HTML
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    // The animation logic is identical
    clipAnimation.to(".mask-clip-path", { // The class from your HTML
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  }
}
