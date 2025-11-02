import { Component, ViewChild, ElementRef, HostListener } from '@angular/core';
import { gsap } from 'gsap';
@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styles: ``,
})
export class Navbar {
  @ViewChild('navContainer') navContainerRef!: ElementRef<HTMLDivElement>;
  @ViewChild('audioElement') audioElementRef!: ElementRef<HTMLAudioElement>;
  //@ViewChild('audioElement') audioElementRef!: ElementRef<HTMLAudioElement>;


  navItems= [
    'Home', 'About', 'Features', 'Story', 'Contact'
  ] 
  public indicatorBars = [1, 2, 3, 4];
  public isIndicatorActive = false;
  
  private _isAudioPlaying = false;
  private lastScrollY = 0;

  set isNavVisible(value: boolean) {
    if (this.navContainerRef) { // Check if element is rendered
      gsap.to(this.navContainerRef.nativeElement, {
        y: value ? 0 : -100,
        opacity: value ? 1 : 0,
        duration: 0.2,
      });
    }
  }

  // This 'set' function runs whenever 'isAudioPlaying' is changed
  set isAudioPlaying(value: boolean) {
    this._isAudioPlaying = value;
    if (this.audioElementRef) { // Check if element is rendered
      if (value) {
        this.audioElementRef.nativeElement.play();
      } else {
        this.audioElementRef.nativeElement.pause();
      }
    }
  }
  get isAudioPlaying(): boolean {
    return this._isAudioPlaying;
  }

  // --- Event Handlers ---
  public toggleAudioIndicator(): void {
    this.isAudioPlaying = !this.isAudioPlaying;
    this.isIndicatorActive = !this.isIndicatorActive;
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const currentScrollY = window.scrollY;

    if (currentScrollY === 0) {
      this.isNavVisible = true;
      this.navContainerRef.nativeElement.classList.remove('floating-nav');
    } else if (currentScrollY > this.lastScrollY) {
      this.isNavVisible = false;
      this.navContainerRef.nativeElement.classList.add('floating-nav');
    } else if (currentScrollY < this.lastScrollY) {
      this.isNavVisible = true;
      this.navContainerRef.nativeElement.classList.add('floating-nav');
    }

    this.lastScrollY = currentScrollY;
  }
}
